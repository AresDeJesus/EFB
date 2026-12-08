"use strict";
// =================== GPS del celular → iPad (relé ntfy.sh, cifrado AES-GCM) ===================
// El iPad (solo Wi-Fi) no tiene GPS. El celular abre emisor.html#<tema>.<clave> y envía su posición
// cifrada cada 5 s; aquí se recibe por SSE y se usa como GPS. ntfy.sh solo ve texto cifrado (cache=no).
(function () {
  const b64 = (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const deb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  let fuente = null, llave = null, ultimo = 0, reintento = null;

  function vincular(nuevo) {
    if (nuevo || !S.enlace) S.enlace = { tema: "efb" + b64(crypto.getRandomValues(new Uint8Array(15))), clave: b64(crypto.getRandomValues(new Uint8Array(16))), on: S.enlace ? S.enlace.on : false };
    guardar(); llave = null;
  }
  const url = () => new URL("emisor.html", location.href).href.split("#")[0] + "#" + S.enlace.tema + "." + S.enlace.clave;

  async function descifrar(txt) {
    if (!llave) llave = await crypto.subtle.importKey("raw", deb64(S.enlace.clave), "AES-GCM", false, ["decrypt"]);
    const u = deb64(txt);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, llave, u.slice(12));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  function conectar() {
    desconectar();
    if (!S.enlace || !S.enlace.on) return pintar();
    fuente = new EventSource(`https://ntfy.sh/${S.enlace.tema}/sse`);
    fuente.onmessage = async (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.event !== "message" || !m.message) return;
      try {
        const p = await descifrar(m.message);
        if (!(p.acc <= GPS_MAX_ACC)) return;                           // mismo filtro que la ubicación propia
        recibirFix({ lat: p.lat, lon: p.lon, kt: p.kt, trk: p.kt > 0 ? p.trk : null, t: Date.now(), cel: true, acc: p.acc, alt: p.alt });
        ultimo = Date.now(); pintar();
      } catch (e) { /* otra clave / mensaje ajeno */ }
    };
    fuente.onerror = () => pintar();
    fuente.onopen = () => pintar();
    pintar();
  }
  function desconectar() { if (fuente) fuente.close(); fuente = null; }
  window.celVivo = () => Date.now() - ultimo < 15000;                 // el GPS propio del iPad no lo pisa

  function pintar() {
    const e = $("e_estado"); if (!e) return;
    const on = S.enlace && S.enlace.on;
    $("e_on").checked = !!on;
    let t;
    if (!on) t = "Apagado.";
    else if (celVivo()) t = `✅ Recibiendo el GPS del celular · hace ${Math.round((Date.now() - ultimo) / 1000)} s · ±${gps.acc} m · ${Math.round(gps.kt || 0)} kt`;
    else if (ultimo) t = `⚠️ Sin datos del celular hace ${Math.round((Date.now() - ultimo) / 1000)} s → el mapa vuelve a la posición estimada.`;
    else if (fuente && fuente.readyState === 1) t = "Conectado. Esperando al celular (abre el enlace en el celular y toca «Empezar a enviar»).";
    else t = "Sin internet: no se puede recibir el GPS del celular.";
    e.textContent = t;
    e.className = "nota " + (on && celVivo() ? "" : "");
    const pill = $("b_cel");
    if (pill) { pill.style.display = on ? "" : "none"; pill.textContent = celVivo() ? "📱 GPS" : "📱 —"; pill.classList.toggle("vuelo", celVivo()); }
  }

  // ---- interfaz (tarjeta en Ruta) ----
  $("e_on").onchange = () => { if (!S.enlace) vincular(); S.enlace.on = $("e_on").checked; guardar(); conectar(); };
  const encender = () => { if (!S.enlace) vincular(); if (!S.enlace.on) { S.enlace.on = true; guardar(); conectar(); } };
  $("e_enviar").onclick = async () => {
    encender();
    if (navigator.share) { try { await navigator.share({ title: "EFB · GPS del celular", url: url() }); return; } catch (e) { if (e.name === "AbortError") return; } }
    $("e_copiar").onclick();
  };
  $("e_copiar").onclick = async () => {
    encender();
    try { await navigator.clipboard.writeText(url()); $("e_estado").textContent = "Enlace copiado. Pégalo en Safari del celular (o mándatelo por WhatsApp)."; }
    catch (e) { prompt("Copia este enlace y ábrelo en el celular:", url()); }
  };
  $("e_nuevo").onclick = () => {
    if (!confirm("¿Crear un enlace nuevo? El enlace anterior del celular deja de funcionar.")) return;
    vincular(true); conectar();
  };
  if ($("b_cel")) $("b_cel").onclick = () => irA("plan");

  if (!S.enlace) vincular();
  conectar();
  setInterval(pintar, 2000);
  // Safari suspende la conexión en segundo plano: reconectar al volver
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.enlace && S.enlace.on && (!fuente || fuente.readyState === 2)) conectar(); });
  addEventListener("online", () => { if (S.enlace && S.enlace.on) conectar(); });
})();
