/* Guarda el juego en el celular para que funcione sin internet.
   Si cambiás algún archivo, subí el número de VERSION para que el celular baje lo nuevo. */
const VERSION = 'robot-minero-3';
const ARCHIVOS = ['./', 'index.html', 'niveles.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png',
  'fonts/exo-2-latin-500-normal.woff2', 'fonts/exo-2-latin-700-normal.woff2', 'fonts/exo-2-latin-800-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => {
    const red = fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || red;
  })));
});
