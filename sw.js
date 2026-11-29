// Hors connexion : la derniere version telechargee (toujours chiffree) reste disponible.
const CACHE = 'mes-comptes-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(url.pathname, copie)); }
    return r;
  }).catch(() => caches.match(url.pathname).then(r => r || Response.error())));
});
