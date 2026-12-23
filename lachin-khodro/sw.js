'use strict'
const cacheName='lachin-khodro-showroom-v3'
const root=self.registration.scope
const assets=["cabin.js","hero.webp","cars.webp","Vazirmatn.woff2","alpha.png","icon-180.png","icon-192.png","icon-512.png","logo.svg","views.js","app.js","style.css","index.html","cars.html","compare.html","saved.html","studio.html","xc60.html","e300.html","corolla.html","s90.html","jetta.html","xc90.html","sedan.html","suv.html","review.html","history.html","app.webmanifest"]
const known=new Set(assets)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(assets.map(f=>new Request(new URL(f,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith('lachin-khodro-showroom-')&&k!==cacheName).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(root))return
 const item=event.request.url.slice(root.length).split('?')[0]||'index.html'
 if(/^cabin\/(xc90|xc60|s90|jetta|e300|corolla)\/(open|rear|p\d+)(-t)?\.webp$/.test(item)){
  const address=new URL(item,root).href
  event.respondWith((async()=>{
   const cache=await caches.open(cacheName)
   const cached=await cache.match(address)
   if(cached)return cached
   const response=await fetch(address)
   if(response.ok&&response.headers.get('content-type')?.startsWith('image/')){
    try{await cache.put(address,response.clone())}catch{}
   }
   return response
  })())
  return
 }
 if(!known.has(item))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const hit=await cache.match(new URL(item,root))
  if(hit)return hit
  return fetch(event.request)
 })())
})