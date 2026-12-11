"use strict";
// P&B y calculadora: mismas fórmulas que el PDF (notas_piloto.py / notas_c172.py). Datos de pyb.js.
(function () {
  const num = (v) => { const x = parseFloat(String(v ?? "").replace(",", ".")); return isNaN(x) ? null : x; };
  const f1 = (x) => x.toFixed(1), f2 = (x) => x.toFixed(2);

  // ---------------- PESO Y BALANCE ----------------
  ESPECIALES.pyb = {
    html() {
      const P = PYB[S.avion]; if (!P) return `<div class="aviso">Sin datos de P&B para ${esc(S.avion)}.</div>`;
      const filas = [["comb_gal", "Combustible (gal)"], ["pil_kg", "Piloto (kg)"], ["pas_kg", "Acompañante (kg)"]]
        .concat(P.trasero ? [["tras_kg", "Asiento trasero (kg)"]] : [])
        .concat([["eq1", "Equipaje área 1 (lb)"], ["eq2", "Equipaje área 2 (lb)"]]);
      return `<div class="card">
        <label>Matrícula</label>
        <div class="chips" data-grupo="pyb_${S.avion}_mat">${Object.keys(P.mats).map((m) => `<button class="chip">${m}</button>`).join("")}</div>
        <div class="envoltura" style="margin-top:12px"><table class="tabla" id="pyb_t">
          <tr><th>Concepto</th><th>Dato</th><th>Peso lb</th><th>Brazo in</th><th>Mom./1000</th></tr>
          <tr><td>Peso vacío</td><td></td><td data-o="ew_w"></td><td data-o="ew_a"></td><td data-o="ew_m"></td></tr>
          ${filas.map(([k, l]) => `<tr><td>${l}</td><td style="width:120px"><input data-k="pyb_${S.avion}_${k}" inputmode="decimal" style="font-size:19px;padding:7px 9px"></td>
            <td data-o="${k}_w"></td><td data-o="${k}_a"></td><td data-o="${k}_m"></td></tr>`).join("")}
          <tr><th>TOTAL</th><th></th><th data-o="tw" style="font-size:18px"></th><th data-o="cg" style="font-size:18px"></th><th data-o="tm" style="font-size:18px"></th></tr>
        </table></div>
        <div class="resultado" data-o="estado"></div>
        <div class="resultado" data-o="ldg"></div>
        <p class="nota" data-o="fwd"></p>
        <canvas data-o="graf" style="width:100%;height:300px;display:block;margin-top:8px"></canvas>
        <p class="nota">Kg × 2.2046. Combustible × ${P.lim.lb_gal} lb/gal (usable máx. ${P.lim.comb_usable_gal} gal). Brazos: combustible ${P.brazo.combustible} · asientos ${P.brazo.piloto}${P.trasero ? " · trasero " + P.brazo.trasero : ""} · equipaje ${P.brazo.equipaje1} / ${P.brazo.equipaje2} in. Peso vacío: ${Object.entries(P.mats).map(([m, v]) => `${m} ${v[0]} lb / ${v[1]} in (${v[2]})`).join(" · ")}.</p>
        <button class="btn gris" data-borrar="pyb_${S.avion}_">Limpiar</button></div>`;
    },
    activar(el) {
      const P = PYB[S.avion]; if (!P) return;
      const B = P.brazo, L = P.lim, E = P.env, o = (k) => el.querySelector(`[data-o="${k}"]`);
      const calc = () => {
        const c = (k) => num(S.campos[`pyb_${S.avion}_${k}`]) || 0;
        const mat = S.chips[`pyb_${S.avion}_mat`], m = P.mats[mat];
        const ew = m ? m[0] : 0, ea = m ? m[1] : 0;
        const g = c("comb_gal"), fw = g * L.lb_gal, pw = c("pil_kg") * 2.2046, xw = c("pas_kg") * 2.2046,
              tw = P.trasero ? c("tras_kg") * 2.2046 : 0, b1 = c("eq1"), b2 = c("eq2");
        const em = ew * ea / 1000, fm = fw * B.combustible / 1000, pm = pw * B.piloto / 1000, xm = xw * B.piloto / 1000,
              tm = P.trasero ? tw * B.trasero / 1000 : 0, b1m = b1 * B.equipaje1 / 1000, b2m = b2 * B.equipaje2 / 1000;
        const TW = ew + fw + pw + xw + tw + b1 + b2, TM = em + fm + pm + xm + tm + b1m + b2m, CG = TW > 0 ? TM * 1000 / TW : 0;
        const FWD = TW <= E.peso_quiebre ? E.fwd_bajo : E.fwd_bajo + (E.fwd_max - E.fwd_bajo) * (TW - E.peso_quiebre) / (E.peso_max - E.peso_quiebre);
        const hay = TW > 0 || m, put = (k, v) => { const x = o(k); if (x) x.textContent = hay ? v : ""; };
        put("ew_w", f1(ew)); put("ew_a", m ? f2(ea) : ""); put("ew_m", f2(em));
        const r = { comb_gal: [fw, B.combustible, fm], pil_kg: [pw, B.piloto, pm], pas_kg: [xw, B.piloto, xm],
                    tras_kg: [tw, B.trasero, tm], eq1: [b1, B.equipaje1, b1m], eq2: [b2, B.equipaje2, b2m] };
        for (const k in r) { put(k + "_w", f1(r[k][0])); put(k + "_a", r[k][1] ?? ""); put(k + "_m", f2(r[k][2])); }
        put("tw", TW > 0 ? f1(TW) : ""); put("cg", TW > 0 ? f2(CG) : ""); put("tm", TW > 0 ? f2(TM) : "");
        const e = [];
        if (!m) e.push("Elige la matrícula");
        if (TW > L.max_despegue) e.push(`PESO > ${L.max_despegue} lb`);
        if (g > L.comb_usable_gal) e.push(`COMBUSTIBLE > ${L.comb_usable_gal} gal`);
        if (b1 > L.eq1) e.push(`EQUIPAJE 1 > ${L.eq1} lb`);
        if (b2 > L.eq2) e.push(`EQUIPAJE 2 > ${L.eq2} lb`);
        if (b1 + b2 > L.eq_total) e.push(`EQUIPAJE TOTAL > ${L.eq_total} lb`);
        if (m && TW > 0 && (CG < FWD || CG > E.aft)) e.push(`CG FUERA (${FWD.toFixed(2)} – ${E.aft})`);
        const est = o("estado");
        est.className = "resultado " + (e.length ? "mal" : "ok");
        est.textContent = e.length ? e.join(" · ") : `DENTRO DE LÍMITES · ${f1(TW)} lb · CG ${f2(CG)} in`;
        o("fwd").textContent = TW > 0 ? `Límites de CG a este peso: ${FWD.toFixed(2)} a ${E.aft} in · Máx. despegue ${L.max_despegue} lb · Rampa máx. ${L.max_rampa} lb` : "";
        // al aterrizar: se quema el combustible de rodaje y del viaje del plan (el CG se mueve con el brazo del combustible)
        const ol = o("ldg");
        if (ol) {
          const cb = typeof combustible === "function" ? combustible() : null, quema = cb ? cb.rodaje + cb.viaje : 0;
          if (m && TW > 0 && g > 0 && cb && cb.gph) {
            const gL = g - quema, wL = TW - quema * L.lb_gal, mL = TM - quema * L.lb_gal * B.combustible / 1000, cgL = mL * 1000 / wL;
            const fL = wL <= E.peso_quiebre ? E.fwd_bajo : E.fwd_bajo + (E.fwd_max - E.fwd_bajo) * (wL - E.peso_quiebre) / (E.peso_max - E.peso_quiebre);
            const okL = gL >= 0 && cgL >= fL && cgL <= E.aft;
            ol.className = "resultado " + (okL ? "ok" : "mal");
            ol.textContent = gL < 0 ? `No alcanza el combustible para el viaje del plan (faltan ${(-gL).toFixed(1)} gal)`
              : `Al aterrizar en ${rutaIds().slice(-1)[0]} (${gL.toFixed(1)} gal): ${f1(wL)} lb · CG ${f2(cgL)} in ${okL ? "· dentro" : `· FUERA (${fL.toFixed(2)} – ${E.aft})`}`;
          } else { ol.className = "resultado"; ol.textContent = ""; }
        }
        grafico(o("graf"), E, m ? m[0] : null, TW, CG, !e.length);
      };
      // después de que app.js guarde lo tecleado (su «input» va en document, después de este): si no, calcula con el valor anterior
      el.addEventListener("input", () => setTimeout(calc, 0)); el.addEventListener("click", () => setTimeout(calc, 0));
      calc();
    },
  };
  function grafico(cv, E, ew, TW, CG, ok) {
    const css = (v) => getComputedStyle(document.body).getPropertyValue(v).trim();
    const W = cv.clientWidth, H = cv.clientHeight, dpr = window.devicePixelRatio || 1; if (W < 50) return;
    cv.width = W * dpr; cv.height = H * dpr; const c = cv.getContext("2d"); c.scale(dpr, dpr);
    const wMin = Math.floor(((ew || E.peso_max * 0.65) - 100) / 100) * 100, wMax = E.peso_max + 100;
    const cMin = Math.floor(E.fwd_bajo - 1), cMax = Math.ceil(E.aft + 1), pad = 46;
    const X = (cg) => pad + (cg - cMin) / (cMax - cMin) * (W - pad - 14), Y = (w) => H - 30 - (w - wMin) / (wMax - wMin) * (H - 46);
    c.font = "12px -apple-system,Segoe UI"; c.fillStyle = css("--sub"); c.strokeStyle = css("--line"); c.lineWidth = 1;
    for (let cg = cMin; cg <= cMax; cg++) { c.beginPath(); c.moveTo(X(cg), Y(wMin)); c.lineTo(X(cg), Y(wMax)); c.stroke(); c.fillText(cg, X(cg) - 7, H - 12); }
    for (let w = wMin; w <= wMax; w += 100) { c.beginPath(); c.moveTo(X(cMin), Y(w)); c.lineTo(X(cMax), Y(w)); c.stroke(); if (w % 200 === 0) c.fillText(w, 4, Y(w) + 4); }
    c.fillStyle = css("--verde") + "33"; c.strokeStyle = css("--verde"); c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(X(E.fwd_bajo), Y(wMin)); c.lineTo(X(E.fwd_bajo), Y(E.peso_quiebre)); c.lineTo(X(E.fwd_max), Y(E.peso_max));
    c.lineTo(X(E.aft), Y(E.peso_max)); c.lineTo(X(E.aft), Y(wMin)); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = css("--sub"); c.fillText("CG (in) →  ·  peso (lb) ↑  ·  envolvente normal", pad, 14);
    if (TW > 0 && ew) { c.fillStyle = ok ? css("--verde") : css("--rojo"); c.beginPath(); c.arc(X(CG), Y(TW), 8, 0, 7); c.fill();
      c.strokeStyle = css("--txt"); c.lineWidth = 2; c.stroke(); }
  }

  // ---------------- METAR DE LA RUTA (igual que el PDF: aviationweather.gov) ----------------
  ESPECIALES.wx = {
    html: () => `<div class="card"><label>Ruta de hoy (OACI separados por espacio)</label>
      <input data-k="ruta_wx" placeholder="SPHI SPRU" style="text-transform:uppercase">
      <button class="btn" data-metar>Ver METAR y TAF de la ruta</button>
      <p class="nota">Abre el texto crudo (METAR + TAF, últimas 2 h) en el navegador. Necesita internet.</p></div>`,
    activar(el) {
      if (!S.campos.ruta_wx) { S.campos.ruta_wx = rutaIds().filter((k) => punto(k).aerodromo).join(" "); guardar(); }
      el.querySelector("[data-metar]").onclick = () => {
        const ids = String(S.campos.ruta_wx || "").toUpperCase().replace(/[^A-Z0-9]+/g, " ").split(" ").filter((x) => x.length === 4);
        if (!ids.length) return alert("Escribe al menos un código OACI, por ejemplo SPHI SPRU");
        window.open("https://aviationweather.gov/api/data/metar?ids=" + ids.join(",") + "&taf=true&format=raw&hours=2", "_blank");
      };
    },
  };

  // ---------------- CALCULADORA ----------------
  const CONV = [["°C", "°F", null, 1], ["ft", "m", 0.3048, 0], ["kg", "lb", 2.20462, 1], ["NM", "km", 1.852, 1],
                ["kt", "km/h", 1.852, 0], ["gal", "L", 3.78541, 1], ["inHg", "hPa", 33.8639, [0, 2]]];
  const red = (v, k) => { const f = Math.pow(10, k); return Math.round(v * f) / f; };
  ESPECIALES.calc = {
    html() {
      const xw = PYB[S.avion] ? PYB[S.avion].xw : 12;
      return `<div class="card"><h2>Conversiones</h2>
        ${CONV.map((c, i) => `<div class="fila" style="align-items:center;margin-bottom:6px">
          ${[0, 1].map((k) => `<div style="display:flex;gap:8px;align-items:center"><input data-cv="${i}|${k}" inputmode="decimal" style="width:110px">
            <b style="width:48px">${c[k]}</b><span>=</span><b data-cvr="${i}|${k}" style="flex:1"></b></div>`).join("")}</div>`).join("")}
      </div>
      <div class="card"><h2>Viento cruzado · demostrado ${esc(S.avion)}: ${xw} kt (no es limitación)</h2>
        <div class="fila"><div><label>Viento de (°)</label><input data-k="xw_dir" inputmode="numeric"></div><div><label>Viento kt</label><input data-k="xw_vel" inputmode="numeric"></div></div>
        <div class="fila"><div><label>Ráfaga kt</label><input data-k="xw_raf" inputmode="numeric"></div><div><label>Pista (20 o 200°)</label><input data-k="xw_rwy" inputmode="numeric"></div></div>
        <div class="fila"><div class="resultado" data-o="xw"></div><div class="resultado" data-o="hw"></div></div>
        <p class="nota">Si hay ráfaga se calcula con la ráfaga. Rojo: cruzado mayor que el demostrado o viento de cola.</p></div>
      <div class="card"><h2>Altitud de presión y densidad</h2>
        <div class="fila3"><div><label>Elevación ft</label><input data-k="pa_elev" inputmode="numeric"></div>
        <div><label>QNH hPa o inHg</label><input data-k="pa_qnh" inputmode="decimal" placeholder="1013"></div><div><label>OAT °C</label><input data-k="pa_oat" inputmode="numeric"></div></div>
        <div class="fila"><div class="dato"><small>Alt. presión</small><b data-o="pa"></b></div><div class="dato"><small>Alt. densidad</small><b data-o="da"></b></div></div>
        <p class="nota">ISA = 15 − 2 °C por cada 1000 ft de altitud de presión.</p></div>`;
    },
    activar(el) {
      const xwDemo = PYB[S.avion] ? PYB[S.avion].xw : 12, o = (k) => el.querySelector(`[data-o="${k}"]`);
      el.querySelectorAll("[data-cv]").forEach((inp) => inp.oninput = () => {
        const [i, k] = inp.dataset.cv.split("|").map(Number), c = CONV[i], v = num(inp.value), dec = Array.isArray(c[3]) ? c[3][k] : c[3];
        let r = null; if (v !== null) r = c[2] === null ? (k === 0 ? v * 9 / 5 + 32 : (v - 32) * 5 / 9) : (k === 0 ? v * c[2] : v / c[2]);
        el.querySelector(`[data-cvr="${i}|${k}"]`).textContent = r === null ? "" : red(r, dec) + " " + c[1 - k];
      });
      const calc = () => {
        const n = (k) => num(S.campos[k]);
        let dd = n("xw_dir"), vv = n("xw_vel"), gg = n("xw_raf"), rw = n("xw_rwy");
        const ox = o("xw"), oh = o("hw");
        if (dd === null || vv === null || rw === null) { ox.textContent = oh.textContent = ""; ox.className = oh.className = "resultado"; }
        else {
          if (rw <= 36) rw *= 10; const v = gg !== null && gg > vv ? gg : vv, a = (dd - rw) * Math.PI / 180;
          const xw = v * Math.sin(a), hw = v * Math.cos(a), cc = Math.round(Math.abs(xw)), h = Math.round(hw);
          ox.textContent = `Cruzado ${cc} kt ${cc === 0 ? "" : xw > 0 ? "desde la DER" : "desde la IZQ"}`;
          ox.className = "resultado " + (cc > xwDemo ? "mal" : "ok");
          oh.textContent = (h >= 0 ? "Frente " : "COLA ") + Math.abs(h) + " kt"; oh.className = "resultado " + (h < 0 ? "mal" : "ok");
        }
        // QNH en hPa (Perú, p. ej. 1010) o en inHg (29.83): más de 100 = hPa
        let q = n("pa_qnh"); if (q !== null && q > 100) q = q / 33.8639;
        const e = n("pa_elev"), t = n("pa_oat"), PA = e === null || q === null ? null : (29.92 - q) * 1000 + e;
        o("pa").textContent = PA === null ? "" : Math.round(PA) + " ft";
        o("da").textContent = PA === null || t === null ? "" : Math.round(PA + (t - (15 - 2 * PA / 1000)) * 120) + " ft";
      };
      el.addEventListener("input", () => setTimeout(calc, 0)); calc();
    },
  };
})();
