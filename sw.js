// Minimal service worker — only exists so the browser considers this
// site "installable". No offline caching is done, so the routine
// always loads fresh.
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // Intentionally pass-through (no caching) — required by some
  // browsers' install-ability checks, but keeps content always fresh.
});
