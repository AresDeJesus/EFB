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
// Puntos: los de tus cartas (datos.js) + los que agregas tú (S.misPuntos, con coordenadas de la AIP)
const punto = (id) => PUNTOS[id] || (S.misPuntos || {})[id];
function rutaIds() {
  const p = (S.planIds || []).filter(punto);
  if (p.length >= 2) return p;
  return (RUTAS[S.ruta] || Object.values(RUTAS)[0]).filter(punto);
}
const ruta = () => rutaIds().map((k) => Object.assign({ id: k }, punto(k)));
const destino = () => { const r = ruta(); return r[r.length - 1]; };
// Variación magnética de tus cartas 10-9 (W negativa). Para un punto sin carta: la del aeródromo más cercano.
function varEn(p) {
  if (p.var != null) return p.var;
  let v = 0, d = Infinity;
  for (const q of Object.values(PUNTOS)) if (q.var != null) { const x = dist(p, q); if (x < d) { d = x; v = q.var; } }
  return v;
}
const aMag = (verd, v) => (verd - v + 360) % 360;      // MC = TC + W (var W negativa)
function tramos() {
  const r = ruta(), out = []; let acc = 0;
  for (let i = 1; i < r.length; i++) {
    const d = dist(r[i - 1], r[i]); acc += d;
    const tc = rumbo(r[i - 1], r[i]), v = (varEn(r[i - 1]) + varEn(r[i])) / 2;
    out.push({ i: i - 1, de: r[i - 1], a: r[i], d, tc, var: v, mc: aMag(tc, v), acc });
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
let gps = null, gpsVolo = false, gpsPrev = null, gsHist = [];
const GS_VENTANA = 45000;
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
  // GS promedio de los últimos 45 s: en un viraje o en el ascenso la GS cambia un rato y la ETA no debe saltar
  gsHist.push({ t: f.t, kt: f.kt }); while (gsHist.length && f.t - gsHist[0].t > GS_VENTANA) gsHist.shift();
  f.ktProm = gsHist.reduce((a, h) => a + h.kt, 0) / gsHist.length;
  gps = f;
  if (gps.kt > 50) gpsVolo = true;
}
// gpsErr: null | "permiso" (iOS/el navegador la negó) | "sin" (sin señal o se cortó). En iOS, si la lectura falla una vez
// el seguimiento puede quedar muerto: se reinicia a los 5 s, al volver a la app y cada minuto si no llega nada.
let gpsErr = null, gpsWatch = null, gpsReintento = null;
function iniciarGps() {
  if (!("geolocation" in navigator)) { gpsErr = "sin"; return; }
  if (gpsWatch != null) navigator.geolocation.clearWatch(gpsWatch);
  gpsWatch = navigator.geolocation.watchPosition((p) => {
    gpsErr = null;
    const c = p.coords;
    if (c.accuracy > GPS_MAX_ACC || (window.celVivo && celVivo())) return;   // el GPS del celular (enlace.js) manda
    recibirFix({ lat: c.latitude, lon: c.longitude, acc: Math.round(c.accuracy), t: Date.now(),
                 kt: c.speed != null && c.speed >= 0 ? c.speed * 1.94384 : null,
                 trk: c.heading != null && !isNaN(c.heading) && c.speed > 0 ? c.heading : null });
  }, (e) => {
    gpsErr = e.code === 1 ? "permiso" : "sin";
    clearTimeout(gpsReintento); gpsReintento = setTimeout(iniciarGps, e.code === 1 ? 30000 : 5000);
  }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
}
iniciarGps();
document.addEventListener("visibilitychange", () => { if (!document.hidden && !gpsReciente()) iniciarGps(); });
setInterval(() => { if (!document.hidden && !gpsReciente()) iniciarGps(); }, 60000);
function ayudaGps() {
  alert(gpsErr === "permiso"
    ? "La app no tiene permiso de ubicación.\n\niPhone/iPad: Ajustes → Privacidad y seguridad → Localización → activada, y en «Sitios web de Safari» elige «Mientras se usa la app» con «Ubicación exacta» activada.\nLuego en Ajustes → Apps → Safari → Ubicación: «Preguntar» o «Permitir».\n\nCierra la app del todo y ábrela: acepta el permiso cuando lo pida."
    : "Todavía no llega la ubicación. Sal a un lugar abierto o espera unos segundos; la app la vuelve a pedir sola.");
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
// Niveles de presión hasta ~10 000 ft. Con la altura geopotencial de cada nivel se interpola a la altitud exacta.
const HPA = [1000, 975, 950, 925, 900, 850, 800, 700, 600];
const H_STD = { 1000: 360, 975: 1050, 950: 1770, 925: 2500, 900: 3240, 850: 4780, 800: 6400, 700: 9880, 600: 13800 };  // ft, atmósfera estándar
const M_FT = 3.28084;
function horaIdx(v, ms) {          // hora más cercana del pronóstico (máx. ±3,5 h)
  let i = -1, mejor = 3.5 * 3600000;
  v.time.forEach((t, j) => { const d = Math.abs(Date.parse(t + ":00Z") - ms); if (d < mejor) { mejor = d; i = j; } });
  return i;
}
function vientoEn(id, ms, altFt = +S.alt || 0) {   // viento (y temperatura) interpolado a altFt sobre el nivel del mar
  const v = S.viento && S.viento.puntos[id]; if (!v) return null;
  const i = horaIdx(v, ms); if (i < 0) return null;
  const elev = (v._elev || 0) * M_FT, capas = [];
  const sumar = (h, dir, vel, tmp) => { if (dir != null && vel != null) capas.push({ h, x: vel * Math.sin(rad(dir)), y: vel * Math.cos(rad(dir)), t: tmp }); };
  if (v.wind_speed_10m) sumar(elev + 33, v.wind_direction_10m[i], v.wind_speed_10m[i], v.temperature_2m ? v.temperature_2m[i] : null);
  for (const p of HPA) {
    const k = p + "hPa"; if (!v["wind_speed_" + k]) continue;
    const gh = v["geopotential_height_" + k], h = gh && gh[i] != null ? gh[i] * M_FT : H_STD[p];
    if (h < elev + 100) continue;                  // nivel bajo el terreno: valor extrapolado, no sirve
    sumar(h, v["wind_direction_" + k][i], v["wind_speed_" + k][i], v["temperature_" + k] ? v["temperature_" + k][i] : null);
  }
  if (!capas.length) return null;
  capas.sort((a, b) => a.h - b.h);
  let a = capas[0], b = capas[capas.length - 1];
  for (let j = 0; j < capas.length - 1; j++) if (altFt >= capas[j].h && altFt <= capas[j + 1].h) { a = capas[j]; b = capas[j + 1]; }
  const f = b.h > a.h ? Math.max(0, Math.min(1, (altFt - a.h) / (b.h - a.h))) : 0;
  const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
  const t = a.t != null && b.t != null ? a.t + (b.t - a.t) * f : null;
  return { dir: (deg(Math.atan2(x, y)) + 360) % 360, vel: Math.hypot(x, y), temp: t, fuera: altFt > capas[capas.length - 1].h + 500 };
}
const isaDev = (w, altFt) => w && w.temp != null ? Math.round(w.temp - (15 - 1.98 * altFt / 1000)) : null;
function vientoTramo(t, ms, altFt) {
  if (S.vman && S.vman.on && S.vman.vel !== "") return { dir: +S.vman.dir || 0, vel: +S.vman.vel || 0, fuente: "manual" };
  if (!S.usarViento) return null;
  const a = vientoEn(t.de.id, ms, altFt), b = vientoEn(t.a.id, ms, altFt); if (!a && !b) return null;
  const vec = (w) => w ? [w.vel * Math.sin(rad(w.dir)), w.vel * Math.cos(rad(w.dir))] : null;
  const va = vec(a) || vec(b), vb = vec(b) || vec(a), x = (va[0] + vb[0]) / 2, y = (va[1] + vb[1]) / 2;
  return { dir: (deg(Math.atan2(x, y)) + 360) % 360, vel: Math.hypot(x, y), fuente: "Open-Meteo" };
}
function triangulo(t, ms, altFt) {      // TAS + viento → rumbo y GS del tramo (rumbo verdadero)
  const w = vientoTramo(t, ms, altFt), tas = S.gs;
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

// iPad (también el que se presenta como Mac): el iPad Wi-Fi no tiene GPS; su ubicación sale de las redes Wi-Fi cercanas
const ES_IPAD = /iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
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
      // celular (tiene GPS): «GPS ±8 m»; con mala señal (>50 m) «GPS débil». iPad Wi-Fi (sin GPS): «UBICACIÓN WI-FI ±1.2 km»
      const acc = gps.acc != null ? (gps.acc >= 1000 ? (gps.acc / 1000).toFixed(1) + " km" : Math.round(gps.acc) + " m") : "?";
      const tipo = gps.cel ? (gps.acc > 50 ? "debil" : "gps") : ES_IPAD ? "red" : gps.acc > 50 ? "debil" : "gps";
      let f = tipo === "red" ? "WI-FI ±" + acc : (gps.cel ? "GPS CEL" : "GPS") + (tipo === "debil" ? " DÉBIL" : "") + " ±" + acc;
      if (edad > GPS_FRESCO) f += " · " + Math.round(edad / 1000) + " s";
      // ETA mixta: hasta el próximo punto con la GS medida (promedio 45 s); los tramos siguientes con la GS del plan
      // y el viento pronosticado (otro rumbo → el viento le afecta distinto). En tierra / parado: todo con el plan.
      const ms = Date.now(), dSig = dist(pos, t.a), resto = T[T.length - 1].acc - t.acc;
      const gsMed = mueve ? (gps.ktProm > 30 ? gps.ktProm : gps.kt) : null;
      const eteSig = gsMed ? dSig / gsMed * 60 : dSig / triangulo(t, ms).gs * 60;
      // desvío lateral respecto del tramo activo (NM, + = a la derecha de la ruta)
      const xtk = Math.asin(Math.max(-1, Math.min(1, Math.sin(dist(t.de, pos) / R_NM) * Math.sin(rad(rumbo(t.de, pos) - t.tc))))) * R_NM;
      return { pos, fuente: f, tipo, real: true, sig: t.a, dSig, tc, var: t.var, trk: pos.trk ?? tc, dDest: dSig + resto,
               gs: gsMed || triangulo(t, ms).gs, gsMedida: !!gsMed, activo: true, hdg: null, viento: vientoTramo(t, ms),
               iTramo: t.i, xtk, eteSig, eteDest: eteSig + minutosHasta(t.acc, T[T.length - 1].acc, ms) };
    }
  }
  const s = Math.min(recorrido(), total), p = puntoEn(s), ms = Date.now(), tri = triangulo(p.tramo, ms);
  return { pos: p, fuente: gpsErr === "permiso" ? "SIN PERMISO GPS" : (S.t0 ? "ESTIMADA" : "EN TIERRA") + (gps ? "" : " · BUSCANDO GPS"), tipo: "estimada", gpsErr, real: false, sig: p.tramo.a, dSig: p.tramo.acc - s, tc: p.tramo.tc, var: p.tramo.var,
           trk: p.tramo.tc, hdg: tri.hdg, viento: tri.w, dDest: total - s, gs: tri.gs, activo: !!S.t0, iTramo: p.tramo.i, xtk: 0,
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
  // v42: la carta abierta vive dentro del mapa; en otra sección se esconde y vuelve al regresar al mapa
  $("overlay").classList.toggle("fuera", s !== "mapa");
  if (s === "mapa" && $("overlay").classList.contains("on")) requestAnimationFrame(() => { ponerCartaEnMapa(); ajustarCarta(); });
  if (s === "cartas") pintarCartas();
  if (s === "mas") pintarMas();
  if (s === "plan") ponerPaso(S.pagina.plan || 1);
  document.body.classList.toggle("en-sim", s === "sim");   // en el Simulador no se ve la barra de vuelo real
  if (s === "sim") abrirSim();
  const sec = $("s_" + s); if (sec && !sec.classList.contains("paginas")) sec.scrollTop = 0;
}
document.addEventListener("click", (ev) => { if (ev.target.closest("[data-volver]")) irA("mas"); });
// ---------- Planificar vuelo en 5 pasos ----------
const PASOS = 5;
function ponerPaso(n) {
  n = Math.max(1, Math.min(PASOS, +n || 1)); S.pagina.plan = n; guardar();
  $("s_plan").dataset.paso = n;
  $("pl_pasos").querySelectorAll("button").forEach((b) => {
    b.classList.toggle("on", +b.dataset.paso === n);
    b.classList.toggle("hecho", !!(typeof estadoPrep === "function" && estadoPrep()["p" + b.dataset.paso] === "ok"));
  });
  $("pl_ant").style.visibility = n > 1 ? "visible" : "hidden";
  $("pl_sig").textContent = n < PASOS ? "Siguiente ›" : "Listo · volver a Inicio";
  $("s_plan").scrollTop = 0;
}
$("pl_pasos").querySelectorAll("button").forEach((b) => b.onclick = () => ponerPaso(b.dataset.paso));
$("pl_ant").onclick = () => ponerPaso((+S.pagina.plan || 1) - 1);
$("pl_sig").onclick = () => (+S.pagina.plan || 1) < PASOS ? ponerPaso((+S.pagina.plan || 1) + 1) : irA("mas");

// =================== Más: lo que no hace falta en vuelo ===================
function pintarMas() {
  const pag = (sec) => (window.paginasDe ? paginasDe(sec) : []);
  const tile = (ic, tit, sub, accion) => `<button class="tile" data-acc="${accion}"><i>${ic}</i><b>${esc(tit)}</b><small>${esc(sub || "")}</small></button>`;
  const ICON = { pyb: "⚖", pyb2: "⚖", wx: "☁", nav: "🧭", vlim: "⚡", vlim2: "⚙", flujos: "🗣", perf: "🛫", perf2: "🛬", perf3: "📈", perf4: "📈",
                 nlim: "⚖", nperf: "🛫", nperf2: "📈", calc: "🧮", borrador: "✎", maniobras: "📐", minimos: "🔧", mas: "💡", inicio: "ℹ" };
  // v23: agrupado por para qué sirve (antes: 17 tarjetas en dos montones)
  const GRUPOS = [
    ["Performance", ["perf", "perf2", "perf3", "perf4"]],
    ["Peso y balance", ["pyb", "pyb2"]],
    ["Datos del avión", ["vlim", "vlim2", "minimos", "flujos"]],
    ["Herramientas", ["nav", "calc", "borrador", "maniobras"]],
    ["Notas del 172N", ["nlim", "nperf", "nperf2"]],
    ["Otros", ["wx", "inicio"]],
  ];
  const OCULTAS = ["cartas", "mas"];     // Cartas tiene su botón abajo; "mas" era un índice que repetía todo
  const todas = {};
  todas.plan = tile("⇢", "Planificar vuelo", "Ruta, viento, clima, salida ATC y llegada", "plan");
  pag("pre").forEach((p) => todas[p.id] = tile(ICON[p.id] || "•", p.corto || p.titulo, p.sub, "pre:" + p.id));
  pag("herr").filter((p) => !OCULTAS.includes(p.id)).forEach((p) => todas[p.id] = p.id === "inicio"
    ? tile("ℹ", "Portada y aviso", "Qué incluye este EFB", "herr:inicio")
    : tile(ICON[p.id] || "•", p.corto || p.titulo, p.sub, "herr:" + p.id));
  delete todas.plan;          // Planificar vuelo ya está arriba (botón grande y «Antes de salir»)
  const usadas = new Set(GRUPOS.flatMap((g) => g[1]).concat(["plan"]));
  const sueltas = Object.keys(todas).filter((k) => !usadas.has(k));   // páginas nuevas sin grupo: van a Herramientas
  const htmlGrupos = GRUPOS.map(([nom, ids], gi) => {
    const t = ids.filter((k) => todas[k]).map((k) => todas[k]).concat(nom === "Herramientas" ? sueltas.map((k) => todas[k]) : []);
    return t.length ? `<h2 class="grupo">${nom}</h2><div class="rejilla">${t.join("")}</div>` : "";
  }).join("");
  const sa = (() => { const t = document.createElement("div"); t.style.cssText = "position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)"; document.body.appendChild(t); const v = parseFloat(getComputedStyle(t).paddingTop) || 0; t.remove(); return v; })();
  const diag = `${innerWidth}×${innerHeight} · hora ${sa}px · pantalla ${screen.width}×${screen.height} · ×${window.devicePixelRatio} · ${navigator.standalone ? "app" : "Safari"}${document.documentElement.classList.contains("ios-corto") ? " · corto" : ""}`;
  if (typeof pintarInicio === "function") pintarInicio();
  $("mas_tiles").innerHTML = `<h2 class="seccion_t">Herramientas y datos del avión</h2>` + htmlGrupos + `<p class="nota" style="margin:14px 2px 0;text-align:right">EFB Vuelo · versión ${APP_VERSION}<br><small>${diag}</small></p>`;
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
// v39: horas en UTC (lo que se usa por radio) con la local al lado
const hUtc = (ms) => new Date(ms).toISOString().slice(11, 16);
const hLoc = (ms) => new Date(ms).toTimeString().slice(0, 5);
function relojes() {
  const d = new Date();
  $("r_utc").textContent = d.toISOString().slice(11, 16);
  $("r_loc").textContent = d.toTimeString().slice(0, 5);
  $("b_crono").classList.toggle("on", !!S.crono);
  const c = S.crono ? Math.floor((Date.now() - S.crono) / 1000) : 0;
  $("r_crono").textContent = `${String(Math.floor(c / 60)).padStart(2, "0")}:${String(c % 60).padStart(2, "0")}`;
}

// =================== plan: ruta ===================
for (const k of ["fecha", "gs", "umbral", "alt", "hsal", "reglas"]) {
  $(k).onchange = () => { S[k] = $(k).type === "number" ? +$(k).value : $(k).value; guardar(); pintarPlan(); };
}
// ---------- planificar: armar la ruta con tus puntos ----------
const todasRutas = () => Object.assign({}, RUTAS, S.misRutas || {});
function nuevaRuta(ids) {          // cambiar de ruta reinicia lo de llegada
  S.planIds = ids.slice(); S.carta = null; S.abierta = false; S.aterrizado = false; guardar(); pintarPlan(); tick();
  if (typeof MapaVista !== "undefined") { if (!S.t0) MapaVista.encuadrar(); MapaVista.redibujar(); }
}
function coordTxt(txt, esLat) {     // "S06 47.2", "S0647.2", "-6.786", "06°47.2'S", "W079 49.7"
  const t = String(txt || "").trim().toUpperCase().replace(",", ".");
  if (!t) return NaN;
  if (/^[+-]?\d+(\.\d+)?$/.test(t)) return +t;
  const neg = /[SW]/.test(t), nums = t.replace(/[NSEW°'"]/g, " ").trim().split(/\s+/).map(Number);
  let g, m = 0, s = 0;
  if (nums.length === 1) { const n = String(t.replace(/[^0-9.]/g, "")), cg = esLat ? 2 : 3; g = +n.slice(0, cg); m = +n.slice(cg) || 0; }
  else [g, m = 0, s = 0] = nums;
  const v = g + m / 60 + s / 3600;
  return isNaN(v) ? NaN : neg ? -v : v;
}
const fmtCoord = (v, esLat) => { const a = Math.abs(v), g = Math.floor(a), m = (a - g) * 60;
  return (esLat ? (v < 0 ? "S" : "N") : (v < 0 ? "W" : "E")) + String(g).padStart(esLat ? 2 : 3, "0") + " " + m.toFixed(1).padStart(4, "0"); };
function pintarPlanificador() {
  const ids = rutaIds(), todos = Object.keys(PUNTOS).concat(Object.keys(S.misPuntos || {}).filter((k) => !PUNTOS[k]));
  $("pl_avion").innerHTML = Object.keys(AVIONES).map((k) => `<option ${k === S.avion ? "selected" : ""}>${k}</option>`).join("");
  $("ruta").innerHTML = `<option value="">Rutas guardadas</option>` + Object.keys(todasRutas()).map((k) => `<option>${esc(k)}</option>`).join("");
  $("pl_puntos").innerHTML = ids.map((id, i) => { const p = punto(id);
    return `<div class="pl_p"><span class="pl_n">${i === 0 ? "SALIDA" : i === ids.length - 1 ? "LLEGADA" : i}</span>
      <b>${esc(id)}</b> <small>${esc(p.nombre || "")}${p.aprox ? " (aprox.)" : ""}${PUNTOS[id] ? "" : " · tuyo"}</small>
      <span class="pl_acc"><button data-sub="${i}" ${i ? "" : "disabled"}>▲</button><button data-baj="${i}" ${i < ids.length - 1 ? "" : "disabled"}>▼</button>
      <button data-qui="${i}" ${ids.length > 2 ? "" : "disabled"}>✕</button></span></div>`; }).join("");
  $("pl_agregar").innerHTML = `<option value="">+ Punto</option>` + todos.map((k) => `<option value="${esc(k)}">${esc(k)} · ${esc(punto(k).nombre || "")}${punto(k).vfr ? " (punto visual)" : ""}</option>`).join("");
  $("pl_mios").innerHTML = Object.keys(S.misPuntos || {}).length ? "Tus puntos: " + Object.entries(S.misPuntos).map(([k, p]) =>
    `<span class="chip">${esc(k)} ${fmtCoord(p.lat, true)} ${fmtCoord(p.lon, false)} <button data-borrar="${esc(k)}">✕</button></span>`).join(" ") : "";
  const mover = (i, d) => { const a = ids.slice(); [a[i], a[i + d]] = [a[i + d], a[i]]; nuevaRuta(a); };
  $("pl_puntos").querySelectorAll("[data-sub]").forEach((b) => b.onclick = () => mover(+b.dataset.sub, -1));
  $("pl_puntos").querySelectorAll("[data-baj]").forEach((b) => b.onclick = () => mover(+b.dataset.baj, 1));
  $("pl_puntos").querySelectorAll("[data-qui]").forEach((b) => b.onclick = () => { const a = ids.slice(); a.splice(+b.dataset.qui, 1); nuevaRuta(a); });
  $("pl_mios").querySelectorAll("[data-borrar]").forEach((b) => b.onclick = () => {
    const k = b.dataset.borrar; if (rutaIds().includes(k)) return alert(`${k} está en la ruta: quítalo primero.`);
    if (!confirm(`¿Borrar tu punto ${k}?`)) return; delete S.misPuntos[k]; guardar(); pintarPlan(); });
}
$("pl_avion").onchange = () => { S.avion = $("pl_avion").value; S.gs = AVIONES[S.avion].gs; guardar(); pintarAvion(); pintarPlan(); if (window.reconstruirPaginas) reconstruirPaginas(); };
$("ruta").onchange = () => { const r = todasRutas()[$("ruta").value]; if (r) { S.ruta = $("ruta").value; nuevaRuta(r); } };
$("pl_agregar").onchange = () => {            // se agrega antes de la llegada
  const k = $("pl_agregar").value; if (!k) return; const a = rutaIds().slice(); a.splice(a.length - 1, 0, k); nuevaRuta(a);
};
$("pl_invertir").onclick = () => nuevaRuta(rutaIds().slice().reverse());
$("pl_guardar").onclick = () => {
  const ids = rutaIds(), nom = prompt("Nombre de la ruta:", ids[0] + " → " + ids[ids.length - 1]); if (!nom) return;
  if (RUTAS[nom]) return alert("Ese nombre ya lo usa una de las rutas fijas.");
  S.misRutas = Object.assign(S.misRutas || {}, { [nom]: ids.slice() }); S.ruta = nom; guardar(); pintarPlan();
};
$("pl_nuevo_ok").onclick = () => {
  const id = $("pl_id").value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  const lat = coordTxt($("pl_lat").value, true), lon = coordTxt($("pl_lon").value, false);
  if (!id) return alert("Escribe un identificador (p. ej. SPEO o PUNTO1).");
  if (PUNTOS[id]) return alert(id + " ya existe (sale de tus cartas).");
  if (!(lat >= -20 && lat <= 2) || !(lon >= -84 && lon <= -68)) return alert("Revisa las coordenadas. Ejemplo: S09 09.0 y W078 31.4 (de la AIP).");
  const elev = $("pl_elev").value.trim();
  S.misPuntos = Object.assign(S.misPuntos || {}, { [id]: { nombre: $("pl_nom").value.trim() || id, lat, lon,
    aerodromo: $("pl_ad").checked, elev: elev === "" ? undefined : +elev, fuente: "Agregado por ti (" + ($("pl_fuente").value.trim() || "AIP") + ")" } });
  for (const k of ["pl_id", "pl_nom", "pl_lat", "pl_lon", "pl_elev", "pl_fuente"]) $(k).value = "";
  guardar(); pintarPlan(); $("pl_nuevo").open = false;
};
$("pl_lat").onchange = () => { const v = coordTxt($("pl_lat").value, true); $("pl_lat_v").textContent = isNaN(v) ? "?" : fmtCoord(v, true); };
$("pl_lon").onchange = () => { const v = coordTxt($("pl_lon").value, false); $("pl_lon_v").textContent = isNaN(v) ? "?" : fmtCoord(v, false); };
function horaSalida() {
  const d = new Date(`${S.fecha}T${S.hsal || "09:00"}:00`);
  return isNaN(d) ? Date.now() : d.getTime();
}
let bajando = false;
async function bajarViento(silencioso) {
  if (bajando) return; bajando = true;
  const P = [...new Set(Object.keys(PUNTOS).concat(rutaIds()))].map((k) => [k, punto(k)]), b = $("b_viento");
  if (!silencioso) { b.textContent = "Descargando…"; b.disabled = true; }
  try {
    const vars = ["wind_speed_10m", "wind_direction_10m", "temperature_2m"];
    for (const p of HPA) for (const k of ["wind_speed_", "wind_direction_", "temperature_", "geopotential_height_"]) vars.push(k + p + "hPa");
    const u = "https://api.open-meteo.com/v1/forecast?latitude=" + P.map(([, p]) => p.lat.toFixed(4)).join(",") +
      "&longitude=" + P.map(([, p]) => p.lon.toFixed(4)).join(",") +
      "&hourly=" + vars.join(",") + "&wind_speed_unit=kn&timezone=UTC&past_days=1&forecast_days=7";
    const r = await fetch(u); if (!r.ok) throw new Error("HTTP " + r.status);
    let j = await r.json(); if (!Array.isArray(j)) j = [j];
    const usar = S.viento ? S.usarViento : true;
    S.viento = { bajado: Date.now(), puntos: {} };
    P.forEach(([id], i) => { S.viento.puntos[id] = Object.assign(j[i].hourly, { _elev: j[i].elevation || 0 }); });
    S.usarViento = usar; guardar(); pintarPlan(); tick();
  } catch (e) { if (!silencioso) alert("No se pudo descargar el viento (¿hay internet?): " + e.message); }
  bajando = false;
  b.disabled = false; b.textContent = "Descargar / actualizar viento";
}
// con internet se actualiza sola cada hora (solo si ya lo descargaste alguna vez)
setInterval(() => {
  if (S.viento && navigator.onLine && !document.hidden && Date.now() - S.viento.bajado > 3600000) bajarViento(true);
}, 5 * 60000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && S.viento && navigator.onLine && Date.now() - S.viento.bajado > 3600000) bajarViento(true);
});
const z3 = (x) => String(Math.round(x) % 360).padStart(3, "0");
const edadTxt = (ms) => { const m = Math.round((Date.now() - ms) / 60000); return m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.floor(m / 60)} h ${m % 60} min` : `hace ${Math.floor(m / 1440)} d`; };
function altsAsesor() {
  const ifr = (S.reglas || "VFR") === "IFR", out = [];
  for (let a = ifr ? 2000 : 1500; a <= 10500; a += 1000) out.push(a);
  return out;
}
function asesorAltitud(ms) {        // como el "altitude advisor": tiempo y combustible a cada altitud
  const T = tramos(), tas = S.gs, gph = (AVIONES[S.avion] || {}).gph || 0, reg = S.reglas || "VFR";
  return altsAsesor().map((alt) => {
    let min = 0, comp = 0, fuera = false;
    for (const t of T) {
      const r = triangulo(t, ms, alt); min += t.d / r.gs * 60; comp += (r.gs - tas) * t.d;
      const w1 = vientoEn(t.de.id, ms, alt); if (w1 && w1.fuera) fuera = true;
    }
    const valida = T.every((t) => (reg === "VFR" && alt < 3500) || altitudesValidas(t.mc, reg).includes(alt));
    const isa = isaDev(vientoEn(T[0].de.id, ms, alt), alt);
    return { alt, min, comp: comp / T[T.length - 1].acc, gal: min / 60 * gph, valida, bajo: reg === "VFR" && alt < 3500, isa, fuera };
  });
}
function pintarViento(ms) {
  const v = S.viento;
  $("v_estado").innerHTML = v ? `Pronóstico Open-Meteo descargado <b>${edadTxt(v.bajado)}</b> (${new Date(v.bajado).toTimeString().slice(0, 5)})`
    + ` · hora del plan ${new Date(ms).toTimeString().slice(0, 5)} · se actualiza sola cada hora con internet`
    : `Sin viento descargado: los tiempos usan la velocidad plan sin viento.`;
  if (!v) { $("v_tabla").innerHTML = ""; $("v_asesor").innerHTML = ""; $("v_perfil").innerHTML = ""; return; }
  // 1) asesor de altitud
  const filas = asesorAltitud(ms), cand = filas.filter((f) => f.valida && !f.bajo && !f.fuera);
  const mejor = (cand.length ? cand : filas).reduce((a, b) => b.min < a.min ? b : a);
  const comp = (c) => Math.abs(c) < 1 ? `<span class="v0">calma</span>` : c > 0 ? `<span class="vcola">+${Math.round(c)} cola</span>` : `<span class="vfrente">−${Math.round(-c)} frente</span>`;
  $("v_asesor").innerHTML = "<tr><th>Altitud</th><th>Viento (kt)</th><th>ISA</th><th>Tiempo</th><th>Comb.</th><th></th></tr>" +
    filas.slice().reverse().map((f) => `<tr class="${f.alt === +S.alt ? "elegida" : ""} ${f.valida ? "" : "invalida"}">
      <td><b>${f.alt.toLocaleString("es")}</b>${f === mejor ? ' <span class="mejor">mejor</span>' : ""}</td>
      <td>${comp(f.comp)}</td><td>${f.isa == null ? "—" : (f.isa >= 0 ? "+" : "") + f.isa}</td>
      <td>${mmss(f.min)}</td><td>${f.gal ? f.gal.toFixed(1) + " gal" : "—"}</td>
      <td>${f.alt === +S.alt ? "✓" : f.valida ? `<button class="btn mini" data-alt="${f.alt}">Usar</button>` : f.bajo ? "ATC" : "no vale"}</td></tr>`).join("");
  $("v_asesor").querySelectorAll("button[data-alt]").forEach((b) => b.onclick = () => { S.alt = +b.dataset.alt; guardar(); pintarPlan(); tick(); });
  // 2) perfil: componente de viento en cada punto y altitud (como Windy)
  const pts = ruta(), T = tramos(), altsP = [1500, 2500, 3500, 4500, 5500, 6500, 7500, 8500, 9500, 10500];
  const tcEn = (i) => (T[Math.min(i, T.length - 1)] || T[0]).tc;
  $("v_perfil").innerHTML = "<tr><th>ft</th>" + pts.map((p) => `<th>${p.id}</th>`).join("") + "</tr>" +
    altsP.slice().reverse().map((alt) => `<tr class="${Math.abs(alt - S.alt) < 500 ? "elegida" : ""}"><td><b>${alt / 1000}k</b></td>` + pts.map((p, i) => {
      const w = vientoEn(p.id, ms, alt); if (!w || w.fuera) return "<td>—</td>";
      const c = -w.vel * Math.cos(rad(w.dir - tcEn(i)));           // + cola / − frente sobre el rumbo del tramo
      const isa = isaDev(w, alt);
      return `<td class="${c > 2 ? "vcola" : c < -2 ? "vfrente" : "v0"}"><span style="display:inline-block;transform:rotate(${Math.round(w.dir + 180)}deg)">↑</span>${Math.round(w.vel)}`
        + `<small>${z3(w.dir)}°${isa != null ? " · ISA" + (isa >= 0 ? "+" : "") + isa : ""}</small></td>`;
    }).join("") + "</tr>").join("");
  $("v_tabla").innerHTML = "";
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
    // la tabla semicircular va con el rumbo MAGNÉTICO (variación de tus cartas 10-9)
    const ok = altitudesValidas(t.mc, reg), mcm = Math.round(t.mc) % 360, lado = t.mc < 180 ? "0°–179° (impares)" : "180°–359° (pares)";
    const cerca = Math.min(Math.abs(t.mc - 180), t.mc, 360 - t.mc) < 3;
    if (reg === "VFR" && alt < 3500) avisos.push({ nivel: "info", t: `${t.de.id}→${t.a.id} MC ${mcm}°: la tabla VFR empieza en 3500 ft; a ${alt} ft vuela la altitud que asigne ATC.` });
    else if (!ok.includes(alt)) avisos.push({ nivel: "rojo", t: `ALTITUD ERRÓNEA ${t.de.id}→${t.a.id}: rumbo magnético ${mcm}° (${lado}) → ${reg} ${ok.slice(0, 3).join(", ")} ft…` });
    if (cerca) avisos.push({ nivel: "ambar", t: `${t.de.id}→${t.a.id}: rumbo magnético ${mcm}° a menos de 3° del límite 0°/180°: confirma con ATC qué altitud quiere.` });
  }
  // tramo que se sale de la franja costera del mapa (hacia los Andes): el mapa no tiene relieve
  if (typeof MapaVista !== "undefined") for (const t of tramos()) {
    const n = Math.ceil(t.d / 3); let fuera = 0;
    for (let k = 1; k < n; k++) if (!MapaVista.dentroDelMapa({ lat: t.de.lat + (t.a.lat - t.de.lat) * k / n, lon: t.de.lon + (t.a.lon - t.de.lon) * k / n })) fuera++;
    if (fuera * 3 > 5) avisos.push({ nivel: "rojo", t: `${t.de.id}→${t.a.id}: unas ${fuera * 3} NM del tramo pasan fuera de la franja costera, hacia la sierra (terreno alto, sin relieve en este mapa). Agrega puntos intermedios por la costa o revisa la altitud mínima en tu carta.` });
  }
  const atc = +(S.campos.atc_alt || 0);
  if (atc && atc !== alt) avisos.push({ nivel: "ambar", t: `ATC autorizó ${atc} ft y el plan dice ${alt} ft: vuela lo autorizado por ATC.` });
  const cr = cerroMasAlto(5);
  if (cr) {
    const ft = Math.round(cr.c.ele * 3.28084), sobra = alt - ft, nom = cr.c.n || "Cerro sin nombre";
    const txt = `Terreno: el cerro más alto a ≤5 NM de la ruta es ${nom}, ${ft.toLocaleString("es-PE")} ft, a ${cr.d.toFixed(1)} NM de la ruta (cerca de ${cr.t.de.id}→${cr.t.a.id}). `
      + `A ${alt} ft pasas ${sobra >= 0 ? sobra.toLocaleString("es-PE") + " ft por encima" : Math.abs(sobra).toLocaleString("es-PE") + " ft POR DEBAJO"}. Dato de OpenStreetMap: confírmalo con tu carta.`;
    // rojo: por debajo de un cerro cercano, o a <1000 ft de uno a ≤1 NM de la ruta; ámbar: <1000 ft más lejos
    avisos.push({ nivel: sobra < 0 || (sobra < 1000 && cr.d <= 1) ? "rojo" : sobra < 1000 ? "ambar" : "terreno", t: txt });
  }
  return avisos;
}
// cerro (OSM) más alto a ≤ maxNm de algún tramo de la ruta: { c, d (NM al tramo), t }
function cerroMasAlto(maxNm) {
  const C = window.MAPA && MAPA.cerros; if (!C || !C.length) return null;
  const T = tramos(); let mejor = null;
  for (const c of C) {                 // vienen del más alto al más bajo: el primero que cae cerca es el más alto
    for (const t of T) {
      const k = Math.cos(rad(t.de.lat)), x = (c.lon - t.de.lon) * 60 * k, y = (c.lat - t.de.lat) * 60;
      const dx = (t.a.lon - t.de.lon) * 60 * k, dy = (t.a.lat - t.de.lat) * 60, L = dx * dx + dy * dy;
      const f = L ? Math.max(0, Math.min(1, (x * dx + y * dy) / L)) : 0, d = Math.hypot(x - f * dx, y - f * dy);
      if (d <= maxNm && (!mejor || d < mejor.d)) mejor = { c, d, t };
    }
    if (mejor) return mejor;
  }
  return null;
}
function pintarAltitud() {
  const a = revisarAltitud(), malos = a.filter((x) => x.nivel !== "terreno");
  $("alt_avisos").innerHTML = (malos.length ? "" : `<div class="aviso info" style="border-color:var(--verde)">Altitud ${S.alt} ft correcta para los rumbos de la ruta (${S.reglas || "VFR"}).</div>`)
    + a.map((x) => `<div class="aviso ${x.nivel === "rojo" ? "rojo" : x.nivel === "info" || x.nivel === "terreno" ? "info" : ""}">${esc(x.t)}</div>`).join("");
  // la ruta está dentro de «Más»: el aviso rojo de altitud se marca ahí
  const bm = document.querySelector('#lado button[data-s="mas"]'); if (bm) bm.classList.toggle("alerta", a.some((x) => x.nivel === "rojo"));
  S._altMal = a.some((x) => x.nivel === "rojo");
}
// ventana del vuelo [salida, llegada] en ms: si la hora de salida ya pasó (o vas volando) cuenta desde ahora
function ventanaVuelo() {
  const T = tramos(), sal = horaSalida(), min = minutosHasta(0, T[T.length - 1].acc, sal);
  const ini = S.t0 ? Date.now() : Math.max(sal, Date.now());
  return { ini, fin: ini + min * 60000, salPasada: !S.t0 && sal < Date.now() - 30 * 60000, sal };
}
// combustible del plan: viaje + arranque/rodaje/despegue + reserva, contra el utilizable del avión
function combustible() {
  const A = AVIONES[S.avion] || {}, gph = A.gph || 0, T = tramos(), min = minutosHasta(0, T[T.length - 1].acc, horaSalida());
  const rodaje = S.combRodaje != null && S.combRodaje !== "" ? +S.combRodaje : A.rodaje || 0;
  const resMin = S.reservaMin != null && S.reservaMin !== "" ? +S.reservaMin : 30;
  const viaje = min / 60 * gph, reserva = resMin / 60 * gph, req = viaje + rodaje + reserva, usable = A.usable || 0;
  return { gph, min, viaje, rodaje, resMin, reserva, req, usable, sobra: usable - req, autonomia: gph ? (usable - rodaje) / gph * 60 : 0 };
}
function pintarCombustible() {
  const el = $("pl_comb"); if (!el) return;
  const c = combustible(); if (!c.gph) { el.innerHTML = ""; return; }
  const mal = c.sobra < 0;
  el.innerHTML = `<div class="comb ${mal ? "mal" : ""}">
    <table class="tabla"><tr><th colspan="2">Combustible ${esc(S.avion)} · ${c.gph} gal/h</th></tr>
      <tr><td>Viaje (${hm(c.min)})</td><td><b>${c.viaje.toFixed(1)}</b> gal</td></tr>
      <tr><td>Arranque, rodaje y despegue <input id="pl_rodaje" inputmode="decimal" value="${c.rodaje}" style="width:64px;padding:4px 6px"></td><td><b>${c.rodaje.toFixed(1)}</b> gal</td></tr>
      <tr><td>Reserva <input id="pl_reserva" inputmode="numeric" value="${c.resMin}" style="width:56px;padding:4px 6px"> min</td><td><b>${c.reserva.toFixed(1)}</b> gal</td></tr>
      <tr><th>Mínimo a bordo</th><th>${c.req.toFixed(1)} gal</th></tr>
      <tr><td>Utilizable (tanques llenos)</td><td>${c.usable} gal · sobran <b style="color:var(--${mal ? "rojo" : "verde"})">${c.sobra.toFixed(1)}</b></td></tr>
      <tr><td>Autonomía con tanques llenos</td><td>${hm(c.autonomia)}</td></tr></table>
    ${mal ? `<div class="aviso rojo">No alcanza: necesitas ${c.req.toFixed(1)} gal y el ${esc(S.avion)} lleva ${c.usable} utilizables. Agrega una escala.</div>` : ""}
    <p class="nota">Sin ascenso ni desvío a alterno: súmalos si los tienes. Reserva VFR de día 30 min y de noche 45 min (confírmalo con tu escuela). El dato de rodaje es editable: pon el de tu POH.</p></div>`;
  $("pl_rodaje").onchange = () => { S.combRodaje = $("pl_rodaje").value; guardar(); pintarPlan(); };
  $("pl_reserva").onchange = () => { S.reservaMin = $("pl_reserva").value; guardar(); pintarPlan(); };
}
// minutos → «1 h 05» / «1:05» (redondea antes de partir: 59.6 min = 1 h 00, no «0 h 60»)
function hm(min, sep = " h ") { const m = Math.round(min); return Math.floor(m / 60) + sep + String(m % 60).padStart(2, "0"); }
function pintarPlan() {
  for (const k of ["fecha", "gs", "umbral", "alt", "hsal", "reglas"]) $(k).value = S[k];
  pintarPlanificador();
  aplicarAtcPrevisto();
  const T = tramos();
  const msSal = horaSalida(), tot = T[T.length - 1].acc, mTot = minutosHasta(0, tot, msSal), z = (x) => String(Math.round(x) % 360).padStart(3, "0");
  $("b_ruta").textContent = rutaIds().join(" → ") + `  ·  ${tot.toFixed(0)} NM  ·  ${hm(mTot, ":")} h`;
  const gph = (AVIONES[S.avion] || {}).gph;
  // plan de vuelo operacional: tiempo de cada tramo, acumulado y hora estimada (ETA) sobre cada punto desde la hora de salida
  let acu = 0;
  const hh = (ms) => `${hUtc(ms)}Z<small class="loc">${hLoc(ms)} loc</small>`;
  $("tramos").innerHTML = "<tr><th>Tramo</th><th>MC</th><th>Viento</th><th>HDG (M)</th><th>GS</th><th>NM</th><th>Tiempo</th><th>Acum.</th><th>ETA (UTC)</th></tr>" +
    T.map((t) => { const r = triangulo(t, msSal), m = t.d / r.gs * 60; acu += m;
      // v41: data-l = nombre de cada dato; en el celular la fila se vuelve una ficha (sin tabla ancha que no se puede mover)
      return `<tr><td>${t.de.id} → <b>${t.a.id}</b></td><td data-l="MC"><b>${z(t.mc)}°</b><small style="display:block;color:var(--sub)">TC ${z(t.tc)}</small></td>
        <td data-l="Viento">${r.w ? z(r.w.dir) + "/" + Math.round(r.w.vel) : "—"}</td><td data-l="HDG (M)"><b>${z(aMag(r.hdg, t.var))}°</b></td>
        <td data-l="GS"><b>${Math.round(r.gs)}</b></td><td data-l="NM">${t.d.toFixed(0)}</td><td data-l="Tiempo">${Math.round(m)} min</td><td data-l="Acum.">${hm(acu, ":")}</td>
        <td class="eta_c" data-l="ETA"><b>${hh(msSal + acu * 60000)}</b></td></tr>`; }).join("") +
    `<tr class="total"><th>Total</th><th></th><th></th><th></th><th></th><th data-l="NM">${tot.toFixed(0)}</th><th data-l="Tiempo">${hm(mTot)}${gph ? `<br>${(mTot / 60 * gph).toFixed(1)} gal` : ""}</th><th></th><th data-l="ETA">${hh(msSal + mTot * 60000)}</th></tr>` +
    `<tr><td colspan="9" class="nota_t">ETA = hora de salida del plan (${hUtc(msSal)}Z, ${hLoc(msSal)} local) + tiempo acumulado, sin ascenso ni rodaje. En vuelo, las ETA corregidas salen en la franja de estimados del mapa.</td></tr>`;
  pintarCombustible();
  pintarViento(msSal);
  pintarAltitud();
  $("fuentes").innerHTML = ruta().map((p) => `<b>${p.id}</b> ${p.nombre}: ${p.fuente}`).join("<br>") +
    `<br>Velocidad plan (TAS) de tus notas: C152 80 kt · C172 90 kt. GS y HDG con el viento del tramo; sin ascenso. ` +
    `MC y HDG magnéticos con la variación de tus cartas 10-9 (${T.map((t) => `${t.de.id}→${t.a.id} ${Math.abs(t.var).toFixed(1).replace(".0", "")}°${t.var < 0 ? "W" : "E"}`).join(", ")}); TC = verdadero. Viento del pronóstico: dirección verdadera.`;
  pintarLlegada(); pintarDR();
  if (typeof Notam !== "undefined") Notam.pintar();
  if (typeof Meteo !== "undefined") Meteo.pintar();
}

// =================== formulario ATC (compartido con Briefing) ===================
const FORM_ATC = `
  <label>Autorizado a</label><input data-k="atc_lim" placeholder="SPRU / NAV / LOCAL">
  <label>Salida</label><div class="chips" data-grupo="atc_sal"><button class="chip">POSTERIOR</button><button class="chip">DIRECTA</button><button class="chip">OTRA</button></div>
  <label>Viraje a la altura de seguridad</label><div class="chips" data-grupo="atc_vir"><button class="chip">IZQUIERDA</button><button class="chip">DERECHA</button></div>
  <div class="fila3"><div><label>Altitud (ft)</label><input data-k="atc_alt" inputmode="numeric"></div>
  <div><label>Pista</label><input data-k="atc_pista" inputmode="numeric"></div>
  <div><label>Transponder</label><input data-k="atc_xpdr" inputmode="numeric" maxlength="4" placeholder="ATC · STBY"></div></div>
  <div class="fila"><div><label>Frecuencia salida</label><input data-k="atc_freq" inputmode="decimal"></div>
  <div><label>QNH (inHg)</label><input data-k="atc_qnh" inputmode="decimal"></div></div>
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
  const A = S.atcAuto || {};
  raiz.querySelectorAll("[data-k]").forEach((el) => {
    if (document.activeElement !== el) el.value = S.campos[el.dataset.k] || "";
    el.classList.toggle("previsto", !!A[el.dataset.k] && A[el.dataset.k] === S.campos[el.dataset.k]);
  });
  raiz.querySelectorAll("[data-grupo]").forEach((g) => g.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("on", S.chips[g.dataset.grupo] === c.textContent);
    c.classList.toggle("previsto", A["chip:" + g.dataset.grupo] === c.textContent && S.chips[g.dataset.grupo] === c.textContent);
  }));
}
// ---------- autorización ATC prevista: se rellena con el plan y queda en celeste hasta que la corrijas con lo que diga ATC ----------
function pistaSalida() {
  const o = ruta()[0], p = punto(o.id); if (!p || !p.pistas) return null;
  if (S.pistaSal && S.pistaSal.ad === o.id && p.pistas.some((x) => x[0] === S.pistaSal.id)) return p.pistas.find((x) => x[0] === S.pistaSal.id);
  const M = typeof Meteo !== "undefined" ? Meteo.datos() : null, m = M && M.metar[o.id];
  const v = typeof vientoPistas === "function" && m && Date.now() - m.obs * 1000 < 3 * 3600000 ? vientoPistas(p, m) : null;
  return v && v.mejor ? p.pistas.find((x) => x[0] === v.mejor.id) : null;      // sin METAR: la eliges tú
}
function atcPrevisto() {
  const r = ruta(), o = r[0], d = r[r.length - 1], T = tramos(), pista = pistaSalida(), M = typeof Meteo !== "undefined" ? Meteo.datos() : null;
  const m = M && M.metar[o.id] && Date.now() - M.metar[o.id].obs * 1000 < 3 * 3600000 ? M.metar[o.id] : null;
  const v = { atc_lim: o.id === d.id ? "LOCAL" : d.id, atc_alt: String(S.alt || "") };
  if (pista) v.atc_pista = pista[0];
  // v41: QNH en inHg (escala del altímetro del Cessna); el METAR de Perú lo da en hPa
  if (m && m.altim) v.atc_qnh = (m.altim / 33.8639).toFixed(2);
  // viraje sugerido: del rumbo de pista (QFU magnético de la 10-9) hacia el rumbo magnético del primer tramo
  if (pista && T[0]) { const dif = ((T[0].mc - pista[1] + 540) % 360) - 180; if (Math.abs(dif) >= 15) v["chip:atc_vir"] = dif < 0 ? "IZQUIERDA" : "DERECHA"; }
  return v;
}
function aplicarAtcPrevisto() {
  const A = S.atcAuto = S.atcAuto || {}, v = atcPrevisto();
  for (const [k, val] of Object.entries(v)) {
    if (k.startsWith("chip:")) { const g = k.slice(5); if (!S.chips[g] || S.chips[g] === A[k]) { S.chips[g] = val; A[k] = val; } }
    else if (!S.campos[k] || S.campos[k] === A[k]) { S.campos[k] = val; A[k] = val; }
  }
  for (const k of Object.keys(A)) if (!(k in v) && (k.startsWith("chip:") ? S.chips[k.slice(5)] === A[k] : S.campos[k] === A[k])) {
    if (k.startsWith("chip:")) S.chips[k.slice(5)] = null; else S.campos[k] = ""; delete A[k];
  }
  guardar(); enlazarCampos(document);
  const o = ruta()[0], p = punto(o.id), ps = pistaSalida();
  // frecuencias del aeródromo de salida (de tus cartas 10-9), en el orden en que se usan
  const fq = p ? [["ATIS", p.atis], ["Rodaje", p.gnd], ["Torre", p.twr], ["Aprox.", p.app && p.app !== p.twr ? p.app : null]].filter((x) => x[1]) : [];
  if ($("pl_pista")) $("pl_pista").innerHTML = (fq.length ? `<div class="frecs"><small>FRECUENCIAS ${esc(o.id)}</small>${fq.map(([n, f]) => `<span><small>${n}</small><b>${f}</b></span>`).join("")}</div>` : "") +
    (p && p.pistas ? `<label>Pista de salida en ${o.id}</label><div class="chips">` +
    p.pistas.map(([id, q]) => `<button class="chip ${ps && ps[0] === id ? "on" : ""}" data-pista="${id}">${id} <small>${String(q).padStart(3, "0")}°</small></button>`).join("") +
    `</div><p class="nota">${S.pistaSal && S.pistaSal.ad === o.id ? "Elegida por ti." : ps ? "Según el viento del METAR (la de más viento de frente)." : "Sin METAR reciente: elígela tú."} Lo celeste es lo previsto: cámbialo con lo que diga ATC.</p>` : "");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-pista]"); if (!b) return;
  S.pistaSal = { ad: ruta()[0].id, id: b.dataset.pista }; aplicarAtcPrevisto();
});
document.addEventListener("input", (e) => { const k = e.target.dataset && e.target.dataset.k; if (k && S.atcAuto) { delete S.atcAuto[k]; e.target.classList.remove("previsto"); } });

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
  let enRuta = []; try { enRuta = rutaIds().filter((k) => CARTAS[k]); } catch (_) {}
  const otros = Object.keys(CARTAS).filter((k) => !enRuta.includes(k));
  // v42 (pedido del usuario): una lista por aeródromo que se despliega con un toque; cada carta numerada.
  // Tocar la carta la abre dentro del mapa. «Cambiar», «Quitar» y «Elegir foto» quedan a la derecha de cada una.
  S.cartasAbiertas = S.cartasAbiertas || {};
  const bloque = (ap) => {
    const l = CARTAS[ap], n = l.filter((c) => guardadas.has(c[0])).length;
    const fila = (c, i) => { const ok = guardadas.has(c[0]);
      return `<div class="cfila ${ok ? "ok" : ""}">
        <button class="cnom" data-ver="${c[0]}"><i>${i + 1}.</i> ${esc(c[1])}${ok ? "" : ` <em>falta la foto</em>`}</button>
        <span class="cacc">${ok ? `<button class="clink" onclick="elegir('${c[0]}')">Cambiar</button><button class="clink" onclick="quitar('${c[0]}')">Quitar</button>`
                              : `<button class="clink" onclick="elegir('${c[0]}')">Elegir foto</button>`}</span></div>`; };
    const nom = (punto(ap)?.nombre || ap).replace(/\s*\(.*\)$/, "");
    return `<details class="cgrupo" data-ap="${ap}" ${S.cartasAbiertas[ap] ? "open" : ""}>
      <summary><b>${esc(nom)}</b> <span>${ap}</span><small>${n} de ${l.length} cartas</small></summary>
      ${l.map(fila).join("")}
      <button class="cotra" onclick="otraCarta('${ap}')">+ Otra carta de ${ap}</button></details>`;
  };
  $("cartas_lista").innerHTML =
    (enRuta.length ? `<h2 class="grupo" style="margin-top:4px">En tu ruta de hoy</h2>${enRuta.map(bloque).join("")}` : "") +
    (otros.length ? `<h2 class="grupo">Otros aeródromos</h2>${otros.map(bloque).join("")}` : "");
  $("cartas_lista").querySelectorAll("details").forEach((d) => d.ontoggle = () => { S.cartasAbiertas[d.dataset.ap] = d.open; guardar(); });
}
// v42: abrir una carta desde la lista = ir al mapa y verla encima, con la franja de vuelo a la vista
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-ver]"); if (!b) return;
  const f = b.dataset.ver; irA("mapa"); mostrar(f, nombreCarta(f), true);
});
// la carta ocupa el lugar del mapa (debajo de la franja, encima de la barra de secciones)
function ponerCartaEnMapa() {
  const ov = $("overlay"), l = $("lienzo"); if (!l || !l.offsetHeight) return;
  const r = l.getBoundingClientRect();
  ov.style.height = "auto"; ov.style.top = r.top + "px"; ov.style.bottom = Math.max(0, innerHeight - r.bottom) + "px";
  ov.style.left = r.left + "px"; ov.style.right = Math.max(0, innerWidth - r.right) + "px";
}
// si cambia el tamaño del mapa (girar el iPad, aparece «Sobre …» abajo), la carta lo sigue
const seguirMapa = () => { if ($("overlay").classList.contains("on")) requestAnimationFrame(() => { ponerCartaEnMapa(); ajustarCarta(); }); };
if (window.ResizeObserver) new ResizeObserver(seguirMapa).observe($("lienzo")); else addEventListener("resize", seguirMapa);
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
  if (S.seccion !== "mapa") irA("mapa");
  $("overlay").classList.add("on"); ponerCartaEnMapa(); avionEnCarta();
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
    const ult = (S.bitacora || [])[S.bitacora ? S.bitacora.length - 1 : 0];
    if (S.t0 && ult && !ult.ater && ult.desp >= S.t0 - 60000) ult.ater = Date.now();
    // v39: ya no abre la carta sola (pedido del usuario). v41: sin botón «Terminar»: EN TIERRA cierra el vuelo
    // (la hora queda en la bitácora) y el próximo EN VUELO empieza uno nuevo
    if (S.t0) { S.t0 = null; S.sim = 1; S.abierta = false; S.aterrizado = false; S.salidaVista = false; S.tramoGps = 0; }
  }
  guardar(); pintarFase();
}
function pintarFase() {
  const b = $("b_fase"), v = S.fase === "vuelo";
  b.textContent = v ? "✈ EN VUELO" : "▣ EN TIERRA"; b.classList.toggle("vuelo", v);
}
$("b_fase").onclick = () => {
  const a = S.fase === "vuelo" ? "tierra" : "vuelo";
  if (confirm(a === "vuelo" ? "¿Pasar a EN VUELO? Se quita la carta de tierra y empieza el vuelo." : "¿Pasar a EN TIERRA? Termina el vuelo y anota la hora en la bitácora.")) ponerFase(a);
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
function terminar() { if (confirm("¿Terminar el vuelo?")) {
  const ult = (S.bitacora || [])[(S.bitacora || []).length - 1]; if (S.t0 && ult && !ult.ater && ult.desp >= S.t0 - 60000) ult.ater = Date.now();
  S.t0 = null; S.sim = 1; S.abierta = false; S.aterrizado = false; S.salidaVista = false; S.tramoGps = 0; S.fase = "tierra"; guardar(); pintarFase(); tick(); } }

// =================== barra inferior del mapa: solo lo que sirve en cada momento ===================
let drClave = "";
function pintarDR(e) {
  e = e || ultimo || estado();
  const T = tramos(), conGps = e.real && gpsVivo(), volando = !!S.t0;
  // con posición estimada: «Sobre X» solo de los puntos que faltan
  let sig = 0; if (volando && !conGps) { const s = recorrido(); sig = T.findIndex((t) => s < t.acc - 0.5) + 1; if (sig <= 0) sig = T.length; }
  const clave = [volando, conGps, sig, S.fase, ruta().map((p) => p.id).join(), guardadas.size].join("|");
  if (clave === drClave) return; drClave = clave;
  const b = (cls, acc, txt) => `<button class="btn ${cls}" data-dr="${acc}">${txt}</button>`;
  // v42 (pedido del usuario): abajo del mapa ya no sale nada; las cartas están en la sección Cartas.
  // Solo en vuelo sin GPS quedan «Sobre …» y la velocidad, para corregir la posición estimada.
  let h = "";
  if (volando && !conGps) h += ruta().map((p, i) => i >= sig && i < ruta().length ? b("gris", "sobre:" + i, "Sobre " + p.id) : "").join("") + b("gris", "gs:-5", "Vel −5") + b("gris", "gs:5", "Vel +5");
  $("dr").innerHTML = h; $("dr").hidden = !h;
  if ($("overlay").classList.contains("on")) requestAnimationFrame(ponerCartaEnMapa);
}
$("dr").onclick = (ev) => {
  const btn = ev.target.closest("[data-dr]"); if (!btn) return;
  const [a, v] = btn.dataset.dr.split(":");
  if (a === "vuelo") ponerFase("vuelo"); else if (a === "tierra") ponerFase("tierra");
  else if (a === "salida") cartaSalida(false); else if (a === "llegada") cartaYa(); else if (a === "tierrad") cartaTierra(false);
  else if (a === "sobre") sobre(+v); else if (a === "gs") ajGS(+v); else if (a === "fin") terminar();
  else if (a === "carta") mostrar(v, nombreCarta(v), true);     // si falta cargarla, la carta lo dice
  drClave = ""; tick();
};
function despegue(sim) {
  S.fase = "vuelo"; if (typeof pintarFase === "function") setTimeout(pintarFase, 0);
  S.t0 = Date.now(); S.s0 = 0; S.sim = sim; S.abierta = false; S.aterrizado = false; S.tramoGps = 0; S.ata = {};
  if (!S.crono) S.crono = Date.now();
  if (sim === 1) {                     // bitácora: hora de despegue (la de aterrizaje la pone EN TIERRA)
    S.bitacora = (S.bitacora || []).slice(-49);
    S.bitacora.push({ desp: Date.now(), ater: null, ruta: rutaIds().join("→"), avion: S.avion });
  }
  guardar(); irA("mapa"); tick();
  if (sim === 1 && ruta().length > 1) setTimeout(tarjetaATC, 300);   // v39: listos para cuando la torre pida estimados
}
function sobre(i) { const T = tramos(); S.s0 = i === 0 ? 0 : T[i - 1].acc; S.t0 = Date.now(); S.tramoGps = Math.min(i, T.length - 1);
  if (i > 0) { S.ata = S.ata || {}; S.ata[ruta()[i].id + "@" + i] = Date.now(); }
  guardar(); tick(); }
// ---------- estimados en vuelo: hora real de paso (ATA) por los puntos pasados y ETA corregida a los que faltan ----------
let estClave = "";
// lista ordenada de puntos que siguen: {id, ms (hora estimada o real), min (minutos que faltan), pas (ya pasó), sig, dst}
function calcEstimados(e) {
  e = e || ultimo || estado();
  const r = ruta(), T = tramos(), ms = Date.now(), it = Math.max(0, Math.min(e.iTramo ?? 0, T.length - 1)), out = [];
  S.ata = S.ata || {};
  let nuevo = false;
  for (let i = 1; i <= it; i++) { const k = r[i].id + "@" + i; if (!S.ata[k]) { S.ata[k] = ms; nuevo = true; } }
  if (nuevo) guardar();
  for (let i = 1; i < r.length; i++) {
    const base = { id: r[i].id, sig: i === it + 1, dst: i === r.length - 1 };
    if (i <= it) { out.push(Object.assign(base, { pas: true, ms: S.ata[r[i].id + "@" + i] || null })); continue; }
    const m = (e.eteSig || 0) + (i - 1 > it ? minutosHasta(T[it].acc, T[i - 1].acc, ms) : 0);
    out.push(Object.assign(base, { pas: false, ms: ms + m * 60000 / (S.sim || 1), min: Math.max(0, Math.round(m / (S.sim || 1))) }));
  }
  return out;
}
function pintarEstimados(e) {
  const el = $("estimados"); if (!el) return;
  if (!S.t0 || S.fase !== "vuelo") { if (estClave) { el.innerHTML = ""; el.hidden = true; estClave = ""; } return; }
  const celdas = calcEstimados(e).map((p) => p.pas
    ? `<div class="est pas"><small>${esc(p.id)}</small><b>${p.ms ? hUtc(p.ms) : "—"}</b><i>pasó</i></div>`
    : `<div class="est ${p.sig ? "sig" : ""} ${p.dst ? "dst" : ""}"><small>${esc(p.id)}</small><b>${hUtc(p.ms)}</b><i>${hLoc(p.ms)} loc · ${p.min} min</i></div>`);
  const h = `<button class="est_t" id="b_est_atc" title="Estimados para la torre">ETA<br>UTC<br>📻</button>` + celdas.join("");
  if (h !== estClave) { el.innerHTML = h; el.hidden = false; estClave = h; $("b_est_atc").onclick = () => tarjetaATC(); }
}
// ---------- tarjeta grande para dictar los estimados a la torre (se abre sola al despegar) ----------
function tarjetaATC() {
  let m = $("m_atc");
  if (!m) { m = document.createElement("div"); m.id = "m_atc"; m.className = "modal"; document.body.appendChild(m);
    m.onclick = (ev) => { if (ev.target === m || ev.target.closest("[data-cerrar]")) m.classList.remove("on"); }; }
  const L = calcEstimados().filter((p) => !p.pas), t0 = S.t0 || Date.now();
  const frase = L.map((p) => `${p.id} ${hUtc(p.ms).replace(":", "")}`).join(", ");
  m.innerHTML = `<div class="caja atc_c">
    <div class="atc_cab"><span>Estimados para la torre</span><small>Despegue ${hUtc(t0)}Z · ${hLoc(t0)} local</small></div>
    ${L.length ? L.map((p) => `<div class="atc_f ${p.dst ? "dst" : ""}"><b>${esc(p.id)}</b><span class="atc_h">${hUtc(p.ms)}<small>Z</small></span><span class="atc_m">${hLoc(p.ms)} loc<br>en ${p.min} min</span></div>`).join("")
      : `<p class="nota">No quedan puntos por delante.</p>`}
    ${L.length ? `<p class="atc_frase">«…estimando ${esc(frase)}»</p>` : ""}
    <p class="nota">Con la velocidad ${ultimo && ultimo.gsMedida ? "medida por el GPS" : "del plan y el viento pronosticado"}, sin ascenso. Se recalculan solos en la franja ETA del mapa; toca 📻 para volver a abrir esta tarjeta.</p>
    <button class="btn" data-cerrar>Listo</button></div>`;
  m.classList.add("on");
}
function ajGS(d) { if (S.t0) { S.s0 = recorrido(); S.t0 = Date.now(); } S.gs = Math.max(40, S.gs + d); guardar(); pintarPlan(); tick(); }

function avisar() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 880; o.connect(g); g.connect(c.destination); g.gain.value = 0.2; o.start(); o.stop(c.currentTime + 0.4);
  } catch (_) {}
}
// ---------- v39: avisos visuales en vuelo (celular en la pierna, con el ruido del motor la voz no sirve) ----------
// banda arriba + destello del borde de la pantalla + vibración. Se va sola en 12 s o al tocarla.
function alertaVuelo(titulo, sub, color) {
  let a = $("alerta_v"), b = $("borde_v");
  if (!a) { a = document.createElement("button"); a.id = "alerta_v"; document.body.appendChild(a); a.onclick = () => a.classList.remove("on");
    b = document.createElement("div"); b.id = "borde_v"; document.body.appendChild(b); }
  a.style.setProperty("--c", color); b.style.setProperty("--c", color);
  // debajo de la franja de datos (que no tape a dónde vas ni el rumbo), sobre el mapa
  const fr = S.seccion === "mapa" && $("franja") ? $("franja").getBoundingClientRect().bottom : 0;
  a.style.top = fr > 0 ? fr + 8 + "px" : "";
  a.innerHTML = `<b>${esc(titulo)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}`;
  a.classList.remove("on"); b.classList.remove("on"); void a.offsetWidth; a.classList.add("on"); b.classList.add("on");
  clearTimeout(a._t); a._t = setTimeout(() => a.classList.remove("on"), 12000);
  try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (_) {}
}
const AV = { tramo: null, prox: "", desv: 0 };
const rumboM = (t) => String(Math.round(aMag(t.tc, t.var || 0)) % 360 || 360).padStart(3, "0");
function revisarAvisos(e) {
  if (!S.t0 || S.fase !== "vuelo" || !e.activo) { AV.tramo = null; AV.desv = 0; return; }
  const T = tramos(), it = Math.max(0, Math.min(e.iTramo ?? 0, T.length - 1)), ete = (e.eteSig ?? 99) / (S.sim || 1);
  // 1) pasó un punto (cambió el tramo): hora de paso y el rumbo nuevo
  if (AV.tramo != null && it > AV.tramo) {
    const t = T[it];
    alertaVuelo(`${e.real ? "Sobre" : "Estimado sobre"} ${t.de.id}, ${hUtc(Date.now())}Z`,
      `Rumbo ${rumboM(t)}° a ${t.a.id}, ${t.d.toFixed(0)} NM${e.real ? "" : ". Si aún no pasas, toca «Sobre …» al pasarlo"}`, "var(--verde)");
  }
  AV.tramo = it;
  // 2) a 2 min del próximo punto (no del destino: ahí se abre la carta de llegada)
  const k = e.sig.id + "@" + it;
  if (ete <= 2 && ete > 0.3 && AV.prox !== k && it < T.length - 1) {
    AV.prox = k; const n = T[it + 1];
    alertaVuelo(`${e.sig.id} en 2 min`, `Prepara el reporte. Luego rumbo ${rumboM(n)}° a ${n.a.id}`, "var(--mag)");
  }
  // 3) desvío de la ruta, solo con GPS: avisa al pasar 1 NM y otra vez si sigue creciendo (2, 3 NM…); se rearma al volver a < 0.5 NM
  if (e.real && e.xtk != null) {
    const x = Math.abs(e.xtk), n = Math.floor(x);
    if (x < 0.5) AV.desv = 0;
    else if (n >= 1 && n > AV.desv) {
      AV.desv = n;
      alertaVuelo(`Desviado ${x.toFixed(1)} NM a la ${e.xtk > 0 ? "derecha" : "izquierda"}`,
        `Directo a ${e.sig.id}: rumbo ${String(Math.round(aMag(e.tc, e.var || 0)) % 360 || 360).padStart(3, "0")}°`, "var(--ambar)");
    }
  }
}
let ultimo = null;
function tick() {
  relojes();
  const e = ultimo = estado(), min = (nm) => nm / e.gs * 60;
  $("f_sig").textContent = e.sig.id;
  // v40: nombres largos (CHERREPE, MALABRIGO) en letra más chica para no pisar el rumbo en el celular
  $("f_sig").classList.toggle("largo", e.sig.id.length > 5);
  $("f_sig").classList.toggle("muylargo", e.sig.id.length > 7);
  $("f_dist").textContent = e.dSig.toFixed(1);
  $("f_tc").textContent = String(Math.round(aMag(e.tc, e.var || 0)) % 360).padStart(3, "0");     // rumbo magnético
  // en el celular se ve grande: m:ss en los últimos 10 min (cuenta regresiva al punto), minutos enteros antes
  const eteV = (e.eteSig ?? min(e.dSig)) / (S.sim || 1);
  // v40: más de 60 min en horas (4:34 h, no 274 min)
  const eteR = Math.round(eteV);
  $("f_ete").textContent = !isFinite(eteV) ? "—" : eteV < 10 ? mmss(eteV) : eteR < 60 ? eteR : `${Math.floor(eteR / 60)}:${String(eteR % 60).padStart(2, "0")}`;
  if ($("f_ete_u")) $("f_ete_u").textContent = eteV < 10 ? "" : eteR < 60 ? "min" : "h";
  $("f_dest").textContent = e.dDest.toFixed(0);
  if ($("f_dist_i")) $("f_dist").textContent = e.dSig < 10 ? e.dSig.toFixed(1) : e.dSig.toFixed(0);
  $("f_eta").textContent = e.activo ? hUtc(Date.now() + (e.eteDest ?? min(e.dDest)) * 60000 / S.sim) + "Z" : "—";
  $("f_gs").textContent = Math.round(e.gs);
  // GS medida por el GPS (promedio 45 s) o la del plan con el viento pronosticado
  $("f_gs_t").textContent = e.gsMedida ? "GS GPS" : "GS plan";
  $("f_hdg").textContent = e.hdg == null ? "—" : String(Math.round(aMag(e.hdg, e.var || 0)) % 360).padStart(3, "0");
  $("f_viento").textContent = e.viento ? `${String(Math.round(e.viento.dir)).padStart(3, "0")}/${Math.round(e.viento.vel)}` : "—";
  const ft = $("f_fuente");
  ft.textContent = e.fuente + (S.sim > 1 ? " ×" + S.sim : "");
  ft.style.background = e.tipo === "gps" ? "var(--verde)" : e.gpsErr === "permiso" ? "var(--rojo)" : e.real || e.fuente === "ESTIMADA" ? "var(--ambar)" : "var(--sub)";
  if (!ft.dataset.ayuda) { ft.dataset.ayuda = 1; ft.style.cursor = "pointer"; ft.onclick = () => { if (estado().tipo === "estimada") ayudaGps(); }; }
  pintarDR(e);
  pintarEstimados(e);
  revisarAvisos(e);

  if (e.activo && S.fase === "vuelo" && !S.abierta && !S.aterrizado && e.dDest <= S.umbral) {
    // v39: solo avisa; la carta se abre con el botón «Carta llegada» de abajo
    S.abierta = true; guardar();
    alertaVuelo(`${destino().id} a ${Math.round(e.dDest)} NM`, `Sus cartas están abajo del mapa. Escucha el ATIS${destino().atis ? " " + destino().atis : ""}`, "var(--cian)");
  }
  // la carta de tierra NO se abre sola: el piloto usa el botón EN TIERRA / EN VUELO
  if ($("overlay").classList.contains("on")) avionEnCarta();
  if (S.seccion === "mapa" && (typeof MapaVista !== "undefined")) MapaVista.redibujar();
}

// =================== controles de viento ===================
$("b_viento").onclick = () => bajarViento(false);
$("v_usar").onchange = () => { S.usarViento = $("v_usar").checked; guardar(); pintarPlan(); tick(); };
for (const k of ["vm_on", "vm_dir", "vm_vel"]) $(k).oninput = $(k).onchange = () => {
  S.vman = { on: $("vm_on").checked, dir: $("vm_dir").value, vel: $("vm_vel").value }; guardar(); pintarPlan(); tick(); };
$("b_windy").onclick = () => { const d = destino(), o = ruta()[0]; window.open(`https://www.windy.com/?${((o.lat + d.lat) / 2).toFixed(2)},${((o.lon + d.lon) / 2).toFixed(2)},8`, "_blank"); };

// =================== arranque ===================
if (!S.fecha) {   // fecha local, no UTC; si la hora de salida de hoy ya pasó, el primer plan queda para mañana
  let d = new Date(); const [h, m] = String(S.hsal || "09:00").split(":"), x = new Date(d); x.setHours(+h || 0, +m || 0, 0, 0);
  if (x.getTime() < Date.now()) d = new Date(d.getTime() + 86400000);
  S.fecha = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
aplicarTema(); pintarAvion(); pintarPlan(); enlazarCampos(document); pintarFase();
setInterval(tick, 1000);
async function mantenerPantalla() { try { if (navigator.wakeLock) await navigator.wakeLock.request("screen"); } catch (_) {} }
document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && mantenerPantalla());
mantenerPantalla();
// versión visible en «Más» (para saber si el iPad ya tiene la última). Subirla junto con VERSION de sw.js.
const APP_VERSION = "v42";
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
  // v42: «overlay» ya no va aquí: la carta no es de pantalla completa (va dentro del mapa)
  for (const id of ["app"]) { const el = $(id); if (el) { el.style.bottom = "auto"; el.style.height = h + "px"; } }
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
// al abrir: volando → el mapa; en tierra → Inicio
window.addEventListener("load", () => { irA(S.t0 ? (S.seccion || "mapa") : "mas"); tick(); });
