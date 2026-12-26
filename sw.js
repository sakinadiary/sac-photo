// Garde l'appli entière sur l'iPhone. Changer VERSION à chaque mise à jour.
const VERSION = 'sac-photo-4';
const FILES = ['./', 'index.html', 'astuces.js', 'gabarito.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('sac-photo-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    caches.open(VERSION)
      .then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }))
      .then(r => r || fetch(e.request))
  );
});
