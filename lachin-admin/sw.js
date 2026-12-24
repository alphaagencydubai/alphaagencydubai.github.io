'use strict'
const cacheName='lachin-admin-static-02'
const root=self.registration.scope
const assets=['index.html','desk.css','desk.js','data.js','app.webmanifest','Vazirmatn.woff2','alpha.png','hero.webp','cars.webp','logo.svg','icon-180.png','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 await store.addAll(assets.map(path=>new Request(new URL(path,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('lachin-admin-static-')&&k!==cacheName).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(root))return
 const path=e.request.url.slice(root.length).split(/[?#]/,1)[0]||'index.html'
 if(!assets.includes(path))return
 e.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(new URL(path,root))||fetch(e.request)})())
})
