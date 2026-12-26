const PREFIX='yarat-v1-', REV='261226-box2', CACHE=PREFIX+REV, FILES=["./", "./assets/assortment.jpg", "./app.js", "./app.webmanifest", "./assets/1.webp", "./assets/10.webp", "./assets/11.webp", "./assets/12.webp", "./assets/13.webp", "./assets/14.webp", "./assets/15.webp", "./assets/16.webp", "./assets/17.webp", "./assets/18.webp", "./assets/19.webp", "./assets/2.webp", "./assets/20.webp", "./assets/21.webp", "./assets/22.webp", "./assets/23.webp", "./assets/24.webp", "./assets/25.webp", "./assets/26.webp", "./assets/27.webp", "./assets/3.webp", "./assets/4.webp", "./assets/5.webp", "./assets/6.webp", "./assets/7.webp", "./assets/8.webp", "./assets/9.webp", "./assets/Vazirmatn-Variable.woff2", "./assets/alpha.png", "./assets/cover.webp", "./assets/kunefe.webp", "./assets/logo.png", "./assets/mark.png", "./assets/midye.webp", "./assets/pistachio.webp", "./box.html", "./branches.html", "./brand.js", "./chocolate.html", "./history.html", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./menu.html", "./piece-1.html", "./piece-10.html", "./piece-11.html", "./piece-12.html", "./piece-13.html", "./piece-14.html", "./piece-15.html", "./piece-16.html", "./piece-17.html", "./piece-18.html", "./piece-19.html", "./piece-2.html", "./piece-20.html", "./piece-21.html", "./piece-22.html", "./piece-23.html", "./piece-24.html", "./piece-25.html", "./piece-26.html", "./piece-27.html", "./piece-3.html", "./piece-4.html", "./piece-5.html", "./piece-6.html", "./piece-7.html", "./piece-8.html", "./piece-9.html", "./pistachio.html", "./review.html", "./saved.html", "./studio.html", "./style.css", "./walnut.html"];
const ROOT=self.registration.scope;
const known=new Set(FILES.map(f=>new URL(f,ROOT).pathname));
const essential=['./','./index.html','./style.css','./brand.js','./app.js','./assets/assortment.jpg','./assets/midye.webp','./assets/logo.png','./assets/alpha.png','./assets/Vazirmatn-Variable.woff2'];
async function prime(store,file){
 const url=new URL(file,ROOT);
 // The release key keeps an earlier Pages edge response out of a fresh app cache.
 const refresh=!file.startsWith('./assets/')||file==='./assets/cover.webp';
 if(refresh)url.searchParams.set('build',REV);
 const r=await fetch(url,{cache:refresh?'reload':'default'});
 if(!r.ok)throw Error('Unavailable '+file);
 await store.put(new URL(file,ROOT),r);
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(CACHE);
 await Promise.all(essential.map(f=>prime(store,f)));
 const rest=FILES.filter(f=>!essential.includes(f)&&!f.endsWith('.html'));
 await Promise.all(Array.from({length:5},async()=>{while(rest.length){const file=rest.shift();try{await prime(store,file)}catch{}}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const stale=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE);
 await Promise.all(stale.map(k=>caches.delete(k)));
 await clients.claim();
 // Explicit release links may have been answered by the former cache before activation.
 // Refresh only that requested preview, never unrelated tabs, active orders or other demos.
 if(stale.includes(PREFIX+'02b4161089')){
  const preview=new URL('box.html?v=2',ROOT).href;
  const windows=await clients.matchAll({type:'window'});
  await Promise.allSettled(windows.filter(w=>w.url===preview).map(w=>w.navigate(new URL('box.html',ROOT).href)));
 }
})()));
self.addEventListener('fetch',e=>{
 const req=e.request, url=new URL(req.url);
 if(req.method!=='GET'||!req.url.startsWith(ROOT)||!known.has(url.pathname))return;
 e.respondWith((async()=>{
  const store=await caches.open(CACHE);
  const local=await store.match(req,{ignoreSearch:true});
  if(local)return local;
  if(req.mode==='navigate'&&url.pathname.endsWith('.html'))return (await store.match(new URL('./index.html',ROOT)))||fetch(req);
  const r=await fetch(req);
  if(r.ok)await store.put(new URL(url.pathname,url.origin),r.clone());
  return r;
 })());
});
