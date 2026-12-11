"use strict";
// =================== NOTAM pegados por el piloto ===================
// CORPAC protege su página contra programas automáticos: el piloto copia los NOTAM y los pega aquí.
// Se separan por NOTAM (A1234/26), se leen los campos A) B) C) E) y se marcan los críticos.
const Notam = (() => {
  // críticos: pista o aeródromo cerrado, radioayuda o servicio fuera de servicio
  const ROJO = /\b(RWY|PISTA|AD|AERODROMO|AERÓDROMO|THR)\b[^.]{0,60}\b(CLSD|CLOSED|CERRAD[OA])\b|\b(AD|AERODROME)\s+CLSD\b|\b(ILS|LOC|GP|VOR|DME|NDB|TWR|TORRE|APP|ATIS|PAPI|VASIS|ALS|RWY\s+LGT|LIGHTS?)\b[^.]{0,50}\b(U\/S|OUT OF SERVICE|FUERA DE SERVICIO|NOT AVBL|UNSERVICEABLE|INOP)\b/i;
  const AMBAR = /\b(OBST|OBSTACULO|OBSTÁCULO|CRANE|GRUA|GRÚA|WIP|WORK IN PROGRESS|TRABAJOS|BIRD|AVES|DRONE|RPAS|PJE|PARACHUT|AIRSHOW|RESTRICTED|RESTRINGID|DANGER|PELIGRO|FIRING|TIRO|TWY)\b/i;
  const fecha = (s) => {             // YYMMDDHHmm (UTC) → ms
    const m = String(s || "").match(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/); if (!m) return null;
    return Date.UTC(2000 + +m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
  };
  function separar(txt) {
    const t = String(txt || "").replace(/\r/g, "");
    const re = /\b([A-Z]\d{4}\/\d{2})\b/g, pos = []; let m;
    while ((m = re.exec(t))) if (!pos.length || m.index - pos[pos.length - 1].i > 40) pos.push({ i: m.index, id: m[1] });
    if (!pos.length) return t.trim() ? [{ id: "?", raw: t.trim() }] : [];
    return pos.map((p, k) => ({ id: p.id, raw: t.slice(p.i, k + 1 < pos.length ? pos[k + 1].i : undefined).trim() }));
  }
  function leer(n) {
    const r = n.raw.replace(/\s+/g, " ");
    const A = (r.match(/\bA\)\s*([A-Z]{4}(?:\s+[A-Z]{4})*)/) || [])[1];
    const lugares = A ? A.split(/\s+/) : [...new Set((r.match(/\bSP[A-Z]{2}\b/g) || []))];
    const B = fecha((r.match(/\bB\)\s*(\d{10})/) || [])[1]);
    const cTxt = (r.match(/\bC\)\s*(\d{10}\s*(?:EST)?|PERM)/) || [])[1] || "";
    const C = /PERM/.test(cTxt) ? Infinity : fecha(cTxt);
    const E = ((r.match(/\bE\)\s*(.*?)(?=\s[FG]\)\s|$)/) || [])[1] || r).trim();
    const nivel = ROJO.test(E) ? "rojo" : AMBAR.test(E) ? "ambar" : "info";
    return Object.assign({}, n, { lugares, B, C, est: /EST/.test(cTxt), E, nivel, cancela: /NOTAMC/.test(r) });
  }
  const lista = () => separar((S.notam || {}).txt).map(leer);
  const hz = (ms) => ms === Infinity ? "PERM" : ms ? new Date(ms).toISOString().slice(5, 16).replace("T", " ").replace("-", "/") + "Z" : "?";
  function deRuta() {
    const ids = rutaIds(), sal = horaSalida(), fin = sal + 6 * 3600000;
    return lista().filter((n) => !n.cancela && n.lugares.some((l) => ids.includes(l) || l === "SPIM"))
      .map((n) => Object.assign(n, { vigente: (!n.B || n.B <= fin) && (n.C == null || n.C >= sal) }));
  }
  function pintar() {
    if (!$("nt_lista")) return;
    const N = S.notam;
    $("nt_txt").value = (N && N.txt) || "";
    if (!N || !N.txt) { $("nt_estado").innerHTML = `<span class="vfrente">Sin NOTAM revisados para este vuelo.</span>`; $("nt_lista").innerHTML = ""; return; }
    const todos = lista(), R = deRuta(), viejo = Date.now() - N.t > 12 * 3600000;
    $("nt_estado").innerHTML = `${todos.length} NOTAM pegados ${Meteo.hace(N.t)} · ${R.length} de tu ruta (${rutaIds().join(", ")} y FIR SPIM)` +
      (viejo ? ` · <span class="vfrente">tienen más de 12 h: vuelve a copiarlos</span>` : "");
    const orden = { rojo: 0, ambar: 1, info: 2 };
    $("nt_lista").innerHTML = R.sort((a, b) => (b.vigente - a.vigente) || orden[a.nivel] - orden[b.nivel]).map((n) =>
      `<div class="aviso ${!n.vigente ? "info notam_fuera" : n.nivel === "rojo" ? "rojo" : n.nivel === "ambar" ? "" : "info"}">
        <b>${esc(n.lugares.join(" "))} · ${esc(n.id)}</b> ${n.vigente ? "" : "· <i>fuera del horario de tu vuelo</i>"}
        <small>${hz(n.B)} → ${hz(n.C)}${n.est ? " EST" : ""}</small><div>${esc(n.E)}</div></div>`).join("") ||
      `<div class="aviso info" style="border-color:var(--verde)">Ningún NOTAM pegado menciona los aeródromos de tu ruta. Confirma que copiaste los de ${rutaIds().filter((k) => punto(k).aerodromo).join(", ")}.</div>`;
  }
  function guardarTxt(txt) { S.notam = txt.trim() ? { txt, t: Date.now() } : null; guardar(); pintar(); if (typeof pintarInicio === "function") pintarInicio(); }
  if ($("nt_leer")) {
    $("nt_leer").onclick = () => guardarTxt($("nt_txt").value);
    $("nt_borrar").onclick = () => { if (confirm("¿Borrar los NOTAM pegados?")) guardarTxt(""); };
    $("nt_pegar").onclick = async () => {
      try { const t = await navigator.clipboard.readText(); if (t) guardarTxt(t); else alert("No hay texto copiado."); }
      catch (_) { $("nt_txt").focus(); alert("Mantén pulsado el recuadro y elige «Pegar»."); }
    };
  }
  function resumen() {               // para Inicio
    if (!S.notam || !S.notam.txt) return { nada: true };
    const R = deRuta().filter((n) => n.vigente);
    return { total: R.length, rojos: R.filter((n) => n.nivel === "rojo"), t: S.notam.t, viejo: Date.now() - S.notam.t > 12 * 3600000 };
  }
  return { pintar, resumen };
})();
