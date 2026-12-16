
'use strict';
const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('liu.v1.'+key))??fallback}catch{return fallback}};
const save=(key,obj)=>{try{localStorage.setItem('liu.v1.'+key,JSON.stringify(obj))}catch{}};
let english=load('en',false)===true;
let liked=new Set([].concat(load('saved',[])).filter(id=>find(id)));
let bag={};
for(const [id,n] of Object.entries(load('bag',{}))) if (find(id)&&Number.isInteger(n)&&n>0&&n<=99)bag[id]=n;
let category='all',query='',sort='default',installPrompt, toastTimer, sheetTimer, modalItem, qty, restoredFocus;
const t=(fa,en)=>english?en:fa;
const name=p=>t(p.fa,p.en);
const groupName=g=>t(...groups[g]);
const num=n=>n.toLocaleString(t('fa-IR','en-US'));
const total=()=>Object.entries(bag).reduce((sum,[id,n])=>sum+find(id).price*n,0);
const amount=()=>Object.values(bag).reduce((s,n)=>s+n,0);
const money=n=>`<span class="money">${num(n)} <small>${t('تومان','toman')}</small></span>`;
const keys=['home','menu','saved','bag'];
const route=()=>keys.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const dockLabels=()=>[t('خانه','Home'),t('منو','Menu'),t('محبوب‌ها','Saved'),t('سبد من','My bag')];
const symbols={
  home:'<path d="M3 10.7q0-1 .9-1.8l6.6-5.3q1.5-1.2 3 0l6.6 5.3q.9.8.9 1.8V19a2 2 0 0 1-2 2h-4.5v-6a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v6H5a2 2 0 0 1-2-2Z"/>',
  menu:'<rect x="3" y="3" width="7" height="7" rx="2.2"/><rect x="14" y="3" width="7" height="7" rx="2.2"/><rect x="3" y="14" width="7" height="7" rx="2.2"/><rect x="14" y="14" width="7" height="7" rx="2.2"/>',
  saved:'<path d="M20.2 5.8a5.6 5.6 0 0 0-8.2.5 5.6 5.6 0 0 0-8.2-.5C.4 9.3 2 14 12 21 22 14 23.6 9.3 20.2 5.8Z"/>',
  bag:'<path d="M6.5 7h11q2.2 0 2.4 2.3L21 18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3l1.1-8.7Q4.3 7 6.5 7Z"/><path d="M8.5 10V6.2a3.5 3.5 0 0 1 7 0V10"/>',
  pin:'<path d="M20 10c0 5-6 10-8 12-2-2-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  search:'<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16.4 16.4 4.7 4.7"/>',
  install:'<path d="M7.5 9H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1.5M12 14V2m-4 4 4-4 4 4"/>',
  phone:'<rect x="5.5" y="2" width="13" height="20" rx="3"/><path d="M11 18.5h2M10 5h4"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
  next:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  coffee:'<path d="M4 8h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6Zm13 1h1.5a3 3 0 0 1 0 6H17M7 2v2m4-2v2m4-2v2"/>',
  shake:'<path d="M5 10h14m-12 0 1 11h8l1-11M6 10a6 6 0 0 1 12 0M14 4l1-2h4M12 13v5"/>',
  smooth:'<path d="m5 7 2 14h10l2-14H5Zm7 5 2-9 4-1M6 12q3-2 6 0t6 0"/>',
  ice:'<path d="m7 13 5 9 5-9M5 13a2 2 0 0 1-1-3l2-2a6 6 0 0 1 12 0l2 2a2 2 0 0 1-1 3H5Z"/>',
  sort:'<path d="M8 5v14m-4-4 4 4 4-4m4 4V5m-4 4 4-4 4 4"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  bin:'<path d="M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15m-8 4v7m4-7v7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  spark:'<path fill="currentColor" stroke="none" d="M10 1c1.7 8.5 2.7 9.7 10 11-7.3 1.3-8.3 2.5-10 11C8.5 14.5 7.3 13.3 0 12c7.3-1.3 8.5-2.5 10-11Zm10-1c.7 3.4 1 3.8 4 4.5-3 .7-3.3 1-4 4.5-.7-3.5-1-3.8-4-4.5C19 3.8 19.3 3.4 20 0Z"/>',
  insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.8" r=".6" fill="currentColor"/>'
};
const icon=(key,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[key]}</svg>`;
const brand='<img src="./assets/liu.svg" alt="" class="logo" width="54" height="54">';
const insta=`<a class="insta" dir="ltr" href="https://www.instagram.com/liuelgoli/" target="_blank" rel="noopener noreferrer">${icon('insta',19)} @liuelgoli</a>`;
const appMode=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;
function shell(){
  document.documentElement.lang=t('fa','en');document.documentElement.dir=t('rtl','ltr');
  $('#header').innerHTML=`<button class="branch" data-action="branch">${brand}<span><b dir="ltr">Liu Coffee</b><span>${icon('pin',15)}${t('ائل‌گلی، تبریز','El Goli, Tabriz')}${icon('down',14)}</span></span></button>
    <div class="tools"><button class="circle lang" data-action="lang" aria-label="${t('English','فارسی')}">${t('EN','فا')}</button>
    ${appMode()?'':`<button class="install" data-action="install">${icon('install',19)}${t('نصب اپ','Install')}</button>`}</div>`;
  $('#footLinks').innerHTML=`${insta}<small>${t('نسخهٔ نمایشی لیو · تصاویر نمونه‌اند','Liu demo · Illustrative images')}</small>`;
  $('#dock').setAttribute('aria-label',t('صفحه‌ها','Pages'));
  $('#dock').innerHTML=`<span id="bubble"></span>`+keys.map((key,i)=>`<a href="#${key}" data-page="${key}">${icon(key,23)}<span>${dockLabels()[i]}</span>${key==='bag'?'<b id="count"></b>':''}</a>`).join('');
  nav();
}
function nav(){
  const page=route();
  $('#bubble').style.setProperty('--pos',(english?1:-1)*keys.indexOf(page));
  for (const a of document.querySelectorAll('#dock a')) {
    if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  $('#count').textContent=amount()?num(amount()):'';
}
function hero(){
  const p=find('coffee4');
  return `<section class="hero">
    <img class="heroArt" alt="${name(p)}" src="./assets/hero.jpg" fetchpriority="high">
    <svg class="curl" viewBox="0 0 134 76" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M131 57C104 16 63 17 70 36C78 57 112 4 61 10Q30 12 7 55M5 31 5 59 35 48"/></svg>
    <div class="heroText">
    <span class="eyebrow">${icon('spark',22)} ${t('پیشنهاد لیو','Liu’s pick')}</span>
    <h1>${name(p)}</h1>
    <p>${t('اسپرسو، شیر، یخ و کارامل','Espresso, milk, ice & caramel')}</p>
    <button class="dark" data-action="detail" data-id="${p.id}">${icon('plus',20)}${t('افزودن به سبد','Add to bag')}</button></div>
  </section>`;
}
function photo(p){
  const n=p.group==='shake'?4:3;
  const x=p.index%n/(n-1)*100,y=Math.floor(p.index/n)/(n-1)*100;
  return `<span class="photo ${p.group}" style="--cells:${n*100}%;--x:${x}%;--y:${y}%"></span>`;
}
function heart(p){
  return `<button class="heart circle" data-action="like" data-id="${p.id}" aria-pressed="${liked.has(p.id)}" aria-label="${t('علاقه‌مندی','Favorite')} ${name(p)}">${icon('saved',20)}</button>`;
}
function card(p){
  return `<article data-card="${p.id}"><button class="product" data-action="detail" data-id="${p.id}">${photo(p)}
    <span class="cardText"><strong>${name(p)}</strong>${money(p.price)}</span></button>
    ${heart(p)}<button class="circle add" data-action="add" data-id="${p.id}" aria-label="${t('افزودن','Add')} ${name(p)}">${bag[p.id]?num(bag[p.id]):icon('plus',21)}</button></article>`;
}
function chips(){
  return ['all',...Object.keys(groups)].map(g=>`<button class="chip" data-action="cat" data-id="${g}" aria-pressed="${category===g}">${icon(g==='all'?'menu':g,18)}${g==='all'?t('همه','All'):groupName(g)}</button>`).join('');
}
function catalog(page){
 const title=page==='home'?t('منوی لیو','Liu menu'):page==='menu'?t('منوی کامل','Full menu'):t('محبوب‌های من','My favorites');
 return `${page==='home'?hero():''}<section id="catalog">
 <div class="bar"><h2>${title}</h2><div class="searchBox">${icon('search',20)}<input type="search" autocomplete="off" id="search" maxlength="70" placeholder="${t('جستجو در منو','Search menu')}" aria-label="${t('جستجو','Search')}">
 <button class="clear" data-action="clear" aria-label="${t('پاک کردن','Clear')}">${icon('close',18)}</button></div>
 <button class="circle sort" data-action="sort" aria-label="${t('مرتب‌سازی','Sort')}">${icon('sort',20)}</button></div>
 <div class="chips">${chips()}</div>
 <div class="grid" id="items"></div><div id="more"></div></section>`;
}
const plain=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[\s\u200c&.‌-]/g,'');
function empty(symbol,title,body,clear=false){
 return `<section class="empty"><i>${icon(symbol,40)}</i><h2>${title}</h2><p>${body}</p>${clear?`<button class="dark" data-action="reset">${t('نمایش همه','Show all')}</button>`:`<a class="dark" href="#menu">${t('دیدن منو','View menu')}${icon('next',20)}</a>`}</section>`;
}
function list(){
 const page=route(), featured=page==='home'&&category==='all'&&!query&&sort==='default';
 let items=(featured?picks:products).filter(p=>(page!=='saved'||liked.has(p.id))&&(category==='all'||category===p.group));
 if(query)items=items.filter(p=>plain([p.fa,p.en,...groups[p.group].slice(0,2)].join(' ')).includes(plain(query)));
 if(sort!=='default')items.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));
 const none=page==='saved'&&liked.size===0;
 $('#items').innerHTML=items.map(card).join('')||(none?empty('saved',t('محبوب‌هات اینجا می‌مونن','Save your favorites'),t('روی قلب کنار هر آیتم بزن.','Tap the heart on any item.')):empty('search',t('چیزی پیدا نشد','No matches'),t('اسم کوتاه‌تری رو امتحان کن.','Try a shorter name.'),true));
 $('#more').innerHTML=featured?`<a class="outline" href="#menu">${t('دیدن کل منو','Full menu')} · ${num(products.length)} ${icon('next',19)}</a>`:'';
 $('.clear').hidden=!query;
 $('.sort').classList.toggle('chosen',sort!=='default');
 for(const chip of document.querySelectorAll('.chip'))chip.setAttribute('aria-pressed',String(chip.dataset.id===category));
}

function stepper(n,p,detail=false){
  return `<div dir="ltr" class="stepper">
  <button data-action="${detail?'subtract':'less'}" data-id="${p.id}" ${detail&&n<=1?'disabled':''} aria-label="${t('کاهش','Decrease')} ${name(p)}">${icon(n===1&&!detail?'bin':'minus',18)}</button>
  <b>${num(n)}</b><button data-action="${detail?'plus':'more'}" data-id="${p.id}" ${n>=99?'disabled':''} aria-label="${t('افزایش','Increase')} ${name(p)}">${icon('plus',18)}</button></div>`;
}
function pairing(){
 const chosen=Object.keys(bag).map(find);
 if(chosen.length===0||chosen.some(p=>p.group==='ice'))return '';
 const p=find(chosen.some(p=>p.group==='coffee')?'ice0':'ice2');
 return `<div class="line suggestion">${photo(p)}<button class="pair" data-id="${p.id}" data-action="detail"><span class="muted">${t('کنار نوشیدنیت','Pair it with')}</span><strong>${name(p)}</strong>${money(p.price)}</button>
 <button class="circle" data-id="${p.id}" data-action="add" aria-label="${t('افزودن','Add')} ${name(p)}">${icon('plus')}</button></div>`;
}
function basket(){
 if(!amount())return empty('bag',t('سبدت خالیه','Your bag is empty'),t('از منو انتخاب کن تا لیستت آماده بشه.','Pick a few things from the menu.'));
 return `<section class="basket"><h2>${t('سبد من','My bag')} <small>${num(amount())}</small></h2>
  ${Object.entries(bag).map(([id,n])=>{const p=find(id);return `<div class="line">${photo(p)}<div><strong>${name(p)}</strong>${money(p.price*n)}</div>${stepper(n,p)}</div>`}).join('')}
  <div class="total"><b>${t('جمع کل','Total')}</b>${money(total())}</div>
  <button class="dark wide" data-action="ticket">${t('نمایش به صندوق‌دار','Show at counter')}${icon('next',20)}</button>
  <p class="muted">${t('تحویل حضوری در لیو ائل‌گلی · این نسخه سفارشی ارسال نمی‌کند.','El Goli pickup · This demo sends no orders.')}</p>
  ${pairing()}<a class="textLink" href="#menu">${t('افزودن از منو','Add more items')}</a></section>`;
}
function render(top=false){
 const page=route();
 $('#main').innerHTML=`<div class="screen">${page==='bag'?basket():catalog(page)}</div>`;
 if(page!=='bag'){
   $('#search').value=query;list();
   $('#search').oninput=e=>{query=e.target.value.trim();list()};
   $('#search').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
 }
 document.title=dockLabels()[keys.indexOf(page)]+' · Liu Coffee';
 nav();
 if(top)scrollTo(0,0);
}
function toast(message){
 clearTimeout(toastTimer);$('#toast').textContent=message;
 $('#toast').classList.add('show');
 toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),1750);
}
const sheet=$('#sheet');
function openSheet(inner,kind=''){
 clearTimeout(sheetTimer); sheet.className=kind;
 if(!sheet.open)restoredFocus=document.activeElement;
 sheet.innerHTML=`<div class="panel"><div class="grip"></div>
  <button class="circle x" aria-label="${t('بستن','Close')}" data-action="close">${icon('close')}</button>${inner}</div>`;
 if(!sheet.open)sheet.showModal();
 document.body.classList.add('locked');
 sheet.scrollTop=0;sheet.querySelector('.x').focus({preventScroll:true});
}
function closeSheet(now=false){
 if(!sheet.open)return;
 clearTimeout(sheetTimer);sheet.classList.add('out');
 const finish=()=>{sheet.close();sheet.className='';document.body.classList.remove('locked');restoredFocus?.focus?.({preventScroll:true})};
 if(now||reduced.matches)finish();else sheetTimer=setTimeout(finish,230);
}
sheet.oncancel=e=>{e.preventDefault();closeSheet()};
sheet.onclick=e=>{if(e.target===sheet)closeSheet()};
let touch;
sheet.addEventListener('touchstart',e=>{touch=sheet.scrollTop===0&&e.touches[0].clientY-sheet.getBoundingClientRect().top<90?e.touches[0].clientY:null},{passive:true});
sheet.addEventListener('touchend',e=>{if(touch!=null&&e.changedTouches[0].clientY-touch>60)closeSheet();touch=null},{passive:true});
function showProduct(p){
 modalItem=p;qty=1;
 openSheet(`<div class="visual">${photo(p)}${heart(p)}</div>
  <div class="panelContent"><small>${groupName(p.group)}</small>
  <div class="row"><h2 id="sheetTitle">${name(p)}</h2><span id="steps"></span></div>
  <button class="dark wide" data-action="confirm">${t('افزودن به سبد','Add to bag')} <span id="price"></span></button></div>`,'detail');
 updateQty();
}
function updateQty(){
 $('#steps').innerHTML=stepper(qty,modalItem,true);
 $('#price').innerHTML=money(modalItem.price*qty);
}
function setBag(p,n){
 if(n>99){toast(t('حداکثر ۹۹ عدد از هر آیتم','Limit of 99 per item'));return false}
 if(n>0)bag[p.id]=n;else delete bag[p.id];
 save('bag',bag);nav();
 if(route()==='bag')$('.screen').innerHTML=basket();
 else {
  const btn=$('[data-card="'+p.id+'"] .add');
  if(btn){btn.textContent=num(n);btn.classList.add('bump');setTimeout(()=>btn.classList.remove('bump'),300)}
 }
 return true;
}
function add(p,n){
 const success=setBag(p,(bag[p.id]||0)+n);
 if(success)toast(t(name(p)+' به سبد اضافه شد',name(p)+' added'));
 return success;
}
function info(title,body,kind=''){
 openSheet(`<div class="info"><h2 id="sheetTitle">${title}</h2>${body}</div>`,kind);
}
function ticket(){
 info(t('لیست بیرون‌بر','Takeaway list'),`<span class="ticketBrand">Liu Coffee · El Goli</span>
  ${Object.entries(bag).map(([id,n])=>`<div class="ticketLine"><b>${num(n)} × ${name(find(id))}</b>${money(find(id).price*n)}</div>`).join('')}
  <div class="total"><b>${t('جمع کل','Total')}</b>${money(total())}</div>
  <p class="notice">${t('این لیست را به صندوق‌دار نشان بده. سفارش و پرداخت آنلاین انجام نشده است.','Show this list at the counter. No order has been sent or paid for.')}</p>
  <button class="dark wide" data-action="copy">${icon('copy',18)}<span>${t('کپی لیست','Copy list')}</span></button>`,'ticket');
}
function install(){
 if(appMode()){toast(t('اپ نصب شده','Already installed'));return}
 if(installPrompt){const prompt=installPrompt;installPrompt=null;prompt.prompt().catch(install);return}
 info(t('نصب لیو','Install Liu'),`<div class="installLogo">${brand}<b>Liu</b></div>
 <p>${t('در آیفون، این صفحه را در Safari باز کن.','On iPhone, open this page in Safari.')}</p>
 <p>${icon('install',19)} ${t('روی «اشتراک‌گذاری» بزن و گزینهٔ','Tap Share, then choose')} <b dir="ltr">Add to Home Screen</b> ${t('را انتخاب کن.','.')}</p>
 <p>${t('نام را Liu بگذار و «افزودن» را بزن.','Keep the name Liu and tap Add.')}</p>
 <p class="muted">${t('در اندروید، از منوی Chrome گزینهٔ نصب برنامه یا افزودن به صفحهٔ اصلی را انتخاب کن.','On Android, use Install app or Add to Home screen from the Chrome menu.')}</p>`);
}
function reset(){category='all';sort='default';query=''}
let pageTimer;
function changePage(){
 clearTimeout(pageTimer);closeSheet(true);
 const finish=()=>{reset();render(true)};
 if(reduced.matches)return finish();
 $('.screen').classList.add('exit');
 pageTimer=setTimeout(finish,140);
}
window.addEventListener('hashchange',changePage);
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
window.addEventListener('appinstalled',()=>{installPrompt=null;$('.install')?.remove();closeSheet()});
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-action],a[href^="#"]');
 if(!el)return;
 const {action,id}=el.dataset,p=find(id);
 if(!action){
   if(el.hash==='#'+route()){e.preventDefault();clearTimeout(pageTimer);closeSheet(true);reset();render(true)}
   return;
 }
 switch(action){
  case 'branch':
   info(t('کافه لیو ائل‌گلی','Liu Coffee El Goli'),`<p>${icon('pin',18)} ${t('تبریز، ائل‌گلی · بیرون‌بر','El Goli, Tabriz · Takeaway')}</p>
    <p>${t('انتخاب‌هات رو توی سبد نگه دار و موقع سفارش، لیست رو به صندوق‌دار نشون بده.','Build your bag and show the list at the counter when you arrive.')}</p>
    ${insta}<p class="muted">${t('قیمت‌ها از استوری منو گرفته شده‌اند. برای قیمت و موجودی روز از کافه بپرس. تصاویر نمونه‌اند.','Prices are from the menu story. Check availability and current prices with the café. Images are illustrative.')}</p>`);
   break;
  case 'lang':english=!english;save('en',english);shell();render();break;
  case 'install':install();break;
  case 'cat':category=id;list();el.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduced.matches?'auto':'smooth'});break;
  case 'clear':query='';$('#search').value='';list();$('#search').focus();break;
  case 'reset':reset();$('#search').value='';list();$('.chips').scrollLeft=0;break;
  case 'sort':info(t('ترتیب نمایش','Sort by'),['default','low','high'].map((v,i)=>`<button data-action="order" data-id="${v}" class="option">${[t('پیش‌فرض','Default'),t('ارزان‌ترین','Lowest price'),t('گران‌ترین','Highest price')][i]}${sort===v?icon('check'):''}</button>`).join(''));break;
  case 'order':sort=id;closeSheet();list();break;
  case 'like':
   if(liked.has(id))liked.delete(id);else liked.add(id);
   save('saved',[...liked]);
   for(const node of document.querySelectorAll('.heart[data-id="'+id+'"]'))node.setAttribute('aria-pressed',String(liked.has(id)));
   if(route()==='saved')list();break;
  case 'add':add(p,1);break;
  case 'detail':showProduct(p);break;
  case 'less':setBag(p,bag[id]-1);break;
  case 'more':setBag(p,bag[id]+1);break;
  case 'plus':qty=Math.min(qty+1,99);updateQty();break;
  case 'subtract':qty=Math.max(qty-1,1);updateQty();break;
  case 'confirm':if(add(modalItem,qty))closeSheet();else {qty=1;updateQty();$('#price').textContent=t('حداکثر ۹۹ عدد','Limit: 99')}break;
  case 'close':closeSheet();break;
  case 'ticket':ticket();break;
  case 'copy':{
    const lines=Object.entries(bag).map(([id,n])=>`${num(n)} × ${name(find(id))} — ${num(n*find(id).price)}`);
    const text=['Liu · El Goli',...lines,t('جمع کل','Total')+' '+num(total())+' '+t('تومان','toman'),t('سفارش ارسال نشده','Unsubmitted list')].join('\n');
    try{await navigator.clipboard.writeText(text);el.querySelector('span').textContent=t('کپی شد','Copied')}
    catch{const box=document.createElement('textarea');box.value=text;box.readOnly=true;el.after(box);box.select()}
    break;
  }
 }
});
const intro=$('#intro');
let dismissed=false;
function enter(immediate=false){
 if(dismissed)return;
 dismissed=true;
 if (immediate){intro.remove();return}
 const a=$('.seal').getBoundingClientRect(),b=$('.logo').getBoundingClientRect();
 intro.style.setProperty('--dx',(b.left+b.width/2-a.left-a.width/2)+'px');
 intro.style.setProperty('--dy',(b.top+b.height/2-a.top-a.height/2)+'px');
 intro.style.setProperty('--scale',b.width/a.width);
 intro.classList.add('leaving');
 setTimeout(()=>intro.remove(),650);
}
shell();render();
if(reduced.matches||location.hash||performance.getEntriesByType('navigation')[0]?.type==='back_forward')enter(true);
else {
 intro.onclick=()=>enter();
 intro.onkeydown=e=>{if(['Enter',' '].includes(e.key))enter()};
 document.addEventListener('keydown',e=>{if(!dismissed&&['Escape','Tab'].includes(e.key))enter(true)});
 setTimeout(()=>enter(),2350);
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
