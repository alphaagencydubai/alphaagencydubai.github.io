(()=>{
'use strict';
const base=new URL('../',document.currentScript.src);
const nav=performance.getEntriesByType('navigation')[0]?.type;
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const intro=!reduced.matches&&!location.hash&&(nav==='reload'||(nav!=='back_forward'&&!document.referrer.startsWith(base.href)));
if(intro){
 root.classList.add('enter');
 let raf,done=false;
 const stop=()=>{
  if(done)return;
  done=true;
  cancelAnimationFrame(raf);
  clearTimeout(safety);
  root.classList.replace('enter','arrived');
  document.removeEventListener('keydown',key);
  window.removeEventListener('wheel',stop);
  window.removeEventListener('pagehide',stop);
  reduced.removeEventListener?.('change',stop);
  document.getElementById('intro')?.replaceChildren();
 };
 const key=e=>{if(['Escape','Enter',' ','Tab'].includes(e.key))stop()};
 // A failed asset or a suspended tab must never leave the site covered.
 const safety=setTimeout(stop,6500);
 window.addEventListener('pagehide',stop);
 window.addEventListener('wheel',stop,{passive:true});
 document.addEventListener('keydown',key);
 reduced.addEventListener?.('change',stop);
 document.addEventListener('DOMContentLoaded',async()=>{
  if(done)return;
  try{
   const cover=document.getElementById('intro'),lock=cover.querySelector('.lockup');
   cover.addEventListener('click',stop,{once:true});
   const pool=document.createElement('div');
   pool.className='pool';pool.append(document.createElement('b'),document.createElement('b'));cover.prepend(pool);
   const target=document.querySelector('header .brand img');
   const [mark,type]=lock.querySelectorAll('img');
   await Promise.all([mark,type,target].map(img=>img.decode()));
   if(done||window.scrollY>5)return stop();
   const clamp=x=>Math.min(1,Math.max(0,x));
   const smooth=x=>x*x*(3-2*x);
   const phase=(now,start,end)=>smooth(clamp((now-start)/(end-start)));
   function surface(name,w,h){
    const c=document.createElement('canvas');
    c.className=name;c.width=w;c.height=h;lock.append(c);
    const ctx=c.getContext('2d');
    ctx.lineJoin=ctx.lineCap='round';
    return ctx;
   }
   const emblem=surface('emblem',430,430),letters=surface('letters',560,328);
   // Overscan keeps the glow round as each pen approaches an edge.
   emblem.translate(50,50);letters.translate(20,20);
   // Each pen follows the centre of a stroke. The source alpha supplies its exact edges.
   function pen(d,from,to,width){
    const track=document.createElementNS('http://www.w3.org/2000/svg','path');
    track.setAttribute('d',d);
    return {path:new Path2D(d),track,length:track.getTotalLength(),from,to,width};
   }
   const curl=pen('M201 125 C251 171 258 246 202 292 C160 328 101 316 56 273 C-6 211 -3 113 59 56 Q99 15 165 12',0,1500,36);
   const latin=[
    pen('M70 85 C55 60 7 87 8 44 C8 -1 85 -5 105 36 L86 46',1450,2090,22),
    pen('M6 100 C29 136 101 131 109 85',1910,2220,22),
    pen('M156 105 C116 66 151 7 198 7 C273 7 284 140 176 120 L214 75',1580,2400,23),
    pen('M316 119 L285 119 L285 7 L337 7 C401 7 393 81 347 85 L383 119',1740,2540,23),
    pen('M476 85 C462 58 412 87 413 44 C413 -2 486 -5 511 36 L491 46',1940,2580,22),
    pen('M412 98 C443 137 507 127 514 85',2400,2730,22)
   ];
   const persian=[
    pen('M489 193 L514 193 L514 215 C514 258 468 259 460 230 C455 252 424 257 409 231 Q410 216 409 193',2120,2650,22),
    pen('M409 222 C403 261 359 260 354 233',2510,2710,22),
    pen('M309 233 L289 257 C367 277 392 155 308 152 C260 152 238 204 268 243 L240 280',2570,3200,22),
    pen('M236 224 L188 281',2960,3180,22),
    pen('M215 186 Q220 230 191 233 Q168 236 160 212 Q145 247 111 219 L111 186',2870,3250,22),
    pen('M111 206 L111 234 C111 299 6 299 6 234 L6 186 L75 186',3090,3550,23)
   ];
   function stroke(ctx,p,t,lights){
    if(t<p.from)return;
    const k=phase(t,p.from,p.to),distance=p.length*k;
    ctx.strokeStyle='#fff';ctx.lineWidth=p.width;
    ctx.setLineDash(k===1?[]:[Math.max(.01,distance),p.length+1]);ctx.stroke(p.path);
    if(k<1)lights.push(p.track.getPointAtLength(distance));
   }
   function paint(ctx,img,lights,t,finish){
    const [w,h]=ctx===emblem?[330,330]:[520,288];
    // Finish against the unmodified logo, avoiding small gaps between pen passes.
    if(t>finish-100){
     ctx.globalAlpha=phase(t,finish-100,finish);
     ctx.fillStyle='white';ctx.fillRect(0,0,w,h);ctx.globalAlpha=1;
    }
    ctx.globalCompositeOperation='source-in';ctx.drawImage(img,0,0,w,h);
    ctx.globalCompositeOperation='source-atop';
    const x=(t-3430)/690*(w+280)-140;
    const sheen=ctx.createLinearGradient(x-105,0,x+105,-38);
    sheen.addColorStop(0,'#affff733');sheen.addColorStop(.33,'#77dedb77');
    sheen.addColorStop(.63,'#ffffff00');sheen.addColorStop(1,'#affff733');
    ctx.fillStyle=t>=3430&&t<4150?sheen:'#affff733';
    ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='source-over';
    for(const point of lights){
     const x=point.x,y=point.y,r=ctx===emblem?46:20;
     const glint=ctx.createRadialGradient(x,y,0,x,y,r);
     glint.addColorStop(0,'#fff');glint.addColorStop(.19,'#ecffff99');glint.addColorStop(1,'#99fff000');
     ctx.fillStyle=glint;ctx.fillRect(x-r,y-r,2*r,2*r);
    }
   }
   function draw(t){
    const lights=[];
    emblem.clearRect(-50,-50,430,430);stroke(emblem,curl,t,lights);
    emblem.save();emblem.translate(330,330);emblem.rotate(Math.PI);
    stroke(emblem,curl,t,[]);emblem.restore();
    if(lights.length)lights.push({x:330-lights[0].x,y:330-lights[0].y});
    paint(emblem,mark,lights,t,1520);
    if(t<1450)return;
    const nibs=[];
    letters.clearRect(-20,-20,560,328);
    for(const p of lines)stroke(letters,p,t,nibs);
    paint(letters,type,nibs,t,3590);
   }
   const lines=latin.concat(persian);
   let geometry;
   function measure(){
    const a=cover.getBoundingClientRect(),b=target.getBoundingClientRect();
    geometry={dx:b.left+b.width/2-a.width/2,dy:b.top+b.height/2-a.height*.47,ratio:b.width/lock.offsetWidth,rise:lock.offsetHeight*.293,w:a.width,h:a.height};
   }
   measure();
   const started=performance.now();
   cover.classList.add('playing');
   function tick(now){
    if(done)return;
    const t=Math.max(0,now-started);
    if(t>=5200||window.scrollY>5)return stop();
    if(cover.clientWidth!==geometry.w||cover.clientHeight!==geometry.h)measure();
    const {dx,dy,ratio,rise}=geometry;
    const settle=phase(t,870,2130),dock=phase(t,3960,4810);
    const size=1+(ratio-1)*dock;
    const y=rise*(1-settle)+dy*dock;
    lock.style.transform='translate(-50%,-50%) translate3d('+(dx*dock)+'px,'+y+'px,0) scale('+size+')';
    lock.style.opacity=String(phase(t,0,155));
    emblem.canvas.style.transform='scale('+(1+.58*(1-settle))+')';
    // Peel away from the bottom. Keep the headline covered until the mark clears it.
    if(t>4060){
     const lift=phase(t,4060,5220);
     pool.style.clipPath='ellipse(98% '+(120-116*lift)+'% at 50% 0%)';
     pool.style.opacity=String(1-phase(t,4730,5180));
    }
    if(t<4220)draw(t);
    raf=requestAnimationFrame(tick);
   }
   raf=requestAnimationFrame(tick);
  }catch{stop()}
 },{once:true});
}
document.addEventListener('DOMContentLoaded',()=>{
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const sheet=$('#search'), q=$('#query'), results=$('#results'), status=$('#count');
 const local=path=>new URL(path,base);
 const digits=s=>String(s).replace(/\d/g,v=>'۰۱۲۳۴۵۶۷۸۹'[v]);
 const norm=s=>s.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[\u064B-\u065F\u200C\sـ]/g,'');
 let data,request;
 function render(){
  if(!data)return;
  const term=norm(q.value);
  const items=term?data.filter(i=>i.match.includes(term)).sort((a,b)=>Number(norm(b.name).startsWith(term))-Number(norm(a.name).startsWith(term))):data.filter(i=>i.featured);
  status.textContent=term?(items.length?digits(items.length)+' نتیجه':'موردی پیدا نشد. نام دیگری را امتحان کنید.'):'محبوب‌ترین‌ها';
  results.replaceChildren();
  for(const item of items){
   const url=local(item.page.replace(/index\.html$/,'')),img=local(item.image);
   if(!url.href.startsWith(base.href+'product/')||!img.href.startsWith(base.href+'media/'))continue;
   const a=document.createElement('a'),pic=new Image(),title=document.createElement('bdi'),price=document.createElement('small');
   pic.alt='';pic.loading='lazy';pic.src=img;
   a.href=url;title.textContent=item.name;price.textContent=digits(item.price_as_shown);
   a.append(pic,title,price);results.append(a);
  }
  results.scrollTop=0;
 }
 function search(){
  if(!sheet.open)sheet.showModal();
  q.focus();
  if(data)return render();
  status.textContent='در حال دریافت منو…';
  request??=fetch(local('catalog.json'),{credentials:'omit'}).then(r=>{if(!r.ok)throw Error();return r.json()});
  request.then(list=>{data=list.map(i=>({...i,match:norm([i.name,i.description,...i.listed_categories.filter(c=>c!=='همه')].join(' '))}));render()}).catch(()=>{request=null;status.textContent='منو بارگیری نشد. دوباره جستجو را باز کنید.'});
 }
 all('[data-open]').forEach(b=>b.onclick=()=>b.dataset.open==='search'?search():document.getElementById(b.dataset.open).showModal());
 all('dialog').forEach(d=>{
  d.querySelector('[data-close]').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>d.close()));
 });
 q.oninput=render;
 q.onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();const link=results.querySelector('a');if(link)e.key==='Enter'?link.click():link.focus()}};
 results.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();(e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||q)?.focus()}};
 function filter(){
  if(location.hash==='#search')search();
  const mode=['#food','#drinks'].includes(location.hash)?location.hash.slice(1):'all';
  all('[data-group]').forEach(a=>a.hidden=mode!=='all'&&mode!==a.dataset.group);
  all('[data-mode]').forEach(a=>a.setAttribute('aria-current',a.dataset.mode===mode?'true':'false'));
  if($('#total')){
   all('.dock [aria-current],.dock a[href$="#food"],.dock a[href$="#drinks"],.dock a[href$="menu/"]').forEach(a=>{
    if(mode==='all'?a.href.endsWith('/menu/'):a.hash==='#'+mode)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
   });
  }
  if($('#total'))$('#total').textContent=digits(all('.grid [data-group]:not([hidden])').length)+' آیتم';
 }
 window.addEventListener('hashchange',filter);filter();
 const row=$('.categories');
 if(row){
  const active=row.querySelector('[aria-current=page]');
  if(active)row.scrollLeft+=active.getBoundingClientRect().left-row.getBoundingClientRect().left-(row.clientWidth-active.clientWidth)/2;
  const update=()=>{const x=Math.abs(row.scrollLeft);$('.prev').disabled=x<1;$('.next').disabled=x+row.clientWidth>=row.scrollWidth-1};
  all('[data-slide]').forEach(b=>b.onclick=()=>row.scrollBy({left:row.clientWidth*.76*Number(b.dataset.slide),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  row.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
 }
});
})();