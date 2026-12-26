const version = 'blur-station-04';
const assets=['./','./index.html','./style.css?v=4','./menu.js','./app.js?v=4','./app.webmanifest','./Vazirmatn-Variable.woff2','./icon-180.png','./icon-192.png','./icon-512.png','./img/blur.png','./img/alpha.png',...[1,2,3,4,5,6].map(i=>'./img/selection-'+i+'.jpg'),...['pour','station','summer','dent','matcha','nutella','tropica'].map(i=>'./img/'+i+'.webp')];
const known=new Set(assets.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys()) if(key.startsWith('blur-station-')&&key!==version) await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const key=req.mode==='navigate'?self.registration.scope:req.url;
 if(!known.has(key))return;
 e.respondWith((async()=>{
   const cache=await caches.open(version);
   const saved=await cache.match(key);
   if(saved&&req.mode!=='navigate')return saved;
   try{
    const res=await fetch(req,{signal:AbortSignal.timeout(4200)});
    if(res.ok&&!res.redirected) await cache.put(key,res.clone());
    return res.ok?res:(saved||res);
   }catch{return saved||fetch(req)}
 })());
});
