const root=self.registration.scope, prefix='alpha-preview:'+root+':', key=prefix+'60cfaa4418b12a7b';
const files=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.search==='?desk=1')u.search='';const path=u.href;
 const file=(path===root?'index.html':files.find(f=>root+f===path));
 if(file)e.respondWith(caches.open(key).then(c=>c.match(root+file)).then(r=>r||fetch(e.request)));
});
