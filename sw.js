// Guarda la app en el iPad para que funcione sin internet. Subir VERSION al cambiar archivos.
// Las cartas NO van aquí: el piloto las elige desde Fotos/Archivos y quedan en IndexedDB.
// Con internet se usa SIEMPRE lo último de GitHub (red primero, máx. 4 s); sin internet, la copia guardada.
const VERSION = "efb-v26";
const ARCHIVOS = ["./", "index.html", "estilo.css", "datos.js", "contenido.js", "mapa.js", "pyb.js", "app.js", "lapiz.js", "paginas.js",
  "especiales.js", "meteo.js", "notam.js", "inicio.js", "mapa_vista.js", "enlace.js", "emisor.html", "manifest.json", "icono.png"];
// cache:"reload" → baja los archivos de verdad (no la copia de 10 min que guarda Safari)
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION)
  .then((c) => c.addAll(ARCHIVOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) =>
  Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET") return;
  if (u.pathname.startsWith("/api/") || u.pathname.includes("/sim/")) return;   // Simulador: datos en vivo del puente de la PC
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 4000);
      const r = await fetch(e.request, { cache: "no-cache", signal: ctrl.signal }); clearTimeout(t);
      if (r.ok && r.type === "basic") cache.put(e.request, r.clone()).catch(() => {});
      return r;
    } catch (_) {
      return (await caches.match(e.request, { ignoreSearch: true })) || new Response("", { status: 404 });
    }
  })());
});
