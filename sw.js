// Guarda la app en el iPad para que funcione sin internet. Subir VERSION al cambiar archivos.
// Las cartas NO van aquí: el piloto las elige desde Fotos/Archivos y quedan en IndexedDB.
// Con internet se usa lo último de GitHub (red primero); sin internet, la copia guardada.
// Nunca devuelve una página vacía: si no hay red ni copia, espera a la red sin límite de tiempo.
const VERSION = "efb-v36";
const ARCHIVOS = ["./", "index.html", "estilo.css", "datos.js", "contenido.js", "mapa.js", "pyb.js", "app.js", "lapiz.js", "paginas.js",
  "especiales.js", "meteo.js", "notam.js", "inicio.js", "tpc/indice.js", "mapa_vista.js", "enlace.js", "emisor.html", "manifest.json", "icono.png"];
// Carta TPC (mosaicos que no cambian): copia aparte, primero lo guardado, y no se borra al cambiar VERSION
const TPC = "efb-tpc";
async function tpcCache(u) {
  const c = await caches.open(TPC), g = await c.match(u.href, { ignoreSearch: true });
  if (g) return g;
  const r = await fetch(u.href);
  if (r.ok) c.put(u.href, r.clone()).catch(() => {});
  return r;
}
// cache:"reload" → baja los archivos de verdad (no la copia de 10 min que guarda Safari)
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION)
  .then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
// borra las copias viejas solo DESPUÉS de tener la nueva completa (install falla si falta algo y la vieja sigue)
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) =>
  Promise.all(ks.filter((k) => k !== VERSION && k !== TPC).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET") return;
  if (/\/tpc\/\d\/[-\d]+_[-\d]+\.webp$/.test(u.pathname)) return e.respondWith(tpcCache(u));
  if (u.pathname.startsWith("/api/") || u.pathname.includes("/sim/")) return;   // Simulador: datos en vivo del puente de la PC
  const pagina = e.request.mode === "navigate";
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    // por URL (no el Request original): Safari no deja copiar una petición de navegación con opciones nuevas
    const red = (conLimite) => {
      const ctrl = new AbortController(), t = conLimite ? setTimeout(() => ctrl.abort(), pagina ? 8000 : 15000) : 0;
      return fetch(u.href, { cache: "no-cache", signal: ctrl.signal, credentials: "same-origin" }).finally(() => clearTimeout(t));
    };
    const guardada = async () => (await caches.match(e.request, { ignoreSearch: true })) ||
      (pagina ? (await caches.match("index.html", { ignoreSearch: true })) || (await caches.match("./", { ignoreSearch: true })) : null);
    try {
      const r = await red(true);
      if (r.ok) { if (r.type === "basic") cache.put(u.href.split("?")[0], r.clone()).catch(() => {}); return r; }
      return (await guardada()) || r;
    } catch (_) {
      const g = await guardada(); if (g) return g;
      try { return await red(false); } catch (_) { return new Response("<h2 style='font-family:sans-serif;padding:20px'>Sin conexión y sin copia guardada. Conéctate a internet y vuelve a abrir la app.</h2>", { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }); }
    }
  })());
});
