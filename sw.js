/* Cache-first service worker so the console keeps working with no signal
   inside the houses. Bump CACHE when you change any file. */
const CACHE = 'et-console-v1';
const ASSETS = [
  './', './index.html', './app.css', './icon.svg', './manifest.webmanifest',
  './data.js', './physics.js', './i18n.js', './charts.js', './app.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
