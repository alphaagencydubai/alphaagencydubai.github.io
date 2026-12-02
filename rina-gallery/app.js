import { icon } from './icons.js';
import { activeBooking, renderConsultation, renderProfile } from './concierge.js';
import { canViewProduct, openProductViewer } from './viewer.js';

const main = document.querySelector('#content');
const island = document.querySelector('#island');
const pages = { home:'خانه', products:'محصولات', consultation:'رزرو مشاوره', profile:'پروفایل' };
const routes = {home:'#/',products:'#/products',consultation:'#/consultation',profile:'#/profile'};
const symbols = {home:'home',products:'diamond',consultation:'calendar',profile:'user'};
const fa = value => String(value).replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[digit]);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const normalize = value => String(value || '').trim().toLowerCase().replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]/g,'');
const productLink = id => '#/product/' + encodeURIComponent(id);
let products = [];
let catalogError = false;
let currentPage = 'home';
let navOpen = false;
let savedIds = [];
let preferredProductId = null;
let category = '';
let query = '';
let modelsOnly = false;
let notifyTimer;
try {const saved = JSON.parse(localStorage.getItem('rina.gallery.saved.v1') || '[]'); if (Array.isArray(saved)) savedIds = saved.map(String);} catch { /* Optional local profile. */ }

function notify(message) {
  const notice = document.querySelector('#notice');
  clearTimeout(notifyTimer); notice.textContent = message;
  notifyTimer = setTimeout(() => {notice.textContent = '';}, 2000);
}
function toggleSaved(id) {
  id = String(id);
  const wasSaved = savedIds.includes(id);
  savedIds = wasSaved ? savedIds.filter(item => item !== id) : [...savedIds, id];
  try {localStorage.setItem('rina.gallery.saved.v1', JSON.stringify(savedIds));} catch {notify('مرورگر اجازه ذخیره دائمی نمی‌دهد.');}
  document.querySelectorAll('[data-save]').forEach(button => {
    if (button.dataset.save === id) {button.setAttribute('aria-pressed',String(!wasSaved));button.setAttribute('aria-label',saveLabel(id)); if(button.classList.contains('detail-save')) button.innerHTML = `${icon('heart',17)} ${wasSaved?'ذخیره در علاقه‌مندی‌ها':'در علاقه‌مندی‌های شما'}`;}
  });
  refreshIsland();
  notify(wasSaved ? 'از علاقه‌مندی‌ها برداشته شد.' : 'به علاقه‌مندی‌های شما اضافه شد.');
  return !wasSaved;
}
function saveLabel(id){const p = products.find(item=>item.id===id);return `${savedIds.includes(id)?'حذف از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها'}، ${p?.name ?? ''}`;}
function navigate(page) {
  const hash = routes[page] ?? '#/'+String(page).replace(/^#?\/?/,'');
  if(location.hash === hash) {navOpen=false;route(true);} else location.hash = hash;
}
function refreshIsland() {
  const reservation = activeBooking();
  const label = pages[currentPage] || pages.products;
  island.innerHTML = `${navOpen?'<button class="overlay-hit" tabindex="-1" data-close-nav aria-label="بستن منو"></button>':''}<nav class="island ${navOpen?'open':''}" aria-label="ناوبری گالری">${navOpen?`<div class="island-panel" id="island-panel">${Object.entries(pages).map(([key,title])=>`<a href="${routes[key]}" ${key===currentPage?'aria-current="page"':''}>${icon(symbols[key],18)} ${title}</a>`).join('')}${reservation?`<a class="wide" href="#/profile">${icon('clock',17)} مشاهده درخواست مشاوره</a>`:''}</div>`:''}<div class="island-bar"><button type="button" class="island-current" aria-expanded="${navOpen}" aria-label="${navOpen?'بستن':'باز کردن'} منوی گالری، ${label}" ${navOpen?'aria-controls="island-panel"':''} data-menu><i class="island-dot ${reservation?'booked':''}"></i><span>${label}</span>${icon(navOpen?'close':'grid',18)}</button><a class="island-saved ${savedIds.length?'has-saved':''}" href="#/profile?saved=1" aria-label="علاقه‌مندی‌ها، ${fa(savedIds.length)} قطعه">${icon('heart',17)} ${fa(savedIds.length)}</a></div></nav>`;
}
function setNav(open, focus=false) {navOpen=open;refreshIsland();if(focus) island.querySelector(open?'.island-panel a':'[data-menu]')?.focus();}
island.addEventListener('click', event=>{
  if(event.target.closest('[data-menu]'))return setNav(!navOpen,true);
  if(event.target.closest('[data-close-nav]'))return setNav(false,true);
  if(event.target.closest('a'))setNav(false);
});
document.addEventListener('keydown',event=>{if(navOpen && event.key==='Escape')setNav(false,true);});
function productImage(p, eager=false) {
  if (!p.image) return `<div class="fallback-image">${icon('diamond',40)}<span>تصویر این قطعه در کاتالوگ منتشر نشده است.</span></div>`;
  return `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="${eager?'eager':'lazy'}" decoding="async" data-photo>`;
}
function card(p) {
  return `<article class="product-card"><div class="card-photo"><a class="card-image" href="${productLink(p.id)}" aria-label="مشاهده ${esc(p.name)}">${productImage(p)}</a><button type="button" class="save" data-save="${esc(p.id)}" aria-pressed="${savedIds.includes(p.id)}" aria-label="${esc(saveLabel(p.id))}">${icon('heart',18)}</button>${canViewProduct(p)?`<button type="button" class="model-chip" data-viewer="${esc(p.id)}" aria-label="نمای سه‌بعدی ${esc(p.name)}">${icon('cube',13)} 3D</button>`:''}</div><div class="card-info"><span class="card-meta">${esc([p.category,p.weightLabel].filter(Boolean).join(' · '))}</span><h3><a href="${productLink(p.id)}">${esc(p.name)}</a></h3></div></article>`;
}
function unavailable(){return `<div class="empty">دریافت مجموعه ممکن نشد. <button type="button" class="text-button" data-reload>تلاش دوباره</button></div>`;}
function home() {
  const picks = products.filter(p=>p.image).slice(0,4);
  main.innerHTML=`<section class="hero"><div class="hero-copy"><p class="eyebrow" lang="en">RINA GOLD GALLERY</p><h1>درخشش واقعی، <em>از نزدیک دیدنی‌ست.</em></h1><p>قطعات طلای رینا را تماشا کنید و برای دیدن آن‌ها از نزدیک، در گالری هدیش مال وقت مشاوره بگیرید.</p><div class="actions"><a class="primary" href="#/products">مشاهده مجموعه ${icon('diamond',17)}</a><button type="button" class="secondary" data-viewer="RG-101">${icon('cube',17)} سولیتر در نمای سه‌بعدی</button></div></div><figure><div class="hero-photo"><img src="./editorial/campaign.jpg" fetchpriority="high" width="1420" height="947" alt="عکس مفهومی یک جفت گوشواره طلایی روی سنگ قهوه‌ای"><div aria-hidden="true" class="photo-word"><b>RINA</b><span>GOLD GALLERY</span></div></div><figcaption><span>تصویر مفهومی گالری</span><span class="latin" lang="en">Jewellery Editorial</span></figcaption></figure></section>
  <div class="trust"><span>${icon('diamond',18)} تضمین اصالت و عیار</span><span>${icon('receipt',18)} فاکتور رسمی</span><span>${icon('shield',18)} ارسال بیمه‌شده</span></div>
  <section class="section featured"><div class="section-head"><div><p class="eyebrow" lang="en">THE SELECTION</p><h2>منتخب گالری</h2></div><a class="text-button" href="#/products">همه محصولات ${icon('chevron',13)}</a></div>${catalogError?unavailable():`<div class="cards">${picks.map(card).join('')}</div>`}</section>
  <section class="section salon"><div><p class="eyebrow" lang="en">PRIVATE CONSULTATION</p><h2>از نزدیک انتخاب کنید.</h2><p>برای مقایسه قطعات و انتخاب هدیه، زمان دلخواهتان را برای مشاوره در گالری رینا انتخاب کنید.</p></div><a class="secondary" href="#/consultation">${icon('calendar',17)} انتخاب زمان مشاوره</a></section>`;
}
function catalogResults() {
  const list=products.filter(p=>(!modelsOnly || canViewProduct(p))&&(!category || p.category===category)&&(!query || normalize([p.name,p.category,p.design,p.id].join(' ')).includes(normalize(query))));
  main.querySelector('.results').textContent=`${fa(list.length)} قطعه`;
  const photographed=list.filter(p=>p.image), directory=list.filter(p=>!p.image);
  const grids=photographed.length?`<div class="cards">${photographed.map(card).join('')}</div>`:'';
  const rows=directory.length?`<section class="catalog-directory"><h2>فهرست قطعات بدون تصویر</h2><div class="piece-list">${directory.map(p=>`<div class="piece-row"><a href="${productLink(p.id)}"><span class="piece-type">${icon(p.category==='انگشتر'?'ring':'diamond',21)}</span><span><strong>${esc(p.name)}</strong><small>${esc(p.category)} · <bdi>${esc(p.id)}</bdi></small></span><span class="piece-weight">${esc(p.weightLabel)}</span></a><button type="button" class="row-save" data-save="${esc(p.id)}" aria-label="${esc(saveLabel(p.id))}" aria-pressed="${savedIds.includes(p.id)}">${icon('heart',17)}</button></div>`).join('')}</div></section>`:'';
  main.querySelector('#product-results').innerHTML=catalogError?unavailable():list.length?grids+rows:'<div class="empty">قطعه‌ای با این مشخصات پیدا نشد. <button class="text-button" data-reset>نمایش همه قطعات</button></div>';

}
function catalog() {
  const categories=[...new Set(products.map(p=>p.category).filter(Boolean))];
  main.innerHTML=`<section aria-labelledby="products-title"><div class="page-heading"><p class="eyebrow" lang="en">THE COLLECTION</p><h1 id="products-title">مجموعه طلا</h1><p>جزئیات هر قطعه را ببینید و انتخاب‌هایتان را برای مشاوره نگه دارید.</p></div><div class="catalog-bar"><div class="filters" role="group" aria-label="دسته‌بندی محصولات">${['',...categories].map(c=>`<button class="filter" data-category="${esc(c)}" aria-pressed="${category===c}">${esc(c||'همه قطعات')}</button>`).join('')}<button class="filter model-filter" data-model-filter aria-pressed="${modelsOnly}">${icon('cube',15)} سه‌بعدی</button></div><label class="search">${icon('search',17)}<input type="search" value="${esc(query)}" placeholder="جست‌وجوی قطعه…" aria-label="جست‌وجوی محصولات"></label></div><p aria-live="polite" class="results"></p><div id="product-results"></div></section>`;
  catalogResults();main.querySelector('input[type=search]').addEventListener('input',e=>{query=e.target.value;catalogResults();});
}
function details(id) {
  const p=products.find(item=>item.id===id);
  if(!p){main.innerHTML=`<div class="page-heading"><h1>این قطعه پیدا نشد.</h1><a class="text-button" href="#/products">مشاهده مجموعه</a></div>`;return;}
  document.title=`${p.name} | گالری رینا`;
  const specs=[['دسته‌بندی',p.category],['عیار',p.purityLabel],['وزن',p.weightLabel],['طراحی',p.design],['کد قطعه',p.sku],['وضعیت در تاریخ ثبت کاتالوگ',p.listedAvailable===false?'ناموجود':null]].filter(([,v])=>v);
  main.innerHTML=`<a class="backlink" href="#/products">${icon('back',15)} بازگشت به مجموعه</a><article class="detail"><div class="detail-media">${productImage(p,true)}${canViewProduct(p)?`<button class="secondary detail-model" type="button" data-viewer="${esc(id)}">${icon('cube',18)} نمایش سه‌بعدی</button>`:''}</div><div class="details-copy"><p class="eyebrow" lang="en">RINA COLLECTION</p><h1>${esc(p.name)}</h1>${p.description?`<p>${esc(p.description)}</p>`:''}<dl class="specs">${specs.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="detail-note">برای استعلام قیمت روز و موجودی این قطعه، با گالری هماهنگ کنید.</p><div class="actions"><a class="primary" href="#/consultation?piece=${encodeURIComponent(id)}">${icon('calendar',17)} مشاوره برای این قطعه</a><a class="secondary" href="tel:+982121005684">${icon('phone',16)} تماس با گالری</a></div><button class="detail-save" type="button" data-save="${esc(id)}" aria-pressed="${savedIds.includes(id)}" aria-label="${esc(saveLabel(id))}">${icon('heart',17)} ${savedIds.includes(id)?'در علاقه‌مندی‌های شما':'ذخیره در علاقه‌مندی‌ها'}</button></div></article>`;
}
function context(){return {products, get savedIds(){return savedIds;}, openProduct:id=>{location.hash=productLink(id);},toggleSaved,navigate,refreshIsland,preferredProductId,icon};}
function route(focus=false){
  const [path, search='']=(location.hash.replace(/^#\/?/,'')||'home').split('?');
  const [page, encodedId='']=path.split('/');
  const params=new URLSearchParams(search);currentPage=page==='product'?'products':Object.hasOwn(pages,page)?page:'home';
  navOpen=false;document.title=`${pages[currentPage]} | گالری طلای رینا`;refreshIsland();
  if(page==='product'){let id;try{id=decodeURIComponent(encodedId);}catch{id='';}details(id);}
  else if(currentPage==='products')catalog();
  else if(currentPage==='consultation'){preferredProductId=params.get('piece');renderConsultation(main,context());}
  else if(currentPage==='profile')renderProfile(main,context());
  else home();
  if(focus){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
  if(currentPage==='profile'&&params.has('saved'))requestAnimationFrame(()=>main.querySelector('#saved-pieces,[data-saved-section]')?.scrollIntoView({block:'start'}));
}
main.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-save'))toggleSaved(b.dataset.save);
  else if(b.hasAttribute('data-category')){category=b.dataset.category;main.querySelectorAll('[data-category]').forEach(f=>f.setAttribute('aria-pressed',String(f===b)));catalogResults();}
  else if(b.hasAttribute('data-model-filter')){modelsOnly=!modelsOnly;b.setAttribute('aria-pressed',String(modelsOnly));catalogResults();}
  else if(b.hasAttribute('data-reset')){query='';category='';modelsOnly=false;catalog();main.querySelector('[data-category]')?.focus();}
  else if(b.hasAttribute('data-reload'))location.reload();
  else if(b.hasAttribute('data-viewer')){const p=products.find(item=>item.id===b.dataset.viewer);if(p)openProductViewer(p,b);}
});
main.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement && e.target.hasAttribute('data-photo')){const el=document.createElement('span');el.className='fallback-image';el.innerHTML=`${icon('diamond',32)} تصویر در دسترس نیست`;e.target.replaceWith(el);}},true);
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
document.querySelectorAll('[data-icon]').forEach(node=>{node.innerHTML=icon(node.dataset.icon);});
async function start(){
  try {const response=await fetch('./catalog.json');if(!response.ok)throw Error('catalog');const data=await response.json();products=normalizeCatalog(data);}catch{catalogError=true;}
  route();window.addEventListener('hashchange',()=>route(true));
  if('serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').catch(()=>{});}
}
function normalizeCatalog(data){return (Array.isArray(data)?data:data.products).map(p=>({...p,id:String(p.id),image:p.image,name:p.name,category:p.category,purityLabel:p.purityLabel || (p.karat?`${fa(p.karat)} عیار`:''),weightLabel:p.weightLabel || (p.weight?`${fa(p.weight).replace('.', '٫')} گرم`:'')}));}
start();
