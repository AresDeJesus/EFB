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
  // min desde la última descarga (GitHub o, si es más nueva, la directa de met.no para METAR/TAF)
  const edad = () => M ? (Date.now() - Math.max(Date.parse(M.bajado), M.directo ? Date.parse(M.directo) : 0)) / 60000 : Infinity;
  const edadSigmet = () => M ? (Date.now() - Date.parse(M.bajado)) / 60000 : Infinity;
  const activos = () => M ? M.sigmet.filter((s) => s.hasta * 1000 > Date.now() && s.coords && s.coords.length >= 3) : [];
  const nombre = (s) => (PEL[s.peligro] || s.peligro) + (s.calif ? " " + (CAL[s.calif] || s.calif.toLowerCase()) : "");

  // ---------- respaldo directo: met.no (instituto meteorológico de Noruega) sí deja leer METAR/TAF desde el navegador ----------
  // Se usa solo si el METAR de GitHub tiene más de 70 min (GitHub a veces atrasa o salta su tarea programada).
  function leerMetar(raw) {
    const t = raw.replace(/\s+/g, " ").trim(), g = (re) => (t.match(re) || []);
    const [, d, h, mi] = g(/ (\d{2})(\d{2})(\d{2})Z/); if (!d) return null;
    const ahora = new Date(); let f = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), +d, +h, +mi);
    if (f > Date.now() + 3600000) f = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth() - 1, +d, +h, +mi);   // del mes pasado
    const v = g(/ (\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT/);
    const cavok = / CAVOK/.test(t), vm = g(/ (\d{4}) /), vsm = g(/ (\d+)SM/);
    const visib = cavok ? 10 : vm[1] ? (+vm[1] >= 9999 ? 10 : +vm[1] / 1609.34) : vsm[1] ? +vsm[1] : null;
    const clouds = [...t.matchAll(/ (FEW|SCT|BKN|OVC|VV)(\d{3})/g)].map((c) => ({ cover: c[1] === "VV" ? "OVX" : c[1], base: +c[2] * 100 }));
    const tq = g(/ (M?\d{2})\/(M?\d{2})? /), n = (s) => s == null ? null : s[0] === "M" ? -+s.slice(1) : +s;
    const q = g(/ Q(\d{4})/), a = g(/ A(\d{4})/);
    const techo = Math.min(...clouds.filter((c) => /BKN|OVC|OVX/.test(c.cover)).map((c) => c.base), 99999);
    const cat = visib == null ? null : techo < 500 || visib < 1 ? "LIFR" : techo < 1000 || visib < 3 ? "IFR" : techo <= 3000 || visib <= 5 ? "MVFR" : "VFR";
    return { raw: t, cat, obs: f / 1000, wdir: v[1] ? (v[1] === "VRB" ? "VRB" : +v[1]) : null, wspd: v[2] ? +v[2] : null, wgst: v[3] ? +v[3] : null,
      visib, clouds, temp: n(tq[1]), dewp: n(tq[2]), altim: q[1] ? +q[1] : a[1] ? Math.round(+a[1] / 100 * 33.8639) : null, directo: true };
  }
  // ---------- TAF a una hora: qué grupos rigen (base/FM/BECMG) y qué TEMPO/PROB pueden pasar ----------
  function tafEn(raw, ms) {
    if (!raw) return null;
    const t = raw.replace(/\s+/g, " ").replace(/=$/, "").trim(), ahora = new Date();
    const fecha = (dd, hh, mi = 0) => {     // DDHH del mes actual (o del siguiente/anterior si salta)
      let f = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), +dd, +hh, +mi);
      if (f < Date.now() - 20 * 86400000) f = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth() + 1, +dd, +hh, +mi);
      if (f > Date.now() + 20 * 86400000) f = Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth() - 1, +dd, +hh, +mi);
      return f;
    };
    const per = (s) => { const m = s.match(/^(\d{2})(\d{2})\/(\d{2})(\d{2})$/); return m ? [fecha(m[1], m[2]), fecha(m[3], m[4])] : null; };
    // cortar en grupos: FMddhhmm, BECMG, TEMPO, PROBnn [TEMPO]
    const partes = t.split(/ (?=FM\d{6}|BECMG |TEMPO |PROB\d{2} )/);
    const cab = partes.shift(), vig = per((cab.match(/ (\d{4}\/\d{4}) /) || [])[1] || "");
    const limpio = (s) => s.replace(/ ?T[XN]M?\d{2}\/\d{4}Z/g, "").trim();
    let base = limpio(cab.replace(/^.*? \d{4}\/\d{4} /, "")), extra = [];
    if (vig && (ms < vig[0] || ms > vig[1])) return { fuera: true, base: null, extra: [] };
    for (const p of partes) {
      if (/^FM/.test(p)) { const m = p.match(/^FM(\d{2})(\d{2})(\d{2}) (.*)$/); if (m && fecha(m[1], m[2], m[3]) <= ms) { base = limpio(m[4]); extra = []; } continue; }
      const m = p.match(/^(BECMG|TEMPO|PROB\d{2}(?: TEMPO)?) (\d{4}\/\d{4}) ?(.*)$/); if (!m) continue;
      const v = per(m[2]); if (!v) continue;
      if (m[1] === "BECMG") { if (ms >= v[0]) base = base + " → " + limpio(m[3]); }
      else if (ms >= v[0] && ms <= v[1]) extra.push(m[1] + " " + limpio(m[3]));
    }
    return { base, extra };
  }
  const tafTxt = (raw, ms, etiqueta) => {
    const r = tafEn(raw, ms); if (!r) return "";
    const h = new Date(ms).toISOString().slice(11, 16) + "Z";
    if (r.fuera) return `<div class="taf_en"><b>${etiqueta} ${h}:</b> el TAF no cubre esa hora.</div>`;
    return `<div class="taf_en"><b>TAF a tu ${etiqueta} (${h}):</b> ${esc(r.base)}${r.extra.map((x) => `<br><span class="vfrente">${esc(x)}</span>`).join("")}</div>`;
  };
  // v39: el METAR/TAF de los aeródromos de la ruta se baja DIRECTO de met.no al abrir la app y cada 5 min.
  // GitHub (cada 30 min, a veces atrasado) queda para los SIGMET y como respaldo.
  let ultimoDirecto = 0, ultimoTaf = 0;
  async function directo(forzar) {
    if (!navigator.onLine) return;
    if (!forzar && Date.now() - ultimoDirecto < 4.5 * 60000) return;
    if (!M) M = { fuente: "met.no", bajado: new Date(0).toISOString(), metar: {}, taf: {}, sigmet: [] };
    M.metar = M.metar || {}; M.taf = M.taf || {};
    const ids = [...new Set(ruta().filter((p) => p.aerodromo).map((p) => p.id))];
    if (!ids.length) return;
    ultimoDirecto = Date.now();
    const conTaf = Date.now() - ultimoTaf > 25 * 60000; if (conTaf) ultimoTaf = Date.now();
    const base = "https://api.met.no/weatherapi/tafmetar/1.0/";
    const ultimo = (txt, i) => txt.split("=").map((s) => s.replace(/\s+/g, " ").trim()).filter((s) => s.includes(i)).pop();
    await Promise.all(ids.map(async (i) => {
      try {
        const txt = await fetch(base + "metar.txt?icao=" + i, { cache: "no-store" }).then((r) => r.ok ? r.text() : "");
        const raw = ultimo(txt, i), m = raw && leerMetar(raw);
        if (m && (!M.metar[i] || m.obs > M.metar[i].obs)) { M.metar[i] = m; M.directo = new Date().toISOString(); }
        if (!conTaf) return;
        const tt = await fetch(base + "taf.txt?icao=" + i, { cache: "no-store" }).then((r) => r.ok ? r.text() : "");
        const traw = ultimo(tt, i);
        if (traw && (!M.taf[i] || M.taf[i].raw !== traw)) M.taf[i] = { raw: traw, directo: true };
      } catch (_) { /* sin respuesta: queda lo último */ }
    }));
    M.consultado = new Date().toISOString();
    localStorage.setItem("efb_meteo", JSON.stringify(M));
    avisarNuevo();
  }
  // ---------- aviso de METAR nuevo en salida o destino: destello en pantalla y vibración (sin sonido: no se oye con el motor) ----------
  const VISTO = "efb_metar_visto";
  function avisarNuevo() {
    const r = ruta(); if (!M || !r.length) return;
    let visto = {}; try { visto = JSON.parse(localStorage.getItem(VISTO) || "{}"); } catch (_) {}
    const nuevos = [];
    for (const i of [...new Set([r[0].id, r[r.length - 1].id])]) {
      const m = M.metar[i]; if (!m) continue;
      if (visto[i] && m.obs > visto[i]) nuevos.push(i);
      if (!visto[i] || m.obs > visto[i]) visto[i] = m.obs;
    }
    localStorage.setItem(VISTO, JSON.stringify(visto));
    if (!nuevos.length) return;
    let el = $("aviso_metar");
    if (!el) { el = document.createElement("button"); el.id = "aviso_metar"; document.body.appendChild(el);
      el.onclick = () => { el.classList.remove("on"); if (typeof irA === "function") irA("plan");
        if (typeof ponerPaso === "function") ponerPaso(3);
        setTimeout(() => { const c = $("mt_aeros"); if (c) c.scrollIntoView({ block: "start", behavior: "smooth" }); }, 150); }; }
    const m = M.metar[nuevos[0]];
    el.innerHTML = `<b>METAR nuevo ${nuevos.join(" y ")}</b><span>${esc(m.raw.replace(/^(METAR |SPECI )?\w{4} /, "").slice(0, 70))}</span>`;
    el.classList.remove("on"); void el.offsetWidth; el.classList.add("on");
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 20000);
    try { if (navigator.vibrate) navigator.vibrate([150, 80, 150]); } catch (_) {}
  }

  async function cargar() {
    try {
      // ?t= cambia cada minuto: así la caché de GitHub Pages (10 min) no devuelve el archivo viejo
      const r = await fetch("meteo.json?t=" + Math.floor(Date.now() / 60000), { cache: "no-cache" });
      if (r.ok) {
        const j = await r.json();
        if (j && j.bajado) {
          // conservar lo que ya se bajó directo si es más nuevo que lo de GitHub
          if (M && M.directo) for (const k of ["metar", "taf"]) for (const [i, v] of Object.entries(M[k] || {}))
            if (v.directo && (!j[k][i] || (k === "metar" ? v.obs > j[k][i].obs : true))) { j[k][i] = v; j.directo = M.directo; }
          M = j; localStorage.setItem("efb_meteo", JSON.stringify(j));
        }
      }
    } catch (_) { /* sin internet: queda la última copia */ }
    try { await directo(true); } catch (_) {}
    pintar();
    // con el METAR nuevo: pista de salida y QNH previstos en la autorización (sin tocar lo que escribió el piloto)
    if (typeof aplicarAtcPrevisto === "function") { aplicarAtcPrevisto(); if (typeof enlazarCampos === "function") enlazarCampos(document); }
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
      (M.consultado
        ? `METAR/TAF de la ruta directo de met.no: se revisa cada 5 min (última consulta ${hace(Date.parse(M.consultado))}). SIGMET de GitHub · ${ms > 0 ? hace(ms) : "sin datos"}` +
          (edadSigmet() > 180 ? ` · <span class="vfrente">SIGMET viejos: revisa el briefing de CORPAC</span>` : "")
        : `Datos de ${esc(M.fuente)} · ${hace(ms)} (${new Date(ms).toISOString().slice(11, 16)}Z)`) +
      (M.errores && M.errores.length ? ` · <span class="vfrente">${esc(M.errores.join(" · "))}</span>` : "");
    // SIGMET: primero los que tocan la ruta
    const act = sigmetRuta().sort((a, b) => (b.enVuelo - a.enVuelo) || a.d - b.d);
    const es = edadSigmet(), hs = new Date(ms).toISOString().slice(11, 16) + "Z";
    const sigViejo = es > 60 ? `<div class="aviso ${es > 120 ? "rojo" : ""}"><b>SIGMET sin actualizar desde ${hs} (${hace(ms)}).</b>
      Puede haber SIGMET nuevos que la app no ve. Toca <b>↻ Actualizar clima ahora</b> (arriba) o revísalos en aviationweather o en el briefing de CORPAC antes de salir.</div>` : "";
    $("mt_sigmet").innerHTML = sigViejo + (act.length ? act.map((s) => `<div class="aviso ${!s.enVuelo ? "info" : s.d === 0 ? "rojo" : s.d < 25 ? "" : "info"}">
        <b>SIGMET ${esc(s.serie || "")} · ${esc(nombre(s))}</b> ${fl(s.base)}–${fl(s.tope)} · hasta ${hz(s.hasta)}
        · ${s.d === 0 ? "<b>CRUZA TU RUTA</b>" : `a ${Math.round(s.d)} NM de la ruta`}${s.enVuelo ? "" : " · <b>vence antes de tu salida</b> (revisa si lo renuevan)"}
        <details><summary>Texto</summary><pre class="crudo">${esc(s.raw || "")}</pre></details></div>`).join("")
      : es > 60 ? `<div class="aviso info">En los datos de las ${hs} no queda ningún SIGMET vigente (no quiere decir que no haya ahora).</div>`
      : `<div class="aviso info" style="border-color:var(--verde)">Sin SIGMET vigentes en la FIR Lima.</div>`);
    // aeródromos: los de la ruta primero
    const VV = typeof ventanaVuelo === "function" ? ventanaVuelo() : { ini: Date.now(), fin: Date.now() };
    const ids = ruta().map((p) => p.id), otros = Object.keys(Object.assign({}, M.metar, M.taf)).filter((i) => !ids.includes(i)).sort();
    const tarjeta = (i) => {
      const m = M.metar[i], t = M.taf[i];
      const cat = m && m.cat ? `<span class="cat ${CAT[m.cat] || ""}">${m.cat}</span>` : "";
      const mv = m && Date.now() - m.obs * 1000 > 3 * 3600000;
      // edad del METAR con color: verde hasta 45 min, ámbar hasta 90, rojo después (en Perú sale cada hora)
      const min = m ? (Date.now() - m.obs * 1000) / 60000 : Infinity, ce = min <= 45 ? "ok" : min <= 90 ? "med" : "mal";
      return `<div class="aero"><div class="aero_t"><b>${i}</b> ${mv ? "" : cat} ${m ? `<span class="edad_m ${ce}">${new Date(m.obs * 1000).toISOString().slice(11, 16)}Z · ${hace(m.obs * 1000)}${mv ? " · METAR viejo" : ""}</span>` : `<small>sin METAR</small>`}</div>` +
        (m ? `<pre class="crudo${mv ? " tachado" : ""}">${esc(m.raw)}</pre>` : "") +
        (t && i === ids[0] ? tafTxt(t.raw, VV.ini, "salida") : "") + (t && i === ids[ids.length - 1] && ids.length > 1 ? tafTxt(t.raw, VV.fin, "llegada") : "") +
        (t ? `<pre class="crudo taf">${esc(t.raw)}</pre>` : "") + "</div>";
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
    }
  }
  // aviso arriba a la izquierda, sin tapar los botones de zoom (columna derecha); devuelve el alto ocupado
  function aviso(cx, W) {
    const cruza = activos().find((s) => distRutaArea(s) === 0), es = edadSigmet();
    if (cruza || (M && es > 60)) {
      const t = cruza ? `⚠ SIGMET ${nombre(cruza)} cruza la ruta · hasta ${hz(cruza.hasta)}`
        : `⚠ SIGMET sin actualizar (${hace(Date.parse(M.bajado))}): revísalos aparte`;
      cx.font = "800 14px -apple-system,Segoe UI";
      const max = Math.min(460, W - 110), lineas = [];
      for (const pal of t.split(" ")) {
        const ult = lineas[lineas.length - 1];
        if (ult != null && cx.measureText(ult + " " + pal).width <= max - 24) lineas[lineas.length - 1] = ult + " " + pal; else lineas.push(pal);
      }
      const w = Math.max(...lineas.map((l) => cx.measureText(l).width)) + 24, h = 12 + lineas.length * 19, x = 10, y = 10;
      cx.fillStyle = cruza ? "#b3261ee6" : "#a16207e6"; cx.beginPath(); cx.roundRect ? cx.roundRect(x, y, w, h, 8) : cx.rect(x, y, w, h); cx.fill();
      cx.fillStyle = "#fff"; lineas.forEach((l, i) => cx.fillText(l, x + 12, y + 21 + i * 19));
      return y + h;
    }
    return 0;
  }

  // «Actualizar clima ahora»: el piloto corre el robot en GitHub; la app revisa cada 20 s (5 min) hasta ver datos nuevos
  let espera = null;
  function esperarNuevo() {
    const antes = M ? M.bajado : "", t0 = Date.now(), txt = $("mt_ahora_txt");
    clearInterval(espera);
    if (txt) txt.innerHTML = "Esperando los datos nuevos de GitHub… (se revisa solo cada 20 s)";
    espera = setInterval(async () => {
      await cargar();
      const listo = M && M.bajado !== antes, fin = Date.now() - t0 > 5 * 60000;
      if (!listo && !fin) return;
      clearInterval(espera);
      if (txt) txt.innerHTML = listo ? `<b style="color:var(--verde)">✓ Clima actualizado</b> (${hace(Date.parse(M.bajado))}).`
        : "No llegaron datos nuevos en 5 min. ¿Tocaste <b>Run workflow</b> dos veces? Puedes intentarlo de nuevo.";
    }, 20000);
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#mt_ahora")) esperarNuevo(); });

  cargar();
  setInterval(() => { if (navigator.onLine && !document.hidden) cargar(); }, 10 * 60000);
  // METAR directo cada 5 min (cargar ya lo hace al abrir y cada 10 min); repinta la edad cada minuto
  setInterval(async () => { if (navigator.onLine && !document.hidden) { try { await directo(false); } catch (_) {} pintar(); } }, 5 * 60000);
  setInterval(() => { if (!document.hidden && S.seccion === "plan") pintar(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && navigator.onLine) cargar(); });
  // enVuelo: vigente en algún momento entre tu salida y tu llegada (margen 30 min)
  const sigmetRuta = () => {
    const v = typeof ventanaVuelo === "function" ? ventanaVuelo() : { ini: Date.now(), fin: Date.now() };
    return activos().map((s) => Object.assign({ d: distRutaArea(s), nombre: nombre(s),
      enVuelo: s.hasta * 1000 >= v.ini - 30 * 60000 && (s.desde || 0) * 1000 <= v.fin + 30 * 60000 }, s));
  };
  return { cargar, pintar, dibujar, aviso, edadSigmet, tafTxt, tafEn, datos: () => M, sigmetRuta, hace, edad };
})();
