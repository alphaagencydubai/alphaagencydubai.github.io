const root=self.registration.scope, prefix='alpha-preview:'+root+':', key=prefix+'d672fed70e33a46e';
const files=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const path=e.request.url;
 const file=(path===root?'index.html':files.find(f=>root+f===path));
 if(file)e.respondWith(caches.open(key).then(c=>c.match(root+file)).then(r=>r||fetch(e.request)));
});
