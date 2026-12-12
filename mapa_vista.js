"use strict";
// Mapa móvil: dibuja window.MAPA (OpenStreetMap, offline) + ruta + avión. Sin librerías.
const MapaVista = (() => {
  const cv = $("mapa"), cx = cv.getContext("2d");
  let centro = null;            // {lat,lon} cuando el usuario mueve el mapa
  let nmPx = 0.12;              // NM por píxel (zoom)
  let autoZoom = true;          // en vuelo: el zoom sigue al avión; se apaga al hacer zoom a mano y vuelve con «Seguir»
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
    // zoom automático siguiendo al avión: que se vean el avión y el próximo punto (hasta que el piloto haga zoom a mano)
    if (autoZoom && seguir && e.activo && !verRuta && e.dSig != null) {
      const meta = Math.min(1.2, Math.max(0.04, e.dSig * 1.25 / (Math.min(W, H) * (rumboArriba ? 0.6 : 0.45))));
      nmPx += (meta - nmPx) * 0.35; if (Math.abs(meta - nmPx) / meta < 0.02) nmPx = meta;
    }
    refActual = ref; const P = proy(ref, rot, W, H);
    const C = { mar: css("--mar"), tierra: css("--tierra"), via: css("--via"), rio: css("--rio"), urb: css("--urb"),
                txt: css("--lugar"), sub: css("--sub"), mag: css("--mag"), rojo: css("--rojo"), verde: css("--verde"),
                ambar: css("--ambar"), noche: document.body.classList.contains("noche") };
    cx.fillStyle = C.mar; cx.fillRect(0, 0, W, H);
    // espacio que no se tapa con nombres: el avión (y, sin GPS bueno, el cartel que va debajo de él)
    const reserva = e.activo ? (() => { const [ax, ay] = P(e.pos.lat, e.pos.lon);
      return e.tipo === "gps" ? [ax - 30, ay + 30, 60, 60] : [ax - 34, ay + 40, 190, 80]; })() : null;
    const lab = M ? dibujarBase(P, C, W, H, reserva) : null;   // (incluye la sombra fuera de la franja, antes de los nombres)
    const ban = $("m_banner");
    if (ban) ban.textContent = fuera ? `Estás fuera del mapa descargado (${M && M.zona || "Chiclayo – Trujillo"}) · a ${Math.round(distRuta(e.pos))} NM de la ruta` : "";
    if (typeof Meteo !== "undefined") Meteo.dibujar(cx, P, W);   // SIGMET vigentes
    dibujarRuta(P, C, e);
    if (lab) dibujarCerros(P, C, W, H, reserva, lab.libre, lab.ocupado);
    dibujarAvion(P, C, e, rot);
    escala(C, W, H);
    // aviso de SIGMET encima de todo (nombres incluidos); la flecha de viento baja para no taparlo
    const hAviso = typeof Meteo !== "undefined" && Meteo.aviso ? Meteo.aviso(cx, W) : 0;
    if (e.viento && e.viento.vel) {        // flecha de viento (hacia dónde sopla), gira con el mapa
      const cxp = 46, cyp = 70 + (hAviso ? hAviso + 6 : 0), a = rad(e.viento.dir + 180 - rot);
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
    if (rumboArriba) { cx.fillStyle = C.txt; cx.font = "bold 13px -apple-system,Segoe UI"; cx.fillText("RUMBO ARRIBA " + String(Math.round(rot)).padStart(3, "0") + "°", 12, hAviso ? hAviso + 16 : 22); }
  }

  // zona que cubre el mapa descargado: polígono [lat,lon] (franja costera M.corredor; en mapas viejos, una caja)
  const zonaPoli = (() => {
    if (!M) return null;
    if (M.corredor && M.corredor.length > 2) return M.corredor.map(([lo, la]) => [la, lo]);
    let a = 90, b = -90, c = 180, d = -180;
    for (const l of M.lugares || []) { a = Math.min(a, l.lat); b = Math.max(b, l.lat); c = Math.min(c, l.lon); d = Math.max(d, l.lon); }
    return a < b ? [[b, c - 0.7], [b, d], [a, d], [a, c - 0.7]] : null;   // al oeste: mar (la costa sí está descargada)
  })();
  function enPoli(lat, lon) {
    let dentro = false;
    for (let i = 0, j = zonaPoli.length - 1; i < zonaPoli.length; j = i++) {
      const [ai, oi] = zonaPoli[i], [aj, oj] = zonaPoli[j];
      if ((ai > lat) !== (aj > lat) && lon < oi + (lat - ai) / (aj - ai) * (oj - oi)) dentro = !dentro;
    }
    return dentro;
  }
  // con ~3 NM de tolerancia en el borde
  const dentroDelMapa = (p) => !zonaPoli || [[0, 0], [0.05, 0], [-0.05, 0], [0, 0.05], [0, -0.05]].some(([a, o]) => enPoli(p.lat + a, p.lon + o));
  const distRuta = (p) => Math.min(...ruta().map((q) => dist(p, q)));
  function sombrearFuera(P, W, H, C) {
    if (!zonaPoli) return;
    const esq = zonaPoli.map(([la, lo]) => P(la, lo));
    cx.beginPath(); cx.rect(0, 0, W, H);
    esq.forEach(([x, y], i) => (i ? cx.lineTo(x, y) : cx.moveTo(x, y))); cx.closePath();
    cx.fillStyle = C.noche ? "#05070acc" : "#8b939dcc"; cx.fill("evenodd");
    cx.setLineDash([10, 8]); cx.strokeStyle = C.noche ? "#ffffff55" : "#00000055"; cx.lineWidth = 2;
    cx.beginPath(); esq.forEach(([x, y], i) => (i ? cx.lineTo(x, y) : cx.moveTo(x, y))); cx.closePath(); cx.stroke(); cx.setLineDash([]);
  }

  // ---------- cerca de la ruta planeada (se recalcula solo cuando cambia la ruta) ----------
  const CORR_NM = 15;
  let cercaClave = "", cerca = null;
  function cercaniaRuta() {
    const r = ruta() || [];
    const clv = r.map((p) => p.lat.toFixed(3) + "," + p.lon.toFixed(3)).join(";");
    if (cerca && clv === cercaClave) return cerca;
    cercaClave = clv;
    const lug = new Set(), vias = new Set();
    if (M && r.length) {
      const k = Math.cos(rad(r[0].lat));
      const xy = (lat, lon) => [lon * 60 * k, lat * 60];           // NM locales
      const pts = r.map((p) => xy(p.lat, p.lon)), segs = [];
      for (let i = 0; i < pts.length; i++) segs.push([pts[i], pts[Math.min(i + 1, pts.length - 1)]]);
      let a = 90, b = -90, c = 180, d = -180;
      for (const p of r) { a = Math.min(a, p.lat); b = Math.max(b, p.lat); c = Math.min(c, p.lon); d = Math.max(d, p.lon); }
      const mg = CORR_NM / 60 + 0.05; a -= mg; b += mg; c -= mg / k; d += mg / k;
      const cercaDe = (lat, lon) => {
        if (lat < a || lat > b || lon < c || lon > d) return false;
        const [x, y] = xy(lat, lon);
        for (const [[x1, y1], [x2, y2]] of segs) {
          const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
          const t = L ? Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / L)) : 0;
          if (Math.hypot(x - x1 - t * dx, y - y1 - t * dy) < CORR_NM) return true;
        }
        return false;
      };
      for (const l of M.lugares || []) if ((l.i || 1) > 1 && cercaDe(l.lat, l.lon)) lug.add(l);
      for (const v of M.vias || []) if (v.c === "secondary") {
        for (let i = 0; i < v.p.length; i += 3) if (cercaDe(v.p[i][1], v.p[i][0])) { vias.add(v); break; }
      }
    }
    // orden de etiquetas: importancia, luego cerca de la ruta, luego población
    const imp = (l) => l.i || ({ city: 1, town: 2, village: 3 }[l.t] || 4);
    const orden = (M && M.lugares || []).slice().sort((x, y) => (imp(x) - imp(y)) || ((lug.has(y) ? 1 : 0) - (lug.has(x) ? 1 : 0)) || ((y.pob || 0) - (x.pob || 0)));
    cerca = { lug, vias, orden, imp };
    return cerca;
  }

  // caja [lonMin, latMin, lonMax, latMax] de cada elemento (una vez) para no dibujar lo que está fuera de pantalla
  const cajas = new WeakMap();
  function cajaDe(pts) {
    let b = cajas.get(pts);
    if (!b) { b = [180, 90, -180, -90]; for (const [lo, la] of pts) { if (lo < b[0]) b[0] = lo; if (la < b[1]) b[1] = la; if (lo > b[2]) b[2] = lo; if (la > b[3]) b[3] = la; } cajas.set(pts, b); }
    return b;
  }
  function vistaGrados(W, H) {     // caja visible (con margen), sirve con el mapa girado
    const ref = refActual || { lat: -7, lon: -79.5 };
    // el avión puede no estar al centro (rumbo arriba): radio = diagonal entera
    const rNm = Math.hypot(W, H) * nmPx, dla = rNm / 60, dlo = dla / Math.cos(rad(ref.lat));
    return [ref.lon - dlo, ref.lat - dla, ref.lon + dlo, ref.lat + dla];
  }
  const seVe = (v, pts) => { const b = cajaDe(pts); return b[2] >= v[0] && b[0] <= v[2] && b[3] >= v[1] && b[1] <= v[3]; };

  // ---------- carta TPC escaneada (tpc/indice.js + mosaicos WebP de 0,25° / 0,5° / 1°) ----------
  const TPC = window.TPC || null;
  const tpcHay = TPC ? Object.fromEntries(Object.entries(TPC.z).map(([z, l]) => [z, new Set(l.map(([i, j]) => i + "_" + j))])) : {};
  const tpcImgs = new Map(); let tpcPend = false;
  function tpcImg(z, i, j) {
    const k = z + "/" + i + "_" + j; let im = tpcImgs.get(k);
    if (!im) {
      im = new Image();
      im.onload = () => { if (!tpcPend) { tpcPend = true; requestAnimationFrame(() => { tpcPend = false; redibujar(); }); } };
      im.src = "tpc/" + k + ".webp"; tpcImgs.set(k, im);
      if (tpcImgs.size > 450) tpcImgs.delete(tpcImgs.keys().next().value);
    }
    return im.complete && im.naturalWidth ? im : null;
  }
  function ponerMosaico(P, im, lon0, lat1, t) {     // el mapa es afín en lat/lon (también girado): 3 esquinas bastan
    const [ox, oy] = P(lat1, lon0), [ax, ay] = P(lat1, lon0 + t), [bx, by] = P(lat1 - t, lon0), n = im.naturalWidth;
    cx.save(); cx.transform((ax - ox) / n, (ay - oy) / n, (bx - ox) / n, (by - oy) / n, ox, oy);
    cx.drawImage(im, -0.3, -0.3, n + 0.6, n + 0.6); cx.restore();          // +0,6 px: sin rayitas entre mosaicos
  }
  const tpcActiva = () => !!(TPC && S.tpc);
  function dibujarTPC(P, C, W, H) {
    if (!tpcActiva()) return false;
    const pxGrado = 60 / nmPx * (window.devicePixelRatio || 1);
    let z = 0;
    for (const zz of [2, 1, 0]) if (TPC.n / TPC.tam[zz] >= pxGrado * 0.7) { z = zz; break; }   // el más liviano que se ve nítido
    const v = vistaGrados(W, H), t = TPC.tam[z], faltan = [];
    cx.globalAlpha = S.tpcOpac || 1;
    const lista = [];
    for (let i = Math.floor(v[0] / t); i <= Math.floor(v[2] / t); i++)
      for (let j = Math.floor(v[1] / t); j <= Math.floor(v[3] / t); j++)
        if (tpcHay[z] && tpcHay[z].has(i + "_" + j)) { const im = tpcImg(z, i, j); im ? lista.push([im, i, j]) : faltan.push([i, j]); }
    // mientras cargan, el nivel más grueso que ya esté (así no quedan huecos)
    const hechos = new Set();
    for (const [i, j] of faltan) for (let zp = z + 1; zp <= 2; zp++) {
      const tp = TPC.tam[zp], ip = Math.floor(i * t / tp), jp = Math.floor(j * t / tp), k = zp + "/" + ip + "_" + jp;
      if (!tpcHay[zp] || !tpcHay[zp].has(ip + "_" + jp)) continue;
      const im = tpcImg(zp, ip, jp); if (!im) continue;
      if (!hechos.has(k)) { hechos.add(k); ponerMosaico(P, im, ip * tp, (jp + 1) * tp, tp); }
      break;
    }
    for (const [im, i, j] of lista) ponerMosaico(P, im, i * t, (j + 1) * t, t);
    cx.globalAlpha = 1;
    if (C.noche) { cx.fillStyle = "#00000070"; cx.fillRect(0, 0, W, H); }   // de noche, la carta más oscura
    return true;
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
    const vista = vistaGrados(W, H);
    for (const c of M.costa) if (cerrada(c) && seVe(vista, c)) { linea(P, c); cx.closePath(); cx.fill(); }
    // con la carta TPC encima no se dibujan las capas de OSM que repiten lo que ya trae la carta (ni nombres de pueblos)
    const conTPC = dibujarTPC(P, C, W, H) && (S.tpcOpac || 1) >= 0.6;
    tpcEncima = conTPC;
    const cer = cercaniaRuta();
    if (!conTPC) {
    if (M.urbano) { cx.fillStyle = C.urb; for (const u of M.urbano) if (seVe(vista, u)) { linea(P, u); cx.closePath(); cx.fill(); } }
    if (M.agua) { cx.fillStyle = C.rio; for (const a of M.agua) if (seVe(vista, a.p)) { linea(P, a.p); cx.closePath(); cx.fill(); } }
    cx.lineJoin = cx.lineCap = "round";
    if (M.rios) { cx.strokeStyle = C.rio; cx.lineWidth = 1.6; for (const r of M.rios) if (seVe(vista, r.p)) { linea(P, r.p); cx.stroke(); } }
    const anchos = { motorway: 3.5, trunk: 3.2, primary: 2.2, secondary: 1.3 };
    if (M.vias) for (const v of M.vias) {
      // secundarias: cerca de la ruta (≤15 NM) desde un zoom medio; en el resto solo muy de cerca
      if (v.c === "secondary" && !(nmPx <= 0.08 || (nmPx <= 0.3 && cer.vias.has(v)))) continue;
      if (!seVe(vista, v.p)) continue;
      cx.strokeStyle = C.via; cx.lineWidth = anchos[v.c] || 1; linea(P, v.p); cx.stroke();
    }
    cx.strokeStyle = C.noche ? "#4f7da3" : "#2f6c9c"; cx.lineWidth = 1.6;
    for (const c of M.costa) if (seVe(vista, c)) { linea(P, c); cx.stroke(); }
    }
    sombrearFuera(P, W, H, C);     // la sombra fuera de la franja va antes de los nombres, para no taparlos
    // cajas ocupadas por etiquetas: [x, yAbajo, ancho, alto]; pad = margen mínimo entre etiquetas
    const ocupado = reserva ? [reserva] : [];
    const libre = (x, y, w, h, pad = 0) => {
      if (x < 0 || y - h < 0 || x + w > W || y > H) return false;
      for (const o of ocupado) if (x - pad < o[0] + o[2] && x + w + pad > o[0] && y - h - pad < o[1] && y + pad > o[1] - o[3]) return false;
      ocupado.push([x, y, w, h]); return true;
    };
    // etiquetas de lugares: lejos solo ciudades; al acercar, pueblos; cerca de la ruta aparecen antes
    const tam = { 1: 20, 2: 15.5, 3: 13 };
    const hasta = { 1: 9, 2: 0.2, 3: 0.05 };          // nmPx máximo para mostrar, fuera del corredor de la ruta
    const hastaRuta = { 1: 9, 2: 0.42, 3: 0.15 };     // dentro de ~15 NM de la ruta
    const pesos = { 1: "800", 2: "700", 3: "600" };
    for (const p of ruta() || []) { const [x, y] = P(p.lat, p.lon); ocupado.push([x - 12, y + 12, 150, 34]); }   // nombres de la ruta (se dibujan encima)
    for (const l of cer.orden) {
      const i = Math.min(3, cer.imp(l));
      if (conTPC && i > 1) continue;                  // la carta ya trae sus nombres: solo ciudades
      if (nmPx > (cer.lug.has(l) ? hastaRuta : hasta)[i]) continue;
      const [x, y] = P(l.lat, l.lon);
      if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
      const f = tam[i];
      cx.font = `${pesos[i]} ${f}px -apple-system,Segoe UI,sans-serif`;
      const w = cx.measureText(l.n).width;
      // la caja incluye el punto y el texto; margen de 10 px (ciudades 14) para que nunca se encimen
      if (!libre(x - 6, y + f / 2 + 2, w + 16, f + 6, i === 1 ? 14 : 10)) continue;
      cx.fillStyle = C.txt; cx.beginPath(); cx.arc(x, y, i === 1 ? 5.5 : i === 2 ? 3.6 : 2.6, 0, 7); cx.fill();
      cx.lineWidth = i === 1 ? 4 : 3.5; cx.strokeStyle = C.noche ? "#000b" : "#fffc"; cx.strokeText(l.n, x + 8, y + f / 2 - 2);
      cx.fillText(l.n, x + 8, y + f / 2 - 2);
    }
    return { libre, ocupado };
  }

  // se dibujan DESPUÉS de la línea magenta, para que la ruta no tape la altitud de un cerro cercano
  let tpcEncima = false;   // la carta TPC ya trae las cotas de los cerros: con ella encima no se repiten
  function dibujarCerros(P, C, W, H, reserva, libre, ocupado) {
    if (tpcEncima) return;
    // cerros (OSM, del más alto al más bajo): altitud en ft desde un zoom medio, nombre al acercar; en vuelo,
    // los que están a ≤10 NM del avión llevan además la distancia. Los de ≥1000 ft se ven antes.
    const cer2 = M.cerros;
    if (cer2) {
      const e = ultimo || estado(), av = e.activo ? e.pos : null;
      // primero los 4 más cercanos al avión (≤10 NM): se ven siempre con su distancia; luego el resto por altura
      const cercanos = av ? cer2.map((c) => [c, dist(av, c)]).filter(([, d]) => d <= 10).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([c]) => c).sort((a, b) => b.ele - a.ele) : [];   // el más alto elige lugar primero
      const masCerca = cercanos.reduce((m, c) => (!m || dist(av, c) < dist(av, m) ? c : m), null);
      for (const c of cercanos.concat(cer2.filter((c) => !cercanos.includes(c)))) {
        if (!c.ele) continue;
        const ft = Math.round(c.ele * 3.28084), forzar = cercanos.includes(c), dAv = forzar ? dist(av, c) : 99;
        if (!forzar && nmPx > (ft >= 1000 ? 0.4 : 0.22)) continue;
        const [x, y] = P(c.lat, c.lon);
        if (x < -10 || y < -10 || x > W + 10 || y > H + 10) continue;
        const t1 = ft + " ft" + (forzar ? "  " + dAv.toFixed(1) + " NM" : ""), t2 = c.n && (nmPx < 0.2 || forzar) ? c.n : "";
        cx.font = "800 12.5px -apple-system,Segoe UI"; const w1 = cx.measureText(t1).width;
        cx.font = "600 11.5px -apple-system,Segoe UI";
        const w = Math.max(w1, t2 ? cx.measureText(t2).width : 0), h = t2 ? 29 : 14;
        // posición de la etiqueta: derecha, izquierda, arriba o abajo del triángulo (la primera libre)
        const pos = [[x + 9, y + 4], [x - 9 - w, y + 4], [x - w / 2, y - 12 - (t2 ? 14 : 0)], [x - w / 2, y + 20]];
        let p = null;
        for (const [px, py] of pos) if (libre(px - 2, py + h - 10, w + 4, h + 2)) { p = [px, py]; break; }
        if (!p && !forzar) continue;
        if (!p && reserva && c === masCerca) {   // el más cercano al avión sin lugar libre: igual se escribe, fuera del avión
          const [rx, ryb, rw, rh] = reserva;
          p = pos.find(([px, py]) => px + w < rx || px > rx + rw || py + h - 10 < ryb - rh || py - 12 > ryb) || null;
          if (p) ocupado.push([p[0] - 2, p[1] + h - 10, w + 4, h + 2]);
        }
        cx.fillStyle = C.ambar; cx.strokeStyle = C.noche ? "#000" : "#5a3b00"; cx.lineWidth = 1.2;
        cx.beginPath(); cx.moveTo(x, y - 7); cx.lineTo(x + 6, y + 4); cx.lineTo(x - 6, y + 4); cx.closePath(); cx.fill(); cx.stroke();
        if (!p) continue;                 // cercano pero sin lugar para el texto: queda el triángulo
        cx.lineWidth = 3; cx.strokeStyle = C.noche ? "#000b" : "#fffc";
        cx.font = "800 12.5px -apple-system,Segoe UI"; cx.fillStyle = C.txt;
        cx.strokeText(t1, p[0], p[1]); cx.fillText(t1, p[0], p[1]);
        if (t2) { cx.font = "600 11.5px -apple-system,Segoe UI"; cx.fillStyle = C.sub; cx.strokeText(t2, p[0], p[1] + 14); cx.fillText(t2, p[0], p[1] + 14); }
      }
    }
  }

  function dibujarRuta(P, C, e) {
    const r = ruta();
    // la línea magenta es el PLAN (no se mueve). En vuelo: tramos ya volados tenues, el activo más grueso.
    const ia = e.activo && e.iTramo != null ? e.iTramo : -1;
    cx.lineCap = "round";
    for (let i = 1; i < r.length; i++) {
      const [x1, y1] = P(r[i - 1].lat, r[i - 1].lon), [x2, y2] = P(r[i].lat, r[i].lon);
      cx.globalAlpha = ia >= 0 && i - 1 < ia ? 0.35 : 1;
      cx.strokeStyle = C.mag; cx.lineWidth = i - 1 === ia ? 7 : 5;
      cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
    }
    cx.globalAlpha = 1;
    // con GPS y desviado de la ruta (p. ej. siguiendo la costa): línea punteada directo del avión al próximo punto
    if (e.activo && e.real && e.sig && Math.abs(e.xtk || 0) >= 0.5) {
      const [ax, ay] = P(e.pos.lat, e.pos.lon), [sx, sy] = P(e.sig.lat, e.sig.lon);
      cx.setLineDash([10, 8]); cx.strokeStyle = C.mag; cx.lineWidth = 2.5;
      cx.beginPath(); cx.moveTo(ax, ay); cx.lineTo(sx, sy); cx.stroke(); cx.setLineDash([]);
    }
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
    cx.strokeStyle = e.tipo === "gps" ? C.verde : C.ambar; cx.lineWidth = 2.5; cx.setLineDash([4, 5]);
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.sin(a) * nm5 / nmPx, y - Math.cos(a) * nm5 / nmPx); cx.stroke(); cx.setLineDash([]);
    cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(1.6, 1.6);
    cx.fillStyle = e.tipo === "gps" ? C.verde : C.ambar; cx.strokeStyle = "#fff"; cx.lineWidth = 1.6;
    cx.beginPath();
    cx.moveTo(0, -18); cx.lineTo(3, -6); cx.lineTo(16, 0); cx.lineTo(16, 4); cx.lineTo(3, 1); cx.lineTo(2, 11);
    cx.lineTo(7, 15); cx.lineTo(7, 18); cx.lineTo(0, 16); cx.lineTo(-7, 18); cx.lineTo(-7, 15); cx.lineTo(-2, 11);
    cx.lineTo(-3, 1); cx.lineTo(-16, 4); cx.lineTo(-16, 0); cx.lineTo(-3, -6); cx.closePath(); cx.fill(); cx.stroke();
    cx.restore();
    if (e.tipo !== "gps") {          // debajo del avión: de dónde sale la posición si no es GPS bueno
      const t = e.tipo === "red" ? "UBICACIÓN WI-FI (APROX.)" : e.tipo === "debil" ? "GPS DÉBIL"
        : e.gpsErr === "permiso" ? "SIN PERMISO DE UBICACIÓN (toca la franja de arriba)" : "POSICIÓN ESTIMADA";
      cx.font = "900 12px -apple-system,Segoe UI"; cx.lineWidth = 3.5; cx.strokeStyle = "#000c"; cx.strokeText(t, x + 30, y + 36); cx.fillStyle = C.ambar; cx.fillText(t, x + 30, y + 36);
    }
    if (e.real && Math.abs(e.xtk || 0) >= 0.5) {     // desvío de la ruta y rumbo directo al próximo punto
      const lado = e.xtk > 0 ? "derecha" : "izquierda";
      const dct = String(Math.round(aMag(e.tc, e.var || 0)) % 360).padStart(3, "0");
      const l1 = `${Math.abs(e.xtk).toFixed(1)} NM a la ${lado} de la ruta`, l2 = `directo a ${e.sig.id}: ${dct}° mag.`;
      // recuadro fijo abajo a la izquierda (junto al avión tapaba los cerros y los pueblos)
      const H = cv.clientHeight;
      cx.font = "900 14px -apple-system,Segoe UI"; const w = Math.max(cx.measureText(l1).width, cx.measureText(l2).width) + 24;
      cx.fillStyle = "#111827e6"; cx.beginPath(); cx.roundRect ? cx.roundRect(12, H - 92, w, 50, 8) : cx.rect(12, H - 92, w, 50); cx.fill();
      cx.fillStyle = C.mag; cx.fillRect(12, H - 92, 4, 50);
      cx.fillStyle = "#ffd3ee"; cx.fillText(l1, 24, H - 71);
      cx.font = "700 13px -apple-system,Segoe UI"; cx.fillStyle = "#e5e7eb"; cx.fillText(l2, 24, H - 52);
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
  function zoomA(n) { autoZoom = false; nmPx = Math.min(2.5, Math.max(0.012, n)); redibujar(); }      // 2.5 NM/px: cabe toda la costa
  $("m_mas").onclick = () => zoomA(nmPx / 1.5);
  $("m_menos").onclick = () => zoomA(nmPx * 1.5);
  $("m_centrar").onclick = () => { seguir = true; autoZoom = true; centro = null; $("m_centrar").classList.add("on"); redibujar(); };
  $("m_orient").onclick = () => { S.orient = S.orient === "rumbo" ? "norte" : "rumbo"; guardar(); $("m_orient").textContent = S.orient === "rumbo" ? "TRK↑" : "N↑"; redibujar(); };
  $("m_orient").textContent = S.orient === "rumbo" ? "TRK↑" : "N↑";
  // botón TPC: carta escaneada de fondo (1993, solo referencia de terreno)
  function avisoTPC() {
    $("m_tpc").classList.toggle("on", tpcActiva()); $("m_tpc").hidden = !TPC;
    $("m_aviso").textContent = tpcActiva() ? "Carta TPC 1993 (DMA, dominio público) · NO vigente: solo terreno" : (M ? M.fuente : "Mapa base no cargado");
  }
  $("m_tpc").onclick = () => { S.tpc = !S.tpc; guardar(); avisoTPC(); redibujar(); };
  avisoTPC();
  // ajustes: transparencia y copia para usar sin internet
  function pintarAjusteTPC() {
    const caja = $("tpc_ajuste"); if (!caja) return;
    caja.hidden = !TPC; if (!TPC) return;
    caja.querySelectorAll("[data-op]").forEach((b) => b.classList.toggle("on", +b.dataset.op === (S.tpcOpac || 1)));
  }
  document.querySelectorAll("#tpc_ajuste [data-op]").forEach((b) => b.onclick = () => { S.tpcOpac = +b.dataset.op; guardar(); pintarAjusteTPC(); redibujar(); });
  async function estadoCopiaTPC() {
    const t = Object.values(TPC.z).reduce((a, l) => a + l.length, 0);
    let n = 0; try { n = (await (await caches.open("efb-tpc")).keys()).length; } catch (_) {}
    $("tpc_estado").textContent = n >= t ? `Guardada en este aparato (${t} partes): funciona sin internet.` : n ? `Guardada a medias (${n} de ${t}). Toca «Guardar» con internet.` : "Aún no guardada: sin internet solo se ven las partes que ya abriste.";
    return { n, t };
  }
  if (TPC && $("tpc_guardar")) {
    estadoCopiaTPC();
    $("tpc_guardar").onclick = async () => {
      const b = $("tpc_guardar"); b.disabled = true;
      const urls = Object.entries(TPC.z).flatMap(([z, l]) => l.map(([i, j]) => `tpc/${z}/${i}_${j}.webp`));
      const c = await caches.open("efb-tpc"); let hechos = 0, malos = 0;
      for (let k = 0; k < urls.length; k += 8) {
        await Promise.all(urls.slice(k, k + 8).map(async (u) => {
          try { if (!(await c.match(u))) { const r = await fetch(u, { cache: "reload" }); if (r.ok) await c.put(u, r); else malos++; } } catch (_) { malos++; }
          hechos++;
        }));
        $("tpc_estado").textContent = `Guardando… ${hechos} de ${urls.length}`;
      }
      b.disabled = false; await estadoCopiaTPC();
      if (malos) $("tpc_estado").textContent += ` (${malos} no se pudieron bajar: vuelve a tocar «Guardar»)`;
    };
  }
  pintarAjusteTPC();
  window.addEventListener("resize", () => redibujar());
  // cualquier cambio de tamaño del mapa (girar el iPad, barras que cambian de alto) → redibujar a la resolución real
  if (window.ResizeObserver) new ResizeObserver(() => redibujar()).observe(cv);
  // sin vuelo activo: encuadrar la ruta entera
  // (se encuadra al abrir y cada vez que cambias la ruta en Planificar vuelo)
  function encuadrar() {
    const r = ruta(); let d = 0; for (const a of r) for (const b of r) d = Math.max(d, dist(a, b));
    nmPx = Math.min(2.5, Math.max(0.05, d * 1.15 / Math.max(300, Math.min(cv.clientWidth || 700, cv.clientHeight || 700))));
    seguir = true; centro = null; $("m_centrar").classList.add("on");
  }
  encuadrar();
  return { redibujar, encuadrar, dentroDelMapa };
})();
