'use strict';
const {items,sections,categories,headline,intro,fact}=window.brand;
const paths={
 newDate:'M8 2v4m8-4v4M3 9h18M7 4h10q4 0 4 4v9q0 4-4 4H7q-4 0-4-4V8q0-4 4-4ZM12 12v6m-3-3h6',
 down:'M12 3v17m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',
 list:'M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1',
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
const ic=(k,n=21)=>`<svg aria-hidden="true" focusable="false" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const lines=['09397710845','09144180923','09141072145','0413198'];
const insta='https://www.instagram.com/clinic.alma/';
const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('کلینیک زیبایی آلما تبریز ولیعصر توانیر شمالی پارک نظامی');
const tel=i=>'tel:'+(i===3?lines[i]:'+98'+lines[i].slice(1));
const ext='target="_blank" rel="noopener noreferrer"';
const alpha=`<a class="alpha" href="https://alphaa.agency/" ${ext} dir="ltr"><img width="36" height="28" alt="" src="a/alpha.png"><span><small>POWERED BY</small>Alpha Agency</span></a>`;
const logo=`<a class="logo" href="index.html" aria-label="آلما، صفحه اصلی"><img src="a/mark.svg" width="46" height="60" alt=""><span dir="ltr">ALMA<small>HEALTH & BEAUTY</small></span></a>`;

const tabs=[['index','home','خانه'],['services','grid','خدمات'],['history','calendar','نوبت‌ها'],['studio','pin','تماس']];
const navLinks=tabs.map(([route,icon,label])=>`<a href="${route}.html" draggable="false">${ic(icon,22)}<span>${label}</span></a>`).join('');
const header=`<header><div class="wrap top">${logo}
<div class="tools"><a class="round" href="saved.html" aria-label="علاقه‌مندی‌ها">${ic('heart')}<i></i></a><button data-action="install" class="install round" aria-label="نصب اپلیکیشن">${ic('download')}<span>نصب اپلیکیشن</span></button></div></div></header>
<div class="dock"><nav aria-label="منوی اصلی"><div class="rail"><i class="lens"></i>${navLinks}</div></nav><a class="quickBook" href="book.html" data-book="" aria-label="درخواست نوبت">${ic('newDate',24)}</a></div>`;
const footer=`<footer><div class="wrap foot"><div class="about">${logo}<small>نسخهٔ نمایشی</small></div><div class="footLinks"><a href="studio.html">ارتباط با کلینیک</a><a href="desk.html">دموی پذیرش</a><a href="${insta}" ${ext} aria-label="اینستاگرام آلما">${ic('ig')}</a></div>${alpha}</div></footer>`;
const splash=`<div class="splash" aria-hidden="true" inert><div class="bloom"><svg class="seal" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 640">
 <defs><mask id="ink" maskUnits="userSpaceOnUse" x="-60" y="-40" width="600" height="750">
<path class="ink trace0" fill="none" stroke="white" stroke-width="64" stroke-linecap="round" pathLength="1" d="M60 256C-32 354 45 529 126 591S210 560 322 600S530 355 416 250"/><path class="ink trace1" fill="none" stroke="white" stroke-width="64" stroke-linecap="round" pathLength="1" d="M150 297Q39 268 52 134M80 152Q185 200 142 246M150 282Q242 258 172 182C117 112 193 82 221 137"/><path class="ink trace2" fill="none" stroke="white" stroke-width="64" stroke-linecap="round" pathLength="1" d="M197 54C288-49 339 43 264 121S225 274 302 283M192 60Q230-2 280 44"/><path class="ink trace3" fill="none" stroke="white" stroke-width="64" stroke-linecap="round" pathLength="1" d="M394 86Q235 152 315 226M443 66Q485 259 290 292"/></mask></defs><g fill="currentColor" mask="url(#ink)">
  <path d="M66 254C-12 340 30 487 117 578C169 630 191 578 240 578C289 578 313 630 363 578C453 484 488 339 416 254C531 340 450 551 368 611C319 648 289 603 240 603C190 603 158 648 111 611C28 550-53 340 66 254Z"/>
  <path d="M154 291Q29 291 55 138Q57 271 154 291ZM83 155C160 162 188 230 142 246C173 225 145 179 83 155Z"/>
  <path d="M154 283C197 274 210 231 167 186C110 126 186 70 208 117C214 128 217 130 228 131C204 141 202 103 179 110C151 119 153 148 179 171C236 222 212 285 154 283Z"/>
  <path d="M195 56Q204 53 214 33C235-8 301 5 307 49C313 99 259 130 244 174C227 225 257 269 303 280C234 279 199 219 226 161C243 123 297 86 290 49C284 14 238 8 225 36C244 20 270 24 275 45C258 30 238 36 228 51Q217 64 195 56Z"/>
  <path d="M400 89C307 95 241 191 318 225C263 173 364 106 400 89ZM447 69C488 189 406 300 288 291C401 273 453 177 447 69Z"/>
 </g>
</svg>
<div dir="ltr" class="name">${[...'ALMA'].map(l=>'<i>'+l+'</i>').join('')}</div><small dir="ltr">HEALTH & BEAUTY</small></div>${alpha}</div>`;
const routeOf=()=>location.pathname.split('/').pop()||'index.html';
const serviceIndex=url=>items.findIndex(i=>i.url===url);
const localKey='alma.clinic.v1';
let data={},draft={},memoryOnly=false;
const periods=['فرقی ندارد','صبح','بعدازظهر'];
const states=['پیش‌نویس','در صف بررسی','در حال پیگیری','هماهنگ شد'];
function restore(){
 try{data=JSON.parse(localStorage.getItem(localKey))||{}}catch{memoryOnly=true;data={}}
 if(!data||typeof data!=='object'||Array.isArray(data))data={};
 data.saved=Array.isArray(data.saved)?data.saved.filter(validId):[];
 data.records=Array.isArray(data.records)?data.records.filter(r=>validRequest(r)&&Number.isSafeInteger(r.id)&&Number.isInteger(r.state)&&states[r.state]):[];
 draft=validRequest(data.draft)?data.draft:{day:0,time:0};
 if(draft.id&&!data.records.some(r=>r.id===draft.id))delete draft.id;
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

const btnBook=(i='',title='درخواست نوبت')=>`<a class="btn primary" href="book.html" data-book="${i}">${title}${ic('go',19)}</a>`;
const titleBlock=(title,link='index.html',back='خانه')=>`<a class="back" href="${link}">${ic('back',16)}${back}</a><h1>${title}</h1>`;
const groups=Object.fromEntries(categories.map(([k,l,ids])=>[k,{label:l,ids}]));
const categoryFor=i=>categories.find(c=>c[2].includes(i));
const railOrder=['skin','laser','hair','inject','profile','body'];
const captions=['انتخاب خدمات پوستی','بررسی جای جوش','مشاوره تزریق ژل','هماهنگی ویزیت و پیگیری','پذیرش اختصاصی لیزر','ارزیابی و طراحی خط رویش','بررسی فرم و تراکم ابرو','مشاوره فرم زیر چانه','ارزیابی تناسب اندام','مشاوره تزریق چربی'];
const reasonLabels=['مشاوره اولیه','استعلام هزینه','مراجعه مجدد'];
const reasons=['برای اولین بار مراجعه می‌کنم.','لطفاً درباره هزینه هم راهنمایی کنید.','برای مراجعه مجدد هماهنگ می‌کنم.'];
const reasonText=r=>Number.isInteger(r.reason)?reasonLabels[r.reason]||'':'';
const linesFor=i=>i===4?[1,2]:[0,3];
const continued=()=>validId(draft.i)?`<a class="continue" href="book.html">${ic('calendar')}<span>ادامهٔ درخواست ${items[draft.i].name}<small>${when(draft)}</small></span>${ic('go',18)}</a>`:'';
const questions=[
 ['برای مشاوره با کدام بخش تماس بگیرم؟','برای لیزر موهای زائد دو خط جداگانه در دسترس است. برای خدمات پوست، کاشت، تزریقات و تناسب اندام با پذیرش زیبایی تماس بگیرید.','<button class="link" data-action="call">شماره‌های پذیرش</button>'],
 ['چطور هزینه را بپرسم؟','در درخواست نوبت، «استعلام هزینه» را انتخاب کنید. متن پرسش را می‌توانید برای پذیرش پیامک کنید یا در دایرکت بفرستید.','<a href="book.html" class="link">شروع درخواست</a>'],
 ['چه زمانی نوبتم قطعی می‌شود؟','بعد از انتخاب زمان، متن آماده را برای کلینیک بفرستید. روز و ساعت مراجعه را پذیرش تأیید می‌کند. ذخیرهٔ درخواست در این صفحه، نوبت قطعی ایجاد نمی‌کند.','<a class="link" href="history.html">درخواست‌های من</a>']
];
function home(){
 return `<section class="hero"><img class="heroPic" src="a/alma.webp" width="1860" height="846" fetchpriority="high" alt="">
 <div class="wrap heroInner"><div class="heroCopy"><a class="location" href="studio.html">${ic('pin',17)}تبریز، ولیعصر</a>
 <h1>کلینیک زیبایی آلما</h1><p>${intro}</p>
 <div class="actions">${btnBook()}<button class="callHero" data-action="call">${ic('phone',19)}مشاوره تلفنی</button></div></div>
 <button class="scrollCue" data-action="explore" aria-label="رفتن به خدمات">${ic('down',20)}</button></div></section>
 <section class="wrap explore" id="explore">${continued()}
 <div class="section-title"><h2>خدمات کلینیک</h2><a href="services.html">همهٔ خدمات ${ic('go',18)}</a></div>
 <div class="categories">${railOrder.map(k=>{const {label,ids}=groups[k];return `<a class="category" href="${ids.length>1?'services.html?group='+k:items[ids[0]].url}"><div><img src="a/${k}.webp" width="506" height="506" alt=""></div><span>${label}${ic('up',17)}</span></a>`}).join('')}</div>
 <div class="railFoot"><div class="track"><i></i></div><button data-rail="1" aria-label="خدمات قبلی">${ic('back',19)}</button><button data-rail="-1" aria-label="خدمات بعدی">${ic('go',19)}</button></div></section>
 <section class="wrap answers"><div><h2>پیش از مراجعه</h2><button data-action="guide" class="link">راهنمای انتخاب خدمت ${ic('go',17)}</button></div><div>${questions.map(([q,t,action])=>`<details name="questions"><summary>${q}${ic('plus',18)}</summary><p>${t}</p>${action}</details>`).join('')}</div></section>
 <section class="visit"><div class="wrap"><div><h2>کلینیک آلما در تبریز</h2><p>${fact}</p></div><div class="actions"><a class="btn light" href="${map}" ${ext}>${ic('nav',17)}مسیریابی</a><a class="link" href="studio.html">تماس با ما ${ic('go',17)}</a></div></div></section>`
}
const fav=i=>`<button data-save="${i}" class="round save" aria-label="${data.saved.includes(i)?'حذف از':'افزودن به'} علاقه‌مندی‌ها، ${items[i].name}" aria-pressed="${data.saved.includes(i)}">${ic('heart',20)}</button>`;
const card=i=>`<article class="listing" data-idx="${i}"><a href="${items[i].url}"><div class="portrait"><img width="91" height="91" src="${items[i].photos[0]}" alt=""></div><span><strong>${items[i].name}</strong><small>${captions[i]}</small></span>${ic('chev',18)}</a>${fav(i)}</article>`;
const list=ids=>`<div class="listingGrid">${ids.map(card).join('')}</div>`;
function catalog(url){
 const group=categories.find(c=>c[0]===new URLSearchParams(location.search).get('group'));
 const part=sections.find(s=>s.url===url);
 const ids=part?.items||group?.[2]||items.map((_,i)=>i);
 return `<section class="wrap inner catalog">${titleBlock(part?.name||'خدمات کلینیک')}
 <label class="search">${ic('search')}<input type="search" id="search" placeholder="جست‌وجو در همهٔ خدمات" aria-label="جست‌وجوی خدمات" autocomplete="off"><button data-action="clear" aria-label="پاک کردن جست‌وجو" hidden>${ic('close',18)}</button></label>
 <div class="chips"><a href="services.html" class="${!part&&!group?'selected':''}">همه</a>${railOrder.map(k=>`<a class="${group?.[0]===k?'selected':''}" href="services.html?group=${k}">${groups[k].label}</a>`).join('')}</div>
 <div class="result" aria-live="polite"></div><div class="matches">${list(ids)}</div><div class="empty" id="noMatch" hidden><h2>خدمتی پیدا نشد</h2><button class="link" data-action="clear">پاک کردن جست‌وجو</button></div>
 <button class="link guideStart" data-action="guide">برای انتخاب خدمت راهنمایی می‌خواهم ${ic('go',18)}</button></section>`
}
function detail(i){
 const p=items[i], c=categoryFor(i), s=sections.find(s=>s.items.includes(i));
 const others=[...new Set([...c[2],...s.items])].filter(n=>n!==i).slice(0,3);
 return `<section class="wrap inner"><a href="services.html" data-return class="back">${ic('back',17)}بازگشت</a>
 <div class="detail"><div class="detailPic" data-idx="${i}"><img src="${p.photos[0]}" width="506" height="506" alt="">${fav(i)}</div>
 <div class="description"><a class="accent" href="services.html?group=${c[0]}">${c[1]}</a>
 <h1>${p.name}</h1><p>${p.detail}</p><div class="actions">${btnBook(i)}<button class="btn light" data-action="${i===4?'laser':'beauty'}">${ic('phone',17)}تماس با ${i===4?'بخش لیزر':'پذیرش'}</button></div>
 <div class="prompt"><small>از پذیرش بپرسید</small><p id="question">${p.question}</p><button data-question="${i}" class="link">${ic('chat',17)}راه‌های ارسال سؤال</button></div></div></div>
 <div class="section-title"><h2>خدمات مرتبط</h2><a href="${s.url}">${s.name} ${ic('go',18)}</a></div>${list(others)}</section>`
}
function line(i){
 const l=['پذیرش زیبایی و کاشت','پذیرش لیزر','خط دوم لیزر','تلفن ثابت'][i];
 return `<a class="callLine" href="${tel(i)}">${ic('phone',19)}<span>${l}</span><bdi dir="ltr">${lines[i]}</bdi></a>`
}
function contacts(){
 return `<section class="wrap inner">${titleBlock('تماس با آلما')}<div class="columns"><div class="panel"><h2>مشاوره و نوبت</h2>${[0,1,2,3].map(line).join('')}</div>
 <div class="panel contact"><h2>آدرس کلینیک</h2><p>${fact}، کلینیک زیبایی آلما</p><div class="actions"><a href="${map}" ${ext} class="btn primary">${ic('nav',19)}مسیریابی</a><button class="btn light" data-action="address">${ic('copy',18)}کپی آدرس</button><button class="link" data-action="share">${ic('share',18)}اشتراک‌گذاری</button></div><a class="callLine" href="${insta}" ${ext}>${ic('ig')} اینستاگرام <bdi dir="ltr">@clinic.alma</bdi></a></div></div></section>`
}
const empty=(title,desc,action)=>`<div class="empty"><h2>${title}</h2><p>${desc}</p>${action}</div>`;
function favorites(){
 return `<section class="wrap inner">${titleBlock('علاقه‌مندی‌ها') }${data.saved.length?list(data.saved):empty('خدمتی ذخیره نشده است','برای دسترسی سریع، روی قلب کنار نام خدمت بزنید.','<a class="btn primary" href="services.html">دیدن خدمات</a>')}</section>`
}
function book(){
 const zero=today(), days=Array.from({length:14},(_,n)=>zero+(n+1)*86400000);
 if(draft.day&&!days.includes(draft.day)){draft.day=0;writeData()}
 return `<section class="wrap inner compact"><a href="index.html" data-return class="back">${ic('back',17)}بازگشت</a><h1>درخواست نوبت</h1>
 <form id="request" class="panel">
 <label for="service">انتخاب خدمت</label>
 <select name="service" id="service" required><option value="" disabled ${!validId(draft.i)?'selected':''}>خدمت مورد نظر را انتخاب کنید</option>
 ${categories.map(([,label,ids])=>`<optgroup label="${label}">${ids.map(i=>`<option value="${i}" ${draft.i===i?'selected':''}>${items[i].name}</option>`).join('')}</optgroup>`).join('')}</select>
 <fieldset><legend>موضوع درخواست</legend><div class="times reasons">${reasonLabels.map((reason,j)=>`<label><input type="radio" name="reason" value="${j}" ${j===(draft.reason||0)?'checked':''}><span>${reason}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>روز پیشنهادی</legend><div class="dayTools"><button type="button" aria-label="روزهای قبلی" data-scroll="1"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg></button><button type="button" aria-label="روزهای بعدی" data-scroll="-1"><svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg></button></div><div class="days"><label><input type="radio" name="day" value="0" ${!draft.day?'checked':''}><span>اولین<br>فرصت</span></label>
 ${days.map(day=>`<label><input type="radio" name="day" value="${day}" ${day===draft.day?'checked':''}><span>${dateText(day,{weekday:'short'})}<b>${dateText(day,{day:'numeric'})}</b>${dateText(day,{month:'short'})}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>زمان ترجیحی</legend><div class="times">${periods.map((time,j)=>`<label><input type="radio" name="time" value="${j}" ${j===draft.time?'checked':''}><span>${time}</span></label>`).join('')}</div></fieldset>
 <p class="note">این زمان‌ها پیشنهادی هستند. نوبت شما پس از هماهنگی با پذیرش قطعی می‌شود.</p>
 <button class="btn primary full">مرور و ارسال درخواست ${ic('go',18)}</button></form></section>`
}
const getRecord=()=>data.records.find(r=>r.id===Number(new URLSearchParams(location.search).get('id')));
function review(){
 const rec=getRecord(),r=rec||draft;
 if(!validId(r.i)||(!rec&&location.search))return `<section class="wrap inner compact">${titleBlock('مرور درخواست') }${empty('درخواستی پیدا نشد','برای شروع، خدمت مورد نظرتان را انتخاب کنید.',btnBook())}</section>`;
 const p=items[r.i], laser=r.i===4;
 const msg=`سلام، برای ${p.name} در کلینیک آلما ${r.reason===1?'می‌خواستم هزینه را بپرسم.':'درخواست نوبت دارم.'} ${r.reason===1?'':reasons[r.reason||0]+' '}زمان پیشنهادی من ${when(r)} است. لطفاً زمان‌های خالی را بفرمایید. ممنونم.`;
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const sms='sms:'+lines[laser?1:0]+(apple?'&':'?')+'body='+encodeURIComponent(msg);
 return `<section class="wrap inner compact">${titleBlock('مرور درخواست',rec?'history.html':'book.html',rec?'نوبت‌های من':'بازگشت به انتخاب‌ها')}
 <div class="panel"><div class="row"><img class="thumb" src="${p.photos[0]}" alt=""><div><h2>${p.name}</h2><p>${when(r)}${reasonText(r)?' · '+reasonText(r):''}</p></div><button class="link" data-edit="${rec?rec.id:0}">ویرایش</button></div>
 <p class="note">متن پیشنهادی برای ${laser?'پذیرش لیزر':'پذیرش زیبایی'} <bdi dir="ltr">${lines[laser?1:0]}</bdi></p>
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
 return `<section class="wrap inner narrow">${titleBlock(desk?'دموی پذیرش':'نوبت‌های من')}
 <div class="tabs"><a class="${!desk?'selected':''}" href="history.html">مراجعه‌کننده</a><a href="desk.html" class="${desk?'selected':''}">پذیرش آزمایشی</a></div>
 <p class="note">این بخش نمایشی است. اطلاعات فقط در همین مرورگر ذخیره می‌شود و وضعیت نوبت واقعی را نشان نمی‌دهد.</p>
 ${desk?'':continued()}
 ${records.map(r=>`<article class="record panel">
 <div class="row"><img class="thumb" src="${items[r.i].photos[0]}" alt=""><div><h2>${items[r.i].name}</h2><p>${when(r)}${reasonText(r)?' · '+reasonText(r):''}</p></div><small>${states[r.state]}</small></div>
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

 const nav=$('nav'), rail=$('.rail'), links=$$('nav a'), mobile=matchMedia('(max-width: 839px)');
 const motion=()=>reduce.matches?'instant':'smooth';
 let pressed=null,suppressUntil=0,prevY=0,travel=0,frame,active=0;
 function fold(value){
  const yes=value&&mobile.matches&&active>=0;
  nav.classList.toggle('folded',yes);
  document.body.classList.toggle('tucked',value&&!mobile.matches);
  links.forEach((a,i)=>{a.inert=yes&&i!==active});
  if(yes)nav.setAttribute('aria-label','بازکردن منوی اصلی');
  else nav.setAttribute('aria-label','منوی اصلی');
 }
 function scrollFrame(){
  frame=0;
  const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight)),delta=y-prevY;
  prevY=y;
  document.body.classList.toggle('lower',y>32);
  if(pressed||dialog.open)return;
  if(y<=48){travel=0;fold(false);return}
  if(Math.sign(delta)!==Math.sign(travel))travel=0;
  travel+=delta;
  if(travel>44&&y>116){travel=0;fold(true)}
  if(travel< -23){travel=0;fold(false)}
 }
 addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(scrollFrame)},{passive:true});
 let previousWidth=innerWidth;
 addEventListener('resize',()=>{if(previousWidth===innerWidth)return;previousWidth=innerWidth;travel=0;prevY=scrollY;fold(false);syncStrips()},{passive:true});
 nav.addEventListener('pointerdown',e=>{
  if(!mobile.matches||e.button!==0||!e.isPrimary||nav.classList.contains('folded'))return;
  pressed={id:e.pointerId,x:e.clientX,moved:false};
 });
 function slideTo(x){
  const r=rail.getBoundingClientRect();
  return Math.min(3,Math.max(0,4*(r.right-x)/r.width-.5))
 }
 nav.addEventListener('pointermove',e=>{
  if(!pressed||e.pointerId!==pressed.id)return;
  if(!pressed.moved&&Math.abs(e.clientX-pressed.x)<8)return;
  if(!pressed.moved){pressed.moved=true;nav.setPointerCapture(e.pointerId);nav.classList.add('drag')}
  nav.style.setProperty('--pos',slideTo(e.clientX));
 });
 function finish(e){
  if(!pressed||e.pointerId!==pressed.id)return;
  const moved=pressed.moved;pressed=null;
  nav.classList.remove('drag');nav.style.setProperty('--pos',Math.max(0,active));
  if(!moved||e.type==='pointercancel')return;
  suppressUntil=performance.now()+420;
  const link=links[Math.round(slideTo(e.clientX))];
  followTab(link)
 }
 addEventListener('pointerup',finish);addEventListener('pointercancel',finish);
 function followTab(a){
  travel=0;fold(false);
  const to=a.getAttribute('href');
  if(to===routeOf()&&!location.search)scrollTo({top:0,behavior:motion()});else go(to)
 }
 nav.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a');
  e.preventDefault();
  if(performance.now()<suppressUntil)return;
  if(nav.classList.contains('folded')){travel=0;fold(false);return}
  if(a)followTab(a)
 });
 nav.addEventListener('keydown',e=>{if(e.key==='Tab')fold(false)});
 function syncStrips(){
  for(const [s,attr] of [['.categories','rail'],['.days','scroll']]){
   const strip=$(s);if(!strip)continue;
   const left=Math.abs(strip.scrollLeft),max=strip.scrollWidth-strip.clientWidth;
   $(`[data-${attr}="1"]`).disabled=left<2;$(`[data-${attr}="-1"]`).disabled=left>=max-2;
   if(attr==='rail'){
    const part=strip.clientWidth/strip.scrollWidth;
    $('.track i').style.width=100*part+'%';
    $('.track i').style.right=Math.min(left,max)/strip.scrollWidth*100+'%';
    $('.railFoot').hidden=max<2
   }
  }
 }
 function updateNav(url){
  const n=active=url==='index.html'?0:url==='studio.html'?3:['book','history','desk','review'].some(t=>t+'.html'===url)?2:url==='saved.html'?-1:1;
  nav.style.setProperty('--pos',Math.max(0,n));nav.classList.toggle('inactive',n===-1);
  links.forEach((a,i)=>i===n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('.tools a').classList.toggle('has',!!data.saved.length);
  $('.tools a').classList.toggle('active',n===-1)
 }
 function center(el){
  if(!el)return;
  const parent=el.parentNode;
  parent.scrollLeft+=el.getBoundingClientRect().left-parent.getBoundingClientRect().left+(el.offsetWidth-parent.clientWidth)/2
 }
 function render(direction=0){
  const url=routeOf(),st=history.state||{},oldY=scrollY;
  const q=!direction&&$('#search')?.value;
  document.body.dataset.page=url.split('.')[0];
  root.innerHTML=content(url);updateNav(url);fold(false);
  document.title=(root.querySelector('h1')?.textContent||'آلما')+' | Alma';
  const field=$('#search');
  if(field&&(q||st.query)){field.value=q||st.query;filterServices(field.value)}
  if(direction)root.focus({preventScroll:true});
  const strip=$('.categories')||$('.days');
  if(strip)strip.addEventListener('scroll',syncStrips,{passive:true});
  if($('.categories'))$('.categories').scrollLeft=st.rail||0;
  center($('.days input:checked')?.parentElement);center($('.chips .selected'));
  syncStrips();
  window.scrollTo(0,direction?st.y||0:oldY);prevY=scrollY;travel=0;scrollFrame();
  if(direction&&!reduce.matches){
   root.getAnimations().forEach(a=>a.cancel());
   root.animate([{opacity:.22,transform:`translate3d(${-11*direction}px,4px,0)`},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.18,.78,.29,1)'})
  }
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
  if(to===routeOf()+location.search){window.scrollTo({top:0,behavior:motion()});return}
  const before=scrollY;
  history.replaceState({...history.state,y:before,rail:$('.categories')?.scrollLeft,query:$('#search')?.value},'');
  history.pushState({y:0,from:prevPath},'',to);render(1)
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
  const rec={i:r.i,time:r.time,day:r.day,reason:r.reason||0,id:r.id||Date.now(),state:simulate?1:(data.records.find(a=>a.id===r.id)?.state?1:0)};
  data.records=[rec,...data.records.filter(s=>s.id!==rec.id)];if(!getRecord()||draft.id===rec.id)draft={day:0,time:0};writeData();
  go(simulate?'desk.html':'history.html');
  if(!memoryOnly)notify(simulate?'به صف آزمایشی پذیرش اضافه شد':'در همین مرورگر ذخیره شد')
 }
 let pendingRemoval;

 function ask(i){
  const text=`سلام، در مورد ${items[i].name} در کلینیک آلما سؤال دارم. ${items[i].question}`;
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  sheet(items[i].name,`<p class="message" id="inquiry">${text}</p><div class="actions"><a href="sms:${lines[linesFor(i)[0]]}${apple?'&':'?'}body=${encodeURIComponent(text)}" class="btn primary">${ic('chat',17)}باز کردن پیامک</a><button class="btn light" data-action="copyAsk">کپی متن</button></div>${linesFor(i).map(line).join('')}`)
 }
 const actions={
 share:async()=>{const text='کلینیک زیبایی آلما، '+fact;if(navigator.share){try{await navigator.share({title:'Alma',text,url:map});return}catch(e){if(e.name==='AbortError')return}}copy(text+'\n'+map)},
 explore:()=>$('#explore').scrollIntoView({behavior:motion()}),
 clear:()=>{const field=$('#search');field.value='';filterServices('');field.focus({preventScroll:true})},
 copyAsk:async()=>{const text=$('#inquiry').textContent;closeSheet(true);await copy(text)},
close:()=>closeSheet(),call:()=>call(),beauty:()=>call('beauty'),laser:()=>call('laser'),install,guide,address:()=>copy(fact+'، کلینیک زیبایی آلما'),copy:()=>copy($('#message').textContent),save:()=>saveRecord(false),simulate:()=>saveRecord(true),
 remove:()=>{data.records=data.records.filter(r=>r.id!==pendingRemoval);if(draft.id===pendingRemoval)draft={time:0,day:0};writeData();closeSheet(true);render();notify('درخواست حذف شد')}};
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
 dialog.addEventListener('click',e=>{if(e.target===dialog)closeSheet()});
 let startY;
 dialog.addEventListener('touchstart',e=>{startY=e.target.closest('.sheetHead')?e.touches[0].clientY:undefined},{passive:true});
 dialog.addEventListener('touchend',e=>{if(startY!=null&&e.changedTouches[0].clientY-startY>55)closeSheet()},{passive:true});
 document.addEventListener('click',e=>{
  const el=e.target.closest('button,a');if(!el||e.defaultPrevented||e.metaKey||e.shiftKey||e.altKey||e.ctrlKey)return;
  const d=el.dataset;
  if(d.return!=null&&history.state?.from&&!local){e.preventDefault();history.back();return}
  if(d.question!=null){ask(+d.question);return}
  if(d.rail){const strip=$('.categories');strip.scrollBy({left:($('.category').offsetWidth+parseFloat(getComputedStyle(strip).columnGap))*Number(d.rail),behavior:motion()});return}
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
  if(d.book!=null&&d.book!=='')draft={...draft,i:+d.book,id:+d.book===draft.i?draft.id:undefined};
  if(d.book!=null||d.reset!=null)writeData();
  go(el.getAttribute('href'))
 });

 function filterServices(input){
  const norm=t=>t.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[ًَُِ\s‌-]/g,'');
  const q=norm(input),aliases=['skin صورت','اسکار جای آکنه subcision','ژل لب filler','botox تزریق','laser موهای زاید','ریزش hair','brow','چانه chin','وزن fitness','fat'];
  const k=new URLSearchParams(location.search).get('group');
  const ids=q?items.map((p,i)=>i).filter(i=>norm([items[i].name,captions[i],categoryFor(i)[1],aliases[i]].join(' ')).includes(q)):sections.find(s=>s.url===routeOf())?.items||groups[k]?.ids||items.map((_,i)=>i);
  $('.matches').innerHTML=list(ids);
  $('#noMatch').hidden=!!ids.length;
  $('.result').textContent=q&&ids.length?ids.length.toLocaleString('fa-IR')+' نتیجه در همهٔ خدمات':'';
  $('.search button').hidden=!input.length;
  $('.chips').hidden=!!q
 }
 document.addEventListener('input',e=>{if(e.target.id==='search')filterServices(e.target.value)});
 document.addEventListener('change',e=>{
  if(e.target.closest('#request')){
   const v=new FormData($('#request'));draft={i:v.has('service')?+v.get('service'):undefined,day:+v.get('day'),time:+v.get('time'),reason:+v.get('reason'),id:draft.id};writeData()
  }
  if(e.target.dataset.status){
   const r=data.records.find(r=>r.id===+e.target.dataset.status);if(!r)return;
   r.state=+e.target.value;writeData();e.target.closest('article').querySelector('small').textContent=states[r.state];notify('وضعیت آزمایشی تغییر کرد')
  }
 });
 document.addEventListener('submit',e=>{if(e.target.id==='request'){e.preventDefault();if(validRequest(draft))go('review.html')}});
 addEventListener('popstate',e=>{closeSheet(true);msg.classList.remove('visible');render(-1)});
 if('scrollRestoration'in history)history.scrollRestoration='manual';
 addEventListener('storage',e=>{if(e.key===localKey){restore();render()}});
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
 addEventListener('appinstalled',()=>{installEvent=null;$('.install').hidden=true});
 if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)$('.install').hidden=true;
 render();
 const splashEl=$('.splash');
 if(splashEl){
  let skip=reduce.matches;
  try{skip=skip||!!sessionStorage.getItem('alma.ink');sessionStorage.setItem('alma.ink','1')}catch{}
  if(skip)splashEl.remove();else{document.documentElement.classList.add('intro');setTimeout(()=>{splashEl.remove();document.documentElement.classList.remove('intro')},2360)}
 }
 if('serviceWorker' in navigator&&location.protocol==='https:'){
  const hadWorker=!!navigator.serviceWorker.controller;
  let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadWorker&&!reloading&&!dialog.open&&!$('#request')&&!$('#search')){reloading=true;location.reload()}});
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})
 }
}
if(typeof document!=='undefined')init();
else if(typeof module!=='undefined'){
 data={saved:[],records:[]};draft={day:0,time:0};module.exports={header,footer,splash,content}
}
