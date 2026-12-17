// Offline support for Payments to Uncle Tony.
// The app page is fetched fresh when online (so updates show up) and served from cache when offline.
// Libraries from the CDNs are cached the first time they load.
const PREFIX = 'utp-';   // only this app's own caches: other isaymotion apps share this origin's cache storage
const CACHE = PREFIX + 'v4';
const CORE = ['./js/offline.js', './offline-files.json', './', './index.html', './icon.svg', './favicon-32.png', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './manifest.webmanifest'];
const CDN = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com', 'tessdata.projectnaptha.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    // Network first, cache as fallback
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  if (CDN.includes(url.hostname)) {
    // Cache first: these files are versioned and do not change
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }))
    );
  }
});
