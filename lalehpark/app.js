(function app(){
'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const read=(k,f)=>{try{return localStorage.getItem('lp:'+k)??f}catch{return f}}
const write=(k,v)=>{try{localStorage.setItem('lp:'+k,v)}catch{}}
let fa=read('language','en')==='fa'
const t=(a,b)=>fa?b:a, num=n=>fa?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):String(n)
const glyphs={
key:'M12.8 13.5a5.9 5.9 0 1 0-2.3-2.3L2 19.7V22h4v-3h3v-3h1.3zM17 7h.2',
call:'M5 3h3l2 5-2 2q2 4 6 6l2-2 5 2v3q0 2-3 2C11 21 3 13 3 6q0-3 2-3Z',
message:'M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4.2-1L3 21l1.5-4.9A9 9 0 1 1 21 11.5ZM8 11.5h.1m3.9 0h.1m3.9 0h.1',
expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
orbit:'M6 14C3 13 1.5 11.7 1.5 10.1 1.5 7.4 6.4 5 12 5s10.5 2.4 10.5 5.1S18 15 10 15m3-3-3 3 3 3M9 10.1h6',

home:'M3 10.1 12 3l9 7.1V20a1 1 0 0 1-1 1h-5v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6H4a1 1 0 0 1-1-1z',
bed:'M2 19v-5q0-2 2-2h16q2 0 2 2v5M2 17h20M4 12V6q0-1 1-1h14q1 0 1 1v6M6 12v-2q0-1 1-1h4q1 0 1 1v2m0-2q0-1 1-1h4q1 0 1 1v2',
food:'M4 3v5q0 3 3 3t3-3V3M7 3v18M19 21V3c-3 1-5 5-5 10h5',
spa:'M12 20C6 20 2 16 2 10c6 0 10 5 10 10ZM12 20c6 0 10-4 10-10-6 0-10 5-10 10ZM7.4 11C8 8 10 5 12 3c2 2 4 5 4.6 8',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2zM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20m-10-10c6 5 6 15 0 20-6-5-6-15 0-20Z',
arrow:'M3 12h17m-6-6 6 6-6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',back:'M21 12H4m6-6-6 6 6 6',
external:'M5 19 19 5M6 5h13v13',menu:'M3 9h18M3 15h18',
close:'M5 5l14 14m0-14L5 19',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',
share:'M12 15V2M7 7l5-5 5 5M7 10H4v11h16V10h-3',
wifi:'M2 9a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8 15a6 6 0 0 1 8 0M12 19h.1',
photo:'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
reset:'M4 11a8 8 0 1 1 2 7M4 4v7h7',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
heart:'M12 21 3.8 13A5.8 5.8 0 0 1 12 4.8 5.8 5.8 0 0 1 20.2 13Z'
}
const icon=(k,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>`
const btn=(a,html,cl='',label='')=>`<button class="${cl}" data-action="${a}"${label?` aria-label="${label}"`:''}>${html}</button>`
const link=(href,label,cl='')=>`<a href="${href}" ${href.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''} class="${cl}">${label}</a>`
const pic=(id,alt='',loading='lazy')=>`<img src="./assets/${id}.webp" loading="${loading}" alt="${alt}">`
const brand=()=>`<span class="brand" dir="ltr"><img src="./assets/lp.svg" alt=""><span>LALEH PARK<small>HOTEL</small></span></span>`
const rooms=[
['deluxe','Deluxe Room','اتاق دلوکس',35,'Double or twin','دبل یا توئین','A pair of armchairs by the window, a desk and a choice of one large bed or two singles. Ask for a city or mountain view.','دو صندلی کنار پنجره، میز کار و یک تخت دونفره یا دو تخت مجزا. موقع رزرو می‌توانید چشم‌انداز شهر یا کوه را درخواست کنید.','deluxe-window deluxe-desk deluxe-bath'],
['junior','Junior Suite','سوئیت جونیور',64,'Open lounge','نشیمن یکپارچه','Share an espresso in the lounge at the foot of the bed. The suite includes a sofa bed and a whirlpool bath.','نشیمن کنار تخت، کاناپه تخت‌خواب‌شو، دستگاه اسپرسوساز و وان جکوزی برای اقامتی دونفره.','junior-bed junior-sofa'],
['executive','Executive Suite','سوئیت اگسکیوتیو',62,'Separate lounge','نشیمن مجزا','The bedroom and lounge are separate, each with a TV and its own bathroom. A quiet choice for working between meetings.','اتاق خواب و نشیمن مجزا، هر کدام با تلویزیون و سرویس بهداشتی مستقل. انتخابی مناسب برای کار و استراحت بین جلسات.','executive-bedroom executive-bed executive-counter executive-lounge executive-living executive-sofa executive-tv'],
['royal','Royal Suite','سوئیت رویال',163,'13th floor','طبقه سیزدهم','On the 13th floor, mountain views frame a private bedroom, a dining area, a lounge and a dedicated workspace.','در طبقه سیزدهم با چشم‌انداز کوه‌های آذربایجان، اتاق خواب، نشیمن، فضای غذاخوری و میز کار اختصاصی در اختیار شماست.','royal-salon royal-lounge royal-table royal-study royal-bedroom royal-bed royal-bath'],
['connect','Connecting Rooms','اتاق‌های کانکت',0,'Double + twin','دبل و توئین','Two adjoining rooms for four guests. A double bed in one room and two single beds in the other give families space and privacy.','دو اتاق متصل برای چهار نفر، یکی با تخت دونفره و دیگری با دو تخت مجزا، مناسب خانواده‌هایی که فضای مستقل می‌خواهند.','connect-bed connect-door connect-bath']
].map(([id,en,ir,size,kind,kindFA,desc,descFA,photos])=>({id,get name(){return t(en,ir)},get detail(){return t(desc,descFA)},get meta(){return (size?`${num(size)} ${t('m²','متر مربع')}`:t('4 guests','۴ مهمان'))+'  ·  '+t(kind,kindFA)},photos:[id,...photos.split(' ')]}))
const hotelURL="https://www.hotellalehpark.com/",phone="tel:+984136600000",mapURL="https://www.google.com/maps/search/?api=1&query=Laleh+Park+Hotel+Tabriz+Iran",wa="https://wa.me/989906107389?text="
const reserve=()=>t('Plan your stay','برنامه اقامت'),tour=()=>t('3D room tour','تور سه‌بعدی'),gallery=()=>t('Gallery','گالری'),roomTitle=()=>t('Rooms & suites','اتاق‌ها و سوئیت‌ها')
const views=()=>[['home','home',t('Home','خانه')],['rooms','bed',t('Rooms','اتاق‌ها')],['dining','food',t('Dining','رستوران')],['stay','key',stayName()],['reserve','calendar',t('Reserve','رزرو')]]
const prev=()=>btn('prev',icon('prev',19),'round glass',t('Previous photo','تصویر قبلی')),next=()=>btn('next',icon('next',19),'round glass',t('Next photo','تصویر بعدی'))
const heroPics=['arrival','hotel','lobby','royal','pool']
let slide=0,active='home',current=0,filter='all',photo=0,collection=[],galleryLabel='',mode='',scene,historyDepth=0,renderKey=0
const root=$('#root'),dock=$('.dock'),modal=$('#modal'),panel=$('#panel')
const liked=new Set(read('saved','').split(',').filter(Boolean))
const loved=r=>liked.has(r.id)

function chooseSlide(change){
 slide=(slide+change+heroPics.length)%heroPics.length
 const old=$('#slides .current'),id=heroPics[slide]
 if(old?.dataset.pic!==id){
  const n=document.createElement('img');n.alt='';n.dataset.pic=id;n.src=`./assets/${id}.webp`
  n.onload=()=>{if(heroPics[slide]!==id||!old?.isConnected)return;old.classList.remove('current');n.classList.add('current');$('#slides').append(n);setTimeout(()=>old.remove(),950)}
 }
 $('#counter').innerHTML=`<b>${num('0'+(slide+1))}</b><i style="--pct:${(slide+1)*20}%"></i>${num('0'+heroPics.length)}`
}
const arrow=()=>icon(fa?'back':'arrow',21)
const call=()=>link(phone,t('Call the hotel','تماس با هتل'),'textlink')
const facility=(id,image,tag,title,body,button)=>`<section class="feature" id="${id}"><div>${pic(image,title)}</div><article><span class="kicker">${tag}</span><h2>${title}</h2><p>${body}</p>${button}</article></section>`
function render(){
 document.documentElement.lang=t('en','fa');document.documentElement.dir=t('ltr','rtl');dock.setAttribute('aria-label',t('Navigation','ناوبری'))
 dock.innerHTML=views().map(([a,i,l])=>btn('go:'+a,icon(i,23)+l,a===active?'on':'')).join('')
 root.innerHTML=`<section id="home">
 <div id="slides"><img class="current" data-pic="${heroPics[slide]}" alt="" fetchpriority="high" src="./assets/${heroPics[slide]}.webp"></div>
 <header>${btn('go:home',brand(),'brand-home',t('Laleh Park Hotel','هتل لاله پارک'))}<div>${btn('lang',icon('globe',17)+t('فارسی','EN'),'lang',t('فارسی','English'))}${btn('stay',icon('key',18)+stayName(),'stay-entry')}${btn('reserve',t('Book a stay','رزرو اقامت')+icon('external',15),'pill light topbook')}${btn('menu',icon('menu',24),'round glass',t('Menu','منو'))}</div></header>
 <div class="hero-copy"><div class="place"><span aria-label="${t('Five stars','پنج ستاره')}">${'<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 1 15 9 23 9.5 16.8 15 19 23 12 18.5 5 23 7.2 15 1 9.5 9 9Z"/></svg>'.repeat(5)}</span><i></i>${t('Tabriz, Iran','تبریز، ایران')}</div>
 <h1>${t('Laleh Park Hotel','هتل لاله پارک')}</h1>
 <div class="actions">${btn('go:rooms',t('Explore rooms','مشاهده اتاق‌ها')+arrow(),'pill light')}${btn('tour:0',icon('orbit',24)+tour(),'pill glass')}</div></div>
 <div class="herofoot"><div class="switcher" dir="ltr">${prev()}<span id="counter"></span>${next()}</div>${btn('gallery',icon('grid',17)+gallery(),'gallery')}</div>
 </section>
 <div class="paper">
 <section id="rooms"><div class="secthead"><div><span class="kicker">${t('Accommodation','اقامت')}</span><h2>${roomTitle()}</h2></div>
 <div class="filters">${[['all',t('All','همه')],['suites',t('Suites','سوئیت‌ها')],['family',t('Family','خانوادگی')],['saved',icon('heart',17)+t('Saved','دلخواه')]].map(([f,l])=>btn('filter:'+f,l,f===filter?'selected':'')).join('')}</div></div>
 <div id="cards"></div></section>
 ${facility('dining','restaurant',t('Dining','رستوران و کافه'),t('At the table','دور میز'),t('Start with the breakfast buffet. Return for Iranian and international dishes in the main restaurant, or have coffee in the lobby or on the terrace.','صبح را با صبحانه بوفه آغاز کنید. برای ناهار و شام از میان غذاهای ایرانی و بین‌المللی انتخاب کنید و برای قهوه به لابی یا تراس بروید.'),link('https://menu.hotellalehpark.com/',t('View the menu','مشاهده منو')+icon('external',17),'pill dark')+btn('album:dining',gallery(),'textlink'))}
 ${facility('wellness','pool',t('Wellness','تندرستی'),t('Pool & spa','استخر و اسپا'),t('Swim indoors or fit a workout into your day. The fitness centre is included with your stay. Contact the hotel for pool sessions and spa appointments.','شنا در استخر سرپوشیده یا ورزش در باشگاه هتل را در برنامه روزانه خود بگذارید. استفاده از باشگاه همراه اقامت رایگان است. برای سانس استخر و رزرو اسپا با هتل تماس بگیرید.'),link(wa+encodeURIComponent(t('Hello, could you share the pool schedule and spa services at Laleh Park Hotel?','سلام، لطفاً برنامه سانس‌های استخر و خدمات اسپا هتل لاله پارک را می‌فرمایید؟')),t('Ask about sessions','استعلام سانس‌ها')+icon('external',17),'pill dark')+call())}
 ${facility('events','wedding',t('Meetings & celebrations','جلسات و مراسم'),t('Gather in Tabriz','میزبان مهمانان شما'),t('Choose from seven conference rooms and a 1,053 m² pillar-free ballroom. Share your date and guest count for a proposal.','هفت سالن کنفرانس و تالار بدون ستون به مساحت ۱٬۰۵۳ متر مربع برای همایش و جشن شما. تاریخ و تعداد مهمان‌ها را برای دریافت پیشنهاد اعلام کنید.'),link(wa+encodeURIComponent(t('Hello, I would like to plan an event at Laleh Park Hotel. Date and guest count: ','سلام، برای برگزاری مراسم در هتل لاله پارک راهنمایی می‌خواستم. تاریخ و تعداد مهمان‌ها: ')),t('Plan an event','درخواست مراسم')+icon('external',17),'pill dark')+btn('album:events',gallery(),'textlink'))}
 </div>
 <footer id="contact"><div>${brand()}<p>${t('Shahid Fahmideh Square, Pasdaran Expressway<br>Next to Laleh Park Mall, Tabriz, Iran','تبریز، اتوبان پاسداران، میدان شهید فهمیده<br>جنب مرکز خرید لاله پارک')}</p>${link(mapURL,icon('pin',17)+t('Directions','مسیریابی'),'pill glass')}</div>
 <div>${link(phone,'<bdi>+98 41 3660 0000</bdi>')}${link('mailto:info@hotellalehpark.com','info@hotellalehpark.com')}${link('https://instagram.com/lalehparkhotelofficial','Instagram ↗')}${btn('stay',stayName())+btn('install',t('Add to Home Screen','افزودن به صفحه اصلی'))}</div>
 <aside><span>${t('Independent concept demo · Photography by Laleh Park Hotel','نسخه نمایشی مستقل · عکس‌ها از هتل لاله پارک')}</span>${link('https://alphaa.agency/','<span dir="ltr" class="signed">DESIGNED BY <img src="./assets/alpha.png" alt="Alpha Agency"></span>')}</aside></footer>`
 chooseSlide(0);cards();swipe($('#home'),dir=>chooseSlide(dir))
}
function cards(){
 const visible=rooms.filter((r,i)=>filter==='all'||filter==='saved'&&loved(r)||filter==='family'&&i===4||filter==='suites'&&[1,2,3].includes(i))
 $('#cards').innerHTML=visible.map(r=>{const i=rooms.indexOf(r);return `<article class="card"><button class="cardimg" data-action="room:${i}">${pic(r.id,r.name)}</button>${btn('save:'+i,icon('heart',20),'round glass save '+(loved(r)?'loved':''),loved(r)?t('Remove from saved','حذف از دلخواه'):t('Save room','ذخیره اتاق'))}<div><h3>${btn('room:'+i,r.name)}</h3><span>${r.meta}</span></div>${btn('tour:'+i,icon('orbit',18)+tour(),'tourlink')}${btn('room:'+i,t('Details','جزئیات')+arrow(),'detail')}</article>`}).join('')||`<p>${t('Tap the heart on a room to save it here.','با لمس قلب روی هر اتاق، آن را اینجا ذخیره کنید.')} ${btn('filter:all',roomTitle(),'textlink')}</p>`
}
function swipe(el,cb){
 let x,y
 el.ontouchstart=e=>{if(e.touches.length!==1){x=null;return}x=e.touches[0].clientX;y=e.touches[0].clientY}
 el.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(x!==null&&Math.abs(dx)>55&&Math.abs(dx)>1.4*Math.abs(dy))cb(dx<0?1:-1);x=null}
}
function setActive(id){
 if(active===id)return
 active=id;[...dock.children].forEach(b=>b.classList.toggle('on',b.dataset.action==='go:'+id))
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let queued=false
addEventListener('scroll',()=>{
 if(queued)return;queued=true;requestAnimationFrame(()=>{
 queued=false
 let sec='home';for(let id of ['rooms','dining','wellness','events'])if($('#'+id).getBoundingClientRect().top<innerHeight*.45)sec=id
 setActive(sec)
 dock.classList.toggle('onpaper',scrollY>innerHeight*.18)
 })
},{passive:true})
function hideIntro(){const intro=$('#intro');if(!intro||intro.classList.contains('leave'))return;intro.classList.add('leave');setTimeout(()=>intro.remove(),800)}
$('#skip').onclick=hideIntro
const routes=['rooms','dining','wellness','contact','events','home']
const closer=()=>btn('close',icon('close',21),'round glass x',t('Close','بستن'))
const panelHead=(title,tag='')=>`${closer()}<div class="phead"><span class="kicker">${tag}</span><h2>${title}</h2></div>`
const website=()=>link(hotelURL+t('en','fa'),t('Hotel website','وب‌سایت هتل')+' ↗')
function menu(){
 return `${panelHead(t('Explore the hotel','راهنمای هتل'),'Laleh Park')}<div class="menulist">${[...views().slice(1),['wellness','spa',t('Wellness','اسپا')],['events','',t('Events','مراسم')],['contact','',t('Contact & directions','تماس و مسیریابی')]].map(([a,,l])=>btn('go:'+a,l+arrow())).join('')}${btn('install',t('Add to Home Screen','افزودن به صفحه اصلی')+icon('share',18))}${website()}</div>`
}
function roomView(){
 const r=rooms[current]
 return `${closer()}<div class="room-photo">${btn('album:room',pic(r.id,r.name,'eager')+'<span class="pill glass">'+icon('photo',18)+num(r.photos.length)+'</span>')}</div>
 <article><span class="kicker">${r.meta}</span><h2>${r.name}</h2><p>${r.detail}</p><div class="perks">${icon('food',18)}${t('Breakfast','صبحانه')}${icon('wifi',18)}${t('Free Wi-Fi','وای‌فای رایگان')}${icon('spa',18)}${t('Fitness centre','باشگاه')}</div><div class="actions">${btn('reserve:'+current,t('Request stay','درخواست رزرو')+arrow(),'pill dark')}${btn('tour:'+current,icon('orbit',19)+tour(),'pill outline')}</div></article>`
}
function album(id){
 const all=id==='all'
 galleryLabel=all?gallery():id==='dining'?t('Dining','رستوران'):id==='events'?t('Events','مراسم'):rooms[current].name
 collection=all?[...new Set([...heroPics,...rooms.flatMap(r=>r.photos),'restaurant','table','buffet','wedding','conference','massage','gym','sauna'])]:id==='dining'?['restaurant','buffet','table','lobby']:id==='events'?['wedding','conference']:rooms[current].photos
 photo=all?slide:0
 return `${closer()}<div class="photostage"></div><div class="caption"><div>${galleryLabel}<small></small></div><div dir="ltr">${prev()}${next()}</div></div>`
}
function setPhoto(d){
 photo=(photo+d+collection.length)%collection.length
 $('.photostage').innerHTML=pic(collection[photo],galleryLabel+' '+num(photo+1),'eager')
 $('.caption small').textContent=num(photo+1)+' / '+num(collection.length)
}
const inDate=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tehran"}).format(new Date())
const addDay=(d,n=1)=>new Date(Date.parse(d)+86400000*n).toISOString().slice(0,10)
let start=inDate(),end=addDay(start,2),guests=2,choice=-1
function book(){
 if(start<inDate()){start=inDate();end=addDay(start,2)}
 const date=(id,l,d,min)=>`<label>${l}<input id="${id}" type="date" lang="en" dir="ltr" value="${d}" min="${min}" max="9999-12-30" required><small></small></label>`
 return `${panelHead(reserve(),t('Reservation inquiry','درخواست رزرو'))}<form id="request">
 <div class="dates">${date('arrive',t('Check-in','ورود'),start,inDate())}${date('depart',t('Check-out','خروج'),end,addDay(start))}</div>
 <div class="guests">${t('Guests','مهمان‌ها')}<div dir="ltr">${btn('less',icon('minus',18),'round',t('Fewer guests','کاهش تعداد مهمان'))}<b></b>${btn('more',icon('plus',18),'round',t('More guests','افزایش تعداد مهمان'))}</div></div>
 <label>${t('Room preference','اتاق مورد نظر')}<select id="pref"><option value="-1">${t('Any available room','بدون ترجیح')}</option>${rooms.map((r,i)=>`<option value="${i}" ${choice===i?'selected':''}>${r.name}</option>`).join('')}</select></label>
 <div id="summary" aria-live="polite"></div><p>${t('Review the request in WhatsApp before sending. The hotel confirms availability and rates.','پیش از ارسال، درخواست را در واتس‌اپ مرور کنید. ظرفیت و قیمت را هتل تأیید می‌کند.')}</p>
 <a target="_blank" rel="noopener noreferrer" class="pill dark" id="send">${t('Continue to WhatsApp','ادامه در واتس‌اپ')}${icon('external',17)}</a>
 <div class="alternatives">${call()}${website()}</div></form>`
}
function summary(){
 const a=$('#arrive'),b=$('#depart'),send=$('#send'),today=inDate()
 $('.guests b').textContent=num(guests)
 $('[data-action="less"]').disabled=guests<=1;$('[data-action="more"]').disabled=guests>=12
 const ok=a.value&&a.value>=today&&a.validity.valid&&b.value&&b.validity.valid&&b.value>a.value
 const local=d=>d&&fa?new Date(d+'T12:00Z').toLocaleDateString('fa-IR',{day:'numeric',month:'long',year:'numeric'}):''
 a.nextElementSibling.textContent=local(a.value);b.nextElementSibling.textContent=local(b.value)
 send.removeAttribute('href');send.setAttribute('aria-disabled','true')
 if(!ok){$('#summary').textContent=t('Choose valid dates with check-out after check-in.','لطفاً تاریخ ورود و خروج را به ترتیب و از امروز به بعد انتخاب کنید.');return}
 start=a.value;end=b.value;choice=Number($('#pref').value)
 const nights=(Date.parse(end)-Date.parse(start))/86400000,room=rooms[choice]?.name||t('any room','بدون ترجیح اتاق')
 $('#summary').textContent=num(nights)+t(nights===1?' night':' nights',' شب')+' · '+num(guests)+t(guests===1?' guest':' guests',' مهمان')+(guests>(choice===4?4:2)?t(' · Ask about extra beds or rooms',' · درباره اتاق یا تخت اضافه بپرسید'):'')
 const msg=t(`Hello Laleh Park Hotel, could you confirm availability and the total rate for ${guests} guest(s) from ${start} to ${end}? Room preference: ${room}. Please advise on the number of rooms needed.`,`سلام هتل لاله پارک، برای ${num(guests)} مهمان از ${local(start)} تا ${local(end)} امکان رزرو وجود دارد؟ ترجیح من ${room} است. لطفاً هزینه کل و تعداد اتاق مورد نیاز را اعلام کنید.`)
 send.href=wa+encodeURIComponent(msg);send.removeAttribute('aria-disabled')
}

let installPrompt
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e})
function install(){
 return panelHead(t('Add to Home Screen','افزودن به صفحه اصلی'),'Laleh Park')+`<div class="install"><img width="74" height="74" src="./assets/icon-180.png" alt="Laleh Park"><p>${t('On iPhone, open this page in Safari, tap Share','در آیفون این صفحه را در سافاری باز کنید. دکمه اشتراک‌گذاری')} ${icon('share',18)} ${t('and choose Add to Home Screen. Turn on Open as Web App if shown, then tap Add.','را بزنید و Add to Home Screen را انتخاب کنید. اگر گزینه Open as Web App ظاهر شد، آن را فعال کنید و Add را بزنید.')}</p><p>${t('On Android, open the Chrome menu and choose Install app or Add to Home screen.','در اندروید، از منوی کروم گزینه نصب برنامه یا افزودن به صفحه اصلی را انتخاب کنید.')}</p>${installPrompt?btn('native',t('Install app','نصب برنامه'),'pill dark'):''}</div>`
}

const PANELS={
 // back wall and nearer surfaces, measured in source image percentages
 deluxe:[13,13,83,58,[.54,.26,37,57,69,50,104,52,104,99,38,96],[.63,.42,0,47,30,47,33,79,0,85]],
 'deluxe-window':[24,15,71,63,[.45,.26,48,72,81,53,101,55,101,102,49,99],[.63,.5,33,48,58,47,61,70,32,70],[.47,.29,0,66,25,64,30,100,0,100]],
 'deluxe-desk':[12,13,74,71,[.37,.24,37,100,79,80,100,79,100,100],[.51,.4,26,49,50,48,52,84,28,85]],
 'deluxe-bath':[19,10,83,61,[.61,.38,20,57,96,57,98,88,15,87]],
 junior:[21,13,71,56,[.56,.31,37,44,63,43,100,78,90,99,54,79],[.5,.24,8,48,22,46,60,80,40,101,0,85]],
 'junior-bed':[13,8,68,57,[.58,.26,0,62,67,49,100,74,100,100,0,100]],
 'junior-sofa':[17,14,83,45,[.46,.22,3,45,88,46,100,70,99,87,0,87,0,61],[.32,.21,11,83,85,83,100,100,0,100]],
 executive:[24,21,65,54,[.55,.35,31,58,86,38,100,55,72,81,30,75],[.36,.21,36,85,58,68,84,86,83,102,33,102]],
 'executive-bedroom':[24,14,88,58,[.54,.28,7,58,53,52,86,76,54,99,5,81]],
 'executive-bed':[22,13,58,54,[.59,.24,0,46,35,56,81,100,0,100]],
 'executive-counter':[38,16,85,54,[.54,.3,10,34,62,42,66,93,0,97]],
 'executive-lounge':[21,11,75,51,[.42,.28,69,38,100,43,100,99,55,87]],
 'executive-living':[34,18,63,51,[.52,.31,57,47,97,53,101,92,58,68],[.59,.38,39,58,53,59,67,74,39,76]],
 'executive-sofa':[13,13,88,61,[.68,.39,5,41,89,44,97,90,4,92],[.41,.24,22,77,82,77,94,100,11,100]],
 'executive-tv':[35,13,69,56,[.44,.29,61,45,101,40,100,101,69,93]],
 royal:[20,16,83,52,[.58,.25,17,57,51,45,89,67,61,99,21,84]],
 'royal-salon':[18,4,79,55,[.5,.26,49,42,78,45,101,67,88,96,52,78],[.56,.37,17,60,45,54,64,69,30,79]],
 'royal-lounge':[11,12,71,55,[.57,.31,13,47,46,39,91,70,69,87,12,73]],
 'royal-table':[14,19,85,59,[.54,.39,25,48,75,48,78,79,21,79]],
 'royal-study':[18,17,83,55,[.49,.29,0,49,58,62,93,84,87,100,0,88]],
 'royal-bedroom':[23,19,78,62,[.66,.42,10,47,38,48,72,76,43,90,9,83]],
 'royal-bed':[7,4,93,61,[.62,.32,9,57,89,58,100,94,2,94]],
 'royal-bath':[21,15,73,56,[.61,.34,6,58,74,57,73,85,6,98]],
 connect:[26,14,78,56,[.48,.29,44,60,76,46,90,64,58,79],[.37,.23,47,85,83,65,100,67,100,100,51,100]],
 'connect-door':[22,7,66,73],
 'connect-bed':[42,17,81,54,[.5,.29,0,54,30,51,61,71,25,98,0,96]],
 'connect-bath':[16,11,71,53,[.51,.26,15,53,82,57,98,88,62,94,21,81]]
}
const sceneList=()=>[
 [
 ['deluxe','Bed & seating','تخت و نشیمن',63,29,56],
 ['deluxe-window','By the window','کنار پنجره',46,21,55],
 ['deluxe-desk','Writing desk','میز کار',42,82,52],
 ['deluxe-bath','Bathroom','حمام',51,62,56]],
 [
 ['junior','Open lounge','نشیمن',55,30,58],
 ['junior-bed','Bed & window','تخت و پنجره',55,30,53],
 ['junior-sofa','Sitting area','مبلمان',52,55,35]],
 [
 ['executive','Bedroom','اتاق خواب',58,72,52],
 ['executive-bedroom','Bedside','کنار تخت',47,75,45],
 ['executive-bed','Window view','سمت پنجره',45,80,51],
 ['executive-counter','Tea station','میز پذیرایی',37,67,50],
 ['executive-lounge','Living room','نشیمن',52,76,58],
 ['executive-living','Seating','مبلمان',54,67,59],
 ['executive-sofa','Sofa','کاناپه',50,33,53],
 ['executive-tv','Media wall','تلویزیون',48,56,50]],
 [
 ['royal','Dining room','غذاخوری',52,69,45],
 ['royal-salon','Salon','سالن',54,70,58],
 ['royal-lounge','Lounge','نشیمن',46,43,54],
 ['royal-table','Dining table','میز غذاخوری',50,26,55],
 ['royal-study','Workspace','میز کار',48,37,41],
 ['royal-bedroom','Bedroom','اتاق خواب',40,38,59],
 ['royal-bed','Bedside','کنار تخت',51,81,52],
 ['royal-bath','Bath & vanity','حمام و روشویی',54,25,51]],
 [
 ['connect','Twin room','اتاق توئین',65,32,52],
 ['connect-door','Connecting entry','ورودی دو اتاق',48,37,48],
 ['connect-bed','Double room','اتاق دبل',32,70,40],
 ['connect-bath','Bathroom','حمام',54,34,49]]
][current].map(([id,en,ir,focus,x,y])=>({id,label:t(en,ir),focus,target:[x,y],shape:PANELS[id]}))
const viewed=new Map()
function tourView(){
 const list=sceneList(),r=rooms[current]
 return `<div class="walk">
 <div class="lens" role="group" aria-label="${r.name}"><img class="source" src="./assets/${r.id}.webp" alt="${r.name}"><canvas aria-hidden="true" hidden></canvas></div>
 <button class="pinpoint" data-action="camera:next" hidden>${icon('next',17)}<span></span></button>
 <div class="tour-note" role="status"></div>
 <div class="walk-head"><div><div class="tour-tag">${t('Photo tour · Laleh Park','تور تصویری لاله پارک')}</div><select aria-label="${roomTitle()}" id="roomselect">${rooms.map((s,i)=>`<option value="${i}" ${current===i?'selected':''}>${s.name}</option>`).join('')}</select></div>
 <div>${btn('camera:hide',icon('expand',20),'round glass hideview',t('Hide controls','پنهان کردن کنترل‌ها'))}${closer()}</div></div>
 <div class="walk-tools">${[['plus','plus',t('Zoom in','بزرگ‌نمایی')],['minus','minus',t('Zoom out','کوچک‌نمایی')],['fit','photo',t('Show full photo','نمای کامل عکس')],['reset','reset',t('Recenter','بازگشت به مرکز')]].map(([a,k,n])=>btn('camera:'+a,icon(k,18),'round glass '+a,n)).join('')}</div>
 <div class="walk-end"><div class="walk-cap"><div class="focusname" aria-live="polite"><span class="view-count" dir="ltr"></span><strong class="view-name"></strong></div>
 <span class="help">${t('Drag to look around. Tap a point to move.','برای تغییر زاویه بکشید. برای جابه‌جایی، روی نقطه بزنید.')}</span>
 ${btn('reserve:'+current,t('Choose room','انتخاب اتاق')+arrow(),'pill light')}</div>
 <div class="walk-row" dir="ltr">${btn('camera:prev',icon('prev',18),'round glass',t('Previous view','نمای قبلی'))}<div class="film">${list.map((v,i)=>btn('spot:'+i,pic(v.id,'','eager'),'still',v.label)).join('')}</div>${btn('camera:next',icon('next',18),'round glass',t('Next view','نمای بعدی'))}</div></div></div>`
}
async function runTour(){
 const key=renderKey,box=$('.walk'),id=current
 try{
  const {createTour}=await import('./tour.js?v=photo3')
  if(key!==renderKey)return
  scene=createTour({host:box,views:sceneList(),translate:t,number:num,begin:viewed.get(id)||0,onView:i=>viewed.set(id,i)})
 }catch(e){
  if(key!==renderKey)return
  console.error(e)
  openPage('album:room',true)
 }
}


const stayName=()=>t('My stay','اقامت من')
const passes={LP1208:[1208,0],LP1301:[1301,3]}
let pass='',category='all',requested=null
try{const saved=sessionStorage.getItem('lp:sample');if(Object.hasOwn(passes,saved))pass=saved}catch{}
function savePass(code){
 pass=code;category='all';requested=null
 try{if(pass)sessionStorage.setItem('lp:sample',pass);else sessionStorage.removeItem('lp:sample')}catch{}
}
const serviceList=()=>{
 const daily=t('24 hours','شبانه‌روزی'),session=t('Ask for today’s sessions','استعلام سانس امروز'),appt=t('By appointment','با تعیین وقت'),second=t('Second floor','طبقه دوم'),well=t('Spa centre','مرکز اسپا')
 return [
 ['meal','dining','restaurant',t('Main restaurant','رستوران اصلی'),daily,second,t('Request a table for Iranian or international dishes.','برای صرف غذاهای ایرانی و بین‌المللی میز درخواست کنید.'),t('Request a table','درخواست میز')],
 ['delivery','dining','table',t('In-room dining','سرو غذا در اتاق'),daily,t('Room service','روم‌سرویس'),t('Browse the hotel menu and add your order to the request.','منوی هتل را ببینید و سفارش را در توضیحات بنویسید.'),t('Request room service','درخواست روم‌سرویس')],
 ['pool','spa','pool',t('Pool & sauna','استخر و سونا'),session,well,t('Ask about pool, sauna and jacuzzi sessions for your preferred day.','برای روز مورد نظرتان، برنامه استخر، سونا و جکوزی را از هتل بپرسید.'),t('Ask about sessions','استعلام سانس')],
 ['massage','spa','massage',t('Massage & hammam','ماساژ و حمام ترک'),appt,well,t('Choose a preferred time and ask about a treatment or Turkish bath.','زمان دلخواه و نوع ماساژ یا حمام ترک را مشخص کنید.'),t('Request an appointment','درخواست وقت')],
 ['gym','spa','gym',t('Fitness centre','سالن بدنسازی'),session,well,t('Check the gym schedule or request a session with a trainer.','برنامه امروز باشگاه را بپرسید یا برای تمرین با مربی وقت بگیرید.'),t('Check gym hours','استعلام زمان تمرین')],
 ['bar','dining','buffet',t('Vitamin bar','ویتامین بار'),t('Daily · 09:00 – 23:00','هر روز از ۹ تا ۲۳'),well,t('Fresh juices, smoothies and light meals at the spa.','آبمیوه، اسموتی و غذای سبک در مرکز اسپا.'),t('Ask about the menu','پرسش درباره منو')],
 ['taxi','help','hotel',t('Taxi & airport transfer','تاکسی و ترانسفر'),daily,t('Front desk','پذیرش'),t('Include the pickup point, destination and preferred departure time.','محل سوار شدن، مقصد و زمان حرکت را مشخص کنید.'),t('Request a ride','درخواست خودرو')],
 ['towel','help','deluxe-bath',t('Housekeeping','خانه‌داری'),t('On request','با هماهنگی پذیرش'),t('Your room','اتاق شما'),t('Request fresh towels, extra bedding or a room clean.','برای نظافت اتاق، حوله یا ملحفهٔ اضافه درخواست بدهید.'),t('Request assistance','درخواست خدمات')],
 ['wake','help','executive-bedroom',t('Wake-up call','تماس بیدارباش'),daily,t('Front desk','پذیرش'),t('Choose the local time for a wake-up call.','ساعت تماس را به وقت تبریز انتخاب کنید.'),t('Request a call','درخواست تماس')]
 ].map(([id,type,image,name,hours,where,info,cta])=>({id,type,image,name,hours,where,info,cta}))
}
function accessPage(){
 return `<div class="access"><div class="access-image">${pic('hotel','','eager')}${brand()}</div><div class="access-form">
 <h2>${stayName()}</h2><p>${t('Open your room’s guest services with the code from reception.','برای دسترسی به خدمات اتاق، کدی را که از پذیرش گرفته‌اید وارد کنید.')}</p>
 <form id="enter" autocomplete="off" novalidate><label>${t('Guest code','کد مهمان')}<input type="text" dir="ltr" id="code" placeholder="LP • • • •" maxlength="14" autocapitalize="characters" spellcheck="false" aria-describedby="access-error"></label><div role="alert" id="access-error"></div>
 <button class="pill dark" type="submit">${t('Open my stay','ورود به اقامت من')}${arrow()}</button></form>
 <div class="sample">${t('Demo only. Use this sample code.','نسخهٔ نمایشی است. از کد نمونه استفاده کنید.')}${btn('example','LP1208 '+icon('arrow',18),'example')}</div>
 </div></div>`
}
const localTime=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())
function stayHome(){
 const [room,i]=passes[pass],list=serviceList()
 const cats=[['all',t('All','همه')],['dining',t('Dining','غذا و نوشیدنی')],['spa',t('Spa','اسپا')],['help',t('Assistance','کمک و هماهنگی')]]
 return `<div class="dashboard"><div class="guest-card">${pic('hotel','','eager')}<div>${brand()}<span>${t('Demo guest','مهمان نمونه')}</span></div>
 <div><div><small>${rooms[i].name}</small><h2>${t('Room ','اتاق ')}${num(room)}</h2></div><div><small>${t('Tabriz','تبریز')}</small><time dir="ltr" id="clock">${num(localTime())}</time></div></div></div>
 <div class="reach">${link(phone,icon('call',18)+t('Call reception','تماس با پذیرش'),'pill dark')}${link(wa+encodeURIComponent(t('Hello Laleh Park Hotel. I have a question for reception.','سلام، برای پذیرش هتل لاله پارک سؤالی دارم.')),icon('message',19)+t('Message hotel','پیام به هتل'),'pill outline')}</div>
 <div class="service-head"><h2>${t('Guest services','خدمات مهمان')}</h2>${btn('logout',t('Sign out','خروج از حساب'),'textlink')}</div>
 <div class="cats">${cats.map(([key,label])=>btn('category:'+key,label,key===category?'chosen':'')).join('')}</div>
 <div class="service-list">${list.filter(s=>category==='all'||s.type===category).map(s=>btn('service:'+s.id,pic(s.image)+`<span><strong>${s.name}</strong><small>${s.hours}</small></span>`+icon(fa?'prev':'next',16),'service')).join('')}</div>
 <p class="fine">${t('Times are local to Tabriz. Reception confirms availability and any charges.','ساعت‌ها به وقت تبریز است. ظرفیت و هزینهٔ خدمات را پذیرش تأیید می‌کند.')}</p></div>`
}
function servicePage(){
 const s=serviceList().find(item=>item.id===requested)
 const dining=s.type==='dining'&&s.id!=='bar',spa=s.type==='spa'||s.id==='bar'
 return `<div class="service-detail">
 ${btn('return',icon(fa?'next':'prev',15)+t('All services','همه خدمات'),'return')}
 <div class="service-banner">${pic(s.image,s.name,'eager')}</div>
 <h2>${s.name}</h2><div class="service-meta">${s.where} · ${s.hours}</div>
 <p>${s.info}</p>
 ${dining?link('https://menu.hotellalehpark.com/',t('Open hotel menu','منوی هتل')+icon('external',16),'direct'):''}
 <form id="wish"><div class="dates"><label>${t('Preferred date','تاریخ پیشنهادی')}<input type="date" id="day" dir="ltr" required min="${inDate()}" value="${inDate()}" max="${addDay(inDate(),30)}"></label><label>${t('Time','ساعت')}${['wake','taxi'].includes(s.id)?'':t(' (optional)',' (اختیاری)')}<input dir="ltr" type="time" id="hour" ${['wake','taxi'].includes(s.id)?'required':''}></label></div>
 <label>${t('Details (optional)','توضیحات (اختیاری)')}<textarea maxlength="320" id="details" rows="2" placeholder="${t('Anything reception should know?','توضیحات برای پذیرش')}"></textarea></label>
 <div id="message-error" role="alert"></div><button type="submit" class="pill dark">${s.cta}${arrow()}</button></form>
 <div id="review" hidden><h3>${t('Review your request','مرور درخواست')}</h3><p id="draft"></p><a class="pill dark" id="whatsapp" target="_blank" rel="noopener noreferrer">${t('Open WhatsApp','باز کردن واتس‌اپ')}${icon('external',16)}</a>${btn('edit',t('Edit','ویرایش'),'textlink')}</div>
 <p class="fine">${t('The demo prepares a draft without the sample room number. Send only for a real inquiry. The hotel must confirm.','دمو فقط پیش‌نویس می‌سازد. شمارهٔ اتاق نمونه در پیام نیست. فقط برای درخواست واقعی ارسال کنید. تأیید با هتل است.')}</p>
 <div class="direct">${call()}${spa||dining?`<span>${spa?t('Spa · ext. 150 / 151','اسپا، داخلی ۱۵۰ یا ۱۵۱'):t('Sales · ext. 254 / 256','فروش، داخلی ۲۵۴ یا ۲۵۶')}</span>`:''}</div></div>`
}
function stayView(){
 return `<div class="guest-page"><div class="stay-top">${btn('staylang',icon('globe',18)+t('فارسی','EN'),'lang')}<strong>${stayName()}</strong>${closer()}</div><div class="guest-content">${!pass?accessPage():requested?servicePage():stayHome()}</div></div>`
}
function guestEvents(){
 if(!pass){
  $('#enter').onsubmit=e=>{
   e.preventDefault()
   const code=$('#code').value.toUpperCase().replace(/[\s-]/g,'').replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x))
   if(!Object.hasOwn(passes,code)){$('#access-error').textContent=t('Invalid demo code. Try LP1208.','کد نمونه معتبر نیست. LP1208 را امتحان کنید.');$('#code').focus();return}
   savePass(code);route()
  }
 }else if(requested){
  $('#wish').onsubmit=e=>{
   e.preventDefault()
   const day=$('#day').value,hour=$('#hour').value,details=$('#details').value.trim(),s=serviceList().find(v=>v.id===requested)
   const error=$('#message-error');error.textContent=''
   if(day<inDate()||day===inDate()&&hour&&hour<=localTime()){error.textContent=t('Choose a future time in Tabriz.','زمانی در آینده به وقت تبریز انتخاب کنید.');return}
   if(s.id==='bar'&&hour&&(hour<'09:00'||hour>='23:00')){error.textContent=t('Choose a time between 09:00 and 23:00.','ساعت باید بین ۹ تا ۲۳ باشد.');return}
   const draft=t(`Hello Laleh Park Hotel. Could you confirm availability and any charges for this request?\n${s.name} · ${day} ${hour||''}`,`سلام، برای «${s.name}» در تاریخ ${day}${hour?' ساعت '+hour:''} درخواست دارم. لطفاً امکان انجام و هزینه را تأیید کنید.`)+(details?'\n'+details:'')
   $('#draft').textContent=draft;$('#whatsapp').href=wa+encodeURIComponent(draft)
   $('#wish').hidden=true;$('#review').hidden=false;$('#whatsapp').focus()
  }
 }
}
setInterval(()=>{const time=$('#clock');if(time)time.textContent=num(localTime())},30000)

const closeMotion=()=>{modal.classList.add('closing');const key=++renderKey;setTimeout(()=>{if(key===renderKey){modal.close();panel.innerHTML='';document.body.classList.remove('locked');modal.className=''}},reduced.matches?0:280)}
function route(){
 const [page,arg]=location.hash.slice(1).split(':')
 scene?.dispose();scene=null;renderKey++
 mode=page
 if(page==='stay')requested=pass&&serviceList().some(s=>s.id===arg)?arg:null
 let html=''
 if(['room','tour'].includes(page))current=rooms[+arg]?+arg:0
 if(page==='room')html=roomView()
 else if(page==='tour')html=tourView()
 else if(page==='album')html=album(arg||'all')
 else if(page==='menu')html=menu()
 else if(page==='stay')html=stayView()
 else if(page==='install')html=install()
 else if(page==='reserve'){if(rooms[+arg])choice=+arg;html=book()}
 else {
  if(modal.open)closeMotion()
  if(routes.includes(page))document.getElementById(page).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
  return
 }
 const wasOpen=modal.open
 modal.className=page
 modal.setAttribute('aria-label',({stay:stayName(),room:rooms[current].name,tour:tour(),album:galleryLabel,menu:t('Menu','منو'),reserve:reserve(),install:t('Install','نصب')})[page])
 panel.innerHTML=html;panel.scrollTop=0;document.body.classList.add('locked')
 if(!wasOpen)modal.showModal()
 else if(!reduced.matches)panel.animate([{opacity:.42,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:285,easing:'ease-out'})
 if(page==='stay')guestEvents()
 if(page==='album'){setPhoto(0);swipe($('.photostage'),setPhoto)}
 if(page==='reserve'){
  $('#request').onsubmit=e=>e.preventDefault()
  $('#request').onchange=e=>{
   const a=$('#arrive').value,b=$('#depart')
   if(a){b.min=addDay(a);if(e.target.id==='arrive'&&b.value<=a)b.value=addDay(a)}
   summary()
  }
  summary()
 }
 if(page==='tour'){
  $('#roomselect').onchange=e=>openPage('tour:'+e.target.value,true)
  runTour()
 }
}
function openPage(id,replace=false){
 hideIntro()
 if(!replace)historyDepth++
 history[replace?'replaceState':'pushState']({depth:historyDepth},'',location.pathname+location.search+(id?'#'+id:''))
 route()
}
function close(){if(historyDepth>0)history.back();else openPage('',true)}
addEventListener('popstate',()=>{historyDepth=history.state?.depth||0;route()})
modal.addEventListener('cancel',e=>{e.preventDefault();close()})
modal.onclick=e=>{if(e.target===modal)close()}
document.addEventListener('keydown',e=>{
 if($('#intro')&&e.key==='Escape')hideIntro()
 if(e.target.matches('input,select,textarea'))return
 if(e.key.startsWith('Arrow')){
  if(mode==='tour'){e.preventDefault();scene?.action(e.key)}
  else if(['ArrowRight','ArrowLeft'].includes(e.key)){
   let n=e.key==='ArrowRight'?1:-1
   if(mode==='album')setPhoto(n);else if(!modal.open&&active==='home')chooseSlide(n)
  }
 }
})
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button)return
 const id=button.dataset.action,[a,arg]=id.split(':')
 if(a==='go'){
  if(arg==='reserve'||arg==='stay'){openPage(arg);return}
  if(arg==='rooms'&&filter==='saved'&&!liked.size){filter='all';render()}
  historyDepth=0;openPage(arg,true)
 }else if(a==='lang'){
  fa=!fa;write('language',t('en','fa'));render()
 }else if(a==='prev'||a==='next')(mode==='album'?setPhoto:chooseSlide)(a==='prev'?-1:1)
 else if(a==='close')close()
 else if(a==='gallery')openPage('album:all')
 else if(a==='filter'){filter=arg;$$('.filters button').forEach(b=>b.classList.toggle('selected',b===button));cards()}
 else if(a==='save'){
  const r=rooms[+arg];if(loved(r))liked.delete(r.id);else liked.add(r.id)
  write('saved',[...liked].join(','))
  if(filter==='saved')cards()
  else{button.classList.toggle('loved',loved(r));button.setAttribute('aria-label',loved(r)?t('Remove from saved','حذف از دلخواه'):t('Save room','ذخیره اتاق'))}
 }else if(a==='more'||a==='less'){guests=Math.min(12,Math.max(1,guests+(a==='more'?1:-1)));summary()}
 else if(a==='spot'&&scene)scene.move(+arg)
 else if(a==='stay')openPage('stay')
 else if(a==='example'){savePass('LP1208');route()}
 else if(a==='logout'){savePass('');openPage('stay',true)}
 else if(a==='staylang'){
  const temp=['code','day','hour','details'].map(key=>[key,$('#'+key)?.value])
  fa=!fa;write('language',t('en','fa'));render();route()
  for(const [key,v] of temp)if(v!==undefined&&$('#'+key))$('#'+key).value=v
 }
 else if(a==='category'){
  category=arg
  const y=panel.scrollTop
  $('.guest-content').innerHTML=stayHome()
  panel.scrollTop=y
 }
 else if(a==='service'){openPage('stay:'+arg)}
 else if(a==='return'){if(historyDepth>0)close();else openPage('stay',true)}
 else if(a==='edit'){$('#review').hidden=true;$('#wish').hidden=false;$('#details').focus()}
 else if(a==='camera')scene?.action(arg)
 else if(a==='native'){installPrompt?.prompt();installPrompt=null;button.remove()}
 else if(['album','tour','menu','install','room','reserve'].includes(a))openPage(id)
})
render()
history.replaceState({depth:0},'',location.href)
if(location.hash||reduced.matches||read('opened','')==='yes'&&performance.getEntriesByType('navigation')[0]?.type==='back_forward')$('#intro').remove()
else {$('#skip').setAttribute('aria-label',t('Skip introduction','رد کردن پویانمایی'));setTimeout(hideIntro,2390);write('opened','yes')}
route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
})();
