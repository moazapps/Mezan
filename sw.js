const CACHE_NAME = 'mezan-pwa-v11';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      const hadOld = keys.some((k) => k !== CACHE_NAME);
      return Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        .then(() => self.clients.claim())
        .then(() => {
          if (hadOld) {
            return self.clients.matchAll({ type: 'window' }).then((clients) => {
              clients.forEach((client) => client.postMessage({ type: 'APP_UPDATED' }));
            });
          }
        });
    })
  );
});

// Network-First: fetches latest version when online, falls back to cache when offline.
// notice.json is always fetched live from network so remote messages update immediately.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  if (reqUrl.pathname.startsWith('/api/')) {
    event.respondWith(fetch(event.request));
    return;
  }

  if (reqUrl.pathname.endsWith('/notice.json') || reqUrl.pathname === '/notice.json') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match('./index.html'))
      )
  );
});
