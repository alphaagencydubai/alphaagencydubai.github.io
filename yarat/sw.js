const PREFIX='yarat-v1-', CACHE=PREFIX+'ca72ef3c5d', FILES=["./", "./app.js", "./app.webmanifest", "./assets/1.webp", "./assets/10.webp", "./assets/11.webp", "./assets/12.webp", "./assets/13.webp", "./assets/14.webp", "./assets/15.webp", "./assets/16.webp", "./assets/17.webp", "./assets/18.webp", "./assets/19.webp", "./assets/2.webp", "./assets/20.webp", "./assets/21.webp", "./assets/22.webp", "./assets/23.webp", "./assets/24.webp", "./assets/25.webp", "./assets/26.webp", "./assets/27.webp", "./assets/3.webp", "./assets/4.webp", "./assets/5.webp", "./assets/6.webp", "./assets/7.webp", "./assets/8.webp", "./assets/9.webp", "./assets/Vazirmatn-Variable.woff2", "./assets/alpha.png", "./assets/cover.webp", "./assets/kunefe.webp", "./assets/logo.png", "./assets/mark.png", "./assets/midye.webp", "./assets/pistachio.webp", "./box.html", "./branches.html", "./brand.js", "./chocolate.html", "./history.html", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./menu.html", "./piece-1.html", "./piece-10.html", "./piece-11.html", "./piece-12.html", "./piece-13.html", "./piece-14.html", "./piece-15.html", "./piece-16.html", "./piece-17.html", "./piece-18.html", "./piece-19.html", "./piece-2.html", "./piece-20.html", "./piece-21.html", "./piece-22.html", "./piece-23.html", "./piece-24.html", "./piece-25.html", "./piece-26.html", "./piece-27.html", "./piece-3.html", "./piece-4.html", "./piece-5.html", "./piece-6.html", "./piece-7.html", "./piece-8.html", "./piece-9.html", "./pistachio.html", "./review.html", "./saved.html", "./studio.html", "./style.css", "./walnut.html"];
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const store=await caches.open(CACHE);
 // Keep the first view available even if a later product download is interrupted.
 await store.addAll(['./','./index.html','./style.css','./brand.js','./app.js','./assets/cover.webp','./assets/logo.png','./assets/Vazirmatn-Variable.woff2']);
 const rest=FILES.filter(url=>!['./','./index.html','./style.css','./brand.js','./app.js','./assets/cover.webp','./assets/logo.png','./assets/Vazirmatn-Variable.woff2'].includes(url));
 await Promise.all(Array.from({length:5},async()=>{while(rest.length){const url=rest.shift();try{await store.add(url)}catch{}}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request, url=new URL(req.url);
 if(req.method!=='GET'||!url.href.startsWith(self.registration.scope)) return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const local=await cache.match(req,{ignoreSearch:true});
  if(local)return local;
  try{const r=await fetch(req);if(r.ok && FILES.includes('./'+url.pathname.slice(new URL(self.registration.scope).pathname.length)))await cache.put(req,r.clone());return r}
  catch{return req.mode==='navigate'?await cache.match('./'):Response.error()}
 })());
});
