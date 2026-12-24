// Lets the editor open again without a connection. The large files are cached by the page itself.
const VERSION = '0.3.1';
const PAGES = 'alkemy-pages-' + VERSION, KEEP = [PAGES, 'alkemy-editor-' + VERSION];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(PAGES).then((c) => c.addAll(['./', '../assets/favicon.svg'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => n.startsWith('alkemy-') && !KEEP.includes(n)).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(PAGES).then((c) => c.put('./', copy))); }
      return res;
    }).catch(() => caches.match('./', { cacheName: PAGES })));
  } else if (url.pathname.endsWith('/assets/favicon.svg')) {
    e.respondWith(caches.match(e.request, { cacheName: PAGES }).then((hit) => hit || fetch(e.request)));
  }
});
