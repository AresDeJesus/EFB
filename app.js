"use strict";
// =================== estado guardado ===================
const S = Object.assign({
  avion: "C172R", ruta: Object.keys(RUTAS)[0], fecha: "", gs: 90, umbral: 20,
  carta: null, campos: {}, chips: {}, cks: {}, extras: {}, seccion: "mapa", pagina: {},
  t0: null, s0: 0, abierta: false, aterrizado: false, sim: 1, tramoGps: 0,
  crono: null, fase: "tierra", dia: false, orient: "norte", alt: 2500, hsal: "09:00", reglas: "VFR", viento: null, usarViento: true, vman: { on: false, dir: "", vel: "" },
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

// =================== ubicación ===================
// El iPad es solo Wi-Fi: con el internet compartido del celular igual recibe una ubicación (como en
// Google Maps), menos precisa y cada cierto tiempo. Se acepta hasta GPS_MAX_ACC y, entre lecturas,
// se sigue avanzando desde la última con el rumbo y la velocidad medidos (máx. GPS_RECIENTE).
const GPS_MAX_ACC = 3000, GPS_FRESCO = 15000, GPS_RECIENTE = 300000;
let gps = null, gpsVolo = false, gpsPrev = null;
function recibirFix(f) {          // f: {lat, lon, acc (m), kt|null, trk|null, t, cel?}
  const p = gpsPrev;
  if (p && f.t - p.t >= 10000) {   // velocidad y rumbo medidos entre lecturas separadas ≥10 s (si no, salen exagerados)
    const h = (f.t - p.t) / 3600000, d = dist(p, f), ruido = Math.max(f.acc, p.acc) / 1852, movio = d > ruido;
    if (f.kt == null) f.kt = movio ? Math.min(d / h, 200) : h * 3600 > 60 ? 0 : (gps && gps.kt) || 0;
    if (f.trk == null) f.trk = movio ? rumbo(p, f) : gps && gps.trk;
    if (movio || h * 3600 > 60) gpsPrev = f;
  } else if (p) { if (f.kt == null) f.kt = gps && gps.kt; if (f.trk == null) f.trk = gps && gps.trk; }
  else gpsPrev = f;
  if (f.kt == null) f.kt = 0;
  gps = f;
  if (gps.kt > 50) gpsVolo = true;
}
if ("geolocation" in navigator) {
  navigator.geolocation.watchPosition((p) => {
    const c = p.coords;
    if (c.accuracy > GPS_MAX_ACC || (window.celVivo && celVivo())) return;   // el GPS del celular (enlace.js) manda
    recibirFix({ lat: c.latitude, lon: c.longitude, acc: Math.round(c.accuracy), t: Date.now(),
                 kt: c.speed != null && c.speed >= 0 ? c.speed * 1.94384 : null,
                 trk: c.heading != null && !isNaN(c.heading) && c.speed > 0 ? c.heading : null });
  }, () => {}, { enableHighAccuracy: true, maximumAge: 0 });
}
const gpsVivo = () => gps && Date.now() - gps.t < GPS_FRESCO;
const gpsReciente = () => gps && Date.now() - gps.t < GPS_RECIENTE;
function avanzar(p, brg, nm) {    // punto a nm millas con rumbo brg
  const d = nm / R_NM, b = rad(brg), la = rad(p.lat), lo = rad(p.lon);
  const la2 = Math.asin(Math.sin(la) * Math.cos(d) + Math.cos(la) * Math.sin(d) * Math.cos(b));
  const lo2 = lo + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(la), Math.cos(d) - Math.sin(la) * Math.sin(la2));
  return { lat: deg(la2), lon: deg(lo2) };
}
// =================== viento (Open-Meteo, descargado antes del vuelo) ===================
const NIVELES = [{ k: "10m", nom: "superficie", max: 1500 }, { k: "925hPa", nom: "~2500 ft (925 hPa)", max: 3700 }, { k: "850hPa", nom: "~5000 ft (850 hPa)", max: 99999 }];
const nivel = () => NIVELES.find((n) => (+S.alt || 0) <= n.max);
function vientoEn(id, ms) {
  const v = S.viento && S.viento.puntos[id]; if (!v) return null;
  let i = -1, mejor = 3.5 * 3600000;          // hora más cercana (máx. ±3 h)
  v.time.forEach((t, j) => { const d = Math.abs(Date.parse(t + ":00Z") - ms); if (d < mejor) { mejor = d; i = j; } });
  if (i < 0) return null;
  const n = nivel().k, d = v["wind_direction_" + n][i], k = v["wind_speed_" + n][i];
  return d == null || k == null ? null : { dir: d, vel: k };
}
function vientoTramo(t, ms) {
  if (S.vman && S.vman.on && S.vman.vel !== "") return { dir: +S.vman.dir || 0, vel: +S.vman.vel || 0, fuente: "manual" };
  if (!S.usarViento) return null;
  const a = vientoEn(t.de.id, ms), b = vientoEn(t.a.id, ms); if (!a && !b) return null;
  const vec = (w) => w ? [w.vel * Math.sin(rad(w.dir)), w.vel * Math.cos(rad(w.dir))] : null;
  const va = vec(a) || vec(b), vb = vec(b) || vec(a), x = (va[0] + vb[0]) / 2, y = (va[1] + vb[1]) / 2;
  return { dir: (deg(Math.atan2(x, y)) + 360) % 360, vel: Math.hypot(x, y), fuente: "Open-Meteo" };
}
function triangulo(t, ms) {      // TAS + viento → rumbo y GS del tramo (rumbo verdadero)
  const w = vientoTramo(t, ms), tas = S.gs;
  if (!w || !w.vel) return { gs: tas, hdg: t.tc, wca: 0, w };
  const ang = rad(w.dir - t.tc), s = Math.max(-1, Math.min(1, w.vel * Math.sin(ang) / tas)), wca = deg(Math.asin(s));
  const gs = Math.max(20, tas * Math.cos(rad(wca)) - w.vel * Math.cos(ang));
  return { gs, hdg: (t.tc + wca + 360) % 360, wca, w };
}
function tramoEn(s) { const T = tramos(); return T.find((t) => s <= t.acc + 1e-9) || T[T.length - 1]; }
// NM recorridas desde (s0, t0) avanzando tramo a tramo con la GS de cada tramo
function recorrido() {
  if (!S.t0) return 0;
  const T = tramos(), total = T[T.length - 1].acc, ms = Date.now();
  let s = S.s0, h = (ms - S.t0) * S.sim / 3600000;
  while (h > 0 && s < total) {
    const t = tramoEn(s), gs = triangulo(t, ms).gs, falta = t.acc - s;
    if (gs * h >= falta) { h -= falta / gs; s = t.acc + 1e-6; } else { s += gs * h; h = 0; }
  }
  return Math.min(s, total);
}
function minutosHasta(s, sFin, ms) {   // tiempo (min) de s a sFin por la ruta
  let m = 0;
  for (const t of tramos()) {
    const ini = t.acc - t.d, a = Math.max(s, ini), b = Math.min(sFin, t.acc);
    if (b > a) m += (b - a) / triangulo(t, ms).gs * 60;
  }
  return m;
}

function estado() {
  const T = tramos(), total = T[T.length - 1].acc, dst = destino();
  if (gpsReciente()) {
    const edad = Date.now() - gps.t, mueve = gps.kt > 30;
    // entre lecturas: seguir avanzando desde la última con su rumbo y velocidad
    const pos = edad > GPS_FRESCO && mueve && gps.trk != null ? Object.assign(avanzar(gps, gps.trk, gps.kt * edad / 3600000), { trk: gps.trk }) : gps;
    if (edad > GPS_FRESCO && !mueve && S.fase === "vuelo") { /* sin velocidad medida: mejor la estimada */ }
    else {
      S.tramoGps = Math.min(S.tramoGps || 0, T.length - 1);
      // pasa al siguiente tramo al llegar cerca del punto, o al dejarlo atrás aunque vaya desviado (p. ej. sobre el mar)
      while (S.tramoGps < T.length - 1) {
        const t = T[S.tramoGps], dp = dist(pos, t.a);
        if (dp < 1.5 || (dp < 15 && Math.cos(rad(rumbo(t.a, pos) - t.tc)) > 0)) S.tramoGps++; else break;
      }
      const t = T[S.tramoGps], tc = rumbo(pos, t.a);
      let f = gps.cel ? "GPS CEL" : "GPS";
      if (gps.acc > 150) f += " ±" + (gps.acc >= 1000 ? (gps.acc / 1000).toFixed(1) + "km" : gps.acc + "m");
      if (edad > GPS_FRESCO) f += " " + Math.round(edad / 1000) + "s";
      return { pos, fuente: f, sig: t.a, dSig: dist(pos, t.a), tc, trk: pos.trk ?? tc, dDest: dist(pos, dst),
               gs: mueve ? gps.kt : S.gs, activo: true, hdg: null, viento: vientoTramo(t, Date.now()) };
    }
  }
  const s = Math.min(recorrido(), total), p = puntoEn(s), ms = Date.now(), tri = triangulo(p.tramo, ms);
  return { pos: p, fuente: S.t0 ? "ESTIMADA" : "EN TIERRA", sig: p.tramo.a, dSig: p.tramo.acc - s, tc: p.tramo.tc,
           trk: p.tramo.tc, hdg: tri.hdg, viento: tri.w, dDest: total - s, gs: tri.gs, activo: !!S.t0,
           eteSig: minutosHasta(s, p.tramo.acc, ms), eteDest: minutosHasta(s, total, ms) };
}

// =================== Simulador (MSFS) ===================
// La página del Simulador la sirve puente_sim.py en la PC (https://<IP>:8791, con su certificado instalado
// en el iPad). Aquí va dentro de un marco. Abierta desde la misma PC (localhost/http) usa la ruta local.
async function abrirSim(forzar) {
  const f = $("sim_marco"), aviso = $("sim_aviso"), est = $("sim_estado");
  if (f.getAttribute("src") && !forzar) return;
  const local = location.protocol === "http:" || location.hostname === "localhost";
  const ip = (S.simIP || "").trim();
  const base = local ? "" : `https://${ip}:8791/`;
  $("sim_ip").value = ip;
  document.querySelectorAll(".sim_ipt").forEach((x) => x.textContent = ip || "IP-de-la-PC");
  aviso.style.display = "block"; f.style.display = "none";
  if (!local && !ip) { est.textContent = "Escribe la IP de la PC (la muestra puente_sim.py al arrancar) y toca «Reintentar»."; return; }
  est.textContent = "Buscando la PC…";
  try {
    const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 4000);
    const r = await fetch(base + "api/estado", { signal: ctrl.signal, cache: "no-store" }); clearTimeout(t);
    if (!r.ok) throw new Error(r.status);
    f.src = base + "sim.html"; f.style.display = "block"; aviso.style.display = "none";
  } catch (_) {
    f.removeAttribute("src");
    est.textContent = "No encuentro la PC" + (ip && !local ? " en " + ip : "") + ". Revisa los pasos de abajo.";
  }
}
$("sim_reintentar").onclick = () => { S.simIP = $("sim_ip").value.trim(); guardar(); abrirSim(true); };

// =================== navegación entre secciones ===================
document.querySelectorAll("#lado button").forEach((b) => b.onclick = () => irA(b.dataset.s));
const DENTRO_DE_MAS = { plan: 1, pre: 1, herr: 1 };       // secciones que se abren desde «Más»
function irA(s, pagina) {
  if (!$("s_" + s)) s = "mapa";
  S.seccion = s; if (pagina) S.pagina[s] = pagina; guardar();
  const boton = DENTRO_DE_MAS[s] ? "mas" : s;
  document.querySelectorAll("#lado button").forEach((b) => b.classList.toggle("on", b.dataset.s === boton));
  document.querySelectorAll(".seccion").forEach((x) => x.classList.toggle("on", x.id === "s_" + s));
  if (window.pintarSeccion) pintarSeccion(s);
  if (s === "mapa" && (typeof MapaVista !== "undefined")) MapaVista.redibujar();
  if (s === "cartas") pintarCartas();
  if (s === "mas") pintarMas();
  document.body.classList.toggle("en-sim", s === "sim");   // en el Simulador no se ve la barra de vuelo real
  if (s === "sim") abrirSim();
  const sec = $("s_" + s); if (sec && !sec.classList.contains("paginas")) sec.scrollTop = 0;
}
document.addEventListener("click", (ev) => { if (ev.target.closest("[data-volver]")) irA("mas"); });

// =================== Más: lo que no hace falta en vuelo ===================
function pintarMas() {
  const pag = (sec) => (window.paginasDe ? paginasDe(sec) : []);
  const tile = (ic, tit, sub, accion) => `<button class="tile" data-acc="${accion}"><i>${ic}</i><b>${esc(tit)}</b><small>${esc(sub || "")}</small></button>`;
  const ICON = { pyb: "⚖", pyb2: "⚖", wx: "☁", nav: "🧭", vlim: "⚡", vlim2: "⚙", flujos: "🗣", perf: "🛫", perf2: "🛬", perf3: "📈", perf4: "📈",
                 nlim: "⚖", nperf: "🛫", nperf2: "📈", calc: "🧮", borrador: "✎", maniobras: "📐", minimos: "🔧", mas: "💡", inicio: "ℹ" };
  // v23: agrupado por para qué sirve (antes: 17 tarjetas en dos montones)
  const GRUPOS = [
    ["Preparar el vuelo", ["plan", "pyb", "pyb2", "wx"]],
    ["Performance", ["perf", "perf2", "perf3", "perf4"]],
    ["Datos del avión", ["vlim", "vlim2", "minimos", "flujos"]],
    ["Herramientas", ["nav", "calc", "borrador", "maniobras"]],
    ["Notas del 172N", ["nlim", "nperf", "nperf2"]],
    ["Otros", ["inicio"]],
  ];
  const OCULTAS = ["cartas", "mas"];     // Cartas tiene su botón abajo; "mas" era un índice que repetía todo
  const todas = {};
  todas.plan = tile("⇢", "Ruta, viento y altitud", "Plan del día, salida ATC y llegada esperada", "plan");
  pag("pre").forEach((p) => todas[p.id] = tile(ICON[p.id] || "•", p.corto || p.titulo, p.sub, "pre:" + p.id));
  pag("herr").filter((p) => !OCULTAS.includes(p.id)).forEach((p) => todas[p.id] = p.id === "inicio"
    ? tile("ℹ", "Portada y aviso", "Qué incluye este EFB", "herr:inicio")
    : tile(ICON[p.id] || "•", p.corto || p.titulo, p.sub, "herr:" + p.id));
  const usadas = new Set(GRUPOS.flatMap((g) => g[1]));
  const sueltas = Object.keys(todas).filter((k) => !usadas.has(k));   // páginas nuevas sin grupo: van a Herramientas
  const htmlGrupos = GRUPOS.map(([nom, ids], gi) => {
    const t = ids.filter((k) => todas[k]).map((k) => todas[k]).concat(nom === "Herramientas" ? sueltas.map((k) => todas[k]) : []);
    return t.length ? `<h2 class="grupo"${gi ? "" : ' style="margin-top:0"'}>${nom}</h2><div class="rejilla">${t.join("")}</div>` : "";
  }).join("");
  const sa = (() => { const t = document.createElement("div"); t.style.cssText = "position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)"; document.body.appendChild(t); const v = parseFloat(getComputedStyle(t).paddingTop) || 0; t.remove(); return v; })();
  const diag = `${innerWidth}×${innerHeight} · hora ${sa}px · pantalla ${screen.width}×${screen.height} · ×${window.devicePixelRatio} · ${navigator.standalone ? "app" : "Safari"}${document.documentElement.classList.contains("ios-corto") ? " · corto" : ""}`;
  $("mas_tiles").innerHTML = htmlGrupos + `<p class="nota" style="margin:14px 2px 0;text-align:right">EFB Vuelo · versión ${APP_VERSION}<br><small>${diag}</small></p>`;
  $("mas_tiles").querySelectorAll("[data-acc]").forEach((b) => b.onclick = () => {
    const [sec, pid] = b.dataset.acc.split(":"); irA(sec, pid);
  });
}
$("mas_avion").onclick = () => $("menu_avion").classList.add("on");
// ---------- espacio extra arriba: el iPad difumina lo que queda cerca de la hora en la app de inicio ----------
// Medido por el usuario en su iPad 10 (app de inicio): con 24 px la barra queda fuera del desenfoque.
const EXTRA_ARRIBA_INICIO = 24;
function aplicarExtraArriba() {
  if (S.extraArriba === undefined || S.extraArriba === null) {
    const instalada = navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
    S.extraArriba = instalada ? EXTRA_ARRIBA_INICIO : 0;    // en Safari no hace falta
  }
  const v = Math.max(0, Math.min(96, +S.extraArriba || 0));
  document.documentElement.style.setProperty("--extra-top", v + "px");
  if ($("aj_valor")) $("aj_valor").textContent = v + " px";
  if (typeof MapaVista !== "undefined") setTimeout(() => MapaVista.redibujar(), 50);
}
$("aj_bajar").onclick = () => { S.extraArriba = Math.min(96, (+S.extraArriba || 0) + 8); guardar(); aplicarExtraArriba(); };
$("aj_subir").onclick = () => { S.extraArriba = Math.max(0, (+S.extraArriba || 0) - 8); guardar(); aplicarExtraArriba(); };
aplicarExtraArriba();
// forzar la última versión de GitHub: borra la copia guardada de la app (NO borra cartas, checklists ni notas)
$("mas_actualizar").onclick = async () => {
  if (!navigator.onLine) return alert("Necesitas internet para actualizar.");
  if (!confirm("¿Bajar la última versión de la app? Tus cartas, checklists y notas se mantienen.")) return;
  try { for (const k of await caches.keys()) await caches.delete(k); } catch (_) {}
  try { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.unregister(); } catch (_) {}
  location.reload();
};
$("mas_tema").onclick = () => $("b_noche").onclick();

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
  if ((typeof MapaVista !== "undefined")) MapaVista.redibujar();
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
for (const k of ["ruta", "fecha", "gs", "umbral", "alt", "hsal", "reglas"]) {
  $(k).onchange = () => {
    S[k] = $(k).type === "number" ? +$(k).value : $(k).value;
    if (k === "ruta") { S.carta = null; S.abierta = false; S.aterrizado = false; }
    guardar(); pintarPlan();
  };
}
function horaSalida() {
  const d = new Date(`${S.fecha}T${S.hsal || "09:00"}:00`);
  return isNaN(d) ? Date.now() : d.getTime();
}
async function bajarViento() {
  const P = Object.entries(PUNTOS), b = $("b_viento");
  b.textContent = "Descargando…"; b.disabled = true;
  try {
    const u = "https://api.open-meteo.com/v1/forecast?latitude=" + P.map(([, p]) => p.lat.toFixed(4)).join(",") +
      "&longitude=" + P.map(([, p]) => p.lon.toFixed(4)).join(",") +
      "&hourly=wind_speed_10m,wind_direction_10m,wind_speed_925hPa,wind_direction_925hPa,wind_speed_850hPa,wind_direction_850hPa" +
      "&wind_speed_unit=kn&timezone=UTC&past_days=1&forecast_days=7";
    const r = await fetch(u); if (!r.ok) throw new Error("HTTP " + r.status);
    let j = await r.json(); if (!Array.isArray(j)) j = [j];
    S.viento = { bajado: Date.now(), puntos: {} };
    P.forEach(([id], i) => { S.viento.puntos[id] = j[i].hourly; });
    S.usarViento = true; guardar(); pintarPlan(); tick();
  } catch (e) { alert("No se pudo descargar el viento (¿hay internet?): " + e.message); }
  b.disabled = false; b.textContent = "Descargar / actualizar viento";
}
function pintarViento(ms) {
  const n = nivel(), v = S.viento;
  $("v_estado").innerHTML = v ? `Pronóstico Open-Meteo descargado ${new Date(v.bajado).toLocaleString().slice(0, 17)} · nivel <b>${n.nom}</b> · hora del plan ${new Date(ms).toTimeString().slice(0, 5)}`
    : `Sin viento descargado: los tiempos usan la velocidad plan sin viento.`;
  $("v_tabla").innerHTML = v ? "<tr><th>Punto</th><th>Superficie</th><th>~2500 ft</th><th>~5000 ft</th></tr>" + ruta().map((p) => {
    const keep = S.alt; const f = (alt) => { S.alt = alt; const w = vientoEn(p.id, ms); S.alt = keep; return w ? `${String(Math.round(w.dir)).padStart(3, "0")}/${Math.round(w.vel)}` : "—"; };
    return `<tr><td>${p.id}</td><td>${f(0)}</td><td>${f(2500)}</td><td>${f(5000)}</td></tr>`; }).join("") : "";
  $("v_usar").checked = !!S.usarViento; $("vm_on").checked = !!(S.vman && S.vman.on);
  $("vm_dir").value = S.vman ? S.vman.dir : ""; $("vm_vel").value = S.vman ? S.vman.vel : "";
}
// ---------- altitud según el rumbo (tabla semicircular del piloto: VFR = +500) ----------
function altitudesValidas(tc, reglas) {
  const impar = tc < 180, base = reglas === "IFR" ? 0 : 500, out = [];
  for (let mil = impar ? 1 : 2; mil <= 19; mil += 2) { const a = mil * 1000 + base; if (reglas === "VFR" && a < 3500) continue; out.push(a); }
  return out;
}
function revisarAltitud() {
  const alt = +S.alt || 0, reg = S.reglas || "VFR", avisos = [];
  for (const t of tramos()) {
    const ok = altitudesValidas(t.tc, reg), tcm = Math.round(t.tc), lado = t.tc < 180 ? "0°–179° (impares)" : "180°–359° (pares)";
    const cerca = Math.min(Math.abs(t.tc - 180), t.tc, 360 - t.tc) < 10;
    if (reg === "VFR" && alt < 3500) avisos.push({ nivel: "info", t: `${t.de.id}→${t.a.id} TC ${tcm}°: la tabla VFR empieza en 3500 ft; a ${alt} ft vuela la altitud que asigne ATC.` });
    else if (!ok.includes(alt)) avisos.push({ nivel: "rojo", t: `ALTITUD ERRÓNEA ${t.de.id}→${t.a.id}: rumbo ${tcm}° (${lado}) → ${reg} ${ok.slice(0, 3).join(", ")} ft…` });
    if (cerca) avisos.push({ nivel: "ambar", t: `${t.de.id}→${t.a.id}: rumbo ${tcm}° cerca del límite 0°/180°. La tabla se aplica con el rumbo magnético: verifica con la variación de tu carta.` });
  }
  const atc = +(S.campos.atc_alt || 0);
  if (atc && atc !== alt) avisos.push({ nivel: "ambar", t: `ATC autorizó ${atc} ft y el plan dice ${alt} ft: vuela lo autorizado por ATC.` });
  return avisos;
}
function pintarAltitud() {
  const a = revisarAltitud();
  $("alt_avisos").innerHTML = a.length ? a.map((x) => `<div class="aviso ${x.nivel === "rojo" ? "rojo" : x.nivel === "info" ? "info" : ""}">${esc(x.t)}</div>`).join("")
    : `<div class="aviso info" style="border-color:var(--verde)">Altitud ${S.alt} ft correcta para los rumbos de la ruta (${S.reglas || "VFR"}).</div>`;
  // la ruta está dentro de «Más»: el aviso rojo de altitud se marca ahí
  document.querySelector('#lado button[data-s="mas"]').classList.toggle("alerta", a.some((x) => x.nivel === "rojo"));
  S._altMal = a.some((x) => x.nivel === "rojo");
}
function pintarPlan() {
  for (const k of ["ruta", "fecha", "gs", "umbral", "alt", "hsal", "reglas"]) $(k).value = S[k];
  const T = tramos();
  const msSal = horaSalida(), tot = T[T.length - 1].acc, mTot = minutosHasta(0, tot, msSal), z = (x) => String(Math.round(x)).padStart(3, "0");
  $("b_ruta").textContent = RUTAS[S.ruta].join(" → ") + `  ·  ${tot.toFixed(0)} NM  ·  ${mmss(mTot)}`;
  $("tramos").innerHTML = "<tr><th>Tramo</th><th>TC</th><th>Viento</th><th>HDG</th><th>GS</th><th>NM</th><th>Tiempo</th></tr>" +
    T.map((t) => { const r = triangulo(t, msSal);
      return `<tr><td>${t.de.id} → ${t.a.id}</td><td>${z(t.tc)}°</td><td>${r.w ? z(r.w.dir) + "/" + Math.round(r.w.vel) : "—"}</td><td>${z(r.hdg)}°</td>
        <td><b>${Math.round(r.gs)}</b></td><td>${t.d.toFixed(0)}</td><td>${mmss(t.d / r.gs * 60)}</td></tr>`; }).join("") +
    `<tr><th>Total</th><th></th><th></th><th></th><th></th><th>${tot.toFixed(0)}</th><th>${mmss(mTot)}</th></tr>`;
  pintarViento(msSal);
  pintarAltitud();
  $("fuentes").innerHTML = ruta().map((p) => `<b>${p.id}</b> ${p.nombre}: ${p.fuente}`).join("<br>") +
    `<br>Velocidad plan (TAS) de tus notas: C152 80 kt · C172 90 kt. GS y HDG con el viento del tramo; sin ascenso. TC/HDG = verdaderos (sin variación magnética).`;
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
  if (k === "atc_alt") pintarAltitud();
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
// v23: primero los aeródromos de la ruta de hoy; en cada uno, las guardadas (un toque abre) y luego las que faltan
function pintarCartas() {
  if (!$("cartas_lista")) return;
  let enRuta = []; try { enRuta = RUTAS[S.ruta].filter((k) => CARTAS[k]); } catch (_) {}
  const otros = Object.keys(CARTAS).filter((k) => !enRuta.includes(k));
  const bloque = (ap) => {
    const l = CARTAS[ap], si = l.filter((c) => guardadas.has(c[0])), no = l.filter((c) => !guardadas.has(c[0]));
    const fila = (c, ok) => `<div class="cfila ${ok ? "ok" : ""}">
        ${ok ? `<button class="cnom" onclick="mostrar('${c[0]}','${esc(nombreCarta(c[0]))}',true)">${esc(c[1])}</button>` : `<span class="cnom">${esc(c[1])}</span>`}
        <span class="tag" style="background:var(${ok ? "--verde" : "--sub"})">${ok ? "GUARDADA" : "FALTA"}</span>
        <span class="cacc">${ok ? `<button class="chip" onclick="elegir('${c[0]}')">Cambiar</button><button class="chip" onclick="quitar('${c[0]}')">Quitar</button>`
                              : `<button class="chip" onclick="elegir('${c[0]}')">Elegir foto</button>`}</span></div>`;
    return `<div class="card cbloque"><h2>${ap} · ${esc(PUNTOS[ap]?.nombre || "")} <small>${si.length}/${l.length}</small></h2>
      ${si.map((c) => fila(c, true)).join("")}${no.map((c) => fila(c, false)).join("")}
      <button class="cotra" onclick="otraCarta('${ap}')">+ Otra carta de ${ap}</button></div>`;
  };
  $("cartas_lista").innerHTML =
    (enRuta.length ? `<h2 class="grupo" style="margin-top:4px">En tu ruta de hoy</h2>${enRuta.map(bloque).join("")}` : "") +
    (otros.length ? `<h2 class="grupo">Otros aeródromos</h2>${otros.map(bloque).join("")}` : "");
}
let urlActual = null;
// modo: "salida" (10-9 de origen) · "llegada" (aproximación) · "tierra" (10-9 de destino) · "ver"
let ovCarta = null, ovModo = null, calibrando = null;
async function mostrar(f, titulo, modo) {
  if (!f) return;
  if (modo === true) modo = "ver"; if (modo === false) modo = "llegada";
  let blob = null; try { blob = await bdOp("readonly", (s) => s.get(f)); } catch (_) {}
  if (urlActual) { URL.revokeObjectURL(urlActual); urlActual = null; }
  const img = $("ov_img");
  img.onerror = () => { img.removeAttribute("src"); $("ov_tit").textContent = titulo + " · FALTA CARGAR ESTA CARTA (menú Cartas)"; };
  if (blob) { urlActual = URL.createObjectURL(blob); img.src = urlActual; } else img.src = "cartas/" + f;
  ovCarta = f; ovModo = modo; calibrando = null;
  $("ov_tit").textContent = titulo;
  $("b_desp").style.display = modo === "salida" && !S.t0 ? "" : "none";
  $("b_tierra").style.display = modo === "llegada" ? "" : "none";
  $("b_calib").style.display = "none";   // calibración solo útil con GPS (el usuario prefiere modo manual)
  $("overlay").classList.add("on"); avionEnCarta();
  if (img.complete && img.naturalWidth) requestAnimationFrame(ajustarCarta);
}
function cerrarCarta() { $("overlay").classList.remove("on"); ovCarta = null; calibrando = null; }

// ---------- visor: la carta entera en la pantalla; zoom con dos dedos, doble toque o botones ----------
const VZ = { esc: 1, x: 0, y: 0, w: 0, h: 0 };
function ajustarCarta() {
  const img = $("ov_img"), v = $("ov_vista"); if (!img.naturalWidth || !v.clientWidth) return;
  const W = v.clientWidth, H = v.clientHeight, k = Math.min(W / img.naturalWidth, H / img.naturalHeight);
  VZ.w = img.naturalWidth * k; VZ.h = img.naturalHeight * k; VZ.esc = 1;
  $("ov_marco").style.width = VZ.w + "px"; $("ov_marco").style.height = VZ.h + "px"; aplicarVZ();
}
function aplicarVZ() {
  const v = $("ov_vista"), W = v.clientWidth, H = v.clientHeight, w = VZ.w * VZ.esc, h = VZ.h * VZ.esc;
  VZ.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, VZ.x));    // sin salirse: centrada o pegada al borde
  VZ.y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, VZ.y));
  // tamaño real (no scale()): Safari dibuja la carta a la resolución de la pantalla y no se ve borrosa al acercar
  const m = $("ov_marco"); m.style.width = w + "px"; m.style.height = h + "px";
  m.style.transform = `translate(${VZ.x}px,${VZ.y}px)`;
  $("ov_ajustar").style.visibility = VZ.esc > 1.01 ? "visible" : "hidden";
}
function zoomVZ(f, px, py) {
  const v = $("ov_vista"); if (px == null) { px = v.clientWidth / 2; py = v.clientHeight / 2; }
  const n = Math.min(6, Math.max(1, VZ.esc * f)), r = n / VZ.esc;
  VZ.x = px - (px - VZ.x) * r; VZ.y = py - (py - VZ.y) * r; VZ.esc = n; aplicarVZ();
}
$("ov_img").addEventListener("load", () => requestAnimationFrame(ajustarCarta));
window.addEventListener("resize", () => { if ($("overlay").classList.contains("on")) setTimeout(ajustarCarta, 60); });
$("ov_mas").onclick = () => zoomVZ(1.5); $("ov_menos").onclick = () => zoomVZ(1 / 1.5); $("ov_ajustar").onclick = ajustarCarta;
(function gestosCarta() {
  const v = $("ov_vista"), tq = new Map(); let d0 = 0, e0 = 1, ultToque = 0;
  const loc = (ev) => { const r = v.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  v.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest("button")) return;
    v.setPointerCapture(ev.pointerId); tq.set(ev.pointerId, loc(ev));
    if (tq.size === 2) { const [a, b] = [...tq.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); e0 = VZ.esc; }
    if (tq.size === 1) {               // doble toque: acercar ahí / volver a ver entera
      const t = Date.now(), [x, y] = loc(ev);
      if (t - ultToque < 320) { VZ.esc > 1.05 ? ajustarCarta() : zoomVZ(2.5, x, y); ultToque = 0; } else ultToque = t;
    }
  });
  v.addEventListener("pointermove", (ev) => {
    if (!tq.has(ev.pointerId)) return;
    const prev = tq.get(ev.pointerId), now = loc(ev); tq.set(ev.pointerId, now);
    if (tq.size === 2) {
      const [a, b] = [...tq.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d0) zoomVZ(e0 * d / d0 / VZ.esc, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    } else { VZ.x += now[0] - prev[0]; VZ.y += now[1] - prev[1]; aplicarVZ(); }
  });
  const fin = (ev) => { tq.delete(ev.pointerId); if (tq.size < 2) d0 = 0; };
  v.addEventListener("pointerup", fin); v.addEventListener("pointercancel", fin);
})();
$("ov_cerrar").onclick = cerrarCarta;
$("b_tierra").onclick = () => ponerFase("tierra");
$("b_desp").onclick = () => ponerFase("vuelo");
// ---------- fase manual: EN TIERRA / EN VUELO ----------
function ponerFase(f) {
  if (f === "vuelo") {
    S.fase = "vuelo"; cerrarCarta();
    if (!S.t0) despegue(1); else if (S.aterrizado) { S.aterrizado = false; }
  } else {
    S.fase = "tierra";
    if (S.t0) cartaTierra(false);      // ya volando → llegaste: 10-9 del destino
    else cartaSalida(false);           // todavía no sale → 10-9 del origen
  }
  guardar(); pintarFase();
}
function pintarFase() {
  const b = $("b_fase"), v = S.fase === "vuelo";
  b.textContent = v ? "✈ EN VUELO" : "▣ EN TIERRA"; b.classList.toggle("vuelo", v);
}
$("b_fase").onclick = () => {
  const a = S.fase === "vuelo" ? "tierra" : "vuelo";
  if (confirm(a === "vuelo" ? "¿Pasar a EN VUELO? Se quita la carta de tierra y empieza el vuelo." : "¿Pasar a EN TIERRA? Se abre la carta del aeropuerto.")) ponerFase(a);
};
function cartaAeropuerto(id) { const f = (CARTAS[id] || []).find((c) => /aeropuerto/.test(c[0])); return f && f[0]; }
function cartaSalida(auto) {
  const o = ruta()[0], f = cartaAeropuerto(o.id); S.salidaVista = true; guardar();
  mostrar(f, "EN TIERRA · " + nombreCarta(f), "salida");
}

// ---------- avión sobre la carta 10-9 (calibrada con 2 cruces de la cuadrícula) ----------
S.calib = S.calib || {};
function leerCoord(txt) {      // "06 47.2" / "06-47" / "6 47,5" → grados (S y W negativos)
  const n = String(txt || "").replace(",", ".").match(/(\d+(?:\.\d+)?)/g); if (!n) return null;
  const g = +n[0] + (n[1] ? +n[1] / 60 : 0); return isNaN(g) ? null : -g;
}
$("b_calib").onclick = () => {
  calibrando = [];
  $("ov_msg").textContent = "1/2 · Toca un cruce de la cuadrícula de la carta (arriba a la izquierda, por ejemplo 06-47 con 79-50).";
};
$("ov_img").addEventListener("click", (ev) => {
  if (!calibrando) return;
  const r = $("ov_img").getBoundingClientRect(), fx = (ev.clientX - r.left) / r.width, fy = (ev.clientY - r.top) / r.height;
  const lat = leerCoord(prompt("Latitud SUR de ese cruce (grados minutos), ej.: 06 47")), lon = leerCoord(prompt("Longitud OESTE de ese cruce, ej.: 079 50"));
  if (lat === null || lon === null) { $("ov_msg").textContent = "Dato no válido. Toca «Ubicar avión» para empezar otra vez."; calibrando = null; return; }
  calibrando.push({ fx, fy, lat, lon });
  if (calibrando.length === 1) { $("ov_msg").textContent = "2/2 · Ahora toca otro cruce lejos del primero (abajo a la derecha, por ejemplo 06-48 con 79-49)."; return; }
  const [a, b] = calibrando;
  if (Math.abs(a.lat - b.lat) < 1e-4 || Math.abs(a.lon - b.lon) < 1e-4) { $("ov_msg").textContent = "Los dos cruces deben tener latitud y longitud distintas. Otra vez: «Ubicar avión»."; calibrando = null; return; }
  S.calib[ovCarta] = [a, b]; guardar(); calibrando = null;
  $("ov_msg").textContent = "Carta calibrada. El avión aparecerá aquí cuando haya GPS."; avionEnCarta();
});
function avionEnCarta() {
  const av = $("ov_avion"), c = ovCarta && S.calib[ovCarta];
  if (!c || !gpsVivo()) { av.style.display = "none";
    if (!calibrando) $("ov_msg").textContent = ""; return; }
  const [a, b] = c, fx = a.fx + (gps.lon - a.lon) / (b.lon - a.lon) * (b.fx - a.fx), fy = a.fy + (gps.lat - a.lat) / (b.lat - a.lat) * (b.fy - a.fy);
  const dentro = fx > -0.05 && fx < 1.05 && fy > -0.05 && fy < 1.05;
  av.style.display = dentro ? "block" : "none";
  av.style.left = (fx * 100) + "%"; av.style.top = (fy * 100) + "%";
  av.style.transform = `translate(-50%,-50%) rotate(${gps.trk || 0}deg)`;
  $("ov_msg").textContent = dentro ? `GPS · ${Math.round(gps.kt)} kt` : "GPS: fuera de esta carta";
}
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
  pintarCartas();   // la ruta pudo cambiar: reordena la lista de Cartas
}
function abrirCarta(auto) {
  if (S.aterrizado) return cartaTierra(false);
  mostrar(S.carta, (auto ? "CERCA DE DESTINO · " : "") + nombreCarta(S.carta), false);
}
function cartaTierra(auto) {
  const d = destino(), f = (CARTAS[d.id] || []).find((c) => /aeropuerto/.test(c[0]));
  S.aterrizado = true; guardar();
  mostrar(f && f[0], (auto ? "ATERRIZAJE DETECTADO (GPS) · " : "EN TIERRA · ") + nombreCarta(f && f[0]), "tierra");
}
$("b_verllegada").onclick = () => abrirCarta(false);
// En vuelo: abrir la carta de llegada antes del umbral → ya no se vuelve a abrir sola
function cartaYa() { if (S.t0 && !S.abierta) { S.abierta = true; guardar(); } abrirCarta(false); }
function terminar() { if (confirm("¿Terminar el vuelo?")) { S.t0 = null; S.sim = 1; S.abierta = false; S.aterrizado = false; S.salidaVista = false; S.tramoGps = 0; S.fase = "tierra"; guardar(); pintarFase(); tick(); } }

// =================== barra inferior del mapa: solo lo que sirve en cada momento ===================
let drClave = "";
function pintarDR(e) {
  e = e || ultimo || estado();
  const T = tramos(), conGps = /^GPS/.test(e.fuente) && gpsVivo(), volando = !!S.t0;
  // con posición estimada: «Sobre X» solo de los puntos que faltan
  let sig = 0; if (volando && !conGps) { const s = recorrido(); sig = T.findIndex((t) => s < t.acc - 0.5) + 1; if (sig <= 0) sig = T.length; }
  const clave = [volando, conGps, sig, S.fase, S.aterrizado, ruta().map((p) => p.id).join()].join("|");
  if (clave === drClave) return; drClave = clave;
  const b = (cls, acc, txt) => `<button class="btn ${cls}" data-dr="${acc}">${txt}</button>`;
  let h = "";
  if (!volando) {
    h = b("verde grande", "vuelo", "✈ EN VUELO · despegue") + b("", "salida", "Carta de tierra " + ruta()[0].id) + b("gris", "llegada", "Carta llegada " + destino().id);   // v23: resalta la carta que toca
  } else {
    if (!conGps) h += ruta().map((p, i) => i >= sig && i < ruta().length ? b("gris", "sobre:" + i, "Sobre " + p.id) : "").join("") + b("gris", "gs:-5", "Vel −5") + b("gris", "gs:5", "Vel +5");
    h += S.fase === "vuelo" ? b("", "llegada", "Carta llegada " + destino().id) : b("", "tierrad", "Carta de tierra " + destino().id);
    h += S.fase === "vuelo" ? b("gris", "tierra", "▣ EN TIERRA") : b("gris", "vuelo", "✈ EN VUELO");
    h += b("gris", "fin", "Terminar");
    if (!conGps) h += `<p class="info">Sin ubicación: posición estimada. Toca «Sobre …» al pasar cada punto para corregirla.</p>`;
  }
  $("dr").innerHTML = h;
}
$("dr").onclick = (ev) => {
  const btn = ev.target.closest("[data-dr]"); if (!btn) return;
  const [a, v] = btn.dataset.dr.split(":");
  if (a === "vuelo") ponerFase("vuelo"); else if (a === "tierra") ponerFase("tierra");
  else if (a === "salida") cartaSalida(false); else if (a === "llegada") cartaYa(); else if (a === "tierrad") cartaTierra(false);
  else if (a === "sobre") sobre(+v); else if (a === "gs") ajGS(+v); else if (a === "fin") terminar();
  drClave = ""; tick();
};
function despegue(sim) {
  S.fase = "vuelo"; if (typeof pintarFase === "function") setTimeout(pintarFase, 0);
  S.t0 = Date.now(); S.s0 = 0; S.sim = sim; S.abierta = false; S.aterrizado = false; S.tramoGps = 0;
  if (!S.crono) S.crono = Date.now();
  guardar(); irA("mapa"); tick();
}
function sobre(i) { const T = tramos(); S.s0 = i === 0 ? 0 : T[i - 1].acc; S.t0 = Date.now(); S.tramoGps = Math.min(i, T.length - 1); guardar(); tick(); }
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
  $("f_ete").textContent = mmss(e.eteSig ?? min(e.dSig));
  $("f_dest").textContent = e.dDest.toFixed(0);
  $("f_eta").textContent = e.activo ? new Date(Date.now() + (e.eteDest ?? min(e.dDest)) * 60000 / S.sim).toTimeString().slice(0, 5) : "—";
  $("f_gs").textContent = Math.round(e.gs);
  $("f_hdg").textContent = e.hdg == null ? "—" : String(Math.round(e.hdg)).padStart(3, "0");
  $("f_viento").textContent = e.viento ? `${String(Math.round(e.viento.dir)).padStart(3, "0")}/${Math.round(e.viento.vel)}` : "—";
  const ft = $("f_fuente");
  ft.textContent = e.fuente + (S.sim > 1 ? " ×" + S.sim : "");
  ft.style.background = /^GPS/.test(e.fuente) ? "var(--verde)" : e.fuente === "ESTIMADA" ? "var(--ambar)" : "var(--sub)";
  pintarDR(e);

  if (e.activo && S.fase === "vuelo" && !S.abierta && !S.aterrizado && e.dDest <= S.umbral) { S.abierta = true; guardar(); abrirCarta(true); avisar(); }
  // la carta de tierra NO se abre sola: el piloto usa el botón EN TIERRA / EN VUELO
  if ($("overlay").classList.contains("on")) avionEnCarta();
  if (S.seccion === "mapa" && (typeof MapaVista !== "undefined")) MapaVista.redibujar();
}

// =================== controles de viento ===================
$("b_viento").onclick = bajarViento;
$("v_usar").onchange = () => { S.usarViento = $("v_usar").checked; guardar(); pintarPlan(); tick(); };
for (const k of ["vm_on", "vm_dir", "vm_vel"]) $(k).oninput = $(k).onchange = () => {
  S.vman = { on: $("vm_on").checked, dir: $("vm_dir").value, vel: $("vm_vel").value }; guardar(); pintarPlan(); tick(); };
$("b_windy").onclick = () => { const d = destino(), o = ruta()[0]; window.open(`https://www.windy.com/?${((o.lat + d.lat) / 2).toFixed(2)},${((o.lon + d.lon) / 2).toFixed(2)},8`, "_blank"); };

// =================== arranque ===================
if (!S.fecha) S.fecha = new Date().toISOString().slice(0, 10);
aplicarTema(); pintarAvion(); pintarPlan(); enlazarCampos(document); pintarFase();
setInterval(tick, 1000);
async function mantenerPantalla() { try { if (navigator.wakeLock) await navigator.wakeLock.request("screen"); } catch (_) {} }
document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && mantenerPantalla());
mantenerPantalla();
// versión visible en «Más» (para saber si el iPad ya tiene la última). Subirla junto con VERSION de sw.js.
const APP_VERSION = "v24";
// ---------- alto real de la pantalla en la app instalada (icono de inicio) ----------
// iOS con barra de estado translúcida calcula la ventana 24 px más corta que la pantalla y deja
// una franja vacía abajo. En la app instalada se usa el alto físico de la pantalla.
function altoPantalla() {
  const instalada = navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const h = window.innerHeight;
  // iPad (app instalada, barra translúcida): iOS deja la página 24 px más corta que la pantalla y esa franja
  // de abajo no se dibuja (allí va la barrita de inicio). No se puede ocupar; lo que sí se evita es sumar
  // además el margen de la barrita de inicio: con la franja ya separada, la barra de botones va pegada abajo.
  let corto = false;
  if (instalada && screen.width && screen.height) {
    const vertical = matchMedia("(orientation: portrait)").matches;
    const fisico = vertical ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
    corto = fisico - h >= 16 && fisico - h <= 60;
  }
  document.documentElement.classList.toggle("ios-corto", corto);
  for (const id of ["app", "overlay"]) { const el = $(id); if (el) { el.style.bottom = "auto"; el.style.height = h + "px"; } }
  document.documentElement.style.setProperty("--alto", h + "px");
}
altoPantalla();
window.addEventListener("resize", altoPantalla);
window.addEventListener("orientationchange", () => setTimeout(altoPantalla, 300));
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").then((r) => r.update()).catch(() => {});
  // cuando GitHub tiene una versión nueva, el iPad la instala y se recarga solo una vez (no hace falta cerrar la app)
  let recargado = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!recargado && !S.t0) { recargado = true; location.reload(); } });
}
window.addEventListener("load", () => { irA(S.seccion || "mapa"); tick(); });
