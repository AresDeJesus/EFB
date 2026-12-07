"use strict";
// =================== estado guardado ===================
const S = Object.assign({
  avion: "C172R", ruta: Object.keys(RUTAS)[0], fecha: "", gs: 90, umbral: 20,
  carta: null, campos: {}, chips: {}, cks: {}, extras: {}, seccion: "mapa", pagina: {},
  t0: null, s0: 0, abierta: false, aterrizado: false, sim: 1, tramoGps: 0,
  crono: null, dia: false, orient: "norte",
}, JSON.parse(localStorage.getItem("efb_web2") || "{}"));
if (!AVIONES[S.avion]) S.avion = "C172R";
const guardar = () => localStorage.setItem("efb_web2", JSON.stringify(S));
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// =================== geo ===================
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
function puntoEn(s) {
  const T = tramos();
  for (const t of T) if (s <= t.acc) {
    const f = 1 - (t.acc - s) / t.d;
    return { lat: t.de.lat + (t.a.lat - t.de.lat) * f, lon: t.de.lon + (t.a.lon - t.de.lon) * f, tramo: t, s };
  }
  const u = T[T.length - 1];
  return { lat: u.a.lat, lon: u.a.lon, tramo: u, s: u.acc };
}
const mmss = (min) => isFinite(min) && min >= 0 ? `${Math.floor(min)}:${String(Math.floor((min % 1) * 60)).padStart(2, "0")}` : "—";

// =================== GPS (iPad solo Wi-Fi: no hay en vuelo) ===================
let gps = null, gpsVolo = false;
if ("geolocation" in navigator) {
  navigator.geolocation.watchPosition((p) => {
    if (p.coords.accuracy > 150) return;
    gps = { lat: p.coords.latitude, lon: p.coords.longitude, kt: (p.coords.speed || 0) * 1.94384,
            trk: p.coords.heading, t: Date.now() };
    if (gps.kt > 50) gpsVolo = true;
  }, () => {}, { enableHighAccuracy: true, maximumAge: 2000 });
}
const gpsVivo = () => gps && Date.now() - gps.t < 10000;
const recorrido = () => S.t0 ? S.s0 + S.gs * (Date.now() - S.t0) * S.sim / 3600000 : 0;

function estado() {
  const T = tramos(), total = T[T.length - 1].acc, dst = destino();
  if (gpsVivo()) {
    S.tramoGps = Math.min(S.tramoGps || 0, T.length - 1);
    while (S.tramoGps < T.length - 1 && dist(gps, T[S.tramoGps].a) < 1.5) S.tramoGps++;
    const t = T[S.tramoGps], tc = rumbo(gps, t.a);
    return { pos: gps, fuente: "GPS", sig: t.a, dSig: dist(gps, t.a), tc, trk: gps.trk ?? tc,
             dDest: dist(gps, dst), gs: gps.kt > 30 ? gps.kt : S.gs, activo: true };
  }
  const s = Math.min(recorrido(), total), p = puntoEn(s);
  return { pos: p, fuente: S.t0 ? "ESTIMADA" : "EN TIERRA", sig: p.tramo.a, dSig: p.tramo.acc - s, tc: p.tramo.tc,
           trk: p.tramo.tc, dDest: total - s, gs: S.gs, activo: !!S.t0 };
}

// =================== navegación entre secciones ===================
document.querySelectorAll("#lado button").forEach((b) => b.onclick = () => irA(b.dataset.s));
function irA(s, pagina) {
  S.seccion = s; if (pagina) S.pagina[s] = pagina; guardar();
  document.querySelectorAll("#lado button").forEach((b) => b.classList.toggle("on", b.dataset.s === s));
  document.querySelectorAll(".seccion").forEach((x) => x.classList.toggle("on", x.id === "s_" + s));
  if (window.pintarSeccion) pintarSeccion(s);
  if (s === "mapa" && window.MapaVista) MapaVista.redibujar();
  if (s === "cartas") pintarCartas();
}

// =================== barra superior ===================
function pintarAvion() {
  $("b_avion").textContent = "✈ " + S.avion + " ▾";
  $("lista_aviones").innerHTML = Object.keys(AVIONES).map((k) =>
    `<button class="btn ${k === S.avion ? "" : "gris"}" data-a="${k}">${k}${window.CONTENIDO?.aviones?.[k]?.titulo ? " · " + esc(CONTENIDO.aviones[k].titulo) : ""}</button>`).join("");
  $("lista_aviones").querySelectorAll("button").forEach((b) => b.onclick = () => {
    S.avion = b.dataset.a; S.gs = AVIONES[S.avion].gs; guardar();
    $("menu_avion").classList.remove("on"); $("gs").value = S.gs; pintarAvion(); pintarPlan();
    if (window.reconstruirPaginas) reconstruirPaginas();
  });
}
$("b_avion").onclick = () => $("menu_avion").classList.add("on");
$("b_noche").onclick = () => { S.dia = !S.dia; aplicarTema(); guardar(); };
function aplicarTema() {
  document.body.classList.toggle("noche", !S.dia);
  $("b_noche").textContent = S.dia ? "☀" : "☾";
  if (window.MapaVista) MapaVista.redibujar();
}
$("b_crono").onclick = () => {
  S.crono = S.crono ? null : Date.now(); guardar(); relojes();
};
function relojes() {
  const d = new Date();
  $("r_utc").textContent = d.toISOString().slice(11, 16);
  $("r_loc").textContent = d.toTimeString().slice(0, 5);
  $("b_crono").classList.toggle("on", !!S.crono);
  const c = S.crono ? Math.floor((Date.now() - S.crono) / 1000) : 0;
  $("r_crono").textContent = `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
}

// =================== plan: ruta ===================
$("ruta").innerHTML = Object.keys(RUTAS).map((k) => `<option>${k}</option>`).join("");
for (const k of ["ruta", "fecha", "gs", "umbral"]) {
  $(k).onchange = () => {
    S[k] = $(k).type === "number" ? +$(k).value : $(k).value;
    if (k === "ruta") { S.carta = null; S.abierta = false; S.aterrizado = false; }
    guardar(); pintarPlan();
  };
}
function pintarPlan() {
  for (const k of ["ruta", "fecha", "gs", "umbral"]) $(k).value = S[k];
  const T = tramos();
  $("b_ruta").textContent = RUTAS[S.ruta].join(" → ") + `  ·  ${T[T.length - 1].acc.toFixed(0)} NM  ·  ${mmss(T[T.length - 1].acc / S.gs * 60)}`;
  $("tramos").innerHTML = "<tr><th>Tramo</th><th>TC</th><th>NM</th><th>Tiempo</th></tr>" +
    T.map((t) => `<tr><td>${t.de.id} → ${t.a.id}</td><td>${String(Math.round(t.tc)).padStart(3, "0")}°</td><td>${t.d.toFixed(0)}</td><td>${mmss(t.d / S.gs * 60)}</td></tr>`).join("") +
    `<tr><th>Total</th><th></th><th>${T[T.length - 1].acc.toFixed(0)}</th><th>${mmss(T[T.length - 1].acc / S.gs * 60)}</th></tr>`;
  $("fuentes").innerHTML = ruta().map((p) => `<b>${p.id}</b> ${p.nombre}: ${p.fuente}`).join("<br>") +
    `<br>GS plan de tus notas: C152 80 kt · C172 90 kt. Sin viento ni ascenso. TC = rumbo verdadero.`;
  pintarLlegada(); pintarDR();
}

// =================== formulario ATC (compartido con Briefing) ===================
const FORM_ATC = `
  <label>Autorizado a</label><input data-k="atc_lim" placeholder="SPRU / NAV / LOCAL">
  <label>Salida</label><div class="chips" data-grupo="atc_sal"><button class="chip">POSTERIOR</button><button class="chip">DIRECTA</button><button class="chip">OTRA</button></div>
  <label>Viraje a la altura de seguridad</label><div class="chips" data-grupo="atc_vir"><button class="chip">IZQUIERDA</button><button class="chip">DERECHA</button></div>
  <div class="fila3"><div><label>Altitud (ft)</label><input data-k="atc_alt" inputmode="numeric"></div>
  <div><label>Pista</label><input data-k="atc_pista" inputmode="numeric"></div>
  <div><label>Transponder</label><input data-k="atc_xpdr" inputmode="numeric" maxlength="4"></div></div>
  <div class="fila"><div><label>Frecuencia salida</label><input data-k="atc_freq" inputmode="decimal"></div>
  <div><label>QNH</label><input data-k="atc_qnh" inputmode="numeric"></div></div>
  <label>Notas / enmiendas</label><textarea data-k="atc_notas"></textarea>
  <p class="nota">Colación: límite · salida · altitud · pista · transponder · (frecuencia · QNH)</p>
  <button class="btn gris" data-borrar="atc_">Borrar autorización</button>`;
$("form_atc").innerHTML = FORM_ATC;
// campos y chips: se enlazan en cualquier parte de la app (delegación)
document.addEventListener("input", (e) => {
  const k = e.target.dataset && e.target.dataset.k; if (!k) return;
  S.campos[k] = e.target.value; guardar();
  if (k === "nombre_piloto") document.querySelectorAll("[data-nombre]").forEach((x) => x.textContent = e.target.value || "______");
  document.querySelectorAll(`[data-k="${k}"]`).forEach((o) => { if (o !== e.target) o.value = e.target.value; });
});
document.addEventListener("click", (e) => {
  const c = e.target.closest(".chip"), g = c && c.parentElement.dataset.grupo;
  if (g) {
    S.chips[g] = S.chips[g] === c.textContent ? null : c.textContent; guardar(); enlazarCampos(document);
  }
  const b = e.target.closest("[data-borrar]");
  if (b && confirm("¿Borrar estos campos?")) {
    const p = b.dataset.borrar;
    for (const k in S.campos) if (k.startsWith(p)) S.campos[k] = "";
    for (const k in S.chips) if (k.startsWith(p)) S.chips[k] = null;
    guardar(); enlazarCampos(document);
  }
});
function enlazarCampos(raiz) {
  raiz.querySelectorAll("[data-k]").forEach((el) => { if (document.activeElement !== el) el.value = S.campos[el.dataset.k] || ""; });
  raiz.querySelectorAll("[data-grupo]").forEach((g) => g.querySelectorAll(".chip").forEach((c) =>
    c.classList.toggle("on", S.chips[g.dataset.grupo] === c.textContent)));
}

// =================== cartas guardadas (IndexedDB) ===================
const BD = new Promise((ok, mal) => {
  const r = indexedDB.open("efb_cartas", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("cartas");
  r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error);
});
const bdOp = (modo, fn) => BD.then((db) => new Promise((ok, mal) => {
  const q = fn(db.transaction("cartas", modo).objectStore("cartas")); q.onsuccess = () => ok(q.result); q.onerror = () => mal(q.error);
}));
let guardadas = new Set();
bdOp("readonly", (s) => s.getAllKeys()).then((ks) => { guardadas = new Set(ks); pintarLlegada(); pintarCartas(); }).catch(() => {});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
for (const k in S.extras) CARTAS[k] = (CARTAS[k] || []).concat(S.extras[k]);
const nombreCarta = (f) => { for (const k in CARTAS) for (const c of CARTAS[k]) if (c[0] === f) return `${k} · ${c[1]}`; return f; };
let cargarEn = null;
$("selector").onchange = async () => {
  const f = $("selector").files[0]; if (!f || !cargarEn) return;
  await bdOp("readwrite", (s) => s.put(f, cargarEn));
  guardadas.add(cargarEn); $("selector").value = ""; pintarCartas(); pintarLlegada();
};
function elegir(f) { cargarEn = f; $("selector").click(); }
async function quitar(f) {
  if (!confirm("¿Quitar la imagen de " + nombreCarta(f) + "?")) return;
  await bdOp("readwrite", (s) => s.delete(f)); guardadas.delete(f); pintarCartas(); pintarLlegada();
}
function otraCarta(ap) {
  const n = prompt(`Nombre de la carta de ${ap} (ej.: VFR entrada norte):`); if (!n) return;
  const c = [`${ap}_extra_${Date.now()}`, n];
  (S.extras[ap] = S.extras[ap] || []).push(c); CARTAS[ap] = (CARTAS[ap] || []).concat([c]); guardar();
  pintarCartas(); pintarLlegada(); elegir(c[0]);
}
function pintarCartas() {
  $("cartas_lista").innerHTML = Object.keys(CARTAS).map((ap) => `
    <h2 style="margin-top:14px">${ap} · ${esc(PUNTOS[ap]?.nombre || "")}</h2>
    <table class="tabla">${CARTAS[ap].map((c) => {
      const ok = guardadas.has(c[0]);
      return `<tr><td>${esc(c[1])}</td><td><span class="tag" style="background:var(${ok ? "--verde" : "--sub"})">${ok ? "GUARDADA" : "FALTA"}</span></td>
        <td style="text-align:right;white-space:nowrap">${ok ? `<button class="chip" onclick="mostrar('${c[0]}','${esc(nombreCarta(c[0]))}',true)">Ver</button> ` : ""}
        <button class="chip" onclick="elegir('${c[0]}')">${ok ? "Cambiar" : "Elegir"}</button>
        ${ok ? `<button class="chip" onclick="quitar('${c[0]}')">Quitar</button>` : ""}</td></tr>`;
    }).join("")}</table>
    <button class="btn gris" onclick="otraCarta('${ap}')">+ Otra carta de ${ap}</button>`).join("");
}
let urlActual = null;
async function mostrar(f, titulo, tierra) {
  if (!f) return;
  let blob = null; try { blob = await bdOp("readonly", (s) => s.get(f)); } catch (_) {}
  if (urlActual) { URL.revokeObjectURL(urlActual); urlActual = null; }
  const img = $("ov_img");
  img.onerror = () => { img.removeAttribute("src"); $("ov_tit").textContent = titulo + " · FALTA CARGAR ESTA CARTA (menú Cartas)"; };
  if (blob) { urlActual = URL.createObjectURL(blob); img.src = urlActual; } else img.src = "cartas/" + f;
  $("ov_tit").textContent = titulo;
  $("b_tierra").style.display = tierra ? "none" : "";
  $("overlay").classList.add("on");
}
$("ov_cerrar").onclick = () => $("overlay").classList.remove("on");
$("b_tierra").onclick = () => cartaTierra(false);

// =================== plan: llegada ===================
function pintarLlegada() {
  const d = destino(), lista = CARTAS[d.id] || [];
  $("dest_nombre").textContent = `${d.id} ${d.nombre}`;
  $("ll_atis").textContent = d.atis || "—";
  $("ll_twr").textContent = [d.twr, d.app && d.app !== d.twr ? "APP " + d.app : ""].filter(Boolean).join(" · ") || "—";
  if (!lista.some((c) => c[0] === S.carta)) S.carta = lista.length > 1 ? lista[1][0] : (lista[0] || [null])[0];
  $("cartas_chips").innerHTML = lista.map((c) =>
    `<button class="chip ${c[0] === S.carta ? "on" : ""}" data-c="${c[0]}">${guardadas.has(c[0]) ? "✓ " : ""}${esc(c[1])}</button>`).join("");
  $("cartas_chips").querySelectorAll(".chip").forEach((b) => b.onclick = (e) => { e.stopPropagation(); S.carta = b.dataset.c; guardar(); pintarLlegada(); });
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
$("b_verllegada").onclick = () => abrirCarta(false);
$("b_cartaya").onclick = () => abrirCarta(false);

// =================== vuelo: estimación ===================
function pintarDR() {
  $("dr_sobre").innerHTML = ruta().map((p, i) => `<button class="chip" data-i="${i}">Sobre ${p.id}</button>`).join("");
  $("dr_sobre").querySelectorAll(".chip").forEach((b) => b.onclick = () => sobre(+b.dataset.i));
}
$("b_despegue").onclick = () => despegue(1);
$("b_fin").onclick = () => { if (confirm("¿Terminar el vuelo?")) { S.t0 = null; S.sim = 1; S.abierta = false; S.aterrizado = false; guardar(); tick(); } };
document.querySelectorAll("[data-gs]").forEach((b) => b.onclick = () => ajGS(+b.dataset.gs));
function despegue(sim) {
  S.t0 = Date.now(); S.s0 = 0; S.sim = sim; S.abierta = false; S.aterrizado = false; S.tramoGps = 0;
  if (!S.crono) S.crono = Date.now();
  guardar(); irA("mapa"); tick();
}
function sobre(i) { S.s0 = i === 0 ? 0 : tramos()[i - 1].acc; S.t0 = Date.now(); guardar(); tick(); }
function ajGS(d) { if (S.t0) { S.s0 = recorrido(); S.t0 = Date.now(); } S.gs = Math.max(40, S.gs + d); guardar(); pintarPlan(); tick(); }

function avisar() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.value = 0.2; o.start(); o.stop(c.currentTime + 0.4);
  } catch (_) {}
}
let ultimo = null;
function tick() {
  relojes();
  const e = ultimo = estado(), min = (nm) => nm / e.gs * 60;
  $("f_sig").textContent = e.sig.id;
  $("f_dist").textContent = e.dSig.toFixed(1);
  $("f_tc").textContent = String(Math.round(e.tc)).padStart(3, "0");
  $("f_ete").textContent = mmss(min(e.dSig));
  $("f_dest").textContent = e.dDest.toFixed(0);
  $("f_eta").textContent = e.activo ? new Date(Date.now() + min(e.dDest) * 60000 / S.sim).toTimeString().slice(0, 5) : "—";
  $("f_gs").textContent = Math.round(e.gs);
  const ft = $("f_fuente");
  ft.textContent = e.fuente + (S.sim > 1 ? " ×" + S.sim : "");
  ft.style.background = e.fuente === "GPS" ? "var(--verde)" : e.fuente === "ESTIMADA" ? "var(--ambar)" : "var(--sub)";
  $("b_despegue").style.display = S.t0 ? "none" : "";
  if (e.activo && !S.abierta && !S.aterrizado && e.dDest <= S.umbral) { S.abierta = true; guardar(); abrirCarta(true); avisar(); }
  if (gpsVivo() && gpsVolo && !S.aterrizado && e.dDest < 3 && gps.kt < 35) cartaTierra(true);
  if (S.seccion === "mapa" && window.MapaVista) MapaVista.redibujar();
}

// =================== arranque ===================
if (!S.fecha) S.fecha = new Date().toISOString().slice(0, 10);
aplicarTema(); pintarAvion(); pintarPlan(); enlazarCampos(document);
setInterval(tick, 1000);
async function mantenerPantalla() { try { if (navigator.wakeLock) await navigator.wakeLock.request("screen"); } catch (_) {} }
document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && mantenerPantalla());
mantenerPantalla();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
window.addEventListener("load", () => { irA(S.seccion || "mapa"); tick(); });
