// Scope-specific cache; bump VERSION for every release.
const VERSION = '15-fix02-0-3-beta-2-1';
const PREFIX = 'wigglypaint-' + self.registration.scope + '-';
const CACHE = PREFIX + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest', './pwa.js', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url => new Request(url, {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  const root = new URL(self.registration.scope);
  if (req.mode === 'navigate' && (url.pathname === root.pathname || url.pathname === root.pathname + 'index.html')) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match('./index.html')).then(response => response || fetch(req)));
    return;
  }
  if (FILES.some(path => new URL(path, root).href === req.url)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(req)).then(response => response || fetch(req)));
  }
});
