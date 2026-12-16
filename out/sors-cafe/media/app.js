(()=>{
'use strict';
const base=new URL('../',document.currentScript.src);
const nav=performance.getEntriesByType('navigation')[0]?.type;
const intro=nav==='reload'||(nav!=='back_forward'&&!document.referrer.startsWith(base.href)&&!location.hash);
if(intro)document.documentElement.classList.add('enter');
window.addEventListener('pageshow',e=>{if(e.persisted)document.documentElement.classList.remove('enter')});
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