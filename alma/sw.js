const key='alma-pwa-261226alma5',files=["a/OFL.txt","a/Vazirmatn-Variable.woff2","a/alma.webp","a/alpha.png","a/body.webp","a/hair.webp","a/inject.webp","a/laser.webp","a/mark.svg","a/profile.webp","a/skin.webp","app.js","app.webmanifest","book.html","botox.html","brand.js","brow.html","care.html","chin.html","desk.html","face.html","fat.html","filler.html","fitness.html","hair.html","history.html","icon-180.png","icon-192.png","icon-512.png","index.html","laser.html","review.html","saved.html","services.html","skin-care.html","studio.html","style.css","subcision.html","transplant.html"];
const base=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key);
 await cache.addAll(files.map(f=>new Request(new URL(f,base),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('alma-pwa-')&&k!==key).map(k=>caches.delete(k)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 const f=u.pathname.slice(base.pathname.length)||'index.html';
 if(!files.includes(f))return;
 e.respondWith((async()=>{
  if(f.endsWith('.html')){
   try{const fresh=await fetch(e.request,{cache:'no-cache'});if(fresh.ok)return fresh}catch{}
  }
  const existing=await (await caches.open(key)).match(new URL(f,base).href);
  return existing||fetch(e.request);
 })())
});
