"use strict";
// Mapa móvil: dibuja window.MAPA (OpenStreetMap, offline) + ruta + avión. Sin librerías.
const MapaVista = (() => {
  const cv = $("mapa"), cx = cv.getContext("2d");
  let centro = null;            // {lat,lon} cuando el usuario mueve el mapa
  let nmPx = 0.12;              // NM por píxel (zoom)
  let seguir = true, refActual = null;
  const M = window.MAPA || null;
  if (!M) $("m_aviso").textContent = "Mapa base no cargado";
  else $("m_aviso").textContent = M.fuente;

  // proyección local: x hacia el este, y hacia el norte en NM, con rotación (rumbo arriba)
  function proy(ref, rot, W, H) {
    const k = Math.cos(rad(ref.lat)), c = Math.cos(rad(rot)), s = Math.sin(rad(rot));   // gira el mundo +rumbo (CCW) → rumbo hacia arriba
    return (lat, lon) => {
      const x = (lon - ref.lon) * 60 * k, y = (lat - ref.lat) * 60;
      const xr = x * c - y * s, yr = x * s + y * c;
      return [W / 2 + xr / nmPx, H * ref.fy - yr / nmPx];
    };
  }
  const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();

  function linea(P, pts) {
    cx.beginPath();
    for (let i = 0; i < pts.length; i++) { const [x, y] = P(pts[i][1], pts[i][0]); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }
  }

  function redibujar() {
    const W = cv.clientWidth, H = cv.clientHeight; if (W < 50 || H < 50) return;
    const dpr = window.devicePixelRatio || 1;
    // tamaño real del lienzo: también cuando cambia solo la altura (si no, el dibujo se estira y se ve repetido)
    const bw = Math.round(W * dpr), bh = Math.round(H * dpr);
    if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const e = ultimo || estado();
    const rumboArriba = S.orient === "rumbo" && seguir;
    const rot = rumboArriba ? e.trk : 0;
    const r = ruta(), medio = { lat: r.reduce((a, p) => a + p.lat, 0) / r.length, lon: r.reduce((a, p) => a + p.lon, 0) / r.length };
    // fuera del mapa descargado (p. ej. en Lima): en tierra se muestra la ruta; en vuelo se sigue al avión
    const fuera = e.activo && !dentroDelMapa(e.pos), verRuta = fuera && S.fase !== "vuelo";
    const ref = seguir ? (e.activo && !verRuta ? { lat: e.pos.lat, lon: e.pos.lon, fy: rumboArriba ? 0.68 : 0.5 } : Object.assign({ fy: 0.5 }, medio))
                       : Object.assign({ fy: 0.5 }, centro || e.pos);
    refActual = ref; const P = proy(ref, rot, W, H);
    const C = { mar: css("--mar"), tierra: css("--tierra"), via: css("--via"), rio: css("--rio"), urb: css("--urb"),
                txt: css("--lugar"), sub: css("--sub"), mag: css("--mag"), rojo: css("--rojo"), verde: css("--verde"),
                ambar: css("--ambar"), noche: document.body.classList.contains("noche") };
    cx.fillStyle = C.mar; cx.fillRect(0, 0, W, H);
    const reserva = e.activo ? (() => { const [ax, ay] = P(e.pos.lat, e.pos.lon); return [ax - 34, ay + 40, 190, 80]; })() : null;
    if (M) { dibujarBase(P, C, W, H, reserva); sombrearFuera(P, W, H, C); }
    const ban = $("m_banner");
    if (ban) ban.textContent = fuera ? `Estás fuera del mapa descargado (${M && M.zona || "Chiclayo – Trujillo"}) · a ${Math.round(distRuta(e.pos))} NM de la ruta` : "";
    dibujarRuta(P, C, e);
    dibujarAvion(P, C, e, rot);
    escala(C, W, H);
    if (e.viento && e.viento.vel) {        // flecha de viento (hacia dónde sopla), gira con el mapa
      const cxp = 46, cyp = 70, a = rad(e.viento.dir + 180 - rot);
      cx.fillStyle = "#111827d9"; cx.beginPath(); cx.arc(cxp, cyp, 34, 0, 7); cx.fill();
      cx.save(); cx.translate(cxp, cyp); cx.rotate(a);
      cx.strokeStyle = "#7fd4ff"; cx.fillStyle = "#7fd4ff"; cx.lineWidth = 4;
      cx.beginPath(); cx.moveTo(0, 20); cx.lineTo(0, -12); cx.stroke();
      cx.beginPath(); cx.moveTo(0, -22); cx.lineTo(8, -8); cx.lineTo(-8, -8); cx.closePath(); cx.fill();
      cx.restore();
      cx.font = "900 14px -apple-system,Segoe UI"; cx.lineWidth = 3.5; cx.strokeStyle = "#000c";
      const t = `${String(Math.round(e.viento.dir)).padStart(3, "0")}°/${Math.round(e.viento.vel)} kt`;
      cx.strokeText(t, 12, cyp + 52); cx.fillStyle = "#7fd4ff"; cx.fillText(t, 12, cyp + 52);
    }
    if (rumboArriba) { cx.fillStyle = C.txt; cx.font = "bold 13px -apple-system,Segoe UI"; cx.fillText("RUMBO ARRIBA " + String(Math.round(rot)).padStart(3, "0") + "°", 12, 22); }
  }

  // zona que cubre el mapa descargado
  const caja = (() => {
    if (!M) return null; let a = 90, b = -90, c = 180, d = -180;
    for (const l of M.lugares || []) { a = Math.min(a, l.lat); b = Math.max(b, l.lat); c = Math.min(c, l.lon); d = Math.max(d, l.lon); }
    return a < b ? { s: a, n: b, w: c - 0.7, e: d } : null;   // al oeste: mar (la costa sí está descargada)
  })();
  const dentroDelMapa = (p) => !caja || (p.lat > caja.s - 0.05 && p.lat < caja.n + 0.05 && p.lon > caja.w - 0.05 && p.lon < caja.e + 0.05);
  const distRuta = (p) => Math.min(...ruta().map((q) => dist(p, q)));
  function sombrearFuera(P, W, H, C) {
    if (!caja) return;
    const esq = [[caja.n, caja.w], [caja.n, caja.e], [caja.s, caja.e], [caja.s, caja.w]].map(([la, lo]) => P(la, lo));
    cx.beginPath(); cx.rect(0, 0, W, H);
    esq.forEach(([x, y], i) => (i ? cx.lineTo(x, y) : cx.moveTo(x, y))); cx.closePath();
    cx.fillStyle = C.noche ? "#05070acc" : "#8b939dcc"; cx.fill("evenodd");
    cx.setLineDash([10, 8]); cx.strokeStyle = C.noche ? "#ffffff55" : "#00000055"; cx.lineWidth = 2;
    cx.beginPath(); esq.forEach(([x, y], i) => (i ? cx.lineTo(x, y) : cx.moveTo(x, y))); cx.closePath(); cx.stroke(); cx.setLineDash([]);
  }

  function dibujarBase(P, C, W, H, reserva) {
    // tierra: se pinta todo de tierra y luego el mar al oeste de cada tramo de costa (tierra a la izquierda en OSM)
    cx.fillStyle = C.tierra; cx.fillRect(0, 0, W, H);
    cx.fillStyle = C.mar;
    const cerrada = (c) => c.length > 3 && c[0][0] === c[c.length - 1][0] && c[0][1] === c[c.length - 1][1];
    for (const c of M.costa) {
      if (c.length < 2 || cerrada(c)) continue;
      linea(P, c);
      const a = c[c.length - 1], b = c[0];
      // cerrar por el mar (oeste): esquinas lejanas al oeste
      const [ax, ay] = P(a[1], -83), [bx, by] = P(b[1], -83);
      cx.lineTo(ax, ay); cx.lineTo(bx, by); cx.closePath(); cx.fill();
    }
    cx.fillStyle = C.tierra;   // islas (anillos cerrados)
    for (const c of M.costa) if (cerrada(c)) { linea(P, c); cx.closePath(); cx.fill(); }
    if (M.urbano) { cx.fillStyle = C.urb; for (const u of M.urbano) { linea(P, u); cx.closePath(); cx.fill(); } }
    if (M.agua) { cx.fillStyle = C.rio; for (const a of M.agua) { linea(P, a.p); cx.closePath(); cx.fill(); } }
    cx.lineJoin = cx.lineCap = "round";
    if (M.rios) { cx.strokeStyle = C.rio; cx.lineWidth = 1.6; for (const r of M.rios) { linea(P, r.p); cx.stroke(); } }
    const anchos = { motorway: 3.5, trunk: 3.2, primary: 2.2, secondary: 1.3 };
    if (M.vias) for (const v of M.vias) {
      if (v.c === "secondary" && nmPx > 0.2) continue;
      cx.strokeStyle = C.via; cx.lineWidth = anchos[v.c] || 1; linea(P, v.p); cx.stroke();
    }
    cx.strokeStyle = C.noche ? "#4f7da3" : "#2f6c9c"; cx.lineWidth = 1.6;
    for (const c of M.costa) { linea(P, c); cx.stroke(); }
    // cerros
    const ocupado = reserva ? [reserva] : [];
    const libre = (x, y, w, h) => {
      if (x < 0 || y < 0 || x + w > W || y - h > H) return false;
      for (const o of ocupado) if (x < o[0] + o[2] && x + w > o[0] && y - h < o[1] && y > o[1] - o[3]) return false;
      ocupado.push([x, y, w, h]); return true;
    };
    // etiquetas de lugares por prioridad
    const tam = { city: 19, town: 15.5, village: 13, hamlet: 11.5 };
    const minZoom = { city: 9, town: 0.5, village: 0.22, hamlet: 0.1 };
    const lugares = (M.lugares || []).slice().sort((a, b) => (tam[b.t] - tam[a.t]) || ((b.pob || 0) - (a.pob || 0)));
    for (const l of lugares) {
      if (nmPx > minZoom[l.t]) continue;
      const [x, y] = P(l.lat, l.lon), f = tam[l.t];
      cx.font = `${l.t === "city" || l.t === "town" ? "800" : "600"} ${f}px -apple-system,Segoe UI,sans-serif`;
      const w = cx.measureText(l.n).width;
      if (!libre(x + 6, y + f / 2, w + 4, f + 4)) continue;
      cx.fillStyle = C.txt; cx.beginPath(); cx.arc(x, y, l.t === "city" ? 5 : 3.2, 0, 7); cx.fill();
      cx.lineWidth = 3.5; cx.strokeStyle = C.noche ? "#000b" : "#fffc"; cx.strokeText(l.n, x + 7, y + f / 2 - 2);
      cx.fillText(l.n, x + 7, y + f / 2 - 2);
    }
    if (M.cerros && nmPx < 0.25) for (const c of M.cerros) {
      if (!c.ele) continue;
      const [x, y] = P(c.lat, c.lon), ft = Math.round(c.ele * 3.28084);
      const t = ft + " ft" + (c.n && nmPx < 0.1 ? " " + c.n : "");
      cx.font = "700 11.5px -apple-system,Segoe UI";
      const w = cx.measureText(t).width;
      if (!libre(x + 6, y + 6, w, 13)) continue;
      cx.fillStyle = C.ambar; cx.beginPath(); cx.moveTo(x, y - 6); cx.lineTo(x + 5, y + 3); cx.lineTo(x - 5, y + 3); cx.closePath(); cx.fill();
      cx.fillStyle = C.sub; cx.fillText(t, x + 7, y + 4);
    }
  }

  function dibujarRuta(P, C, e) {
    const r = ruta();
    cx.strokeStyle = C.mag; cx.lineWidth = 5; cx.lineCap = "round";
    cx.beginPath(); r.forEach((p, i) => { const [x, y] = P(p.lat, p.lon); i ? cx.lineTo(x, y) : cx.moveTo(x, y); }); cx.stroke();
    // círculo de la carta automática
    const d = destino(), [dx, dy] = P(d.lat, d.lon);
    cx.setLineDash([8, 7]); cx.strokeStyle = C.rojo; cx.lineWidth = 2;
    cx.beginPath(); cx.arc(dx, dy, S.umbral / nmPx, 0, 7); cx.stroke(); cx.setLineDash([]);
    cx.font = "900 16px -apple-system,Segoe UI";
    for (const p of r) {
      const [x, y] = P(p.lat, p.lon);
      cx.fillStyle = "#fff"; cx.strokeStyle = C.mag; cx.lineWidth = 3;
      cx.beginPath();
      if (p.aerodromo) cx.arc(x, y, 9, 0, 7); else { cx.moveTo(x, y - 10); cx.lineTo(x + 9, y + 6); cx.lineTo(x - 9, y + 6); cx.closePath(); }
      cx.fill(); cx.stroke();
      const t = p.id + (p.aprox ? " (aprox.)" : "");
      cx.lineWidth = 4; cx.strokeStyle = "#000c"; cx.strokeText(t, x + 13, y - 10);
      cx.fillStyle = C.mag === "" ? "#f0f" : "#ffd3ee"; cx.fillText(t, x + 13, y - 10);
    }
  }

  function dibujarAvion(P, C, e, rot) {
    if (!e.activo) return;
    const [x, y] = P(e.pos.lat, e.pos.lon);
    // línea de rumbo 5 min por delante
    const nm5 = e.gs * 5 / 60, a = rad(e.trk - rot);
    cx.strokeStyle = /^GPS/.test(e.fuente) ? C.verde : C.ambar; cx.lineWidth = 2.5; cx.setLineDash([4, 5]);
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.sin(a) * nm5 / nmPx, y - Math.cos(a) * nm5 / nmPx); cx.stroke(); cx.setLineDash([]);
    cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(1.6, 1.6);
    cx.fillStyle = /^GPS/.test(e.fuente) ? C.verde : C.ambar; cx.strokeStyle = "#fff"; cx.lineWidth = 1.6;
    cx.beginPath();
    cx.moveTo(0, -18); cx.lineTo(3, -6); cx.lineTo(16, 0); cx.lineTo(16, 4); cx.lineTo(3, 1); cx.lineTo(2, 11);
    cx.lineTo(7, 15); cx.lineTo(7, 18); cx.lineTo(0, 16); cx.lineTo(-7, 18); cx.lineTo(-7, 15); cx.lineTo(-2, 11);
    cx.lineTo(-3, 1); cx.lineTo(-16, 4); cx.lineTo(-16, 0); cx.lineTo(-3, -6); cx.closePath(); cx.fill(); cx.stroke();
    cx.restore();
    if (!/^GPS/.test(e.fuente)) {
      cx.font = "900 12px -apple-system,Segoe UI"; cx.lineWidth = 3.5; cx.strokeStyle = "#000c"; cx.strokeText("POSICIÓN ESTIMADA", x + 30, y + 36); cx.fillStyle = C.ambar; cx.fillText("POSICIÓN ESTIMADA", x + 30, y + 36);
    }
  }

  function escala(C, W, H) {
    const opciones = [1, 2, 5, 10, 20, 50], nm = opciones.find((n) => n / nmPx > 90) || 50, px = nm / nmPx;
    const x = W - 24 - px, y = H - 84;
    cx.strokeStyle = C.txt; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(x, y - 6); cx.lineTo(x, y); cx.lineTo(x + px, y); cx.lineTo(x + px, y - 6); cx.stroke();
    cx.fillStyle = C.txt; cx.font = "800 13px -apple-system,Segoe UI"; cx.fillText(nm + " NM", x + px / 2 - 16, y - 8);
  }

  // ---------- gestos: arrastrar y pellizcar ----------
  const toques = new Map(); let dist0 = 0, nm0 = 0;
  cv.addEventListener("pointerdown", (ev) => { cv.setPointerCapture(ev.pointerId); toques.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (toques.size === 2) { const [a, b] = [...toques.values()]; dist0 = Math.hypot(a[0] - b[0], a[1] - b[1]); nm0 = nmPx; } });
  cv.addEventListener("pointermove", (ev) => {
    if (!toques.has(ev.pointerId)) return;
    const prev = toques.get(ev.pointerId); toques.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (toques.size === 2) { const [a, b] = [...toques.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (dist0) zoomA(nm0 * dist0 / d); return; }
    const dx = ev.clientX - prev[0], dy = ev.clientY - prev[1]; if (!dx && !dy) return;
    const e = ultimo || estado();
    if (seguir) { centro = { lat: refActual.lat, lon: refActual.lon }; seguir = false; $("m_centrar").classList.remove("on"); }
    const k = Math.cos(rad(centro.lat));
    centro.lon -= dx * nmPx / 60 / k; centro.lat += dy * nmPx / 60; redibujar();
  });
  const fin = (ev) => { toques.delete(ev.pointerId); if (toques.size < 2) dist0 = 0; };
  cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
  cv.addEventListener("wheel", (ev) => { ev.preventDefault(); zoomA(nmPx * (ev.deltaY > 0 ? 1.15 : 0.87)); }, { passive: false });
  function zoomA(n) { nmPx = Math.min(0.6, Math.max(0.012, n)); redibujar(); }
  $("m_mas").onclick = () => zoomA(nmPx / 1.5);
  $("m_menos").onclick = () => zoomA(nmPx * 1.5);
  $("m_centrar").onclick = () => { seguir = true; centro = null; $("m_centrar").classList.add("on"); redibujar(); };
  $("m_orient").onclick = () => { S.orient = S.orient === "rumbo" ? "norte" : "rumbo"; guardar(); $("m_orient").textContent = S.orient === "rumbo" ? "TRK↑" : "N↑"; redibujar(); };
  $("m_orient").textContent = S.orient === "rumbo" ? "TRK↑" : "N↑";
  window.addEventListener("resize", () => redibujar());
  // cualquier cambio de tamaño del mapa (girar el iPad, barras que cambian de alto) → redibujar a la resolución real
  if (window.ResizeObserver) new ResizeObserver(() => redibujar()).observe(cv);
  // sin vuelo activo: encuadrar la ruta entera
  (function encuadrar() {
    const r = ruta(); let d = 0; for (const p of r) d = Math.max(d, dist(r[0], p));
    nmPx = Math.max(0.05, d * 1.25 / Math.max(300, Math.min(cv.clientWidth || 700, cv.clientHeight || 700)));
  })();
  return { redibujar };
})();
