(()=>{
'use strict';
const base=new URL('../',document.currentScript.src);
const nav=performance.getEntriesByType('navigation')[0]?.type;
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const intro=!reduced.matches&&!location.hash&&(nav==='reload'||(nav!=='back_forward'&&!document.referrer.startsWith(base.href)));
if(intro&&Element.prototype.animate){
 const duration=4400;
 const scene=[],listeners=new AbortController();
 const signal=listeners.signal;
 let finished=false,safety,frame,cover,sync;
 root.classList.add('enter');
 function stop(){
  if(finished)return;
  finished=true;
  clearTimeout(safety);
  clearTimeout(sync);
  cancelAnimationFrame(frame);
  listeners.abort();
  root.classList.replace('enter','arrived');
  for(const a of scene)a.cancel();
  cover?.remove();
 }
 function guard(e){
  if(e.type==='keydown'&&!['Escape','Enter',' ','Tab'].includes(e.key))return;
  stop();
 }
 const arm=ms=>{clearTimeout(safety);safety=setTimeout(stop,ms)};
 // Never strand a visitor behind a missing image, a failed animation or a suspended tab.
 arm(6000);
 window.addEventListener('pagehide',stop,{signal});
 window.addEventListener('wheel',stop,{passive:true,signal});
 window.addEventListener('touchmove',stop,{passive:true,signal});
 document.addEventListener('keydown',guard,{signal});
 reduced.addEventListener?.('change',stop,{signal});
 document.addEventListener('DOMContentLoaded',async()=>{
  if(finished)return;
  try{
   cover=document.getElementById('intro');
   cover.addEventListener('click',stop,{signal});
   const lock=cover.querySelector('.lockup'),target=document.querySelector('header .brand img');
   const [mark,type]=lock.querySelectorAll('img');
   const alpha=cover.querySelector('.alpha'),badge=alpha.querySelector('img');
   const pool=document.createElement('div'),waves=[document.createElement('b'),document.createElement('b')];
   pool.className='pool';pool.append(...waves);cover.prepend(pool);
   const print=target.cloneNode(false);
   print.className='print';print.alt='';lock.append(print);
   // All reveals, including Alpha's lettering, share the document timeline.
   const glide='cubic-bezier(.22,.74,.19,1)',flow='cubic-bezier(.4,0,.2,1)';
   const write='cubic-bezier(.37,.04,.32,1)';
   const cues=[];
   function move(el,frames,start,end,easing=glide){
    cues.push(()=>el.animate(frames,{duration:end-start,delay:start,easing,fill:'both'}));
   }
   const svgNS='http://www.w3.org/2000/svg';
   function node(tag,attrs,parent){
    const el=document.createElementNS(svgNS,tag);
    for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
    parent.append(el);
    return el;
   }
   // The paths drive masks. They never substitute for the original logo artwork.
   function artwork(name,w,h,img){
    const svg=node('svg',{class:name,viewBox:'0 0 '+w+' '+h,width:w,height:h,'aria-hidden':'true'},lock);
    const id='sors-ink-'+name;
    const mask=node('mask',{id,maskUnits:'userSpaceOnUse',x:0,y:0,width:w,height:h},node('defs',{},svg));
    const make=attrs=>node('image',{width:w,height:h,href:img.currentSrc||img.src,preserveAspectRatio:'none',...attrs},svg);
    const paper=make({opacity:0});
    const ink=make({mask:'url(#'+id+')'});
    function draw(d,start,end,width=20,rotation=''){
     const p=node('path',{d,transform:rotation,fill:'none',stroke:'#fff','stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'},mask);
     const length=Math.ceil(p.getTotalLength())+width;
     p.setAttribute('stroke-dasharray',length+' '+length);
     move(p,[{strokeDashoffset:length+'px',opacity:0},{strokeDashoffset:(length*.967)+'px',opacity:1,offset:.034},{strokeDashoffset:'0px',opacity:1}],start,end,write);
    }
    return {svg,draw,paper,ink};
   }
   const icon=artwork('emblem',330,330,mark);
   const word=artwork('letters',520,288,type);
   const curve='M201 125 C251 171 258 246 202 292 C160 328 101 316 56 273 C-6 211 -3 113 59 56 Q99 15 165 12';
   icon.draw(curve,25,1180,32);
   icon.draw(curve,25,1180,32,'rotate(180 165 165)');
   move(icon.paper,[{opacity:0},{opacity:.14,offset:.14},{opacity:.14,offset:.82},{opacity:1}],0,1200,'linear');
   // The Latin and Persian lines write in their own reading directions.
   const letters=[
    ['M70 85 C55 60 7 87 8 44 C8 -1 85 -5 105 36 L86 46',885,1390],
    ['M6 100 C29 136 101 131 109 85',1180,1540],
    ['M156 105 C116 66 151 7 198 7 C273 7 284 140 176 120 L214 75',1020,1740],
    ['M316 119 L285 119 L285 7 L337 7 C401 7 393 81 347 85 L383 119',1160,1890],
    ['M476 85 C462 58 412 87 413 44 C413 -2 486 -5 511 36 L491 46',1350,1870],
    ['M412 98 C443 137 507 127 514 85',1670,2020],
    ['M489 193 L514 193 L514 215 C514 258 468 259 460 230 C455 252 424 257 409 231 Q410 216 409 193',1610,2070],
    ['M409 222 C403 261 359 260 354 233',1860,2180],
    ['M309 233 L289 257 C367 277 392 155 308 152 C260 152 238 204 268 243 L240 280',1920,2490],
    ['M236 224 L188 281',2170,2460],
    ['M215 186 Q220 230 191 233 Q168 236 160 212 Q145 247 111 219 L111 186',2190,2580],
    ['M111 206 L111 234 C111 299 6 299 6 234 L6 186 L75 186',2350,2830]
   ];
   for(const args of letters)word.draw(...args);
   move(word.paper,[{opacity:0},{opacity:.09,offset:.14},{opacity:.09,offset:.9},{opacity:1}],860,2820,'linear');
   // Assemble the agency's actual stacked mark and two gold bars, then reveal its credit.
   const byline=alpha.querySelector('span'),sign=document.createElement('span');
   byline.className='byline';sign.className='sign';alpha.prepend(sign);
   const bars=[badge.cloneNode(false),badge.cloneNode(false)];
   sign.append(badge,...bars);
   await Promise.all([mark,type,target,print,badge].map(img=>img.decode()));
   if(finished||scrollY>5||reduced.matches)return stop();
   const rect=lock.getBoundingClientRect(),dest=target.getBoundingClientRect(),bounds=cover.getBoundingClientRect();
   const dx=dest.left+dest.width/2-(rect.left+rect.width/2);
   const dy=dest.top+dest.height/2-(rect.top+rect.height/2);
   const scale=dest.width/rect.width;
   const shift=alpha.getBoundingClientRect().width/2-sign.getBoundingClientRect().width/2;
   const at='translate(-50%,-50%)';
   move(alpha,[{opacity:0,transform:'translate(-50%,7px)'},{opacity:1,transform:'translate(-50%,0)',offset:.13},{opacity:1,transform:'translate(-50%,0)',offset:.887},{opacity:0,transform:'translate(-50%,4px)'}],380,3430,'linear');
   move(sign,{transform:['translateX('+shift+'px)','translateX(0px)']},900,1460,flow);
   move(badge,{clipPath:['polygon(0 50%,100% 50%,100% 50%,79% 50%,79% 50%,0 50%)','polygon(0 0,100% 0,100% 53%,79% 53%,79% 100%,0 100%)']},410,985);
   bars.forEach((bar,i)=>move(bar,{transform:['scaleY(0)','scaleY(1)']},630+i*85,950+i*85));
   move(byline,{opacity:[0,1],clipPath:['inset(0 100% 0 0)','inset(0 0% 0 0)'],transform:['translateX(-9px)','translateX(0px)']},1090,1700,flow);
   move(byline.querySelector('small'),{opacity:[0,1],transform:['translateY(4px)','translateY(0px)']},1350,1740);
   // The liquid highlights are independent layers. Only the initial ink masks repaint.
   const drift='cubic-bezier(.36,0,.28,1)';
   move(waves[0],{transform:['translate(-16%,-11%) rotate(-12deg)','translate(1%,1%) rotate(-5deg)','translate(-8%,-3%) rotate(5deg)']},0,3950,drift);
   move(waves[1],{transform:['translate(16%,11%) rotate(168deg)','translate(-1%,-1%) rotate(175deg)','translate(8%,3%) rotate(185deg)']},0,3950,drift);
   const rise=rect.height*.292;
   move(icon.svg,[{transform:'translateY('+rise+'px) scale(1.42)'},{transform:'translateY('+rise+'px) scale(1.48)',offset:.39},{transform:'translateY(0px) scale(1)',easing:glide}],0,1510,'cubic-bezier(.4,0,.26,1)');
   move(word.svg,{transform:['translateY(13px)','translateY(0px)']},820,1760);
   // Swap to the exact header bitmap before the travel, without changing its aspect ratio.
   move(print,{opacity:[0,1]},2760,2970);
   for(const layer of [icon.svg,word.svg])move(layer,{opacity:[1,0]},2870,2990);
   const docked=at+' translate3d('+dx+'px,'+dy+'px,0) scale('+scale+')';
   move(lock,{transform:[at+' translate3d(0,0,0) scale(1)',docked]},3190,4020,'cubic-bezier(.61,.01,.17,1)');
   move(target,{opacity:[0,1]},4030,4110);
   move(lock,{opacity:[1,0]},4100,4190);
   // Unveil from below the moving lockup and soften the last edge over the header.
   move(pool,{clipPath:['ellipse(96% 120% at 50% 0%)','ellipse(96% 3% at 50% 0%)']},3360,4380,'cubic-bezier(.53,0,.31,1)');
   move(pool,{opacity:[1,0]},3950,4370,flow);
   const different=()=>{if(Math.abs(bounds.width-cover.clientWidth)>3||Math.abs(bounds.height-cover.clientHeight)>95)stop()};
   window.addEventListener('resize',different,{passive:true,signal});
   frame=requestAnimationFrame(()=>{
    if(finished)return;
    // Start every effect on one paint cycle.
    try{
     for(const run of cues)scene.push(run());
     const clock=cover.animate({visibility:['visible','visible']},{duration});
     scene.push(clock);
     clock.onfinish=stop;
     cover.classList.add('playing');
     arm(duration+150);
     // Some cold WebKit starts leave the document timeline pending. Only intervene if it stalls.
     const began=performance.now();
     let stalled=false;
     function checkTime(){
      if(finished)return;
      const elapsed=performance.now()-began;
      if(elapsed>=duration)return stop();
      const lag=elapsed-(clock.currentTime||0);
      if(lag>100||stalled&&lag>18){
       stalled=true;
       for(const effect of scene)effect.currentTime=elapsed;
      }else if(lag<10)stalled=false;
      sync=setTimeout(checkTime,stalled?32:100);
     }
     sync=setTimeout(checkTime,120);
    }catch{stop()}
   });
  }catch{stop()}
 },{once:true,signal});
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