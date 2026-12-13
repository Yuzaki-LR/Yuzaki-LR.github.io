// Hits returns a cross-origin image. Cache it as an image, without reading its pixels
// or replaying the counting request. All other site requests pass through untouched.
const cachedBadge = new URL('last-visit-badge.svg', self.registration.scope).href;
const cacheName = 'yunxi-visit-badge';

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('message', event => {
  if (event.data === 'restore-visit-badge') event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.destination !== 'image' || request.mode !== 'no-cors') return;
  if (request.url === cachedBadge) {
    event.respondWith(caches.match(cachedBadge, { cacheName }).then(hit => hit || Response.error()));
    return;
  }
  if (!request.url.startsWith('https://hits.sh/yuzaki-lr.github.io.svg?')) return;
  event.respondWith((async () => {
    const response = await fetch(request);
    try {
      const cache = await caches.open(cacheName);
      await cache.put(cachedBadge, response.clone());
    } catch { /* The original image still works when the cache is unavailable. */ }
    return response;
  })());
});
