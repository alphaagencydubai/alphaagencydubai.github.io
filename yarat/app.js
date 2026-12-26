'use strict';
const $=s=>document.querySelector(s), B=window.BRAND, products=B.items, P=id=>products[Number(id)-1];
const main=$('main'), dialog=$('#modal'), rtl=new Intl.NumberFormat('fa-IR');
const fmt=x=>rtl.format(x), price=x=>fmt(x)+' <small>تومان</small>';
const clean=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyphs={
swapPhoto:'M3 7h13M12 3l4 4-4 4m9 6H8m4-4-4 4 4 4',
up:'M5 15l7-7 7 7',
parcel:'M3 6.8 12 2l9 4.8v10.4L12 22 3 17.2ZM3 6.8l9 4.9 9-4.9M12 11.7V22M7.5 4.5l9 4.8v4.3',
home:'M3.5 10.4q0-1.6 1.1-2.5L10 3.4a3.1 3.1 0 0 1 4 0l5.4 4.5q1.1.9 1.1 2.5v7.4a3.2 3.2 0 0 1-3.2 3.2H6.7a3.2 3.2 0 0 1-3.2-3.2ZM9 17h6',
menu:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM8 3v18m4-13h5m-5 4h4',
gift:'M4 10v10q0 1 1 1h14q1 0 1-1V10M2 7h20v4H2ZM12 7v14M12 7C11 1 5 0 5 4q0 3 7 3c1-6 7-7 7-3q0 3-7 3Z',
bag:'M4.6 7.3h14.8l1.3 12A2 2 0 0 1 18.6 22H5.4a2 2 0 0 1-2.1-2.7ZM8.1 9V5.8a3.9 3.9 0 1 1 7.8 0V9',
heart:'M12 21C9 18.6 2 13.8 2 8.3 2 3.2 8.4 1 12 5.9 15.6 1 22 3.2 22 8.3c0 5.5-7 10.3-10 12.7Z',
search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.2 5.8L22 22',
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',left:'M21 12H3m7-7-7 7 7 7',chev:'m14 6-6 6 6 6',back:'m9 6 6 6-6 6',cross:'m5 5 14 14m0-14L5 19',
diag:'M18 18 6 6m0 11V6h11',phone:'M5.2 2.8h3l2.2 5.4-2.2 2.4q1.9 3.5 5.6 5.4l2.1-2.4 5.5 2.4v3.2q0 2.3-2.9 2.1C11 20.8 3.1 13 2.8 5.1q0-2.3 2.4-2.3Z',
save:'M6 3h12v18l-6-4-6 4Z',check:'m4 12 5 5L20 6',share:'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
copy:'M9 8h12v13H9zM5 16H3V3h12v2',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
install:'M9 5H5v16h14V5h-4M12 2v12m-4-4 4 4 4-4',
truck:'M2 17V5h13v12H9m6-10h4l3 5v5h-2m-4 0h-2M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm11 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
insta:'M8 3H16Q21 3 21 8V16Q21 21 16 21H8Q3 21 3 16V8Q3 3 8 3M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17.3 6.7h.15',
star:'M12 1C13.5 7.5 16.5 10.5 23 12 16.5 13.5 13.5 16.5 12 23 10.5 16.5 7.5 13.5 1 12 7.5 10.5 10.5 7.5 12 1Z',
trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7'
};
const ico=(k,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>`;
const sig='<a class="agency" dir="ltr" href="https://alphaa.agency/" target="_blank" rel="noopener"><span>Crafted by</span><img src="assets/alpha.png" alt="">Alpha Agency</a>';
const links=[['index','خانه','home'],['menu','منوی باقلوا','menu'],['box','جعبهٔ من','parcel'],['branches','شعبه‌ها','pin'],['studio','داستان یارات','star']];
const branches=[['ائل‌گلی','میدان ائل‌گلی، نبش فردوس',600,1440],['فروغی','ولیعصر، خیابان فروغی، روبه‌روی کوچه هومن',630,1410],['لاله پارک ۱','مجتمع لاله پارک، طبقه فودکورت',660,1380],['لاله پارک ۲','لاله پارک، محوطه پشت مجتمع، روبه‌روی ورودی پشتی',630,1350],['کافه یارات پلاس','جاده ائل‌گلی، بالاتر از فلکه گلشهر',540,1500]];
const storeKey='yarat:tabriz:v1';
let state={bag:{},favs:[],size:6,draft:[],boxes:[],saved:[],branch:0,delivery:false,city:'',message:''},storage=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{storage=false}
const save=()=>{state.editing=activeBox;try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{storage=false}};
const amount=list=>list.reduce((sum,id)=>sum+P(id).price,0);
const bagQty=()=>Object.values(state.bag).reduce((a,b)=>a+b,0)+state.boxes.reduce((s,b)=>s+b.length,0);
const total=()=>Object.entries(state.bag).reduce((s,[id,n])=>s+n*P(id).price,0)+state.boxes.reduce((s,x)=>s+amount(x),0);
const nav=(page,html,cl='',attrs='')=>`<a data-nav class="${cl}" href="${page==='index'?'./':page+'.html'}" ${attrs}>${html}</a>`;
const button=(act,html,cl='',label='',extras='')=>`<button type="button" class="${cl}" data-do="${act}" ${label?'aria-label="'+label+'"':''} ${extras}>${html}</button>`;
const phone=(txt='تماس با یارات',cl='solid')=>`<a class="${cl}" href="tel:0416108">${ico('phone',19)}${txt}</a>`;
const ell=(a,i,n)=>button(a,ico(i),'circle',n);
const bigTitle=(title,desc='')=>`<div class="pageTitle"><h1>${title}</h1>${desc?'<p>'+desc+'</p>':''}</div>`;
const logo=nav('index','<img src="./assets/logo.png" alt="باقلوای یارات | YARAT" width="116" height="69">','brand');
const feature=[10,4,14,18],refmenu='<a class="textLink" href="https://lezzatyarat.ir/?menu=view" target="_blank" rel="noopener">منوی کامل کافه '+ico('diag',17)+'</a>';
let filter=0,search='',qty=1,selected=0,toastTimer,closeTimer,activeBox=Number.isInteger(state.editing)&&state.boxes[state.editing]?state.editing:-1,promptInstall=null,previousFocus;
let route=()=>location.pathname.split('/').pop().replace('.html','')||'index';
const categories=['همه','پسته‌ای','گردویی','شکلاتی','سایر'], keys=['menu','pistachio','walnut','chocolate','others'];
const group=id=>{let i=B.sections.findIndex(s=>s.items.includes(id-1));return i===-1?4:i+1};
const getFilterItem=x=>!filter||group(x.id)===filter;
const favButton=id=>button('fav:'+id,ico('heart',20),'fav circle','علاقه‌مندی '+P(id).name,'aria-pressed="'+state.favs.includes(id)+'"');
const photo=(id,lazy=true)=>`<img class="piece" ${lazy?'loading="lazy"':''} src="${P(id).photos[0]}" alt="${P(id).name}">`;
function updateCounts(){
 document.querySelectorAll('.count').forEach(el=>{el.textContent=fmt(bagQty());el.hidden=!bagQty()});
 document.querySelectorAll('.fav').forEach(el=>el.setAttribute('aria-pressed',state.favs.includes(+el.dataset.do.split(':')[1])));
}

// One persistent glass surface moves between the active destinations.
const dock=$('.dock'), mobileDock=matchMedia('(max-width:850px)');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const destinations=[links[0],['menu','منو','menu'],['box','جعبه من','parcel'],['branches','شعبه‌ها','pin'],['review','سبد','bag']];
let collapsed=false, lastY=0, distance=0, frame=0;
function setCompact(value){
 if(collapsed===value)return;
 collapsed=value;
 document.body.classList.toggle('reading',value);
 const toggle=dock.querySelector('.restoreNav');
 if(!toggle)return;
 const closed=value&&mobileDock.matches;
 dock.querySelector('.destinations').inert=closed;
 toggle.inert=!closed;
 toggle.setAttribute('aria-expanded',String(!closed));
 if(closed&&dock.contains(document.activeElement))toggle.focus({preventScroll:true});
}
function syncNav(){
 frame=0;
 const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
 const y=Math.max(0,Math.min(window.scrollY,max));
 const delta=y-lastY;
 lastY=y;
 if(dialog.open||document.body.classList.contains('typing')){distance=0;return}
 if(y<42||y>=max-3){distance=0;setCompact(false);return}
 if(Math.sign(distance)!==Math.sign(delta)&&delta)distance=0;
 distance+=delta;
 if(distance>32&&y>94){setCompact(true);distance=0}
 else if(distance< -12){setCompact(false);distance=0}
}
function resetNav(){
 distance=0;lastY=Math.max(0,window.scrollY||0);setCompact(false)
}
function keyboard(){
 const el=document.activeElement;
 const editing=el?.matches('input,textarea,select')&&!dialog.open;
 document.body.classList.toggle('typing',!!editing);
 if(editing)resetNav()
}
function mountDock(current){
 if(!dock.querySelector('.destinations')){
  dock.innerHTML=`<div class="destinations"><i class="lens" aria-hidden="true"></i>${destinations.map(([path,title,icon])=>nav(path,ico(icon,22)+`<span>${title}</span>`+(path==='review'?'<b class="count" hidden></b>':''))).join('')}</div>${button('restoreNav','','restoreNav','باز کردن نوار پایین','aria-expanded="true" inert')}`;
 }
 const i=destinations.findIndex(([path])=>path===current);
 const [_,name,icon]=destinations[i]||['',titles[current]||'یارات',current==='saved'?'heart':current==='history'?'save':'menu'];
 dock.querySelectorAll('a').forEach((a,j)=>{
  if(i===j)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 dock.style.setProperty('--i',Math.max(0,i));
 dock.querySelector('.lens').hidden=i<0;
 dock.querySelector('.restoreNav').innerHTML=ico(icon,19)+`<span>${name}</span>`+ico('up',14);
}
function header(page){
 const current=page.startsWith('piece')||keys.includes(page)?'menu':page==='history'?'box':page;
 const bar=links.map(([u,n])=>nav(u,`<span>${n}</span>`,'',current===u?'aria-current="page"':'')).join('');
 $('#head').innerHTML=`<div class="wrap top">${logo}<nav class="tabs" aria-label="منوی اصلی">${bar}</nav><div class="actions">${nav('review',ico('bag',22)+'<span>سبد خرید</span><b hidden class="count"></b>','bag','aria-label="سبد خرید"')}${nav('saved',ico('heart'),'circle','aria-label="علاقه‌مندی‌ها"')}${ell('search','search','جستجو')}</div></div>`;
 mountDock(current); updateCounts();
}
window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(syncNav)},{passive:true});
window.addEventListener('pageshow',resetNav);
mobileDock.addEventListener?.('change',resetNav);
document.addEventListener('focusin',keyboard);
document.addEventListener('focusout',()=>requestAnimationFrame(keyboard));
document.addEventListener('keydown',e=>{if(e.key==='Tab')resetNav()});

$('#foot').innerHTML=`<div class="wrap"><div class="footTop">${logo}<div class="footLinks">${nav('studio','داستان یارات')}${nav('branches','شعبه‌ها')}${nav('history','جعبه‌های من')}${button('install',ico('install',17)+'نصب اپلیکیشن','install')}</div><div class="social">${phone('<bdi>۰۴۱–۶۱۰۸</bdi>','')}<a href="https://instagram.com/baklavayarat/" target="_blank" rel="noopener" aria-label="اینستاگرام یارات">${ico('insta')}</a></div></div><div class="footEnd">${sig}<span>نسخه نمایشی یارات</span></div></div>`;
function toast(msg){
 const t=$('.toast');clearTimeout(toastTimer);t.innerHTML=msg;t.classList.add('up');toastTimer=setTimeout(()=>t.classList.remove('up'),2600);
}
function card(id){
 const p=P(id);
 return `<article class="card tone${group(id)}">${nav('piece-'+id,photo(id),'pic')}${favButton(id)}
 <div class="details"><div>${nav('piece-'+id,p.name)}<span class="cost">${price(p.price)}</span></div>
 ${button('add:'+id,ico('plus',20),'add','افزودن '+p.name+' به سبد')}</div></article>`
}
const grid=ids=>`<div class="grid">${ids.map(id=>card(id)).join('')}</div>`;
const empty=(icon,title,sub,act='menu',cta='دیدن منوی باقلوا')=>`<div class="empty">${ico(icon,42)}<h2>${title}</h2><p>${sub}</p>${nav(act,cta+ico('left',17),'solid')}</div>`;
function home(){
 return `<section class="hero daylight">
 <figure><img class="scene" src="assets/midye.webp" fetchpriority="high" alt="میدیه گردوی یارات با پودر پسته">${nav('piece-18','میدیه گردو'+ico('diag',15),'spotlight')}</figure>
 <div class="heroText"><div class="eyebrow"><i></i>باقلوای تنوری تبریز <span>از ۱۳۹۸</span></div>
 <h1>زندگی به لذتِ یارات</h1>
 <p>از میدیه گردو تا بلبل پسته، جعبه‌ات را با طعم‌های دلخواهت بچین.</p>
 <div class="ctas">${nav('box','چیدن جعبه'+ico('left',19),'solid')}${nav('menu','منوی باقلوا','quiet')}</div></div></section>
 <section class="section"><div class="sectionTop"><h2>منتخب یارات</h2>${nav('menu','هر ۲۷ طعم'+ico('left',19),'textLink')}</div>${grid(feature)}</section>
 <section class="editorials">
 ${nav('box','<img loading="lazy" src="assets/assortment.jpg" alt="نمونه جعبه باقلوا"><div><small>پیشنهاد یارات</small><h2>جعبه‌های پذیرایی</h2><span>انتخاب ترکیب '+ico('left',18)+'</span></div>','editorial')}
 ${nav('studio','<img loading="lazy" src="assets/pistachio.webp" alt="باقلوا در فروشگاه یارات"><div><small>از تبریز</small><h2>داستان یارات</h2><span>بیشتر بخوانید '+ico('left',18)+'</span></div>','editorial')}
 </section>
 <section class="pair"><div class="cafe"><img loading="lazy" src="assets/kunefe.webp" alt="کونفه پسته"><div><h2>کافه یارات پلاس</h2><p>صبحانه، قهوه ترک و کونفه در جاده ائل‌گلی</p>${refmenu}</div></div>
 <div class="shipping"><div>${ico('truck',28)}<h2>از تبریز تا شهر شما</h2><p>برای هماهنگی ارسال به سراسر ایران و سفارش عمده با یارات تماس بگیرید.</p>${phone('<bdi>۰۴۱–۶۱۰۸</bdi>','textLink')}</div></div></section>`
}
const norm=v=>v.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌ـَُِ]/g,'');
const match=p=>getFilterItem(p)&&norm(p.name+' '+p.group).includes(norm(search));
const results=(box=false)=>{
 const ids=products.filter(match).map(p=>p.id);
 return ids.length?(box?pickerList(ids):grid(ids)):'<div class="empty"><h3>طعمی با این نام پیدا نشد</h3>'+button('reset','دیدن همه طعم‌ها','light')+'</div>';
};
function filters(){
 return `<div class="filters">${categories.map((n,i)=>button('filter:'+i,n,'chip','','aria-pressed="'+(i===filter)+'"')).join('')}</div>`
}
function menu(){
 return bigTitle('منوی باقلوا','قیمت‌ها برای یک عدد و به تومان است.')+`<div class="tools">${filters()}<label class="find">${ico('search',20)}<input type="search" dir="rtl" aria-label="جستجوی طعم" placeholder="جستجوی طعم…" value="${clean(search)}"></label></div><div id="results">${results()}</div><div class="after">${refmenu}</div>`
}
const stepper=(n,plus,minus,min=0)=>`<div class="step">${button(plus,ico('plus',18),'','بیشتر',n>=99?'disabled':'')}<b>${fmt(n)}</b>${button(minus,ico(n===1&&min===0?'trash':'minus',18),'','کمتر',n<=min?'disabled':'')}</div>`;
function portrait(id,serving=id===18){
 const full=serving&&id===18;
 return (full?'<img class="servingPhoto" src="assets/midye.webp" alt="میدیه گردوی یارات در بشقاب">':photo(id,false))+favButton(id)+(id===18?button('portrait',ico('swapPhoto',17)+(full?'نمای تکی':'نمای سرو'),'gallerySwitch'):'');
}
function detail(id){
 selected=id;
 const p=P(id), siblings=products.filter(q=>q.name.split(' ')[0]===p.name.split(' ')[0]);
 return `<div class="product tone${group(id)}"><div class="display">${portrait(id)}</div><div class="description"><p>${p.group} · هر عدد</p><h2 id="modalName">${p.name}</h2>
 ${siblings.length>1?'<div class="choices">'+siblings.map(q=>button('swap:'+q.id,q.name.replace(/^\S+ /,''),'chip','','aria-pressed="'+(q.id===id)+'"')).join('')+'</div>':''}
 <div class="row"><b>${price(p.price)}</b>${stepper(qty,'inc','dec',1)}</div>
 ${button('add:'+id,'افزودن به سبد <span>'+price(p.price*qty)+'</span>','solid wide')}
 ${button('pieceBox:'+id,ico('gift',18)+'قرار دادن در جعبه دلخواه','textLink middle')}</div></div>`;
}


// The photograph illustrates the packaging. The receipt below always reflects the actual selection.
const recipes=[
 {name:'منتخب یارات',list:[18,10,4,14,16,7]},
 {name:'پسته‌ای',list:[10,8,4,6,13,7]},
 {name:'گردویی',list:[18,16,19,22,23,27]},
 {name:'شکلاتی',list:[14,20,3,14,20,3]}
];

// Editorial packaging photo from Tripiano's guide to baklava in Tabriz (illustrative).
// https://tripiano.ir/uploads/6832b7ed16f14441b3cdfde481604dd3.jpg
function assortmentArt(){
 return button('unwrap',`<span class="frame"><img src="assets/assortment.jpg" fetchpriority="high" alt="نمونه بسته‌بندی باقلوای تبریز"><span class="case"><span class="caseFoil"><img src="assets/logo.png" alt=""><small dir="ltr">TABRIZ</small></span></span></span><span class="openLabel">${ico('chev',14)}<span>باز کردن جعبه</span></span>`,'wrapped','باز کردن نمای نمونهٔ بسته‌بندی','aria-expanded="false"')
}
function board(){
 return `<div class="row makerTitle"><h1>${activeBox>=0?'ویرایش جعبه':'جعبهٔ من'}</h1>${nav('history',ico('save',17)+'ذخیره‌ها','textLink')}</div>
 ${assortmentArt()}
 <div class="chooseSize"><div class="row"><h2>اندازهٔ جعبه</h2>${button('sizeGuide','راهنمای تعداد'+ico('chev',15),'textLink')}</div>
 <div role="group" aria-label="انتخاب اندازهٔ جعبه" class="sizes">${[6,12,18].map(n=>button('size:'+n,fmt(n)+' عددی','','','aria-pressed="'+(state.size===n)+'"')).join('')}</div></div>`
}
function progress(){
 const n=state.draft.length,complete=n===state.size;
 return `<div class="counterInfo" role="status" aria-live="polite"><span>${fmt(n)} از ${fmt(state.size)} عدد</span><b>${price(amount(state.draft))}</b></div>
 ${button(n?'inspect':'inspire',n?(complete?'مرور جعبه':'ترکیب من'):'پیشنهاد یارات','summaryButton')}
 <div class="measure"><i style="transform:scaleX(${n/state.size})"></i></div>`
}
function flavorControls(id){
 const n=state.draft.filter(x=>x===id).length, p=P(id),full=state.draft.length>=state.size;
 return `<div class="quantity${n?' chosen':''}" data-flavor="${id}" data-amount="${n}">${button('put:'+id,ico('plus',18),'morePiece','افزودن '+p.name+' به جعبه',full?'disabled':'')}${n?`<strong>${fmt(n)}</strong>`+button('take:'+id,ico('minus',18),'takePiece','کم کردن '+p.name):''}</div>`
}
function pickerList(ids){
 return `<div class="flavors">${ids.map(id=>`<div class="flavor"><div class="sample">${photo(id)}</div><div class="flavorInfo"><strong>${P(id).name}</strong><span>${price(P(id).price)}</span></div>${flavorControls(id)}</div>`).join('')}</div>`
}
function builder(){
 return `<div class="atelier"><div class="side"><div class="maker">${board()}</div>
 <section class="running"><div class="receipt">${progress()}</div></section></div>
 <section class="picker"><div class="row pickerHead"><h2>انتخاب طعم‌ها</h2>
 ${button('findFlavor',ico('search',19),'circle','جستجو در طعم‌ها','aria-expanded="false" aria-controls="flavor-search"')}</div>
 <label class="find" id="flavor-search" hidden>${ico('search',19)}<input type="search" dir="rtl" aria-label="جستجوی طعم" placeholder="نام باقلوا را بنویسید" value="${clean(search)}"></label>
 ${filters()}<div id="results">${results(true)}</div>
 <div class="after"><a href="https://baklavayarat.ir/shop/" class="textLink" target="_blank" rel="noopener">جعبه‌های آماده در فروشگاه یارات ${ico('diag',16)}</a></div>
 </section></div>`
}
function uniqueCounts(list){
 return [...new Set(list)].map(id=>[id,list.filter(p=>p===id).length])
}
function recipeItems(i,fill=false){
 const selection=fill?state.draft.slice():[];
 const base=recipes[i].list;
 let x=0;
 while(selection.length<state.size)selection.push(base[x++%base.length]);
 return selection
}
function recipeSheet(fill=!!state.draft.length&&state.draft.length<state.size){
 const taken=state.draft.length,partial=taken&&taken<state.size;
 panel(`<section class="paper tastes"><h2 id="modalName">پیشنهاد یارات</h2>
 ${partial?`<div class="seg">${button('inspire','تکمیل جعبه','','','aria-pressed="'+fill+'"')}${button('replaceAll','ترکیب تازه','','','aria-pressed="'+!fill+'"')}</div>`:''}
 <p>${fill?'انتخاب‌های قبلی می‌مانند. برای '+fmt(state.size-taken)+' عدد باقی‌مانده یک ترکیب انتخاب کنید.':taken?'ترکیب جدید جایگزین انتخاب‌های فعلی می‌شود.':'هر ترکیب را می‌توانید به سلیقهٔ خود تغییر دهید.'}</p>
 ${recipes.map(({name},i)=>{
 const items=recipeItems(i,fill);
 const show=fill?items.slice(taken):items;
 return button((fill?'fill:':'recipe:')+i,`<span class="recipeHead"><strong>${name}</strong>${ico('chev',17)}</span><span class="ingredients">${summary(show)}</span><span class="recipeSum">جمع ${fmt(items.length)} عدد <b>${price(amount(items))}</b></span>`,'recipe')
 }).join('')}</section>`)
}
function contents(){
 const left=state.size-state.draft.length;
 return `<div class="row billTitle"><h2 id="modalName">ترکیب جعبه</h2><span>${fmt(state.draft.length)} از ${fmt(state.size)} عدد</span></div>
 <div class="billRows">${uniqueCounts(state.draft).map(([id,n])=>`<div class="flavor"><div class="sample">${photo(id,false)}</div><div class="flavorInfo"><strong>${P(id).name}</strong><span>${price(P(id).price*n)}</span></div>${flavorControls(id)}</div>`).join('')}</div>
 <div class="billTools">${button('saveBox',ico('save',17)+'ذخیرهٔ ترکیب','textLink')}${button('clearBox','خالی کردن جعبه','textLink')}</div>
 <div class="sumBar"><div class="row"><strong>مبلغ جعبه</strong><b>${price(amount(state.draft))}</b></div>
 ${left?button('close','انتخاب '+fmt(left)+' عدد دیگر'+ico('left',17),'solid wide')+button('inspire','تکمیل با پیشنهاد یارات','textLink middle'):button('toBag',(activeBox>=0?'ثبت تغییرات':'افزودن جعبه به سبد')+ico('bag',18),'solid wide')}</div>`
}
function inspectBox(){
 if(state.draft.length)panel(`<section class="paper bill">${contents()}</section>`)
}
function arrangement(list,size=list.length){
 return `<div class="packageShot"><img src="assets/assortment.jpg" loading="lazy" alt="نمونهٔ جعبه"><span>${fmt(list.length)} از ${fmt(size)} عدد</span></div>`
}
function updateBoard(){
 save();
 const receipt=$('.receipt');
 if(!receipt)return;
 const focus=document.activeElement?.dataset?.do;
 const old=receipt.querySelector('.measure i').style.transform;
 receipt.innerHTML=progress();
 const meter=receipt.querySelector('.measure i');
 if(!reduced.matches&&old!==meter.style.transform)meter.animate([{transform:old},{transform:meter.style.transform}],{duration:310,easing:'cubic-bezier(.2,.8,.2,1)'});
 document.querySelectorAll('.sizes button').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.do.split(':')[1]===state.size));
 document.querySelectorAll('.picker .quantity').forEach(el=>{
  const next=flavorControls(+el.dataset.flavor);
  const n=state.draft.filter(id=>id===+el.dataset.flavor).length;
  if(n!==Number(el.dataset.amount)||el.querySelector('.morePiece').disabled!==(state.draft.length>=state.size))el.outerHTML=next;
 });
 const bill=dialog.querySelector('.bill');
 if(bill&&dialog.open){
  if(!state.draft.length)hide();
  else{
   const y=dialog.scrollTop;
   bill.innerHTML=contents();dialog.scrollTop=y
  }
 }
 if(focus&&document.activeElement===document.body){
  const scope=dialog.open?dialog:main;
  const again=scope.querySelector('[data-do="'+focus+'"]:not(:disabled)')||scope.querySelector('[data-do="inspect"]')||scope.querySelector('[data-do="toBag"]')||scope.querySelector('[data-do="close"]');
  again?.focus({preventScroll:true})
 }
}
function branchesView(){
 let now=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hourCycle:'h23',hour:'2-digit',minute:'2-digit'}).format(new Date()).split(':');
 let minutes=Number(now[0])*60+Number(now[1]);
 const hours=v=>['۰','۰۱','۰۲','۰۳','۰۴','۰۵','۰۶','۰۷','۰۸','۰۹'][Math.floor(v/60)%24]||fmt(Math.floor(v/60)%24);
 const time=v=>v===1440?'۲۴:۰۰':hours(v)+':'+(v%60?'۳۰':'۰۰');
 return bigTitle('شعبه‌های یارات','پنج شعبه در تبریز · ساعت‌ها به وقت ایران')+`<div class="locations">${branches.map(([name,addr,open,close],i)=>{
 const live=minutes>=open&&minutes<close||minutes+1440<close;
 const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('تبریز '+(i===4?name:'باقلوا یارات '+name)+' '+addr);
 return `<article class="location"><div class="row"><h2>${name}</h2><small class="${live?'live':''}">${live?'اکنون باز':'اکنون بسته'}</small></div><p>${ico('pin',18)}${addr}</p><p>${ico('clock',18)}${time(open)} تا ${time(close)}</p><div class="row"><a href="${url}" rel="noopener" target="_blank" class="textLink">${ico('diag',17)} نقشه</a>${button('pick:'+i,state.branch===i&&!state.delivery?ico('check',16)+'شعبه منتخب':'انتخاب برای تحویل','light')}</div></article>`
 }).join('')}<article class="location tel"><h2>سفارش تلفنی</h2><p>برای اطمینان از موجودی، ساعت کار و امکان ارسال، با یارات تماس بگیر.</p>${phone('<bdi>۰۴۱–۶۱۰۸</bdi>','light')}</article></div>`
}
function story(){
 return `<div class="story"><img src="assets/midye.webp" alt="میدیه گردوی یارات"><div><div class="eyebrow"><i></i>تبریز • ۱۳۹۸</div><h1>یارات فقط یک نام نیست، حکایت دارد.</h1><p>چین‌های طلایی میدیه، مغز گردو و کمی پودر پسته. این یکی از طعم‌های باقلوای تنوری یارات است که در تبریز، از ائل‌گلی تا لاله پارک، می‌توانی امتحانش کنی.</p><div class="ctas">${nav('branches','پنج شعبه یارات'+ico('pin',18),'solid')}${nav('piece-18','میدیه گردو'+ico('left',16),'textLink')}</div></div></div>
 <div class="story second"><img src="assets/pistachio.webp" loading="lazy" alt="سینی باقلوای یارات"><div><h2>سوغاتی از تبریز</h2><p>اگر از شهر دیگری سفارش می‌دهی، طعم‌های دلخواهت را انتخاب کن و برای هماهنگی بسته‌بندی و ارسال با یارات تماس بگیر.</p>${phone('<bdi>۰۴۱–۶۱۰۸</bdi>')}</div></div>`
}
function historyView(){
 return bigTitle('جعبه‌های من','ترکیب‌های ذخیره‌شده روی این دستگاه')+(state.saved.length?`<div class="locations">${state.saved.map(({list,size},i)=>`<article class="location"><div class="row"><strong>جعبه ${fmt(size)} عددی</strong>${ell('forget:'+i,'trash','حذف از ذخیره‌ها')}</div>${arrangement(list,size)}<p>${summary(list)}</p><div class="row"><b>${price(amount(list))}</b>${button('restore:'+i,'باز کردن','solid')}</div></article>`).join('')}</div>`:empty('save','هنوز جعبه‌ای ذخیره نکرده‌ای','یک جعبه بساز و ترکیبش را برای دفعه بعد نگه دار.','box','ساخت جعبه'))
}
const summary=list=>uniqueCounts(list).map(([id,n])=>fmt(n)+' '+P(id).name).join('، ');
function review(){
 if(!bagQty())return bigTitle('سبد خرید')+empty('bag','سبدت خالی است','یک طعم انتخاب کن یا جعبه دلخواهت را بچین.')+'<div class="after">'+nav('history','جعبه‌های ذخیره‌شده'+ico('save',18),'textLink')+'</div>';
 const ship=state.delivery;
 return bigTitle('سبد خرید')+`<div class="checkout"><section>${Object.entries(state.bag).map(([id,n])=>`<div class="line"><div class="mini">${photo(id)}</div><div>${nav('piece-'+id,P(id).name)}<p>${price(P(id).price*n)}</p></div>${stepper(n,'more:'+id,'less:'+id)}</div>`).join('')}
 ${state.boxes.map((l,i)=>`<div class="line package">${arrangement(l)}<div><strong>جعبه ${fmt(l.length)} عددی</strong><p>${summary(l)}</p><b>${price(amount(l))}</b><div class="row">${button('edit:'+i,'تغییر ترکیب','textLink')}${ell('remove:'+i,'trash','حذف جعبه')}</div></div></div>`).join('')}
 <div class="after">${nav('menu',ico('plus',18)+'افزودن باقلوا','textLink')}</div></section>
 <section class="board order"><h2>روش دریافت</h2><div class="seg">${['تحویل از شعبه','ارسال به شهر شما'].map((m,i)=>button('delivery:'+i,m,'','','aria-pressed="'+(+ship===i)+'"')).join('')}</div>
 ${ship?`<label class="field">شهر مقصد<input maxlength="60" placeholder="نام شهر" value="${clean(state.city)}" id="city"></label>`:`<label class="field">شعبه دریافت<select id="choose">${branches.map(([n],i)=>'<option value="'+i+'" '+(i===state.branch?'selected':'')+'>'+n+'</option>').join('')}</select></label><p class="where">${branches[state.branch][1]}</p>`}
 <label class="field">یادداشت یا پیام هدیه (اختیاری)<textarea id="note" rows="2" maxlength="180" placeholder="متن پیام…">${clean(state.message)}</textarea></label>
 <div class="row sum"><strong>جمع ${fmt(bagQty())} عدد</strong><b>${price(total())}</b></div>
 <p class="muted">مبلغ بر اساس منوی کافه است. قیمت نهایی، موجودی و هزینه بسته‌بندی و ارسال با یارات هماهنگ می‌شود.</p>
 ${button('preview','مرور و هماهنگی سفارش'+ico('left',18),'solid wide')}<small class="note">نسخه نمایشی · سفارشی ارسال نمی‌شود.</small></section></div>`;
}
function orderText(){
 return ['درخواست سفارش از یارات',...Object.entries(state.bag).map(([id,n])=>fmt(n)+' عدد '+P(id).name),...state.boxes.map(l=>'جعبه '+fmt(l.length)+' عددی — '+summary(l)),'جمع تقریبی '+fmt(total())+' تومان',state.delivery?'ارسال به '+state.city:'تحویل از شعبه '+branches[state.branch][0],state.message].filter(Boolean).join('\n')
}
function orderPreview(){
 panel(`<div class="paper"><h2 id="modalName">خلاصه سفارش</h2><pre>${clean(orderText())}</pre><p>این خلاصه برای هماهنگی تلفنی است. هنوز سفارشی ثبت نشده است.</p>${phone('تماس با یارات · ۰۴۱۶۱۰۸','solid wide')}<div class="row actions2">${button('copy',ico('copy',17)+'کپی سفارش','light')}${navigator.share?button('share',ico('share',18)+'اشتراک‌گذاری','light'):''}</div></div>`)
}
function install(){
 panel(`<div class="paper"><img src="icon-180.png" class="appicon" alt="YARAT"><h2 id="modalName">نصب YARAT</h2>${matchMedia('(display-mode:standalone)').matches||navigator.standalone?'<p>همین حالا در اپلیکیشن یارات هستی.</p>':'<h3>آیفون و آیپد</h3><p>این صفحه را در Safari باز کن. روی اشتراک‌گذاری '+ico('share',17)+' بزن، گزینه <bdi>Add to Home Screen</bdi> را انتخاب کن و <bdi>Add</bdi> را بزن.</p><h3>اندروید</h3><p>در منوی مرورگر Chrome گزینه نصب برنامه یا افزودن به صفحه اصلی را انتخاب کن.</p>'+(promptInstall?button('promptInstall','نصب برنامه','solid wide'):'')}</div>`);
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e});

const titles={index:'باقلوای تنوری یارات',review:'سبد خرید',history:'جعبه‌های من',box:'جعبهٔ من',saved:'علاقه‌مندی‌ها',branches:'شعبه‌ها',studio:'داستان یارات'};
let lastPage='';
function render(top=true){
 const u=route(), id=Number(u.split('-')[1]), page=u.startsWith('piece-')&&P(id)?'piece':u;
 document.title=(page==='piece'?P(id).name:titles[page]||'منوی باقلوا')+' | YARAT';
 if(top){resetNav();search='';filter=Math.max(0,keys.indexOf(u))}
 if(page==='piece'&&lastPage){qty=1;panel(detail(id));return}
 document.body.dataset.view=page;
 header(page);
 const views={index:home,box:builder,review,history:historyView,branches:branchesView,studio:story,saved:()=>bigTitle('علاقه‌مندی‌ها')+(state.favs.length?grid(state.favs):empty('heart','طعم‌های محبوبت را نگه دار','روی قلب کنار هر باقلوا بزن تا اینجا ذخیره شود.'))};
 main.innerHTML=(views[page]||menu)();
 lastPage=page==='piece'?'menu':page;
 if(top){
  scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
  if(!reduced.matches)main.animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.16,.78,.26,1)'});
 }
 if(page==='box'&&!reduced.matches&&top){
  const sleeve=main.querySelector('.case');
  const reveal={duration:980,delay:launch.hidden?125:1480,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'};
  sleeve.animate([{transform:'translateX(0)'},{transform:'translateX(-51%)'}],reveal);
  main.querySelector('.caseFoil').animate([{transform:'translateX(0)'},{transform:'translateX(55%)'}],reveal);
 }
 if(page==='piece'){qty=1;panel(detail(id))}
}
function panel(html){
 clearTimeout(closeTimer);
 if(!dialog.open){previousFocus=document.activeElement;dialog.showModal();document.body.classList.add('locked')}
 dialog.classList.remove('closing');dialog.innerHTML=ell('close','cross','بستن')+html;
 dialog.scrollTop=0;dialog.querySelector('button').focus({preventScroll:true})
}
function hide(){
 if(!dialog.open)return;
 clearTimeout(closeTimer);dialog.classList.add('closing');
 closeTimer=setTimeout(()=>{dialog.close();document.body.classList.remove('locked');dialog.classList.remove('closing');dialog.innerHTML='';if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});else if(route()==='box')$('.summaryButton')?.focus({preventScroll:true})},matchMedia('(prefers-reduced-motion: reduce)').matches?0:210)
}
function dismissPanel(){
 if(route().startsWith('piece-')){
  if(history.state?.product){history.back();return}
  history.replaceState({},'','menu.html');document.title='منوی باقلوا | YARAT'
 }
 hide()
}
function go(path){
 const product=path.startsWith('piece-');
 if(!product)hide();
 if(route().startsWith('piece-'))history.replaceState({},'',path);
 else if(route()!==(path==='./'?'index':path.replace('.html','')))history.pushState({product},'',path);
 render()
}
window.addEventListener('popstate',()=>{
 if(dialog.open&&!route().startsWith('piece-')){hide();if(route()===lastPage){document.title=(titles[lastPage]||'منوی باقلوا')+' | YARAT';return}}
 render()
});
dialog.addEventListener('cancel',e=>{e.preventDefault();dismissPanel()});
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top||e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left||e.target===dialog&&e.clientX>dialog.getBoundingClientRect().right||e.target===dialog&&e.clientY>dialog.getBoundingClientRect().bottom)dismissPanel()});
function repaint(){
 const pos=scrollY;render(false);scrollTo({top:pos,behavior:'instant'})
}

function editDraft(list,size,i=-1){
 state.draft=[...list];state.size=size;activeBox=i;save();go('box.html')
}
function addBag(id,n){
 const prior=state.bag[id]||0;
 if(prior+n>99){if(dialog.open)dialog.querySelector('.description p').textContent='حداکثر ۹۹ عدد از هر طعم';else toast('حداکثر ۹۹ عدد از هر طعم');return}
 state.bag[id]=prior+n;save();updateCounts();
 if(dialog.open){if(lastPage==='review')lastPage='';dismissPanel()}
 toast(ico('check',19)+'به سبد اضافه شد '+nav('review','دیدن سبد'))
}
function filtering(){
 const box=route()==='box';
 if(!box){const page=filter===4?'menu':keys[filter];history.replaceState({},'',page+'.html');lastPage=page}
 document.querySelectorAll('.filters button').forEach((el,i)=>el.setAttribute('aria-pressed',i===filter));
 $('#results').innerHTML=results(box);
}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.type==='search'){search=el.value;filtering()}
 if(el.id==='city'){state.city=el.value;el.setCustomValidity('');save()}
 if(el.id==='note'){state.message=el.value;save()}
});
document.addEventListener('change',e=>{if(e.target.id==='choose'){state.branch=+e.target.value;save();$('.where').textContent=branches[state.branch][1]}});
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[data-nav]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){
 e.preventDefault();$('.toast').classList.remove('up');go(a.getAttribute('href'));return}
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const [action,v]=b.dataset.do.split(':'),id=Number(v);
 switch(action){
 case 'search':go('menu.html');$('.find input').focus({preventScroll:true});break;
 case 'filter':filter=id;filtering();break;
 case 'reset':search='';filter=0;if($('.find input'))$('.find input').value='';filtering();break;
 case 'fav':
  state.favs=state.favs.includes(id)?state.favs.filter(i=>i!==id):[id,...state.favs];save();updateCounts();
  if(route()==='saved')repaint();
  if(dialog.open&&lastPage==='saved')lastPage='';
  break;
 case 'portrait':{
   const display=dialog.querySelector('.display');
   display.innerHTML=portrait(selected,!display.querySelector('.servingPhoto'));
   display.querySelector('.gallerySwitch')?.focus({preventScroll:true});break}
 case 'swap':
  history.replaceState(history.state,'',P(id).url);document.title=P(id).name+' | YARAT';dialog.querySelector('.product').outerHTML=detail(id);break;
 case 'inc':case 'dec':
  qty=Math.min(99,Math.max(1,qty+(action==='inc'?1:-1)));dialog.querySelector('.product').outerHTML=detail(selected);dialog.querySelector('[data-do="'+action+'"]')?.focus({preventScroll:true});break;
 case 'close':dismissPanel();break;
 case 'add':addBag(id,dialog.open?qty:1);break;
 case 'pieceBox':
  if(state.size-state.draft.length<qty){dialog.querySelector('.description p').textContent='به این تعداد جای خالی نیست. تعداد را کم کن یا جعبه را تغییر بده.';b.outerHTML=nav('box','ویرایش جعبه دلخواه'+ico('left',18),'textLink middle');break}
  state.draft.push(...Array(qty).fill(id));save();go('box.html');break;
 case 'restoreNav':{
  resetNav();const target=dock.querySelector('[aria-current]')||dock.querySelector('a');
  if(!e.detail)target?.focus({preventScroll:true});
  break}
 case 'unwrap':{
  b.querySelectorAll('.case,.caseFoil').forEach(el=>el.getAnimations?.().forEach(animation=>{if(animation.playState!=='finished'&&animation.transitionProperty===undefined)animation.cancel()}));
  const expanded=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',expanded);
  b.setAttribute('aria-label',expanded?'بستن نمای جعبه':'باز کردن نمای جعبه');
  b.querySelector('.openLabel span').textContent=expanded?'بستن جعبه':'باز کردن جعبه';break}
 case 'findFlavor':{
  const label=$('#flavor-search'),input=label.querySelector('input');
  label.hidden=!label.hidden;b.setAttribute('aria-expanded',!label.hidden);
  if(!label.hidden)input.focus({preventScroll:true});else {input.value='';search='';filtering()}break}
 case 'put':
  if(state.draft.length>=state.size)return;
  state.draft.push(id);updateBoard();break;
 case 'take':{
  const index=state.draft.lastIndexOf(id);
  if(index>=0){state.draft.splice(index,1);updateBoard()}
  break}
 case 'sizeGuide':
  panel(`<section class="paper tastes"><h2 id="modalName">برای چند نفر؟</h2><p>اگر برای هر نفر دو عدد باقلوا در نظر بگیرید، این اندازه‌ها مناسب‌اند.</p>
  ${[6,12,18].map(n=>button('guided:'+n,'<span class="recipeHead"><strong>جعبهٔ '+fmt(n)+' عددی</strong><span>'+fmt(n/2)+' نفر</span>'+ico('chev',17)+'</span>','recipe','',''+(state.draft.length>n?'disabled':''))).join('')}
  ${state.draft.length>6?'<p>برای انتخاب جعبهٔ کوچک‌تر، ابتدا تعداد باقلواهای انتخابی را کم کنید.</p>':''}</section>`);break;
 case 'guided':case 'size':
  if(action==='guided')hide();
  if(state.draft.length>id){toast('برای این اندازه، '+fmt(state.draft.length-id)+' عدد از جعبه کم کنید.');break}
  state.size=id;updateBoard();break;
 case 'inspect':inspectBox();break;
 case 'clearBox':
  panel('<section class="paper"><h2 id="modalName">جعبه خالی شود؟</h2><p>فقط انتخاب‌های همین جعبه پاک می‌شوند.</p><div class="row actions2">'+button('clearNow','خالی کردن','solid')+button('inspect','بازگشت','light')+'</div></section>');break;
 case 'clearNow':state.draft=[];updateBoard();hide();break;
 case 'inspire':recipeSheet();break;
 case 'replaceAll':recipeSheet(false);break;
 case 'recipe':case 'fill':{
  state.draft=recipeItems(id,action==='fill');updateBoard();inspectBox();break}

 case 'saveBox':
  state.saved=[{list:[...state.draft],size:state.size},...state.saved.filter(s=>JSON.stringify(s.list)!==JSON.stringify(state.draft)||s.size!==state.size)].slice(0,50);
  save();hide();toast(storage?'جعبه ذخیره شد '+nav('history','مشاهده'):'ذخیره فقط تا بستن صفحه فعال است');break;
 case 'toBag':
  if(state.draft.length!==state.size)return;
  if(activeBox>=0&&state.boxes[activeBox])state.boxes[activeBox]=[...state.draft];else state.boxes.push([...state.draft]);
  state.draft=[];activeBox=-1;save();go('review.html');break;
 case 'restore':editDraft(state.saved[id].list,state.saved[id].size);break;
 case 'forget':state.saved.splice(id,1);save();repaint();break;
 case 'edit':editDraft(state.boxes[id],state.boxes[id].length,id);break;
 case 'remove':state.boxes.splice(id,1);if(activeBox===id)activeBox=-1;else if(activeBox>id)activeBox--;save();repaint();break;
 case 'more':case 'less':
  state.bag[id]+=action==='more'?1:-1;if(!state.bag[id])delete state.bag[id];save();repaint();break;
 case 'pick':state.branch=id;state.delivery=false;save();repaint();toast('شعبه انتخاب شد '+nav(bagQty()?'review':'menu',bagQty()?'دیدن سبد':'دیدن منو'));break;
 case 'delivery':state.delivery=!!id;save();repaint();break;
 case 'preview':
  if(state.delivery&&!/\p{L}.*\p{L}/u.test(state.city.trim())){const city=$('#city');city.setCustomValidity('نام شهر را بنویس.');city.reportValidity();city.focus();return}
  orderPreview();break;
 case 'copy':
  try{await navigator.clipboard.writeText(orderText());b.textContent='کپی شد'}catch{const sel=getSelection(),r=document.createRange();r.selectNodeContents(dialog.querySelector('pre'));sel.removeAllRanges();sel.addRange(r);b.textContent='متن را کپی کن'}break;
 case 'share':try{await navigator.share({text:orderText()})}catch(err){if(err.name!=='AbortError')b.textContent='از کپی استفاده کن'}break;
 case 'install':install();break;
 case 'promptInstall':if(promptInstall){promptInstall.prompt();await promptInstall.userChoice;promptInstall=null;hide()}break;
 }
});
const launch=$('#intro');
launch.addEventListener('animationend',e=>{if(e.animationName==='depart')launch.hidden=true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&route()==='branches')repaint()});
render();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{}));
