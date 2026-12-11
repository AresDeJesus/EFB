"use strict";
// =================== clima y peligros de la ruta ===================
// meteo.json lo deja GitHub Actions cada 30 min (meteo.py ← aviationweather.gov: METAR, TAF y SIGMET de la FIR Lima).
// La app lo lee de su mismo sitio (aviationweather.gov no deja leerlo directo desde el navegador) y guarda
// la última copia para usarla sin internet.
const Meteo = (() => {
  let M = null;
  try { M = JSON.parse(localStorage.getItem("efb_meteo") || "null"); } catch (_) { M = null; }
  const PEL = { TS: "Tormentas", TSGR: "Tormentas con granizo", TURB: "Turbulencia", ICE: "Engelamiento", MTW: "Onda de montaña",
    VA: "Ceniza volcánica", TC: "Ciclón tropical", DS: "Tormenta de polvo", SS: "Tormenta de arena", RDOACT: "Nube radiactiva" };
  const CAL = { EMBD: "embebidas", OBSC: "oscurecidas", FRQ: "frecuentes", SQL: "en línea de turbonada", ISOL: "aisladas",
    OCNL: "ocasionales", SEV: "severa", MOD: "moderada", HVY: "fuertes" };
  const CAT = { VFR: "verde", MVFR: "azul", IFR: "rojo", LIFR: "mag" };
  const hz = (s) => new Date(s * 1000).toISOString().slice(11, 16) + "Z";
  const hace = (ms) => { const m = Math.max(0, Math.round((Date.now() - ms) / 60000)); return m < 60 ? `hace ${m} min` : `hace ${Math.floor(m / 60)} h ${m % 60} min`; };
  const fl = (ft) => ft == null ? "SFC" : ft >= 18000 ? "FL" + String(Math.round(ft / 100)).padStart(3, "0") : ft + " ft";

  // ---------- geometría en NM locales (x este, y norte) ----------
  const xy = (p, ref) => [(p[1] - ref[1]) * Math.cos(rad(ref[0])) * 60, (p[0] - ref[0]) * 60];
  function dentro(pt, poly) {               // pt y poly en [lat, lon]
    let d = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [yi, xi] = poly[i], [yj, xj] = poly[j];
      if ((yi > pt[0]) !== (yj > pt[0]) && pt[1] < (xj - xi) * (pt[0] - yi) / (yj - yi) + xi) d = !d;
    }
    return d;
  }
  function distSeg(p, a, b) {                // NM de p al segmento ab (planos locales)
    const [px, py] = p, [ax, ay] = a, [bx, by] = b, dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L));
    return Math.hypot(px - ax - t * dx, py - ay - t * dy);
  }
  // distancia mínima (NM) de la ruta al área: 0 si la cruza
  function distRutaArea(s) {
    const r = ruta(), pts = [];
    for (let i = 1; i < r.length; i++) {
      const n = Math.max(1, Math.ceil(dist(r[i - 1], r[i]) / 2));
      for (let k = 0; k <= n; k++) pts.push([r[i - 1].lat + (r[i].lat - r[i - 1].lat) * k / n, r[i - 1].lon + (r[i].lon - r[i - 1].lon) * k / n]);
    }
    let min = Infinity;
    for (const p of pts) {
      if (dentro(p, s.coords)) return 0;
      const q = xy(p, p);
      for (let i = 0, j = s.coords.length - 1; i < s.coords.length; j = i++) min = Math.min(min, distSeg(q, xy(s.coords[j], p), xy(s.coords[i], p)));
    }
    return min;
  }
  const edad = () => M ? (Date.now() - Date.parse(M.bajado)) / 60000 : Infinity;     // min desde la última descarga
  const activos = () => M ? M.sigmet.filter((s) => s.hasta * 1000 > Date.now() && s.coords && s.coords.length >= 3) : [];
  const nombre = (s) => (PEL[s.peligro] || s.peligro) + (s.calif ? " " + (CAL[s.calif] || s.calif.toLowerCase()) : "");

  async function cargar() {
    try {
      const r = await fetch("meteo.json", { cache: "no-cache" });
      if (r.ok) { const j = await r.json(); if (j && j.bajado) { M = j; localStorage.setItem("efb_meteo", JSON.stringify(j)); } }
    } catch (_) { /* sin internet: queda la última copia */ }
    pintar();
    if (typeof MapaVista !== "undefined") MapaVista.redibujar();
    if (typeof pintarInicio === "function" && S.seccion === "mas") pintarInicio();
  }

  function pintar() {
    const est = $("mt_estado"); if (!est) return;
    if (!M) { est.innerHTML = "Todavía no hay datos. Se bajan solos cuando hay internet."; $("mt_sigmet").innerHTML = $("mt_aeros").innerHTML = ""; return; }
    const ms = Date.parse(M.bajado), e = edad(), ids0 = ruta().filter((p) => p.aerodromo).map((p) => p.id);
    $("mt_awc").href = "https://aviationweather.gov/data/metar/?ids=" + encodeURIComponent((ids0.length ? ids0 : ["SPIM"]).join(",")) + "&hours=0&taf=1";
    est.innerHTML = (e > 180 ? `<div class="aviso rojo">CLIMA VIEJO: lo último es de ${hace(ms)}. No lo uses para decidir: mira el respaldo de abajo o el briefing de CORPAC.</div>`
      : e > 90 ? `<div class="aviso">Clima desactualizado (${hace(ms)}): ${navigator.onLine ? "la actualización automática se retrasó; usa el respaldo de abajo" : "sin internet"}.</div>` : "") +
      `Datos de ${esc(M.fuente)} · ${hace(ms)} (${new Date(ms).toISOString().slice(11, 16)}Z)` +
      (M.errores && M.errores.length ? ` · <span class="vfrente">${esc(M.errores.join(" · "))}</span>` : "");
    // SIGMET: primero los que tocan la ruta
    const act = activos().map((s) => Object.assign({ d: distRutaArea(s) }, s)).sort((a, b) => a.d - b.d);
    $("mt_sigmet").innerHTML = act.length ? act.map((s) => `<div class="aviso ${s.d === 0 ? "rojo" : s.d < 25 ? "" : "info"}">
        <b>SIGMET ${esc(s.serie || "")} · ${esc(nombre(s))}</b> ${fl(s.base)}–${fl(s.tope)} · hasta ${hz(s.hasta)}
        · ${s.d === 0 ? "<b>CRUZA TU RUTA</b>" : `a ${Math.round(s.d)} NM de la ruta`}
        <details><summary>Texto</summary><pre class="crudo">${esc(s.raw || "")}</pre></details></div>`).join("")
      : `<div class="aviso info" style="border-color:var(--verde)">Sin SIGMET vigentes en la FIR Lima.</div>`;
    // aeródromos: los de la ruta primero
    const ids = ruta().map((p) => p.id), otros = Object.keys(Object.assign({}, M.metar, M.taf)).filter((i) => !ids.includes(i)).sort();
    const tarjeta = (i) => {
      const m = M.metar[i], t = M.taf[i];
      const cat = m && m.cat ? `<span class="cat ${CAT[m.cat] || ""}">${m.cat}</span>` : "";
      const mv = m && Date.now() - m.obs * 1000 > 3 * 3600000;
      return `<div class="aero"><div class="aero_t"><b>${i}</b> ${mv ? "" : cat} <small class="${mv ? "vfrente" : ""}">${m ? hace(m.obs * 1000) + (mv ? " · METAR viejo" : "") : "sin METAR"}</small></div>` +
        (m ? `<pre class="crudo${mv ? " tachado" : ""}">${esc(m.raw)}</pre>` : "") + (t ? `<pre class="crudo taf">${esc(t.raw)}</pre>` : "") + "</div>";
    };
    $("mt_aeros").innerHTML = ids.map(tarjeta).join("") +
      (otros.length ? `<details><summary>Otros aeródromos (${otros.length})</summary>${otros.map(tarjeta).join("")}</details>` : "");
  }

  // ---------- sobre el mapa ----------
  function dibujar(cx, P, W) {
    const act = activos(); if (!act.length) return;
    let cruza = null;
    for (const s of act) {
      const ts = /^TS/.test(s.peligro), col = ts ? "224,64,64" : "224,166,64";
      cx.beginPath(); s.coords.forEach(([la, lo], i) => { const [x, y] = P(la, lo); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }); cx.closePath();
      cx.fillStyle = `rgba(${col},0.16)`; cx.fill();
      cx.setLineDash([10, 6]); cx.strokeStyle = `rgba(${col},0.9)`; cx.lineWidth = 2; cx.stroke(); cx.setLineDash([]);
      if (!cruza && distRutaArea(s) === 0) cruza = s;
    }
    if (cruza) {                              // aviso arriba al centro
      const t = `⚠ SIGMET ${nombre(cruza)} cruza la ruta · hasta ${hz(cruza.hasta)}`;
      cx.font = "800 14px -apple-system,Segoe UI"; const w = cx.measureText(t).width + 24, x = (W - w) / 2, y = 10;
      cx.fillStyle = "#b3261ee6"; cx.beginPath(); cx.roundRect ? cx.roundRect(x, y, w, 30, 8) : cx.rect(x, y, w, 30); cx.fill();
      cx.fillStyle = "#fff"; cx.fillText(t, x + 12, y + 20);
    }
  }

  cargar();
  setInterval(() => { if (navigator.onLine && !document.hidden) cargar(); }, 10 * 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && navigator.onLine) cargar(); });
  const sigmetRuta = () => activos().map((s) => Object.assign({ d: distRutaArea(s), nombre: nombre(s) }, s));
  return { cargar, pintar, dibujar, datos: () => M, sigmetRuta, hace, edad };
})();
