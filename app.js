"use strict";
// ---------- estado guardado ----------
const S = Object.assign({
  avion: "C172", ruta: Object.keys(RUTAS)[0], fecha: "", gs: 90, umbral: 20,
  carta: null, campos: {}, chips: {},
  t0: null,          // hora de despegue (ms) del cálculo estimado
  s0: 0,             // NM recorridas en t0 (corrección "estoy sobre")
  abierta: false,    // ya se abrió sola la carta de llegada
  aterrizado: false, sim: 1,
}, JSON.parse(localStorage.getItem("efb_web") || "{}"));
const guardar = () => localStorage.setItem("efb_web", JSON.stringify(S));
const $ = (id) => document.getElementById(id);

// ---------- geo ----------
const R_NM = 3440.065, rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
function dist(a, b) {
  const [la1, lo1, la2, lo2] = [rad(a.lat), rad(a.lon), rad(b.lat), rad(b.lon)];
  return R_NM * Math.acos(Math.min(1, Math.sin(la1) * Math.sin(la2) + Math.cos(la1) * Math.cos(la2) * Math.cos(lo2 - lo1)));
}
function rumbo(a, b) {
  const [la1, lo1, la2, lo2] = [rad(a.lat), rad(a.lon), rad(b.lat), rad(b.lon)];
  const y = Math.sin(lo2 - lo1) * Math.cos(la2);
  const x = Math.cos(la1) * Math.sin(la2) - Math.sin(la1) * Math.cos(la2) * Math.cos(lo2 - lo1);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}
const ruta = () => RUTAS[S.ruta].map((k) => Object.assign({ id: k }, PUNTOS[k]));
const destino = () => { const r = ruta(); return r[r.length - 1]; };
function tramos() {
  const r = ruta(), out = []; let acc = 0;
  for (let i = 1; i < r.length; i++) {
    const d = dist(r[i - 1], r[i]); acc += d;
    out.push({ de: r[i - 1], a: r[i], d, tc: rumbo(r[i - 1], r[i]), acc });
  }
  return out;
}
function puntoEn(s) {          // posición a s NM a lo largo de la ruta
  const T = tramos();
  for (const t of T) {
    if (s <= t.acc) {
      const f = 1 - (t.acc - s) / t.d;
      return { lat: t.de.lat + (t.a.lat - t.de.lat) * f, lon: t.de.lon + (t.a.lon - t.de.lon) * f, tramo: t, s };
    }
  }
  const u = T[T.length - 1];
  return { lat: u.a.lat, lon: u.a.lon, tramo: u, s: u.acc };
}

// ---------- GPS (si el equipo lo tiene; el iPad solo Wi-Fi no lo tiene en vuelo) ----------
let gps = null, gpsVolo = false;
if ("geolocation" in navigator) {
  navigator.geolocation.watchPosition((p) => {
    if (p.coords.accuracy > 150) return;            // ubicación por Wi-Fi poco precisa: no sirve
    gps = { lat: p.coords.latitude, lon: p.coords.longitude, kt: (p.coords.speed || 0) * 1.94384, t: Date.now() };
    if (gps.kt > 50) gpsVolo = true;
  }, () => {}, { enableHighAccuracy: true, maximumAge: 2000 });
}
const gpsVivo = () => gps && Date.now() - gps.t < 10000;

// ---------- UI: pestañas ----------
document.querySelectorAll("nav button").forEach((b) => b.onclick = () => ver(b.dataset.v));
function ver(v) {
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.v === v));
  document.querySelectorAll(".vista").forEach((s) => s.classList.toggle("on", s.id === "v_" + v));
  if (v === "vuelo") dibujar();
}
function toggleNoche() { document.body.classList.toggle("noche"); S.dia = !document.body.classList.contains("noche"); guardar(); }
if (S.dia) document.body.classList.remove("noche");

// ---------- 1 · ruta ----------
$("avion").innerHTML = Object.keys(AVIONES).map((k) => `<option>${k}</option>`).join("");
$("ruta").innerHTML = Object.keys(RUTAS).map((k) => `<option>${k}</option>`).join("");
for (const k of ["avion", "ruta", "fecha", "gs", "umbral"]) {
  $(k).value = S[k];
  $(k).onchange = () => {
    S[k] = $(k).type === "number" ? +$(k).value : $(k).value;
    if (k === "avion") { S.gs = AVIONES[S.avion].gs; $("gs").value = S.gs; }
    if (k === "ruta") S.carta = null;
    guardar(); pintarPlan();
  };
}
const mmss = (min) => isFinite(min) ? `${Math.floor(min)}:${String(Math.round((min % 1) * 60)).padStart(2, "0")}` : "—";
function pintarPlan() {
  const T = tramos();
  $("h_ruta").textContent = "· " + RUTAS[S.ruta].join(" → ");
  $("tramos").innerHTML = "<tr><th>Tramo</th><th>TC</th><th>NM</th><th>Tiempo</th></tr>" +
    T.map((t) => `<tr><td>${t.de.id} → ${t.a.id}</td><td>${Math.round(t.tc)}°</td><td>${t.d.toFixed(0)}</td><td>${mmss(t.d / S.gs * 60)}</td></tr>`).join("") +
    `<tr><th>Total</th><th></th><th>${T[T.length - 1].acc.toFixed(0)}</th><th>${mmss(T[T.length - 1].acc / S.gs * 60)}</th></tr>`;
  $("fuentes").innerHTML = ruta().map((p) => `<b>${p.id}</b> ${p.nombre}: ${p.fuente}`).join("<br>") +
    "<br>Velocidades plan de tus notas: C152 80 kt · C172 90 kt. Sin viento ni ascenso.";
  pintarLlegada();
}

// ---------- 2 · salida (campos y chips guardados) ----------
document.querySelectorAll("[data-k]").forEach((el) => {
  el.value = S.campos[el.dataset.k] || "";
  el.oninput = () => { S.campos[el.dataset.k] = el.value; guardar(); };
});
document.querySelectorAll("[data-grupo]").forEach((g) => {
  const k = g.dataset.grupo;
  g.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("on", S.chips[k] === c.textContent);
    c.onclick = () => {
      S.chips[k] = S.chips[k] === c.textContent ? null : c.textContent; guardar();
      g.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", S.chips[k] === x.textContent));
    };
  });
});
function borrar(pref) {
  for (const k in S.campos) if (k.startsWith(pref)) S.campos[k] = "";
  for (const k in S.chips) if (k.startsWith(pref)) S.chips[k] = null;
  guardar(); location.reload();
}

// ---------- 3 · llegada ----------
function pintarLlegada() {
  const d = destino(), lista = CARTAS[d.id] || [];
  $("dest_nombre").textContent = `${d.id} ${d.nombre}`;
  $("ll_atis").textContent = d.atis || "—";
  $("ll_twr").textContent = [d.twr, d.app && d.app !== d.twr ? "APP " + d.app : ""].filter(Boolean).join(" · ") || "—";
  if (!lista.some((c) => c[0] === S.carta)) S.carta = lista.length > 1 ? lista[1][0] : (lista[0] || [null])[0];
  pintarCargas();
  $("cartas_chips").innerHTML = lista.map((c) =>
    `<button class="chip ${c[0] === S.carta ? "on" : ""}" data-c="${c[0]}">${guardadas.has(c[0]) ? "✓ " : ""}${c[1]}</button>`).join("") ||
    '<span class="nota">No hay cartas para este destino.</span>';
  $("cartas_chips").querySelectorAll(".chip").forEach((b) => b.onclick = () => { S.carta = b.dataset.c; guardar(); pintarLlegada(); });
  $("sobre_chips").innerHTML = ruta().map((p, i) => `<button class="chip" data-i="${i}">Sobre ${p.id}</button>`).join("");
  $("sobre_chips").querySelectorAll(".chip").forEach((b) => b.onclick = () => sobre(+b.dataset.i));
}
const nombreCarta = (f) => { for (const k in CARTAS) for (const c of CARTAS[k]) if (c[0] === f) return `${k} · ${c[1]}`; return f; };

// ---------- cartas guardadas en el iPad (IndexedDB), elegidas desde Fotos / Archivos ----------
const BD = new Promise((ok, mal) => {
  const r = indexedDB.open("efb_cartas", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("cartas");
  r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error);
});
const bdOp = (modo, fn) => BD.then((db) => new Promise((ok, mal) => {
  const q = fn(db.transaction("cartas", modo).objectStore("cartas")); q.onsuccess = () => ok(q.result); q.onerror = () => mal(q.error);
}));
const leerCarta = (f) => bdOp("readonly", (s) => s.get(f));
let guardadas = new Set();
bdOp("readonly", (s) => s.getAllKeys()).then((ks) => { guardadas = new Set(ks); pintarLlegada(); });
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();

S.extras = S.extras || {};       // cartas agregadas por el piloto: {SPRU: [["SPRU_x_123","Nombre"]]}
for (const k in S.extras) CARTAS[k] = (CARTAS[k] || []).concat(S.extras[k]);

let cargarEn = null;
$("selector").onchange = async () => {
  const f = $("selector").files[0]; if (!f || !cargarEn) return;
  await bdOp("readwrite", (s) => s.put(f, cargarEn));
  guardadas.add(cargarEn); $("selector").value = ""; pintarLlegada();
};
function elegir(f) { cargarEn = f; $("selector").click(); }
async function quitar(f) {
  if (!confirm("¿Quitar la imagen de " + nombreCarta(f) + "?")) return;
  await bdOp("readwrite", (s) => s.delete(f)); guardadas.delete(f); pintarLlegada();
}
function otraCarta() {
  const d = destino().id, n = prompt(`Nombre de la carta de ${d} (ej.: VFR entrada norte):`);
  if (!n) return;
  const c = [`${d}_extra_${Date.now()}`, n];
  (S.extras[d] = S.extras[d] || []).push(c); CARTAS[d] = (CARTAS[d] || []).concat([c]); guardar();
  pintarLlegada(); elegir(c[0]);
}
function pintarCargas() {
  const d = destino(), lista = CARTAS[d.id] || [];
  $("cg_dest").textContent = d.id;
  $("cargas").innerHTML = lista.map((c) => {
    const ok = guardadas.has(c[0]);
    return `<tr><td>${c[1]}</td><td><span class="tag" style="background:var(${ok ? "--verde" : "--sub"})">${ok ? "GUARDADA" : "FALTA"}</span></td>` +
      `<td style="text-align:right"><button class="chip" onclick="elegir('${c[0]}')">${ok ? "Cambiar" : "Elegir"}</button>` +
      (ok ? ` <button class="chip" onclick="quitar('${c[0]}')">Quitar</button>` : "") + "</td></tr>";
  }).join("");
}

let urlActual = null;
async function mostrar(f, titulo, tierra) {
  if (!f) return;
  let blob = null;
  try { blob = await leerCarta(f); } catch (_) {}
  if (urlActual) URL.revokeObjectURL(urlActual), urlActual = null;
  const img = $("ov_img");
  img.onerror = () => { img.removeAttribute("src"); $("ov_tit").textContent = titulo + " · FALTA CARGAR ESTA CARTA (pestaña Llegada)"; };
  if (blob) { urlActual = URL.createObjectURL(blob); img.src = urlActual; }
  else img.src = "cartas/" + f;     // solo existe en la versión de prueba de la PC
  $("ov_tit").textContent = titulo;
  $("b_tierra").style.display = tierra ? "none" : "";
  $("overlay").classList.add("on");
}
function abrirCarta(auto) {
  if (S.aterrizado) return cartaTierra(false);
  mostrar(S.carta, (auto ? "CERCA DE DESTINO · " : "") + nombreCarta(S.carta), false);
}
function cartaTierra(auto) {
  const d = destino(), f = (CARTAS[d.id] || []).find((c) => /aeropuerto/.test(c[0]));
  S.aterrizado = true; guardar();
  mostrar(f && f[0], (auto ? "ATERRIZAJE DETECTADO (GPS) · " : "EN TIERRA · ") + nombreCarta(f && f[0]), true);
}
function cerrarCarta() { $("overlay").classList.remove("on"); }

// ---------- 4 · en vuelo ----------
function despegue() {
  S.t0 = Date.now(); S.s0 = 0; S.abierta = false; S.aterrizado = false; S.tramoGps = 0; guardar(); ver("vuelo"); tick();
}
function simular() { S.sim = 30; despegue(); }
function terminar() { S.t0 = null; S.sim = 1; S.abierta = false; S.aterrizado = false; guardar(); tick(); }
function sobre(i) {                       // "estoy sobre este punto ahora"
  if (!S.t0) S.t0 = Date.now();
  S.s0 = i === 0 ? 0 : tramos()[i - 1].acc; S.t0 = Date.now(); guardar(); tick();
}
function ajGS(d) { S.gs = Math.max(40, S.gs + d); $("gs").value = S.gs; if (S.t0) { S.s0 = recorrido(); S.t0 = Date.now(); } guardar(); pintarPlan(); tick(); }
const recorrido = () => S.t0 ? S.s0 + S.gs * (Date.now() - S.t0) * S.sim / 3600000 : 0;

function estado() {
  const T = tramos(), total = T[T.length - 1].acc, dst = destino();
  if (gpsVivo()) {                         // con GPS: posición real, distancia directa
    // tramo activo: se pasa al siguiente al llegar a menos de 1.5 NM del punto
    S.tramoGps = Math.min(S.tramoGps || 0, T.length - 1);
    while (S.tramoGps < T.length - 1 && dist(gps, T[S.tramoGps].a) < 1.5) S.tramoGps++;
    const mejor = T[S.tramoGps];
    return { pos: gps, fuente: "GPS", sig: mejor.a, dSig: dist(gps, mejor.a), tc: rumbo(gps, mejor.a),
             dDest: dist(gps, dst), gs: gps.kt > 30 ? gps.kt : S.gs };
  }
  const s = Math.min(recorrido(), total), p = puntoEn(s);
  return { pos: p, fuente: S.t0 ? "ESTIMADA" : "SIN INICIAR", sig: p.tramo.a, dSig: p.tramo.acc - s, tc: p.tramo.tc,
           dDest: total - s, gs: S.gs };
}

function tick() {
  const e = estado(), min = (nm) => nm / e.gs * 60;
  $("sig_nombre").textContent = `${e.sig.id} ${e.sig.nombre}`;
  $("d_sig").textContent = e.dSig.toFixed(1);
  $("tc_sig").textContent = String(Math.round(e.tc)).padStart(3, "0");
  $("ete_sig").textContent = mmss(min(e.dSig));
  $("d_dest").textContent = e.dDest.toFixed(1);
  const eta = new Date(Date.now() + min(e.dDest) * 60000 / S.sim);
  $("eta_dest").textContent = S.t0 || gpsVivo() ? eta.toTimeString().slice(0, 5) : "—";
  $("t_vuelo").textContent = S.t0 ? mmss((Date.now() - S.t0) * S.sim / 60000 + S.s0 / S.gs * 60) : "—";
  const ft = $("fuente_pos");
  ft.textContent = e.fuente + (S.sim > 1 ? " · SIM ×" + S.sim : "");
  ft.style.background = e.fuente === "GPS" ? "var(--verde)" : e.fuente === "ESTIMADA" ? "var(--ambar)" : "var(--sub)";
  $("b_despegue").style.display = S.t0 ? "none" : "";
  // abrir sola la carta de llegada
  if ((S.t0 || gpsVivo()) && !S.abierta && !S.aterrizado && e.dDest <= S.umbral) {
    S.abierta = true; guardar(); abrirCarta(true); avisar();
  }
  // aterrizaje: solo con GPS (velocidad < 35 kt cerca del destino después de haber volado)
  if (gpsVivo() && gpsVolo && !S.aterrizado && e.dDest < 3 && gps.kt < 35) cartaTierra(true);
  if (document.getElementById("v_vuelo").classList.contains("on")) dibujar(e);
}

function avisar() {                         // tono corto (si el iPad no está en silencio)
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.value = 0.2;
    o.start(); o.stop(c.currentTime + 0.4);
  } catch (_) {}
}

// ---------- mapa esquemático (sin mapa base todavía) ----------
function dibujar(e) {
  e = e || estado();
  const cv = $("mapa"), dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  if (W < 50 || H < 50) return;            // pestaña oculta
  cv.width = W * dpr; cv.height = H * dpr;
  const x = cv.getContext("2d"); x.scale(dpr, dpr);
  const css = getComputedStyle(document.body), col = (v) => css.getPropertyValue(v).trim();
  const r = ruta(), pts = r.concat([e.pos]);
  const k = Math.cos(rad(r[0].lat));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) { x0 = Math.min(x0, p.lon * k); x1 = Math.max(x1, p.lon * k); y0 = Math.min(y0, p.lat); y1 = Math.max(y1, p.lat); }
  const pad = 50, esc = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
  const P = (p) => [W / 2 + (p.lon * k - (x0 + x1) / 2) * esc, H / 2 - (p.lat - (y0 + y1) / 2) * esc];
  // círculo del umbral de la carta
  const [dx, dy] = P(destino());
  x.strokeStyle = col("--rojo"); x.setLineDash([6, 6]); x.lineWidth = 1.5;
  x.beginPath(); x.arc(dx, dy, S.umbral / 60 * esc, 0, 7); x.stroke(); x.setLineDash([]);
  // ruta
  x.strokeStyle = col("--azul"); x.lineWidth = 4; x.beginPath();
  r.forEach((p, i) => { const [a, b] = P(p); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke();
  x.font = "bold 16px -apple-system,Segoe UI,sans-serif"; x.fillStyle = col("--txt");
  for (const p of r) {
    const [a, b] = P(p);
    x.beginPath(); x.fillStyle = col("--card"); x.strokeStyle = col("--txt"); x.lineWidth = 2;
    p.aerodromo ? x.arc(a, b, 8, 0, 7) : (x.moveTo(a, b - 9), x.lineTo(a + 8, b + 6), x.lineTo(a - 8, b + 6), x.closePath());
    x.fill(); x.stroke(); x.fillStyle = col("--txt");
    x.fillText(`${p.id} ${p.nombre}${p.aprox ? " (aprox.)" : ""}`, a + 14, b + 5);
  }
  // avión
  if (S.t0 || gpsVivo()) {
    const [a, b] = P(e.pos);
    x.save(); x.translate(a, b); x.rotate(rad(e.tc));
    x.fillStyle = e.fuente === "GPS" ? col("--verde") : col("--ambar");
    x.beginPath(); x.moveTo(0, -14); x.lineTo(10, 10); x.lineTo(0, 5); x.lineTo(-10, 10); x.closePath(); x.fill();
    x.restore();
  }
  x.fillStyle = col("--sub"); x.font = "12px -apple-system,Segoe UI,sans-serif";
  x.fillText(`Norte arriba · círculo rojo: abre la carta a ${S.umbral} NM`, 10, H - 10);
}

// ---------- arranque ----------
if (!S.fecha) S.fecha = new Date().toISOString().slice(0, 10);
$("fecha").value = S.fecha; $("gs").value = S.gs;
pintarPlan();
setInterval(tick, 1000); tick();
window.addEventListener("resize", () => dibujar());
// pantalla encendida durante el vuelo (Safari 16.4+)
async function mantenerPantalla() { try { if (navigator.wakeLock) await navigator.wakeLock.request("screen"); } catch (_) {} }
document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && mantenerPantalla());
mantenerPantalla();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
