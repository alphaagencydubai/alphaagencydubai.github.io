'use strict';
const {items,sections,categories,headline,intro,fact}=window.brand;
const paths={
 home:'M3 10.2 10.4 4a2.5 2.5 0 0 1 3.2 0L21 10.2V19a2 2 0 0 1-2 2h-4.3v-6a1 1 0 0 0-1-1h-3.4a1 1 0 0 0-1 1v6H5a2 2 0 0 1-2-2Z',
 grid:'M5 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM16 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM5 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2ZM16 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z',
 calendar:'M7 2v4m10-4v4M3 10h18M7 4h10q4 0 4 4v9q0 4-4 4H7q-4 0-4-4V8q0-4 4-4ZM9 15.5l2 2 4-4',
 heart:'M20 5.4a5.4 5.4 0 0 0-8 .5 5.45 5.45 0 0 0-8-.5C.2 9.3 2.4 15 12 21 21.6 15 23.8 9.3 20 5.4Z',
 pin:'M19.5 10c0 5.8-7.5 12-7.5 12S4.5 15.8 4.5 10a7.5 7.5 0 1 1 15 0Zm-5 .1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 phone:'M3 6c0-1.6 1.4-3 3-3h2c.8 0 1.2.3 1.5 1l1.2 3.7q.3 1-.7 1.9l-1.4 1.2a12.3 12.3 0 0 0 4.6 4.6l1.2-1.4q.8-1 1.9-.7l3.7 1.2q1 .3 1 1.5v2c0 1.6-1.4 3-3 3C10 20.7 3.3 14 3 6Z',
 download:'M4 15v2.5A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V15M12 3v12m-5-5 5 5 5-5',
 go:'M20 12H4m7-7-7 7 7 7',back:'M4 12h16m-7-7 7 7-7 7',chev:'m14 6-6 6 6 6',up:'M18.5 18.5 5.5 5.5m0 11v-11h11',
 sparkle:'M10 3c.9 6.5 2.4 8.1 8 9-5.6.9-7.1 2.4-8 9-.9-6.6-2.4-8.1-8-9 5.6-.9 7.1-2.5 8-9ZM19 2v5m-2.5-2.5h5M19 17v4m-2-2h4',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',close:'M6 6l12 12M6 18 18 6',
 copy:'M9 10a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2ZM15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1',
 ig:'M9 3h6q6 0 6 6v6q0 6-6 6H9q-6 0-6-6V9q0-6 6-6Zm7 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm1-5h.1',
 chat:'M21 11.6a9 9 0 0 1-9 8.9 10 10 0 0 1-4.3-.9L3 21l1.4-4.9A9 9 0 1 1 21 11.6ZM8 10h8m-8 4h5',
 nav:'m3 10 18-7-7 18-2.7-8.3Z',check:'m4 12 5 5L20 6',
 share:'M12 15V2m-4 4 4-4 4 4M7 9H5a1 1 0 0 0-1 1v10q0 1 1 1h14q1 0 1-1V10q0-1-1-1h-2'
};
const ic=(k,n=21)=>`<svg aria-hidden="true" focusable="false" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const lines=['09397710845','09144180923','09141072145','0413198'];
const insta='https://www.instagram.com/clinic.alma/';
const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('کلینیک زیبایی آلما تبریز ولیعصر توانیر شمالی پارک نظامی');
const tel=i=>'tel:'+(i===3?lines[i]:'+98'+lines[i].slice(1));
const ext='target="_blank" rel="noopener noreferrer"';
const alpha=`<a class="alpha" href="https://alphaa.agency/" ${ext} dir="ltr"><img width="36" height="28" alt="" src="a/alpha.png"><span><small>POWERED BY</small>Alpha Agency</span></a>`;
const logo=`<a class="logo" href="index.html" aria-label="آلما، صفحه اصلی"><img src="a/mark.svg" width="46" height="60" alt=""><span dir="ltr">ALMA<small>HEALTH & BEAUTY</small></span></a>`;
const tabs=[['index','home','خانه'],['services','grid','خدمات'],['history','calendar','نوبت‌های من'],['studio','pin','تماس با ما']];
const header=`<header><div class="wrap top">${logo}<nav aria-label="منوی اصلی"><i class="slider"></i>${tabs.map(([r,k,t])=>`<a href="${r}.html">${ic(k,20)}${t}</a>`).join('')}</nav><div class="tools"><a class="round" href="saved.html" aria-label="علاقه‌مندی‌ها">${ic('heart',22)}<i></i></a><button class="install" data-action="install" aria-label="نصب اپلیکیشن">${ic('download',20)}<span>نصب اپلیکیشن</span></button></div></div></header>`;
const footer=`<footer><div class="wrap foot"><div class="about">${logo}<small>نسخه نمایشی</small></div><div class="footLinks"><a href="studio.html">تماس با آلما</a><a href="desk.html">دموی پذیرش</a><a href="${insta}" ${ext} aria-label="اینستاگرام آلما">${ic('ig')}</a></div>${alpha}</div></footer>`;
const splash=`<div class="splash" aria-hidden="true" inert><div class="bloom"><img src="a/mark.svg" width="91" height="121" alt=""><div dir="ltr">ALMA</div><small dir="ltr">HEALTH & BEAUTY</small></div>${alpha}</div>`;
const routeOf=()=>location.pathname.split('/').pop()||'index.html';
const serviceIndex=url=>items.findIndex(i=>i.url===url);
const localKey='alma.clinic.v1';
let data={},draft={},memoryOnly=false;
const periods=['فرقی ندارد','صبح','بعدازظهر'];
const states=['پیش‌نویس','در صف بررسی','در حال پیگیری','هماهنگ شد'];
function restore(){
 try{data=JSON.parse(localStorage.getItem(localKey))||{}}catch{memoryOnly=true;data={}}
 data.saved=Array.isArray(data.saved)?data.saved.filter(validId):[];
 data.records=Array.isArray(data.records)?data.records.filter(r=>validRequest(r)&&Number.isSafeInteger(r.id)&&Number.isInteger(r.state)&&states[r.state]):[];
 draft=validRequest(data.draft)?data.draft:{day:0,time:0};
}
function validId(i){return Number.isInteger(i)&&i>=0&&i<items.length}
function validRequest(r){return r&&validId(r.i)&&Number.isInteger(r.time)&&periods[r.time]&&Number.isInteger(r.day)&&r.day>=0&&r.day<8640000000000000}
function writeData(){
 data.draft=draft;
 try{localStorage.setItem(localKey,JSON.stringify(data))}catch{memoryOnly=true;notify('ذخیره‌سازی در مرورگر غیرفعال است.')}
}
const today=()=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',month:'2-digit',day:'2-digit',year:'numeric'}).format(new Date())+'T12:00:00Z');
const dateText=(day,options={weekday:'long',month:'long',day:'numeric'})=>day?new Intl.DateTimeFormat('fa-IR-u-ca-persian',{...options,timeZone:'Asia/Tehran'}).format(day):'اولین فرصت';
const when=r=>dateText(r.day)+(r.time?'، '+periods[r.time]:'');
const btnBook=(i='',title='درخواست نوبت')=>`<a class="btn primary" href="book.html" data-book="${i}">${ic('calendar')}${title}</a>`;
const titleBlock=(title,link='index.html',back='خانه')=>`<a class="back" href="${link}">${ic('back',17)}${back}</a><h1>${title}</h1>`;
const contactBtn=`<button class="btn glass" data-action="call">${ic('phone',20)}مشاوره تلفنی</button>`;
function home(){
 return `<section class="hero"><img fetchpriority="high" class="heroPic" src="a/alma.webp" alt=""><div class="heroCopy">
 <a class="location" href="studio.html">${ic('pin',17)}تبریز، ولیعصر</a>
 <h1>کلینیک زیبایی <em>آلما</em></h1><p>${intro}</p>
 <div class="actions">${btnBook()}${contactBtn}</div></div></section>
 <section class="explore"><div class="section-title"><h2>${ic('sparkle',27)}خدمات کلینیک</h2><a href="services.html">مشاهده همه ${ic('go',19)}</a></div>
 <div class="categories">${categories.map(([photo,label,ids],n)=>`<a href="${ids.length>1?'services.html?group='+photo:items[ids[0]].url}" class="category"><img src="a/${photo}.webp" width="506" height="506" alt=""><span>${label}${ic('up',19)}</span></a>`).join('')}</div></section>
 <section class="help"><img src="a/mark.svg" loading="lazy" alt=""><div><h2>از کجا شروع کنم؟</h2><p>موضوع مشاوره را انتخاب کنید تا شما را به بخش مربوطه وصل کنیم.</p></div><button class="btn glass" data-action="guide">راهنمای انتخاب خدمت ${ic('go',19)}</button></section>
 <section class="visit"><div>${ic('pin',26)}<div><h2>مراجعه به آلما</h2><p>${fact}</p></div></div><div class="actions"><a class="btn soft" href="${map}" ${ext}>${ic('nav',19)}مسیریابی</a><a class="btn light" href="studio.html">راه‌های ارتباطی ${ic('chev',16)}</a></div></section>`
}
const fav=i=>`<button data-save="${i}" class="round save" aria-label="${data.saved.includes(i)?'حذف از':'افزودن به'} علاقه‌مندی‌ها، ${items[i].name}" aria-pressed="${data.saved.includes(i)}">${ic('heart')}</button>`;
const card=i=>`<article class="listing"><a href="${items[i].url}"><img width="84" height="84" src="${items[i].photos[0]}" alt=""><span><strong>${items[i].name}</strong><small>جزئیات و نوبت ${ic('chev',13)}</small></span></a>${fav(i)}</article>`;
const list=ids=>`<div class="listingGrid">${ids.map(card).join('')}</div>`;
function catalog(url){
 const group=categories.find(c=>c[0]===new URLSearchParams(location.search).get('group'));
 const part=sections.find(s=>s.url===url);
 const ids=part?.items||group?.[2]||items.map((_,i)=>i);
 return `<section class="inner">${titleBlock(part?.name||'خدمات کلینیک')}
 <label class="search">${ic('search')}<input type="search" id="search" placeholder="جستجوی خدمت، مثلاً فیلر" aria-label="جستجوی خدمات" autocomplete="off"></label>
 <div class="chips"><a href="services.html" class="${!part&&!group?'selected':''}">همه</a>${categories.map(([key,label])=>`<a class="${group?.[0]===key?'selected':''}" href="services.html?group=${key}">${label}</a>`).join('')}</div>
 ${list(ids)}<div class="empty" id="noMatch" hidden>خدمتی در این گروه پیدا نشد.<a class="btn light" href="services.html">همه خدمات</a></div></section>`
}
function detail(i){
 const p=items[i], c=categories.find(c=>c[2].includes(i)), s=sections.find(s=>s.items.includes(i));
 const others=s.items.filter(n=>n!==i).slice(0,3);
 return `<section class="inner"><a href="services.html" class="back">${ic('back',18)}همه خدمات</a>
 <div class="detail"><div class="detailPic"><img src="${p.photos[0]}" alt="">${fav(i)}</div><div class="description"><a class="accent" href="services.html?group=${c[0]}">${c[1]}</a>
 <h1>${p.name}</h1><p>${p.detail}</p><div class="tip"><strong>از پذیرش بپرسید</strong><p>${p.question}</p></div>
 <div class="actions">${btnBook(i)}<button class="btn light" data-action="${i===4?'laser':'beauty'}">${ic('phone',18)}تماس با ${i===4?'بخش لیزر':'پذیرش'}</button></div></div></div>
 <div class="section-title"><h2>خدمات مرتبط</h2><a href="${s.url}">${s.name} ${ic('go',18)}</a></div>${list(others)}</section>`
}
function line(i){
 const l=['پذیرش زیبایی و کاشت','پذیرش لیزر','خط دوم لیزر','تلفن ثابت'][i];
 return `<a class="callLine" href="${tel(i)}">${ic('phone',19)}<span>${l}</span><bdi dir="ltr">${lines[i]}</bdi></a>`
}
function contacts(){
 return `<section class="inner">${titleBlock('تماس با آلما')}<div class="columns"><div class="panel"><h2>مشاوره و نوبت</h2>${[0,1,2,3].map(line).join('')}</div>
 <div class="panel contact"><h2>آدرس کلینیک</h2><p>${fact}، کلینیک زیبایی آلما</p><div class="actions"><a href="${map}" ${ext} class="btn primary">${ic('nav',19)}مسیریابی</a><button class="btn light" data-action="address">${ic('copy',18)}کپی آدرس</button></div><a class="callLine" href="${insta}" ${ext}>${ic('ig')} اینستاگرام <bdi dir="ltr">@clinic.alma</bdi></a></div></div></section>`
}
const empty=(title,desc,action)=>`<div class="empty"><h2>${title}</h2><p>${desc}</p>${action}</div>`;
function favorites(){
 return `<section class="inner">${titleBlock('علاقه‌مندی‌ها') }${data.saved.length?list(data.saved):empty('خدمتی ذخیره نشده است','برای دسترسی سریع، روی قلب کنار نام خدمت بزنید.','<a class="btn primary" href="services.html">دیدن خدمات</a>')}</section>`
}
function book(){
 const zero=today(), days=Array.from({length:14},(_,n)=>zero+(n+1)*86400000);
 if(draft.day&&!days.includes(draft.day)){draft.day=0;writeData()}
 return `<section class="inner compact">${titleBlock('درخواست نوبت')}
 <form id="request" class="panel">
 <label for="service">انتخاب خدمت</label>
 <select name="service" id="service" required><option value="" disabled ${!validId(draft.i)?'selected':''}>خدمت مورد نظر را انتخاب کنید</option>
 ${categories.map(([,label,ids])=>`<optgroup label="${label}">${ids.map(i=>`<option value="${i}" ${draft.i===i?'selected':''}>${items[i].name}</option>`).join('')}</optgroup>`).join('')}</select>
 <fieldset><legend>روز پیشنهادی</legend><div class="dayTools"><button type="button" aria-label="روزهای قبلی" data-scroll="1"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button><button type="button" aria-label="روزهای بعدی" data-scroll="-1"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button></div><div class="days"><label><input type="radio" name="day" value="0" ${!draft.day?'checked':''}><span>اولین<br>فرصت</span></label>
 ${days.map(day=>`<label><input type="radio" name="day" value="${day}" ${day===draft.day?'checked':''}><span>${dateText(day,{weekday:'short'})}<b>${dateText(day,{day:'numeric'})}</b>${dateText(day,{month:'short'})}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>زمان ترجیحی</legend><div class="times">${periods.map((time,j)=>`<label><input type="radio" name="time" value="${j}" ${j===draft.time?'checked':''}><span>${time}</span></label>`).join('')}</div></fieldset>
 <p class="note">این زمان‌ها پیشنهادی هستند. نوبت شما پس از هماهنگی با پذیرش قطعی می‌شود.</p>
 <button class="btn primary full">مرور درخواست ${ic('go',18)}</button></form></section>`
}
const getRecord=()=>data.records.find(r=>r.id===Number(new URLSearchParams(location.search).get('id')));
function review(){
 const rec=getRecord(),r=rec||draft;
 if(!validId(r.i)||(!rec&&location.search))return `<section class="inner compact">${titleBlock('مرور درخواست') }${empty('درخواستی پیدا نشد','برای شروع، خدمت مورد نظرتان را انتخاب کنید.',btnBook())}</section>`;
 const p=items[r.i], laser=r.i===4;
 const msg=`سلام، برای ${p.name} در کلینیک آلما درخواست نوبت دارم. زمان پیشنهادی من ${when(r)} است. لطفاً زمان‌های خالی و هزینه را اعلام کنید. ممنونم.`;
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const sms='sms:'+lines[laser?1:0]+(apple?'&':'?')+'body='+encodeURIComponent(msg);
 return `<section class="inner compact">${titleBlock('مرور درخواست',rec?'history.html':'book.html',rec?'نوبت‌های من':'تغییر زمان یا خدمت')}
 <div class="panel"><div class="row"><img class="thumb" src="${p.photos[0]}" alt=""><div><h2>${p.name}</h2><p>${when(r)}</p></div><button class="link" data-edit="${rec?rec.id:0}">ویرایش</button></div>
 <p class="note">متن آماده برای ${laser?'پذیرش لیزر':'پذیرش زیبایی'} <bdi dir="ltr">${lines[laser?1:0]}</bdi></p>
 <p class="message" id="message">${msg}</p>
 <div class="actions"><a class="btn primary" href="${sms}" data-outgoing>${ic('chat',19)}باز کردن پیامک</a><button class="btn light" data-action="copy">${ic('copy',18)}کپی متن</button></div>
 <p class="note">پیام فقط با تأیید شما در برنامه پیامک ارسال می‌شود. برای نهایی کردن نوبت، منتظر پاسخ کلینیک بمانید.</p>
 <div class="actions"><button class="link" data-action="${laser?'laser':'beauty'}">${ic('phone',17)}تماس با پذیرش</button><a class="link" href="${insta}" ${ext}>${ic('ig',17)}دایرکت آلما</a></div>
 <div class="sim"><h3>نسخه نمایشی</h3><p>ذخیره و بررسی در پذیرش آزمایشی فقط در همین مرورگر انجام می‌شود.</p>
 <div class="actions">${!rec?'<button class="btn light" data-action="save">ذخیره درخواست</button>':''}${!rec?.state?'<button class="btn soft" data-action="simulate">ثبت در دموی پذیرش</button>':'<a class="btn soft" href="desk.html">مشاهده در دموی پذیرش</a>'}</div></div></div></section>`
}
function requests(desk=false){
 const records=data.records.filter(r=>!desk||r.state);
 const add=`<a href="book.html" data-reset class="btn primary">${ic('calendar',19)}درخواست جدید</a>`;
 return `<section class="inner narrow">${titleBlock(desk?'دموی پذیرش':'نوبت‌های من')}
 <div class="tabs"><a class="${!desk?'selected':''}" href="history.html">مراجعه‌کننده</a><a href="desk.html" class="${desk?'selected':''}">پذیرش آزمایشی</a></div>
 <p class="note">این بخش نمایشی است. اطلاعات فقط در همین مرورگر ذخیره می‌شود و وضعیت نوبت واقعی را نشان نمی‌دهد.</p>
 ${!desk&&validId(draft.i)?`<a class="continue" href="book.html">ادامه درخواست ${items[draft.i].name} ${ic('go',18)}</a>`:''}
 ${records.map(r=>`<article class="record panel">
 <div class="row"><img class="thumb" src="${items[r.i].photos[0]}" alt=""><div><h2>${items[r.i].name}</h2><p>${when(r)}</p></div><small>${states[r.state]}</small></div>
 <div class="row controls">${desk?`<label for="state-${r.id}">وضعیت آزمایشی</label><select data-status="${r.id}" id="state-${r.id}">${states.map((s,i)=>i?`<option value="${i}" ${i===r.state?'selected':''}>${s}</option>`:'').join('')}</select>`:`<a class="link" href="review.html?id=${r.id}">متن و تماس</a><button class="link" data-edit="${r.id}">ویرایش</button><button class="link" data-remove="${r.id}">حذف</button>`}</div></article>`).join('')}
 ${records.length?(!desk?add:''):empty(desk?'صف بررسی خالی است':'هنوز درخواستی ذخیره نشده',desk?'در مرحله مرور درخواست، روی «ثبت در دموی پذیرش» بزنید.':'زمان دلخواه خود را برای هماهنگی با کلینیک انتخاب کنید.',add)}</section>`
}
function content(url){
 const i=serviceIndex(url);
 if(i>=0)return detail(i);
 if(sections.some(s=>s.url===url))return catalog(url);
 switch(url){
  case 'services.html':return catalog(url);
  case 'studio.html':return contacts();
  case 'saved.html':return favorites();
  case 'book.html':return book();
  case 'history.html':return requests();
  case 'desk.html':return requests(true);
  case 'review.html':return review();
  default:return home();
 }
}
function init(){
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const root=$('main'), dialog=$('dialog'), msg=$('#toast');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const local=location.protocol==='file:';
 let installEvent,noticeTimeout,prevPath=routeOf(),lastActive,closeId;
 window.notify=(txt)=>{clearTimeout(noticeTimeout);msg.textContent=txt;msg.classList.add('visible');noticeTimeout=setTimeout(()=>msg.classList.remove('visible'),2700)};
 restore();
 function updateNav(url){
  const n=url==='index.html'?0:url==='studio.html'?3:['book','history','desk','review'].some(t=>t+'.html'===url)?2:url==='saved.html'?-1:1;
  $('nav').style.setProperty('--pos',Math.max(0,n));$('nav').classList.toggle('inactive',n===-1);
  $$('nav a').forEach((a,i)=>i===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('.tools a').classList.toggle('has',!!data.saved.length);
  $('.tools a').classList.toggle('active',n===-1)
 }
 function render(direction=0){
  const url=routeOf();root.innerHTML=content(url);updateNav(url);
  document.title=(root.querySelector('h1')?.textContent||'آلما')+' | Alma';
  if(direction){
   root.focus({preventScroll:true});window.scrollTo(0,0);
   if(!reduce.matches)root.animate([{opacity:.12,transform:`translate3d(${-15*direction}px,6px,0)`},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.17,.8,.25,1)'})
  }
  const picked=$('.days input:checked')?.parentElement,group=$('.chips .selected');
  if(picked)picked.parentNode.scrollLeft=picked.offsetLeft-picked.parentNode.clientWidth/2+picked.offsetWidth/2;
  if(picked){const strip=picked.parentNode;const arrows=()=>{const left=Math.abs(strip.scrollLeft);$('[data-scroll="1"]').disabled=left<2;$('[data-scroll="-1"]').disabled=left+strip.clientWidth>=strip.scrollWidth-2};strip.addEventListener('scroll',arrows,{passive:true});arrows()}
  if(group)group.parentNode.scrollLeft=group.offsetLeft-group.parentNode.clientWidth/2+group.offsetWidth/2;
  prevPath=url;
 }
 function closeSheet(instant=false){
  if(!dialog.open)return;
  clearTimeout(closeId);
  const end=()=>{dialog.close();document.documentElement.classList.remove('modal');dialog.classList.remove('closing');lastActive?.focus({preventScroll:true})};
  if(instant||reduce.matches){end();return}
  dialog.classList.add('closing');closeId=setTimeout(end,225)
 }
 function go(to){
  clearTimeout(noticeTimeout);msg.classList.remove('visible');closeSheet(true);
  if(local){location.assign(to);return}
  const before=scrollY;
  history.replaceState({...history.state,y:before},'');
  history.pushState({y:0},'',to);render(1)
 }
 function sheet(title,body){
  clearTimeout(closeId);dialog.classList.remove('closing');
  if(!dialog.open)lastActive=document.activeElement;
  dialog.innerHTML=`<div class="sheet"><div class="sheetHead"><h2 id="sheetTitle">${title}</h2><button class="round" data-action="close" aria-label="بستن">${ic('close')}</button></div>${body}</div>`;
  document.documentElement.classList.add('modal');if(!dialog.open)dialog.showModal();
  dialog.querySelector('button').focus({preventScroll:true})
 }
 function call(kind){
  const ids=kind==='laser'?[1,2]:kind==='beauty'?[0,3]:[0,1,2,3];
  sheet(kind==='laser'?'تماس با بخش لیزر':'مشاوره تلفنی',ids.map(line).join('')+`<a class="callLine" href="${insta}" ${ext}>${ic('ig')} اینستاگرام <bdi dir="ltr">@clinic.alma</bdi></a>`)
 }
 async function install(){
  if(installEvent){const event=installEvent;installEvent=null;await event.prompt();return}
  sheet('نصب اپلیکیشن آلما',`<div class="appEmblem"><img src="icon-180.png" width="70" height="70" alt=""> <strong>Alma</strong></div><h3>آیفون و آیپد</h3><p>این صفحه را در Safari باز کنید. در منوی اشتراک‌گذاری ${ic('share',18)}، گزینه <bdi>Add to Home Screen</bdi> را انتخاب کنید. اگر گزینه <bdi>Open as Web App</bdi> را می‌بینید، آن را روشن کنید و <bdi>Add</bdi> را بزنید.</p><h3>اندروید</h3><p>در منوی Chrome گزینه «نصب برنامه» یا «افزودن به صفحه اصلی» را بزنید.</p><button class="btn primary full" data-action="close">متوجه شدم</button>`)
 }
 function guide(){
  sheet('موضوع مشاوره را انتخاب کنید',`<div class="guide">${sections.map(s=>`<a href="${s.url}"><strong>${s.name}</strong><small>${s.body}</small>${ic('chev',18)}</a>`).join('')}</div><button class="btn soft full" data-action="call">${ic('phone',18)}از پذیرش می‌پرسم</button>`)
 }
 async function copy(value){
  try{await navigator.clipboard.writeText(value);notify('کپی شد')}
  catch{const input=document.createElement('textarea');input.value=value;document.body.appendChild(input);input.select();let ok=false;try{ok=document.execCommand('copy')}catch{}input.remove();if(ok)notify('کپی شد');else sheet('برای کپی، متن را انتخاب کنید',`<p class="message">${value}</p>`)}
 }
 function saveRecord(simulate){
  const r=getRecord()||draft;if(!validRequest(r))return;
  const rec={i:r.i,time:r.time,day:r.day,id:r.id||Date.now(),state:simulate?1:0};
  data.records=[rec,...data.records.filter(s=>s.id!==rec.id)];draft={day:0,time:0};writeData();
  go(simulate?'desk.html':'history.html');
  if(!memoryOnly)notify(simulate?'به صف آزمایشی پذیرش اضافه شد':'در همین مرورگر ذخیره شد')
 }
 let pendingRemoval;
 const actions={close:()=>closeSheet(),call:()=>call(),beauty:()=>call('beauty'),laser:()=>call('laser'),install,guide,address:()=>copy(fact+'، کلینیک زیبایی آلما'),copy:()=>copy($('#message').textContent),save:()=>saveRecord(false),simulate:()=>saveRecord(true),
 remove:()=>{data.records=data.records.filter(r=>r.id!==pendingRemoval);if(draft.id===pendingRemoval)draft={time:0,day:0};writeData();closeSheet(true);render();notify('درخواست حذف شد')}};
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
 dialog.addEventListener('click',e=>{if(e.target===dialog)closeSheet()});
 let startY;
 dialog.addEventListener('touchstart',e=>{startY=e.target.closest('.sheetHead')?e.touches[0].clientY:undefined},{passive:true});
 dialog.addEventListener('touchend',e=>{if(startY!=null&&e.changedTouches[0].clientY-startY>55)closeSheet()},{passive:true});
 document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');if(!el||e.defaultPrevented||e.metaKey||e.shiftKey||e.altKey||e.ctrlKey)return;
  const d=el.dataset;
  if(d.scroll){const strip=$('.days');strip.scrollBy({left:Math.max(85,Math.floor(strip.clientWidth/85)*85)*Number(d.scroll),behavior:reduce.matches?'instant':'smooth'});return}
  if(d.action){actions[d.action]?.();return}
  if(d.save!=null){
   const i=+d.save,remove=data.saved.includes(i);if(!validId(i))return;
   data.saved=remove?data.saved.filter(n=>n!==i):[i,...data.saved];writeData();
   const inSaved=routeOf()==='saved.html';
   if(inSaved)render();else{el.setAttribute('aria-pressed',String(!remove));el.setAttribute('aria-label',(remove?'افزودن به':'حذف از')+' علاقه‌مندی‌ها، '+items[i].name);updateNav(routeOf())}
   if(!memoryOnly)notify(remove?'از علاقه‌مندی‌ها حذف شد':'به علاقه‌مندی‌ها اضافه شد');return
  }
  if(d.edit!=null){
   const r=data.records.find(r=>r.id===+d.edit);if(r)draft={...r};writeData();go('book.html');return
  }
  if(d.remove){
   pendingRemoval=+d.remove;sheet('حذف درخواست؟','<p>این درخواست از فهرست شما و پذیرش آزمایشی حذف می‌شود.</p><div class="actions"><button class="btn primary" data-action="remove">حذف درخواست</button><button class="btn light" data-action="close">انصراف</button></div>');return
  }
  if(el.tagName!=='A'||!el.getAttribute('href')?.match(/^[\w-]+\.html(\?|$)/))return;
  e.preventDefault();
  if(d.reset!=null)draft={time:0,day:0};
  if(d.book!=null&&d.book!=='')draft={i:+d.book,day:0,time:0};
  if(d.book!=null||d.reset!=null)writeData();
  go(el.getAttribute('href'))
 });
 document.addEventListener('input',e=>{
  if(e.target.id!=='search')return;
  const norm=t=>t.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌]/g,'').trim();
  const q=norm(e.target.value);
  const cards=$$('.listing');cards.forEach(c=>c.hidden=!norm(c.querySelector('strong').textContent).includes(q));$('#noMatch').hidden=cards.some(c=>!c.hidden)
 });
 document.addEventListener('change',e=>{
  if(e.target.closest('#request')){
   const v=new FormData($('#request'));draft={i:v.has('service')?+v.get('service'):undefined,day:+v.get('day'),time:+v.get('time'),id:draft.id};writeData()
  }
  if(e.target.dataset.status){
   const r=data.records.find(r=>r.id===+e.target.dataset.status);if(!r)return;
   r.state=+e.target.value;writeData();e.target.closest('article').querySelector('small').textContent=states[r.state];notify('وضعیت آزمایشی تغییر کرد')
  }
 });
 document.addEventListener('submit',e=>{if(e.target.id==='request'){e.preventDefault();if(validRequest(draft))go('review.html')}});
 addEventListener('popstate',e=>{closeSheet(true);render(-1);window.scrollTo(0,e.state?.y||0)});
 if('scrollRestoration'in history)history.scrollRestoration='manual';
 addEventListener('storage',e=>{if(e.key===localKey){restore();render()}});
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
 addEventListener('appinstalled',()=>{installEvent=null;$('.install').hidden=true});
 if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)$('.install').hidden=true;
 render();
 const splashEl=$('.splash');
 if(splashEl){
  let skip=reduce.matches;
  try{skip=skip||!!sessionStorage.getItem('alma.intro');sessionStorage.setItem('alma.intro','1')}catch{}
  if(skip)splashEl.remove();else{document.documentElement.classList.add('intro');setTimeout(()=>{splashEl.remove();document.documentElement.classList.remove('intro')},2260)}
 }
 if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
}
if(typeof document!=='undefined')init();
else if(typeof module!=='undefined'){
 data={saved:[],records:[]};draft={day:0,time:0};module.exports={header,footer,splash,content}
}
