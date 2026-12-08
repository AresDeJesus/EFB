"use strict";
// Páginas del EFB (contenido.js, transcrito del PDF) agrupadas en las secciones de la app.
const SECC = { pre: "PRE", brief: "VUELO", normal: "VUELO", emerg: "EMERG", herr: "HERR" };
const esBrief = (p) => /^b\d/.test(p.id) || p.id === "atc" || p.id === "atis";

function avionDatos() { return (window.CONTENIDO && CONTENIDO.aviones && CONTENIDO.aviones[S.avion]) || null; }
function paginasDe(sec) {
  const A = avionDatos(); if (!A) return [];
  const l = A.paginas.filter((p) => p.grupo === SECC[sec] &&
    (sec === "brief" ? esBrief(p) : sec === "normal" ? !esBrief(p) : true));
  // pestaña ATC: primero autorización y ATIS (lo que se copia en vuelo), luego los briefings
  if (sec === "brief") { const o = (p) => p.id === "atc" ? 0 : p.id === "atis" ? 1 : 2; l.sort((a, b) => o(a) - o(b)); }
  return l;
}
const claveCk = (pid, b, i) => `${S.avion}|${pid}|${b}|${i}`;
function progreso(p) {
  let t = 0, h = 0;
  (p.bloques || []).forEach((b, bi) => { if (b.tipo === "checklist") b.items.forEach((it, i) => { if (/^\s*--/.test(it[0])) return; t++; if (S.cks[claveCk(p.id, bi, i)]) h++; }); });
  return t ? `${h}/${t}` : "";
}
// v23: pestaña verde si la checklist está completa, borde verde si va a medias
function claseProg(p) { const m = /^(\d+)\/(\d+)$/.exec(progreso(p)); return !m ? "" : m[1] === m[2] ? "hecha" : +m[1] > 0 ? "empezada" : ""; }

function pintarSeccion(sec) {
  if (!SECC[sec]) return;
  const el = $("s_" + sec), lista = paginasDe(sec);
  if (!lista.length) { el.innerHTML = `<div class="pag"><div class="aviso">Contenido no cargado (contenido.js).</div></div>`; return; }
  let pid = S.pagina[sec]; if (!lista.some((p) => p.id === pid)) pid = lista[0].id;
  S.pagina[sec] = pid;
  el.innerHTML = `<nav class="lista">${(sec === "pre" || sec === "herr") ? `<button class="volver" data-volver>‹ Más</button>` : ""}${lista.map((p) => {
    const pr = progreso(p);
    return `<button data-p="${p.id}" class="${p.id === pid ? "on" : ""} ${claseProg(p)}">${pr ? `<span class="prog">${pr}</span>` : ""}${esc(p.corto || p.titulo)}<small>${esc(p.modelo ? p.modelo + " · " : "")}${esc(p.sub || "")}</small></button>`;
  }).join("")}</nav><div class="pag" id="pag_${sec}"></div>`;
  el.querySelectorAll(".lista button[data-p]").forEach((b) => b.onclick = () => { S.pagina[sec] = b.dataset.p; guardar(); pintarSeccion(sec); });
  const p = lista.find((x) => x.id === pid), i = lista.indexOf(p);
  const cont = $("pag_" + sec);
  cont.innerHTML = renderPagina(p, sec) + `<div class="acciones">
    ${i > 0 ? `<button class="btn gris chico" data-ir="${lista[i - 1].id}">‹ ${esc(lista[i - 1].corto || lista[i - 1].titulo)}</button>` : ""}
    <span style="flex:1"></span>
    ${i < lista.length - 1 ? `<button class="btn chico" data-ir="${lista[i + 1].id}">${esc(lista[i + 1].corto || lista[i + 1].titulo)} ›</button>` : ""}</div>`;
  cont.querySelectorAll("[data-ir]").forEach((b) => b.onclick = () => { S.pagina[sec] = b.dataset.ir; guardar(); pintarSeccion(sec); cont.scrollTop = 0; });
  activarPagina(cont, p, sec);
  enlazarCampos(cont);
  // mantener la lista con la página activa a la vista
  const act = el.querySelector(".lista button.on"); if (act) act.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function reconstruirPaginas() { if (SECC[S.seccion]) pintarSeccion(S.seccion); }

function renderPagina(p, sec) {
  let h = `<h1>${esc(p.titulo)}</h1><div class="sub">${esc(p.modelo ? p.modelo + " · " : "")}${esc(p.sub || "")}${p.fuente ? " · " + esc(p.fuente) : ""}</div>`;
  const conNombre = (p.bloques || []).some((b) => /\{NOMBRE\}/.test(b.html || ""));
  if (conNombre) h += `<div class="card"><label>Tu nombre (se guarda solo en este iPad)</label><input data-k="nombre_piloto" data-repinta="1"></div>`;
  (p.bloques || []).forEach((b, bi) => { h += renderBloque(b, bi, p, sec); });
  return h.replace(/\{NOMBRE\}/g, `<b data-nombre>${esc(S.campos.nombre_piloto || "______")}</b>`);
}
function renderBloque(b, bi, p, sec) {
  const tit = b.titulo ? `<h3>${esc(b.titulo)}</h3>` : "";
  switch (b.tipo) {
    case "checklist": {
      const rojo = b.rojo || sec === "emerg";
      return `<div class="bloque ${rojo ? "rojo" : ""}">${tit}<div class="lista_ck">${b.items.map((it, i) => {
        if (/^\s*--/.test(it[0])) return `<div class="ck" style="background:var(--panel);font-weight:800;color:var(--sub);font-size:14px">${esc(it[0].replace(/-/g, "").trim())}</div>`;
        const ok = S.cks[claveCk(p.id, bi, i)];
        return `<div class="ck ${ok ? "ok" : ""}" data-ck="${bi}|${i}"><div class="caja"></div><div class="it">${esc(it[0])}</div><div class="ac">${esc(it[1] || "")}</div></div>`;
      }).join("")}</div>${b.nota ? `<p class="nota">${b.nota}</p>` : ""}</div>`;
    }
    case "tabla":
      return `<div class="bloque">${tit}<div class="envoltura"><table class="tabla"><tr>${(b.cols || []).map((c) => `<th>${esc(c)}</th>`).join("")}</tr>${(b.filas || []).map((f) =>
        `<tr>${f.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>${b.nota ? `<p class="nota">${b.nota}</p>` : ""}</div>`;
    case "texto": return `<div class="bloque texto">${tit}${b.html || ""}</div>`;
    case "aviso": return `<div class="aviso ${b.nivel === "rojo" ? "rojo" : b.nivel === "info" ? "info" : ""}">${b.html || ""}</div>`;
    case "campos":
      return `<div class="bloque card">${tit}${(b.campos || []).map((c) => `<label>${esc(c.label)}</label>${c.multi ?
        `<textarea data-k="${esc(c.k)}"></textarea>` : `<input data-k="${esc(c.k)}">`}`).join("")}</div>`;
    case "enlaces": {
      const items = (b.items || []).filter((l) => !(l.pagina && /^ct_/.test(l.pagina)));
      if (!items.length) return "";
      return `<div class="bloque">${tit}<div class="chips">${items.map((l) => l.url
        ? `<a class="chip" href="${esc(l.url)}" target="_blank" rel="noopener" style="text-decoration:none">${l.icao ? esc(l.icao) + " · " : ""}${esc(l.label)}</a>`
        : `<button class="chip" data-irp="${esc(l.pagina)}">${esc(l.label)} ›</button>`).join("")}</div></div>`;
    }
    case "especial": return `<div class="bloque" data-especial="${esc(b.id)}">${(window.ESPECIALES && ESPECIALES[b.id]) ? ESPECIALES[b.id].html() : ""}</div>`;
    default: return "";
  }
}
function seccionDe(p) { return p.grupo === "PRE" ? "pre" : p.grupo === "EMERG" ? "emerg" : p.grupo === "HERR" ? "herr" : esBrief(p) ? "brief" : "normal"; }
function irPagina(pid) {
  const A = avionDatos(), p = A && A.paginas.find((x) => x.id === pid);
  if (pid === "cartas") return irA("cartas");
  if (p) irA(seccionDe(p), pid);
}
function activarPagina(cont, p, sec) {
  cont.querySelectorAll("[data-irp]").forEach((b) => b.onclick = () => irPagina(b.dataset.irp));
  cont.querySelectorAll(".lista_ck").forEach((l) => marcarSiguiente(l));
  cont.querySelectorAll("[data-ck]").forEach((row) => row.onclick = () => {
    const [bi, i] = row.dataset.ck.split("|"), k = claveCk(p.id, bi, i);
    S.cks[k] = !S.cks[k]; if (!S.cks[k]) delete S.cks[k]; guardar();
    row.classList.toggle("ok", !!S.cks[k]); marcarSiguiente(row.parentElement);
    const pes = $("s_" + sec).querySelector(`.lista button[data-p="${p.id}"]`);
    if (pes) { const pr = pes.querySelector(".prog"); if (pr) pr.textContent = progreso(p); pes.classList.remove("hecha", "empezada"); const c = claseProg(p); if (c) pes.classList.add(c); }
  });
  if ((p.bloques || []).some((b) => b.tipo === "checklist")) {
    const a = document.createElement("div"); a.className = "acciones";
    a.innerHTML = `<button class="btn gris chico">Reiniciar esta checklist</button>`;
    a.firstChild.onclick = () => {
      for (const k in S.cks) if (k.startsWith(`${S.avion}|${p.id}|`)) delete S.cks[k];
      guardar(); pintarSeccion(sec);
    };
    cont.appendChild(a);
  }
  cont.querySelectorAll("[data-especial]").forEach((el) => { const E = window.ESPECIALES && ESPECIALES[el.dataset.especial]; if (E && E.activar) E.activar(el); });
}
function marcarSiguiente(lista) {
  let hecho = false;
  lista.querySelectorAll(".ck").forEach((r) => { r.classList.remove("sig"); if (!hecho && !r.classList.contains("ok")) { r.classList.add("sig"); hecho = true; } });
}

// ---------- páginas interactivas ----------
const ESPECIALES = {
  atc: { html: () => selectorEscritura("atc") + (S.escritura === "lapiz" ? hojaLapizHTML("atc") : `<div class="card">${FORM_ATC}</div>`),
         activar: (el) => { const h = el.querySelector(".hoja-lapiz"); if (h) activarHojaLapiz(h); } },
  atis: { activar: (el) => { const h = el.querySelector(".hoja-lapiz"); if (h) activarHojaLapiz(h); },
          html: () => selectorEscritura("atis") + (S.escritura === "lapiz" ? hojaLapizHTML("atis") : `<div class="card">
      <div class="fila"><div><label>Información</label><input data-k="atis_info"></div><div><label>Hora</label><input data-k="atis_hora" inputmode="numeric"></div></div>
      <div class="fila"><div><label>Viento</label><input data-k="atis_viento"></div><div><label>Visibilidad</label><input data-k="atis_vis"></div></div>
      <div class="fila"><div><label>Nubes</label><input data-k="atis_nubes"></div><div><label>Temp / rocío</label><input data-k="atis_temp"></div></div>
      <div class="fila"><div><label>QNH</label><input data-k="atis_qnh" inputmode="numeric"></div><div><label>Pista en uso</label><input data-k="atis_pista" inputmode="numeric"></div></div>
      <label>Reportar / ingresar por</label><input data-k="atis_rep">
      <label>Circuito</label><div class="chips" data-grupo="atis_circ"><button class="chip">IZQUIERDA</button><button class="chip">DERECHA</button></div>
      <label>Tramo</label><div class="chips" data-grupo="atis_tramo"><button class="chip">VIENTO</button><button class="chip">BASE</button><button class="chip">FINAL</button></div>
      <label>Notas</label><textarea data-k="atis_notas"></textarea>
      <button class="btn gris" data-borrar="atis_">Borrar ATIS</button></div>`) },
  cartas: { html: () => `<button class="btn" onclick="irA('cartas')">Abrir cartas guardadas</button>` },
  borrador: {
    html: () => `<div class="card"><p class="nota">Escribe con el dedo o el lápiz. Se guarda solo.</p>
      <canvas class="pizarra" style="width:100%;height:520px;background:var(--bg);border-radius:12px;touch-action:none;display:block"></canvas>
      <div class="acciones"><button class="btn gris chico" data-limpiar>Borrar pizarra</button></div>
      <label>Notas con teclado</label><textarea data-k="borrador_txt" style="min-height:160px"></textarea></div>`,
    activar(el) {
      const cv = el.querySelector("canvas"), dpr = window.devicePixelRatio || 1;
      cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
      const c = cv.getContext("2d"); c.scale(dpr, dpr); c.lineCap = c.lineJoin = "round"; c.lineWidth = 2.6;
      const trazos = JSON.parse(localStorage.getItem("efb_pizarra") || "[]");
      const color = () => getComputedStyle(document.body).getPropertyValue("--txt");
      const pintar = () => { c.clearRect(0, 0, cv.width, cv.height); c.strokeStyle = color();
        for (const t of trazos) { c.beginPath(); t.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); } };
      pintar(); let act = null;
      const pos = (e) => { const r = cv.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
      cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); act = [pos(e)]; trazos.push(act); };
      cv.onpointermove = (e) => { if (!act) return; act.push(pos(e)); const n = act.length; c.strokeStyle = color(); c.beginPath(); c.moveTo(...act[n - 2]); c.lineTo(...act[n - 1]); c.stroke(); };
      cv.onpointerup = cv.onpointercancel = () => { act = null; localStorage.setItem("efb_pizarra", JSON.stringify(trazos)); };
      el.querySelector("[data-limpiar]").onclick = () => { if (confirm("¿Borrar la pizarra?")) { trazos.length = 0; localStorage.setItem("efb_pizarra", "[]"); pintar(); } };
    },
  },
};
window.ESPECIALES = ESPECIALES;
