// Frissítéskor ezt a számot kell növelni, különben a telefon a régit használja.
const V = 'napi-torna-1';
const F = ['./', 'style.css', 'figura.js', 'gyakorlatok.js', 'ablak.js', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('napi-torna-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => e.request.mode === 'navigate' ? c.match('./') : c.match(e.request)).then(r => r || fetch(e.request)));
});
