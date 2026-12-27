// Frissítéskor ezt a számot kell növelni, különben a telefon a régit használja.
const V = 'napi-torna-18';
const F = ['./', 'style.css', 'figura.js', 'gyakorlatok.js', 'ablak.js', 'app.js', 'naplo.js', 'mentes.js', 'hang.js', 'kert.js', 'viragtudas.js', 'kert.css', 'fonts/vollkorn.woff2', 'fonts/atkinson.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => klipek()).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('napi-torna-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => e.request.mode === 'navigate' && new URL(e.request.url).pathname === new URL('./', self.location).pathname ? c.match('./') : c.match(e.request)).then(r => r || fetch(e.request)));
});
// a felvételek (a nevük a tartalmukból jön, ezért ami már megvan a telefonon, azt nem tölti le újra); ha egy hiányzik, attól a frissítés még települ, azt a szöveget a gépi hang mondja
async function klipek() {
  try {
    const c = await caches.open(V), q = f => new Request('hang/' + f, { cache: 'reload' });
    await c.add(q('lista.json'));
    const t = await (await c.match('hang/lista.json')).json();
    await Promise.all([...new Set(Object.values(t).flat())].map(async f => {
      try { const regi = await caches.match('hang/' + f); regi ? await c.put('hang/' + f, regi) : await c.add(q(f)); } catch {}
    }));
  } catch {}
}
