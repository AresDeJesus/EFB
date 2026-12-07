// Guarda la app en el iPad para que funcione sin internet. Subir VERSION al cambiar archivos.
// Las cartas NO van aquí: el piloto las elige desde Fotos/Archivos y quedan en IndexedDB.
const VERSION = "efb-v2";
const ARCHIVOS = ["./", "index.html", "app.js", "datos.js", "manifest.json", "icono.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) =>
  Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => e.respondWith(
  caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request))
    .catch(() => new Response("", { status: 404 }))));
