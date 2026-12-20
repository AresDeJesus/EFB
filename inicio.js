"use strict";
// =================== INICIO (modo tierra) ===================
// Pantalla de inicio cuando no estás volando: el vuelo planeado, el clima de salida y llegada
// (viento en cada pista, altitud de densidad, puesta del sol), la bitácora y todas las herramientas.

// ---------- sol (algoritmo del Almanac for Computers, cenit 90.833°: borde superior con refracción) ----------
function horaSol(lat, lon, ms, salida) {
  const d = new Date(ms - 5 * 3600000);                       // día local de Perú (UTC−5)
  const y = d.getUTCFullYear(), mo = d.getUTCMonth(), dd = d.getUTCDate();
  const N = Math.round((Date.UTC(y, mo, dd) - Date.UTC(y, 0, 0)) / 86400000);
  const lh = lon / 15, t = N + ((salida ? 6 : 18) - lh) / 24, M = 0.9856 * t - 3.289;
  let L = (M + 1.916 * Math.sin(rad(M)) + 0.020 * Math.sin(rad(2 * M)) + 282.634 + 360) % 360;
  let RA = (deg(Math.atan(0.91764 * Math.tan(rad(L)))) + 360) % 360;
  RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
  const sd = 0.39782 * Math.sin(rad(L)), cd = Math.cos(Math.asin(sd));
  const cH = (Math.cos(rad(90.833)) - sd * Math.sin(rad(lat))) / (cd * Math.cos(rad(lat)));
  if (cH > 1 || cH < -1) return null;
  const H = (salida ? 360 - deg(Math.acos(cH)) : deg(Math.acos(cH))) / 15;
  const UT = ((H + RA - 0.06571 * t - 6.622 - lh) % 24 + 24) % 24;
  return Date.UTC(y, mo, dd) + UT * 3600000 + (UT < 5 ? 86400000 : 0);   // atardecer en Perú: después de 0 UTC
}
const hLocal = (ms) => new Date(ms - 5 * 3600000).toISOString().slice(11, 16);

// ---------- viento en cada pista (METAR: dirección VERDADERA; pistas: QFU magnético de la 10-9) ----------
function vientoPistas(p, m) {
  if (!p.pistas || !m || m.wspd == null) return null;
  if (m.wdir === "VRB" || m.wdir == null || m.wspd < 1) return { calma: m.wspd < 1, vrb: m.wdir === "VRB", vel: m.wspd, gst: m.wgst };
  const wMag = aMag(+m.wdir, p.var || 0);
  const r = p.pistas.map(([id, qfu]) => {
    const a = rad(wMag - qfu), k = (v) => v == null ? null : { frente: v * Math.cos(a), cruz: Math.abs(v * Math.sin(a)) };
    return { id, qfu, ...k(m.wspd), raf: k(m.wgst), lado: Math.sin(a) > 0 ? "derecha" : "izquierda" };
  }).sort((a, b) => b.frente - a.frente);
  return { mejor: r[0], todas: r, wMag, vel: m.wspd, gst: m.wgst };
}
// ---------- altitud de presión y densidad (fórmulas de tus notas) ----------
function densidad(p, m) {
  if (!m || m.altim == null || m.temp == null || p.elev == null) return null;
  const pa = (29.92 - m.altim / 33.8639) * 1000 + p.elev, isa = 15 - 2 * pa / 1000;
  return { pa: Math.round(pa), da: Math.round(pa + (m.temp - isa) * 120), oat: m.temp, qnh: m.altim };
}

// v39 rediseño: sin cápsulas ni cadenas con «·». Cada dato con su nombre chico encima y la cifra grande;
// la categoría de vuelo (VFR…) en el color de la raya de la izquierda y en texto.
function bloqueAero(id, rol) {
  const p = punto(id), M = typeof Meteo !== "undefined" ? Meteo.datos() : null, m0 = M && M.metar[id];
  const viejo = m0 && Date.now() - m0.obs * 1000 > 3 * 3600000, m = viejo ? null : m0;   // METAR de más de 3 h: no se usa
  const sal = /SALIDA/i.test(rol), cab = (cat, extra) => `<div class="ad_cab"><span class="ad_rol">${sal ? "Salida" : "Llegada"}</span>${extra || ""}</div>
    <div class="ad_nom"><b>${esc(id)}</b><span>${esc(p.nombre || "")}</span>${cat || ""}</div>`;
  if (viejo) return `<div class="ad">${cab("", `<span class="ad_edad mal">METAR de hace ${Meteo.hace(m0.obs * 1000).replace("hace ", "")}</span>`)}
    <p class="ad_nota">Ese METAR es muy viejo: no calculo viento en pista ni densidad. Revisa el clima actual.</p></div>`;
  const xw = (AVIONES[S.avion] || {}).xw, CAT = { VFR: "verde", MVFR: "azul", IFR: "rojo", LIFR: "mag" };
  const edadMin = m ? (Date.now() - m.obs * 1000) / 60000 : 0;
  const edad = m ? `<span class="ad_edad ${edadMin <= 45 ? "" : edadMin <= 90 ? "med" : "mal"}">METAR ${new Date(m.obs * 1000).toISOString().slice(11, 16)}Z, ${Meteo.hace(m.obs * 1000)}</span>`
    : p.aerodromo ? `<span class="ad_edad">sin METAR</span>` : "";
  const cat = m && m.cat ? `<i class="ad_cat ${CAT[m.cat] || ""}">${m.cat}</i>` : "";
  let h = `<div class="ad ${m && m.cat ? "c_" + (CAT[m.cat] || "") : ""}">${cab(cat, edad)}`;
  const dato = (k, v, u, cls) => `<div class="ad_d ${cls || ""}"><small>${k}</small><b>${v}${u ? `<u>${u}</u>` : ""}</b></div>`;
  const v = vientoPistas(p, m);
  let fila = "";
  if (v && v.mejor) {
    const b = v.mejor, cr = Math.round(b.cruz), crR = b.raf ? Math.round(b.raf.cruz) : null, pasa = xw && Math.max(cr, crR || 0) > xw;
    fila += dato("Pista", b.id) +
      (b.frente >= 0 ? dato("De frente", Math.round(b.frente), "kt") : dato("De cola", Math.round(-b.frente), "kt", "malo")) +
      dato(`Cruzado ${b.lado === "izquierda" ? "izq." : "der."}${xw ? `, máx. ${xw}` : ""}`, cr + (crR != null ? `–${crR}` : ""), "kt", pasa ? "malo" : "");
    h += `<div class="ad_fila">${fila}</div>`;
    if (pasa) h += `<p class="ad_nota malo">El cruzado pasa el máximo demostrado del ${esc(S.avion)} (${xw} kt).</p>`;
  } else if (v) h += `<div class="ad_fila">${dato("Viento", v.calma ? "Calma" : "Variable " + v.vel, v.calma ? "" : "kt")}</div>`;
  const d = densidad(p, m);
  // v41: QNH en inHg (el altímetro del Cessna), con los hPa del METAR en chico
  if (d) h += `<div class="ad_fila">${dato(`QNH (${d.qnh} hPa)`, (d.qnh / 33.8639).toFixed(2), "inHg")}${dato("Temperatura", d.oat, "°C")}${dato("Densidad", d.da.toLocaleString("es"), "ft")}</div>`;
  // pronóstico a tu hora: salida (en el de salida) o llegada (en el de llegada), en palabras cortas
  const taf = M && M.taf && M.taf[id], VV = ventanaVuelo(), ms = sal ? VV.ini : VV.fin;
  const r = taf && Meteo.tafEn ? Meteo.tafEn(taf.raw, ms) : null;
  if (r) h += r.fuera ? `<p class="ad_nota">El TAF no cubre tu hora de ${sal ? "salida" : "llegada"}.</p>`
    : `<div class="ad_taf"><small>Pronóstico a tu ${sal ? "salida" : "llegada"}, ${new Date(ms).toISOString().slice(11, 16)}Z</small><p>${esc(r.base)}</p>` +
      r.extra.map((x) => `<p class="ad_temp"><small>${/^TEMPO/.test(x) ? "a ratos" : /^PROB(\d+)/.test(x) ? "probable " + x.match(/^PROB(\d+)/)[1] + " %" : ""}</small> ${esc(x.replace(/^(PROB\d+ )?TEMPO |^PROB\d+ /, ""))}</p>`).join("") + `</div>`;
  return h + "</div>";
}

// ---------- «Antes de salir»: lo que falta revisar para este vuelo ----------
// Los automáticos se calculan; los manuales los marca el piloto y se reinician al cambiar ruta o fecha.
function clavePrep() { return rutaIds().join("-") + "|" + S.fecha; }
function prepManual() { if (!S.prep || S.prep.clave !== clavePrep()) S.prep = { clave: clavePrep(), m: {} }; return S.prep.m; }
function estadoPrep() {
  const em = typeof Meteo !== "undefined" ? Meteo.edad() : Infinity, n = typeof Notam !== "undefined" ? Notam.resumen() : { nada: true };
  const vEdad = S.viento ? (Date.now() - S.viento.bajado) / 60000 : Infinity, m = prepManual();
  return {
    p1: S._altMal ? "mal" : "ok",
    p2: vEdad < 180 ? "ok" : S.viento ? "viejo" : "falta",
    // clima listo solo si el METAR Y los SIGMET están al día (los SIGMET solo llegan por GitHub)
    p3: em < 90 && Meteo.edadSigmet() < 90 ? (Meteo.sigmetRuta().some((s) => s.d === 0 && s.enVuelo) ? "mal" : "ok") : Math.max(em, Meteo.edadSigmet()) < 180 ? "viejo" : em < 180 ? "viejo" : "falta",
    p4: n.nada ? "falta" : n.viejo ? "viejo" : n.rojos.length ? "mal" : "ok",
    p5: m.p5 ? "ok" : "falta", pyb: m.pyb ? "ok" : "falta", perf: m.perf ? "ok" : "falta", comb: m.comb ? "ok" : "falta",
  };
}
function htmlPrep() {
  const E = estadoPrep(), T = tramos(), min = minutosHasta(0, T[T.length - 1].acc, horaSalida()), gph = (AVIONES[S.avion] || {}).gph;
  const items = [
    ["p1", "Ruta y altitud", rutaIds().join(" → ") + `, ${S.alt} ft ${S.reglas || "VFR"}`, "plan:1"],
    ["p2", "Viento y mejor altitud", S.viento ? "pronóstico " + Meteo.hace(S.viento.bajado) : "sin descargar", "plan:2"],
    ["p3", "Clima y SIGMET", typeof Meteo !== "undefined" && Meteo.datos() ? "METAR " + Meteo.hace(Date.now() - Meteo.edad() * 60000) + ", SIGMET " + Meteo.hace(Date.now() - Meteo.edadSigmet() * 60000) : "sin datos", "plan:3"],
    ["p4", "NOTAM", S.notam ? "pegados " + Meteo.hace(S.notam.t) : "copiar de CORPAC y pegar", "plan:4"],
    ["pyb", "Peso y balance", S.avion, "pre:pyb", 1],
    ["perf", "Performance despegue y aterrizaje", "con la altitud de densidad de hoy", "pre:perf", 1],
    ["comb", "Combustible", gph ? (() => { const c = combustible(); return `mínimo a bordo ${c.req.toFixed(1)} gal (viaje ${c.viaje.toFixed(1)} + rodaje ${c.rodaje.toFixed(1)} + reserva ${c.resMin} min)` + (c.sobra < 0 ? ". No alcanza" : ""); })() : "", "plan:1", 1],
    ["p5", "Salida y llegada (ATC, cartas)", "autorización, frecuencias, carta de llegada", "plan:5", 1],
  ];
  const ic = { ok: "✓", mal: "!", viejo: "↻", falta: "" }, hechos = items.filter((i) => E[i[0]] === "ok").length;
  return `<div class="card prep"><h2>Antes de salir <small>${hechos}/${items.length}</small></h2>` + items.map(([k, tit, sub, acc, manual]) =>
    `<div class="prep_f ${E[k]}"><button class="prep_c" ${manual ? `data-marca="${k}"` : "disabled"} title="${manual ? "Marcar hecho" : "Se revisa solo"}">${ic[E[k]]}</button>
      <button class="prep_t" data-acc="${acc}"><b>${tit}</b><small>${esc(sub)}</small></button><span class="prep_ir">›</span></div>`).join("") +
    `<p class="nota">Los 4 primeros se revisan solos. Los demás márcalos tú (se borran al cambiar la ruta o la fecha).</p></div>`;
}
function pintarInicio() {
  const el = $("inicio_hero"); if (!el) return;
  const ids = rutaIds(), T = tramos(), tot = T[T.length - 1].acc, ms = horaSalida(), min = minutosHasta(0, tot, ms);
  const gph = (AVIONES[S.avion] || {}).gph, o = punto(ids[0]), dst = punto(ids[ids.length - 1]);
  const llegada = ms + min * 60000, ocaso = horaSol(dst.lat, dst.lon, ms, false);
  const sig = typeof Meteo !== "undefined" ? Meteo.sigmetRuta() : [], cruzan = sig.filter((s) => s.d === 0 && s.enVuelo),
        cerca = sig.filter((s) => s.d > 0 && s.d < 25 && s.enVuelo), antes = sig.filter((s) => s.d === 0 && !s.enVuelo), VV = ventanaVuelo();
  const volando = !!S.t0;
  // v39 rediseño: frase normal arriba y los datos como instrumentos (nombre chico, cifra grande), sin «·»
  const dia = S.fecha ? new Date(S.fecha + "T12:00").toLocaleDateString("es", { weekday: "long", day: "numeric", month: "long" }) : "hoy";
  const D = (k, v, u) => `<div class="ad_d"><small>${k}</small><b>${v}${u ? `<u>${u}</u>` : ""}</b></div>`;
  let h = `<div class="card ini_plan">
    <small class="ini_k">${volando ? "En vuelo" : "Vuelo planeado"} en el ${esc(S.avion)}, ${esc(dia)}${S.hsal ? " a las " + esc(S.hsal) : ""}</small>
    <div class="ini_ruta">${ids.map(esc).join(" → ")}</div>
    <div class="ad_fila ini_dat">${D("Distancia", tot.toFixed(0), "NM")}${D("Tiempo", hm(min))}${D("Altitud", S.alt, "ft")}
      ${gph ? D("Combustible mín.", combustible().req.toFixed(1), "gal") : ""}${D("Llegada", hLocal(llegada), "loc")}
      ${ocaso ? D("Puesta del sol", hLocal(ocaso), "loc") : ""}</div>`;
  if (ocaso && llegada > ocaso - 30 * 60000) h += `<div class="aviso rojo">Llegas ${llegada > ocaso ? "después de" : "a menos de 30 min de"} la puesta del sol en ${esc(ids[ids.length - 1])} (${hLocal(ocaso)} local).</div>`;
  if (S._altMal) h += `<div class="aviso rojo">La altitud ${S.alt} ft tiene un aviso (tabla semicircular o terreno): revísala en Planificar vuelo.</div>`;
  if (cruzan.length) h += cruzan.map((s) => `<div class="aviso rojo">SIGMET de ${esc(s.nombre).toLowerCase()} cruza la ruta hasta las ${new Date(s.hasta * 1000).toISOString().slice(11, 16)}Z</div>`).join("");
  else if (cerca.length) h += `<div class="aviso">SIGMET a menos de 25 NM de la ruta: ${cerca.map((s) => esc(s.nombre)).join(", ")}</div>`;
  if (!cruzan.length && antes.length) h += `<div class="aviso info">SIGMET ${esc(antes[0].nombre)} cruza la ruta pero vence a las ${new Date(antes[0].hasta * 1000).toISOString().slice(11, 16)}Z, antes de tu salida. Revisa antes de salir si lo renovaron.</div>`;
  if (VV.salPasada) h = h.replace(`<div class="ini_ruta">`, `<div class="aviso">Tu hora de salida (${esc(S.hsal || "")} del ${esc(S.fecha || "")}) ya pasó: cámbiala en Planificar vuelo → 1 Ruta para que el clima, los SIGMET y el sol sean los de tu vuelo.</div><div class="ini_ruta">`);
  // clima viejo y NOTAM
  const em = typeof Meteo !== "undefined" ? Meteo.edad() : Infinity;
  const es = typeof Meteo !== "undefined" ? Meteo.edadSigmet() : Infinity;
  if (es > 60 && es < Infinity && em <= 180) h += `<div class="aviso">SIGMET sin actualizar (${Meteo.hace(Date.now() - es * 60000)}): puede haber SIGMET nuevos que la app no ve. Actualízalos en Planificar vuelo → 3 Clima, o revísalos en aviationweather o CORPAC.</div>`;
  if (em > 180) h += `<div class="aviso rojo">Clima viejo (${em === Infinity ? "sin datos" : Meteo.hace(Date.now() - em * 60000)}): no decidas con él. Revísalo en Planificar vuelo → respaldo.</div>`;
  // aquí solo lo crítico; lo pendiente está en «Antes de salir»
  if (typeof Notam !== "undefined" && !volando) {
    const n = Notam.resumen();
    if (!n.nada) h += n.rojos.map((x) => `<div class="aviso rojo">NOTAM ${esc(x.lugares.join(" "))}: ${esc(x.E.slice(0, 110))}${x.E.length > 110 ? "…" : ""}</div>`).join("");
  }
  h += `<div class="ini_btns"><button class="btn" id="ini_plan">✈ Planificar vuelo</button><button class="btn gris" id="ini_mapa">⌖ ${volando ? "Volver al mapa" : "Ver en el mapa"}</button></div></div>`;
  if (!volando) h += htmlPrep();
  h += `<div class="col2 ini_ads"><div class="card">${bloqueAero(ids[0], "SALIDA")}</div><div class="card">${bloqueAero(ids[ids.length - 1], "LLEGADA")}</div></div>`;
  // bitácora
  const B = (S.bitacora || []).slice(-5).reverse();
  // lista de dos líneas por vuelo (la tabla de 6 columnas se salía de la tarjeta en el celular)
  const hmin = (ms) => { const m = Math.round(ms / 60000); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`; };
  if (B.length) h += `<div class="card"><h2>Bitácora de este aparato</h2><div class="bita">` +
    B.map((b) => `<div class="bita_f"><div class="bita_l1"><b>${esc(b.ruta.replace(/→/g, " → "))}</b><span>${esc(b.avion)}</span></div>
      <div class="bita_l2"><span>${new Date(b.desp - 5 * 3600000).toISOString().slice(0, 10).split("-").reverse().join("/")}</span>
      <span>${hLocal(b.desp)} → ${b.ater ? hLocal(b.ater) : "en vuelo"} <small>(${hUtc(b.desp)}Z → ${b.ater ? hUtc(b.ater) + "Z" : "…"})</small></span><b>${b.ater ? hmin(b.ater - b.desp) : "—"}</b></div></div>`).join("") +
    `</div><p class="nota">Horas locales (y UTC entre paréntesis) de los botones EN VUELO y EN TIERRA. Pásalas a tu bitácora oficial.</p></div>`;
  el.innerHTML = h;
  $("ini_plan").onclick = () => irA("plan", 1);
  el.querySelectorAll(".prep [data-acc]").forEach((b) => b.onclick = () => { const [s, p] = b.dataset.acc.split(":"); irA(s, p); });
  el.querySelectorAll("[data-marca]").forEach((b) => b.onclick = () => { const m = prepManual(); m[b.dataset.marca] = !m[b.dataset.marca]; guardar(); pintarInicio(); });
  $("ini_mapa").onclick = () => irA("mapa");
}
