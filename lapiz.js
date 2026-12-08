"use strict";
// Hojas para escribir con el Apple Pencil (autorización ATC y ATIS), como en el PDF.
// Los trazos se guardan en unidades de la hoja (1000 de ancho): se ven igual al girar el iPad.
// Con «Solo lápiz» el dedo y la palma no pintan: el dedo sigue moviendo la página.
const PLANTILLAS = {
  atc: {
    alto: 1010, titulo: "AUTORIZACIÓN ATC",
    cajas: [
      { x: 0, y: 0, w: 1000, h: 120, t: "AUTORIZADO A" },
      { x: 0, y: 140, w: 620, h: 120, t: "SALIDA", op: "POSTERIOR   ·   DIRECTA   ·   OTRA" },
      { x: 640, y: 140, w: 360, h: 120, t: "VIRAJE", op: "IZQ   ·   DER" },
      { x: 0, y: 280, w: 320, h: 130, t: "ALTITUD (ft)" },
      { x: 340, y: 280, w: 300, h: 130, t: "PISTA" },
      { x: 660, y: 280, w: 340, h: 130, t: "TRANSPONDER" },
      { x: 0, y: 430, w: 320, h: 130, t: "FRECUENCIA SALIDA" },
      { x: 340, y: 430, w: 300, h: 130, t: "QNH" },
      { x: 660, y: 430, w: 340, h: 130, t: "HORA" },
      { x: 0, y: 580, w: 1000, h: 380, t: "NOTAS / ENMIENDAS" },
    ],
    pie: "Colación: límite · salida · altitud · pista · transponder · (frecuencia · QNH)",
  },
  atis: {
    alto: 1060, titulo: "ATIS / LLEGADA",
    cajas: [
      { x: 0, y: 0, w: 320, h: 120, t: "INFORMACIÓN" },
      { x: 340, y: 0, w: 300, h: 120, t: "HORA" },
      { x: 660, y: 0, w: 340, h: 120, t: "PISTA EN USO" },
      { x: 0, y: 140, w: 490, h: 120, t: "VIENTO" },
      { x: 510, y: 140, w: 490, h: 120, t: "VISIBILIDAD" },
      { x: 0, y: 280, w: 380, h: 120, t: "NUBES" },
      { x: 400, y: 280, w: 300, h: 120, t: "TEMP / ROCÍO" },
      { x: 720, y: 280, w: 280, h: 120, t: "QNH" },
      { x: 0, y: 420, w: 1000, h: 120, t: "REPORTAR / INGRESAR POR" },
      { x: 0, y: 560, w: 420, h: 120, t: "CIRCUITO", op: "IZQ   ·   DER" },
      { x: 440, y: 560, w: 560, h: 120, t: "TRAMO", op: "VIENTO  ·  BASE  ·  FINAL" },
      { x: 0, y: 700, w: 1000, h: 310, t: "NOTAS" },
    ],
  },
};

function hojaLapizHTML(id) {
  return `<div class="hoja-lapiz" data-hoja="${id}">
    <div class="hl-barra">
      <button class="btn gris chico" data-hl="deshacer">↶ Deshacer</button>
      <button class="btn gris chico" data-hl="borrar">Borrar hoja</button>
      <label class="hl-solo"><input type="checkbox" data-hl="solo"> Solo lápiz <small>(el dedo mueve la página)</small></label>
    </div>
    <canvas></canvas>
  </div>`;
}

function activarHojaLapiz(el) {
  const id = el.dataset.hoja, P = PLANTILLAS[id], cv = el.querySelector("canvas"), c = cv.getContext("2d");
  const clave = "efb_lapiz_" + id;
  let trazos = []; try { trazos = JSON.parse(localStorage.getItem(clave) || "[]"); } catch (_) {}
  const guardarT = () => { try { localStorage.setItem(clave, JSON.stringify(trazos)); } catch (_) {} };
  if (S.soloLapiz === undefined) S.soloLapiz = true;
  const chk = el.querySelector('[data-hl="solo"]'); chk.checked = S.soloLapiz;
  let k = 1;                                           // px por unidad de hoja
  const col = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();

  function medir() {
    const W = cv.clientWidth; if (W < 50) return false;
    const dpr = window.devicePixelRatio || 1, H = Math.round(W * P.alto / 1000);
    cv.style.height = H + "px";
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    k = W / 1000; c.setTransform(dpr, 0, 0, dpr, 0, 0); return true;
  }
  function plantilla() {
    c.fillStyle = col("--card"); c.fillRect(0, 0, 1000 * k, P.alto * k);
    c.lineWidth = 1.5; c.strokeStyle = col("--line");
    for (const b of P.cajas) {
      const x = b.x * k + 1, y = b.y * k + 1, w = b.w * k - 2, h = b.h * k - 2;
      c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, 10); else c.rect(x, y, w, h); c.stroke();
      c.fillStyle = col("--sub"); c.font = `800 ${Math.max(10, 22 * k)}px -apple-system,Segoe UI,sans-serif`;
      c.fillText(b.t, x + 14 * k, y + 30 * k);
      if (b.op) { c.font = `700 ${Math.max(11, 26 * k)}px -apple-system,Segoe UI,sans-serif`; c.fillStyle = col("--sub");
        c.globalAlpha = 0.75; c.fillText(b.op, x + 18 * k, y + h - 24 * k); c.globalAlpha = 1; }
    }
    if (P.pie) { c.fillStyle = col("--sub"); c.font = `600 ${Math.max(10, 21 * k)}px -apple-system,Segoe UI,sans-serif`; c.fillText(P.pie, 4, (P.alto - 14) * k); }
  }
  const tinta = () => (document.body.classList.contains("noche") ? "#7fd4ff" : "#0b3d91");
  function trazo(t, desde) {
    c.strokeStyle = tinta(); c.lineCap = c.lineJoin = "round";
    for (let i = Math.max(1, desde || 1); i < t.length; i++) {
      const [x0, y0] = t[i - 1], [x1, y1, p] = t[i];
      c.lineWidth = Math.max(1.2, 3.4 * k * (0.45 + (p || 0.5)));
      c.beginPath(); c.moveTo(x0 * k, y0 * k); c.lineTo(x1 * k, y1 * k); c.stroke();
    }
    if (t.length === 1) { c.fillStyle = tinta(); c.beginPath(); c.arc(t[0][0] * k, t[0][1] * k, 2.2 * k + 1, 0, 7); c.fill(); }
  }
  function pintar() { if (!medir()) return; plantilla(); for (const t of trazos) trazo(t); }

  // ---------- entrada ----------
  let act = null;
  const vale = (e) => e.pointerType === "pen" || e.pointerType === "mouse" || !S.soloLapiz;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return [+((e.clientX - r.left) / k).toFixed(1), +((e.clientY - r.top) / k).toFixed(1), e.pressure || 0.5]; };
  const aplicarTouch = () => { cv.style.touchAction = S.soloLapiz ? "pan-y pinch-zoom" : "none"; };
  cv.addEventListener("pointerdown", (e) => {
    if (!vale(e)) return;
    e.preventDefault(); cv.setPointerCapture(e.pointerId); act = [pos(e)]; trazos.push(act); trazo(act);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!act || !vale(e)) return;
    const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e], n = act.length;
    for (const x of (ev.length ? ev : [e])) act.push(pos(x));
    trazo(act, n);
  });
  const fin = () => { if (act) { act = null; guardarT(); } };
  cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
  // iPad: que el lápiz no desplace la página (el dedo sí)
  const parar = (e) => { if ([...e.touches].some((t) => t.touchType === "stylus") || !S.soloLapiz) e.preventDefault(); };
  cv.addEventListener("touchstart", parar, { passive: false });
  cv.addEventListener("touchmove", parar, { passive: false });

  el.querySelector('[data-hl="deshacer"]').onclick = () => { trazos.pop(); guardarT(); pintar(); };
  el.querySelector('[data-hl="borrar"]').onclick = () => { if (confirm("¿Borrar todo lo escrito en esta hoja?")) { trazos = []; guardarT(); pintar(); } };
  chk.onchange = () => { S.soloLapiz = chk.checked; guardar(); aplicarTouch(); };
  aplicarTouch();
  if (window.ResizeObserver) new ResizeObserver(() => pintar()).observe(cv);
  requestAnimationFrame(pintar);
}

// Selector Teclado / Lápiz para las páginas ATC y ATIS
function selectorEscritura(id) {
  const lapiz = S.escritura === "lapiz";
  return `<div class="segmento" data-seg="${id}">
    <button class="${lapiz ? "" : "on"}" data-modo="teclado">⌨ Teclado</button>
    <button class="${lapiz ? "on" : ""}" data-modo="lapiz">✎ Lápiz</button></div>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".segmento [data-modo]"); if (!b) return;
  S.escritura = b.dataset.modo; guardar();
  if (window.reconstruirPaginas) reconstruirPaginas();
});
