const CACHE='liu-elgoli-v1';
const ASSETS=['./','./index.html','./liu.css','./menu.js','./app.js','./app.webmanifest',
 ...['vazir.woff2','alpha.png','liu.svg','icon-180.png','icon-192.png','icon-512.png','hero.jpg','shake.jpg','coffee.jpg','smooth.jpg','ice.jpg'].map(file=>'./assets/'+file)];
self.addEventListener('install', event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(file=>new Request(file,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith('liu-elgoli-') && key!==CACHE) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)) return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const hit=await cache.match(req,{ignoreSearch:true});
   if(hit)return hit;
   try{return await fetch(req)}catch(e){if(req.mode==='navigate')return cache.match('./');throw e}
 })());
});
