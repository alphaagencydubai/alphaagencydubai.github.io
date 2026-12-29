const release='1.4.0', prefix='trackonward:app:', name=prefix+release;
const urls=['./','./ui.css?v='+release,'./core.js?v='+release,'./app.js?v='+release,'./studio.js?v='+release,'./books.js?v='+release,'./tools.js?v='+release,'./touch.png?v='+release,'./icon.png?v='+release,'./small.png?v='+release,'./app.webmanifest?v='+release];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(name);
 await Promise.all(urls.map(async path=>{
   const r=await fetch(path,{cache:'reload'});
   const mime=r.headers.get('Content-Type')||'';
   if(!r.ok||r.redirected||(path==='./'?!((await r.clone().text()).includes('data-release="'+release+'"')):mime.includes('text/html')))throw Error(path);
   await c.put(path,r);
 }));
})()));
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),base=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(name).then(async c=>(await c.match(key))||fetch(e.request)));
});
