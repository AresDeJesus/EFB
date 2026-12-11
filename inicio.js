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

function bloqueAero(id, rol) {
  const p = punto(id), M = typeof Meteo !== "undefined" ? Meteo.datos() : null, m0 = M && M.metar[id];
  const viejo = m0 && Date.now() - m0.obs * 1000 > 3 * 3600000, m = viejo ? null : m0;   // METAR de más de 3 h: no se usa
  if (viejo) return `<div class="ini_ad"><div class="ini_ad_t"><small>${rol}</small><b>${esc(id)}</b> ${esc(p.nombre || "")}</div>
    <div class="aviso">METAR viejo (${Meteo.hace(m0.obs * 1000)}): sin viento en pista ni densidad. Revisa el clima actual.</div></div>`;
  const xw = (AVIONES[S.avion] || {}).xw;
  let h = `<div class="ini_ad"><div class="ini_ad_t"><small>${rol}</small><b>${esc(id)}</b> ${esc(p.nombre || "")}`;
  if (m && m.cat) h += ` <span class="cat ${{ VFR: "verde", MVFR: "azul", IFR: "rojo", LIFR: "mag" }[m.cat] || ""}">${m.cat}</span>`;
  h += m ? ` <small>${Meteo.hace(m.obs * 1000)}</small>` : p.aerodromo ? ` <small>sin METAR</small>` : "";
  h += "</div>";
  const v = vientoPistas(p, m);
  if (v && v.mejor) {
    const b = v.mejor, cr = Math.round(b.cruz), crR = b.raf ? Math.round(b.raf.cruz) : null, pasa = xw && Math.max(cr, crR || 0) > xw;
    h += `<div class="ini_l"><span>Pista ${b.id}</span> <b>${b.frente >= 0 ? Math.round(b.frente) + " kt de frente" : `<span class="vfrente">${Math.round(-b.frente)} kt de cola</span>`}</b>
      · <b class="${pasa ? "vfrente" : ""}">${cr} kt cruzado ${b.lado}${crR != null ? ` (ráfaga ${crR})` : ""}</b>
      ${xw ? `<small> · máx. demostrado ${S.avion} ${xw} kt</small>` : ""}</div>`;
    if (pasa) h += `<div class="aviso rojo" style="margin:6px 0">Cruzado por encima del máximo demostrado del ${S.avion} (${xw} kt).</div>`;
  } else if (v) h += `<div class="ini_l">Viento ${v.calma ? "en calma" : "variable " + v.vel + " kt"}</div>`;
  const d = densidad(p, m);
  if (d) h += `<div class="ini_l">QNH ${d.qnh} · ${d.oat} °C · altitud de presión ${d.pa.toLocaleString("es")} ft · <b>densidad ${d.da.toLocaleString("es")} ft</b></div>`;
  return h + "</div>";
}

function pintarInicio() {
  const el = $("inicio_hero"); if (!el) return;
  const ids = rutaIds(), T = tramos(), tot = T[T.length - 1].acc, ms = horaSalida(), min = minutosHasta(0, tot, ms);
  const gph = (AVIONES[S.avion] || {}).gph, o = punto(ids[0]), dst = punto(ids[ids.length - 1]);
  const llegada = ms + min * 60000, ocaso = horaSol(dst.lat, dst.lon, ms, false);
  const sig = typeof Meteo !== "undefined" ? Meteo.sigmetRuta() : [], cruzan = sig.filter((s) => s.d === 0), cerca = sig.filter((s) => s.d > 0 && s.d < 25);
  const volando = !!S.t0;
  let h = `<div class="card ini_plan">
    <small class="ini_k">${volando ? "EN VUELO" : "VUELO PLANEADO"} · ${esc(S.avion)} · ${S.fecha ? new Date(S.fecha + "T12:00").toLocaleDateString("es", { weekday: "short", day: "numeric", month: "short" }) : "hoy"} ${esc(S.hsal || "")}</small>
    <div class="ini_ruta">${ids.map(esc).join(" → ")}</div>
    <div class="ini_datos"><span><b>${tot.toFixed(0)}</b> NM</span><span><b>${Math.floor(min / 60)} h ${String(Math.round(min % 60)).padStart(2, "0")}</b> min</span><span><b>${S.alt}</b> ft</span>
      ${gph ? `<span><b>${(min / 60 * gph).toFixed(1)}</b> gal</span>` : ""}<span>llegada <b>${hLocal(llegada)}</b></span>
      ${ocaso ? `<span>sol se pone <b>${hLocal(ocaso)}</b></span>` : ""}</div>`;
  if (ocaso && llegada > ocaso - 30 * 60000) h += `<div class="aviso rojo">Llegas ${llegada > ocaso ? "después de" : "a menos de 30 min de"} la puesta del sol en ${esc(ids[ids.length - 1])} (${hLocal(ocaso)} local).</div>`;
  if (S._altMal) h += `<div class="aviso rojo">La altitud ${S.alt} ft no cumple la tabla semicircular: revísala en Planificar vuelo.</div>`;
  if (cruzan.length) h += cruzan.map((s) => `<div class="aviso rojo">SIGMET ${esc(s.nombre)} cruza la ruta · hasta ${new Date(s.hasta * 1000).toISOString().slice(11, 16)}Z</div>`).join("");
  else if (cerca.length) h += `<div class="aviso">SIGMET a menos de 25 NM de la ruta: ${cerca.map((s) => esc(s.nombre)).join(", ")}</div>`;
  // clima viejo y NOTAM
  const em = typeof Meteo !== "undefined" ? Meteo.edad() : Infinity;
  if (em > 180) h += `<div class="aviso rojo">Clima viejo (${em === Infinity ? "sin datos" : Meteo.hace(Date.now() - em * 60000)}): no decidas con él. Revísalo en Planificar vuelo → respaldo.</div>`;
  else if (em > 90) h += `<div class="aviso">Clima desactualizado (${Meteo.hace(Date.now() - em * 60000)}).</div>`;
  if (typeof Notam !== "undefined" && !volando) {
    const n = Notam.resumen();
    if (n.nada) h += `<div class="aviso">NOTAM sin revisar: cópialos de CORPAC y pégalos en Planificar vuelo.</div>`;
    else {
      h += n.rojos.map((x) => `<div class="aviso rojo">NOTAM ${esc(x.lugares.join(" "))}: ${esc(x.E.slice(0, 110))}${x.E.length > 110 ? "…" : ""}</div>`).join("");
      h += `<div class="ini_l"><span>NOTAM</span> <b>${n.total}</b> vigentes en tu ruta · pegados ${Meteo.hace(n.t)}${n.viejo ? ` · <span class="vfrente">más de 12 h: vuelve a copiarlos</span>` : ""}</div>`;
    }
  }
  h += `<div class="ini_btns"><button class="btn" id="ini_plan">✈ Planificar vuelo</button><button class="btn gris" id="ini_mapa">⌖ ${volando ? "Volver al mapa" : "Ver en el mapa"}</button></div></div>`;
  h += `<div class="col2 ini_ads"><div class="card">${bloqueAero(ids[0], "SALIDA")}</div><div class="card">${bloqueAero(ids[ids.length - 1], "LLEGADA")}</div></div>`;
  // bitácora
  const B = (S.bitacora || []).slice(-5).reverse();
  if (B.length) h += `<div class="card"><h2>Bitácora (este aparato)</h2><table class="tabla">` + "<tr><th>Fecha</th><th>Ruta</th><th>Avión</th><th>Despegue</th><th>Aterrizaje</th><th>Tiempo</th></tr>" +
    B.map((b) => `<tr><td>${new Date(b.desp).toLocaleDateString("es")}</td><td>${esc(b.ruta)}</td><td>${esc(b.avion)}</td><td>${hLocal(b.desp)}</td>
      <td>${b.ater ? hLocal(b.ater) : "—"}</td><td>${b.ater ? mmss((b.ater - b.desp) / 60000) : "—"}</td></tr>`).join("") +
    `</table><p class="nota">Horas locales tomadas de los botones EN VUELO y EN TIERRA. Pásalas a tu bitácora oficial.</p></div>`;
  el.innerHTML = h;
  $("ini_plan").onclick = () => irA("plan");
  $("ini_mapa").onclick = () => irA("mapa");
}
