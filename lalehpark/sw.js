const version="laleh-park-pwa-03"
const scope=self.registration.scope
const home=new URL('./',scope).href
const core=['./','./index.html','./style.css?v=photo3','./app.js?v=photo3','./tour.js?v=photo3','./interior.js?v=photo3','./app.webmanifest',...['deluxe.webp','lp.svg','alpha.png','hanken.woff2','arrival.webp','hotel.webp','pool.webp','Vazirmatn-Variable.woff2','icon-192.png','icon-180.png','icon-512.png','connect.webp','junior.webp','executive.webp','royal.webp','restaurant.webp','wedding.webp'].map(p=>'./assets/'+p)]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(core)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('laleh-park-pwa-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 event.respondWith((async()=>{
  const cache=await caches.open(version)
  const hit=await cache.match(req,{ignoreSearch:true})
  const url=new URL(req.url)
  if(hit&&url.pathname.includes('/assets/'))return hit
  try{
   const fresh=await fetch(req)
   if(fresh.ok&&fresh.type==='basic')await cache.put(req,fresh.clone()).catch(()=>{})
   if(!fresh.ok&&hit)return hit
   return fresh
  }catch{
   return hit||(req.mode==='navigate'?await cache.match(home):null)||Response.error()
  }
 })())
})
