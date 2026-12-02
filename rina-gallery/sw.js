const prefix = 'alpha-rina-gallery-v1-';
const cacheName = prefix + "2d0815248980";
const files = [
  "./app.js",
  "./assets/app-icons/apple-touch-icon.png",
  "./assets/app-icons/icon-192.png",
  "./assets/app-icons/icon-512.png",
  "./assets/app-icons/maskable.png",
  "./assets/app-icons/rina-signature.png",
  "./assets/models/jewelry.js",
  "./assets/models/studio.js",
  "./assets/persian.woff2",
  "./assets/pieces/RG-101.webp",
  "./assets/pieces/RG-204.webp",
  "./assets/pieces/RG-317.webp",
  "./assets/pieces/ZB3015826.webp",
  "./assets/pieces/ZB3015827.webp",
  "./assets/pieces/ZB3015828.webp",
  "./assets/pieces/ZB3015834.webp",
  "./assets/pieces/ZB3015850.webp",
  "./assets/pieces/ZB3015853.webp",
  "./assets/pieces/ZB3015856.webp",
  "./assets/pieces/ZB3015860.webp",
  "./assets/pieces/ZB3015868.webp",
  "./assets/pieces/ZB3015910.webp",
  "./assets/pieces/ZB3015982.webp",
  "./catalog.json",
  "./concierge.css",
  "./concierge.js",
  "./editorial/campaign.jpg",
  "./icons.js",
  "./index.html",
  "./manifest.webmanifest",
  "./style.css",
  "./viewer.css",
  "./viewer.js"
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') {
      return (await cache.match(new URL('index.html', self.registration.scope).href)) || fetch(request);
    }
    return (await cache.match(request)) || fetch(request);
  })());
});
