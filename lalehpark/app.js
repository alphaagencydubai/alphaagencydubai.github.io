(function app(){
'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const read=(k,f)=>{try{return localStorage.getItem('lp:'+k)??f}catch{return f}}
const write=(k,v)=>{try{localStorage.setItem('lp:'+k,v)}catch{}}
let fa=read('language','en')==='fa'
const t=(a,b)=>fa?b:a, num=n=>fa?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):String(n)
const glyphs={
home:'M3 10.1 12 3l9 7.1V20a1 1 0 0 1-1 1h-5v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6H4a1 1 0 0 1-1-1z',
bed:'M2 19v-5q0-2 2-2h16q2 0 2 2v5M2 17h20M4 12V6q0-1 1-1h14q1 0 1 1v6M6 12v-2q0-1 1-1h4q1 0 1 1v2m0-2q0-1 1-1h4q1 0 1 1v2',
food:'M4 3v5q0 3 3 3t3-3V3M7 3v18M19 21V3c-3 1-5 5-5 10h5',
spa:'M12 20C6 20 2 16 2 10c6 0 10 5 10 10ZM12 20c6 0 10-4 10-10-6 0-10 5-10 10ZM7.4 11C8 8 10 5 12 3c2 2 4 5 4.6 8',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2zM7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20m-10-10c6 5 6 15 0 20-6-5-6-15 0-20Z',
arrow:'M3 12h17m-6-6 6 6-6 6',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',back:'M21 12H4m6-6-6 6 6 6',
external:'M5 19 19 5M6 5h13v13',menu:'M3 9h18M3 15h18',
close:'M5 5l14 14m0-14L5 19',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10m-5-17 9 5',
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
['executive','Executive Suite','سوئیت اگسکیوتیو',62,'Separate lounge','نشیمن مجزا','The bedroom and lounge are separate, each with a TV and its own bathroom. A quiet choice for working between meetings.','اتاق خواب و نشیمن مجزا، هر کدام با تلویزیون و سرویس بهداشتی مستقل. انتخابی مناسب برای کار و استراحت بین جلسات.','executive-living executive-lounge executive-bed executive-counter'],
['royal','Royal Suite','سوئیت رویال',163,'13th floor','طبقه سیزدهم','On the 13th floor, mountain views frame a private bedroom, a dining area, a lounge and a dedicated workspace.','در طبقه سیزدهم با چشم‌انداز کوه‌های آذربایجان، اتاق خواب، نشیمن، فضای غذاخوری و میز کار اختصاصی در اختیار شماست.','royal-study royal-bedroom royal-bed'],
['connect','Connecting Rooms','اتاق‌های کانکت',0,'Double + twin','دبل و توئین','Two adjoining rooms for four guests. A double bed in one room and two single beds in the other give families space and privacy.','دو اتاق متصل برای چهار نفر، یکی با تخت دونفره و دیگری با دو تخت مجزا، مناسب خانواده‌هایی که فضای مستقل می‌خواهند.','connect-bed connect-door connect-bath']
].map(([id,en,ir,size,kind,kindFA,desc,descFA,photos])=>({id,get name(){return t(en,ir)},get detail(){return t(desc,descFA)},get meta(){return (size?`${num(size)} ${t('m²','متر مربع')}`:t('4 guests','۴ مهمان'))+'  ·  '+t(kind,kindFA)},photos:[id,...photos.split(' ')]}))
const hotelURL="https://www.hotellalehpark.com/",phone="tel:+984136600000",mapURL="https://www.google.com/maps/search/?api=1&query=Laleh+Park+Hotel+Tabriz+Iran",wa="https://wa.me/989906107389?text="
const reserve=()=>t('Plan your stay','برنامه اقامت'),tour=()=>t('3D room tour','بازدید سه‌بعدی'),gallery=()=>t('Gallery','گالری'),roomTitle=()=>t('Rooms & suites','اتاق‌ها و سوئیت‌ها')
const views=()=>[['home','home',t('Home','خانه')],['rooms','bed',t('Rooms','اتاق‌ها')],['dining','food',t('Dining','رستوران')],['wellness','spa',t('Wellness','اسپا')],['reserve','calendar',t('Reserve','رزرو')]]
const prev=()=>btn('prev',icon('prev',19),'round glass',t('Previous photo','تصویر قبلی')),next=()=>btn('next',icon('next',19),'round glass',t('Next photo','تصویر بعدی'))
const heroPics=['deluxe','hotel','lobby','royal','spa']
let slide=0,active='home',current=0,filter='all',photo=0,collection=[],galleryLabel='',mode='',scene,historyDepth=0,renderKey=0
const root=$('#root'),dock=$('.dock'),modal=$('#modal'),panel=$('#panel')
const liked=new Set(read('saved','').split(',').filter(Boolean))
const loved=r=>liked.has(r.id)
const txtSaved=()=>t('Saved rooms','اتاق‌های دلخواه')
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
 document.documentElement.lang=t('en','fa');document.documentElement.dir=t('ltr','rtl')
 dock.innerHTML=views().map(([a,i,l])=>btn('go:'+a,icon(i,23)+l,a===active?'on':'')).join('')
 root.innerHTML=`<section id="home">
 <div id="slides"><img class="current" data-pic="${heroPics[slide]}" alt="" fetchpriority="high" src="./assets/${heroPics[slide]}.webp"></div>
 <header>${btn('go:home',brand())}<div>${btn('lang',icon('globe',18)+t('فارسی','EN'),'lang',t('فارسی','English'))}${btn('reserve',t('Book a stay','رزرو اقامت')+icon('external',16),'pill light topbook')}${btn('menu',icon('menu',24),'round glass',t('Menu','منو'))}</div></header>
 <div class="hero-copy"><div class="place"><span aria-label="${t('Five stars','پنج ستاره')}">${'<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 1 15 9 23 9.5 16.8 15 19 23 12 18.5 5 23 7.2 15 1 9.5 9 9Z"/></svg>'.repeat(5)}</span><i></i>${t('Tabriz, Iran','تبریز، ایران')}</div>
 <h1>${t('Laleh Park<br><em>Hotel</em>','هتل<br><em>لاله پارک</em>')}</h1>
 <div class="actions">${btn('go:rooms',t('Explore rooms','مشاهده اتاق‌ها')+arrow(),'pill light')}${btn('tour:0',icon('cube')+tour(),'pill glass')}</div></div>
 <div class="herofoot"><div class="switcher" dir="ltr">${prev()}${next()}<span id="counter"></span></div>${btn('gallery',icon('grid',17)+gallery(),'pill glass gallery')}</div>
 </section>
 <div class="paper">
 <section id="rooms"><div class="secthead"><div><span class="kicker">${t('Stay at Laleh Park','اقامت در لاله پارک')}</span><h2>${roomTitle()}</h2></div>
 <div class="filters">${[['all',t('All','همه')],['suites',t('Suites','سوئیت‌ها')],['family',t('Family','خانوادگی')],['saved',icon('heart',17)+t('Saved','دلخواه')]].map(([f,l])=>btn('filter:'+f,l,f===filter?'selected':'')).join('')}</div></div>
 <div id="cards"></div></section>
 ${facility('dining','restaurant',t('Dining','رستوران و کافه'),t('At the table','دور میز'),t('Start with the breakfast buffet. Return for Iranian and international dishes in the main restaurant, or have coffee in the lobby or on the terrace.','صبح را با صبحانه بوفه آغاز کنید. برای ناهار و شام از میان غذاهای ایرانی و بین‌المللی انتخاب کنید و برای قهوه به لابی یا تراس بروید.'),link('https://menu.hotellalehpark.com/',t('View the menu','مشاهده منو')+icon('external',17),'pill dark')+btn('album:dining',gallery(),'textlink'))}
 ${facility('wellness','spa',t('Wellness','تندرستی'),t('Pool & spa','استخر و اسپا'),t('Swim indoors or fit a workout into your day. The fitness centre is included with your stay. Contact the hotel for pool sessions and spa appointments.','شنا در استخر سرپوشیده یا ورزش در باشگاه هتل را در برنامه روزانه خود بگذارید. استفاده از باشگاه همراه اقامت رایگان است. برای سانس استخر و رزرو اسپا با هتل تماس بگیرید.'),link(wa+encodeURIComponent(t('Hello, could you share the pool schedule and spa services at Laleh Park Hotel?','سلام، لطفاً برنامه سانس‌های استخر و خدمات اسپا هتل لاله پارک را می‌فرمایید؟')),t('Ask about sessions','استعلام سانس‌ها')+icon('external',17),'pill dark')+call())}
 ${facility('events','wedding',t('Meetings & celebrations','جلسات و مراسم'),t('Gather in Tabriz','میزبان مهمانان شما'),t('Choose from seven conference rooms and a 1,053 m² pillar-free ballroom. Share your date and guest count for a proposal.','هفت سالن کنفرانس و تالار بدون ستون به مساحت ۱٬۰۵۳ متر مربع برای همایش و جشن شما. تاریخ و تعداد مهمان‌ها را برای دریافت پیشنهاد اعلام کنید.'),link(wa+encodeURIComponent(t('Hello, I would like to plan an event at Laleh Park Hotel. Date and guest count: ','سلام، برای برگزاری مراسم در هتل لاله پارک راهنمایی می‌خواستم. تاریخ و تعداد مهمان‌ها: ')),t('Plan an event','درخواست مراسم')+icon('external',17),'pill dark')+btn('album:events',gallery(),'textlink'))}
 </div>
 <footer id="contact"><div>${brand()}<p>${t('Shahid Fahmideh Square, Pasdaran Expressway<br>Next to Laleh Park Mall, Tabriz, Iran','تبریز، اتوبان پاسداران، میدان شهید فهمیده<br>جنب مرکز خرید لاله پارک')}</p>${link(mapURL,icon('pin',17)+t('Directions','مسیریابی'),'pill glass')}</div>
 <div>${link(phone,'<bdi>+98 41 3660 0000</bdi>')}${link('mailto:info@hotellalehpark.com','info@hotellalehpark.com')}${link('https://instagram.com/lalehparkhotelofficial','Instagram ↗')}${btn('install',t('Add to Home Screen','افزودن به صفحه اصلی'))}</div>
 <aside><span>${t('Independent concept demo · Photography by Laleh Park Hotel','نسخه نمایشی مستقل · عکس‌ها از هتل لاله پارک')}</span>${link('https://alphaa.agency/','<span dir="ltr" class="signed">DESIGNED BY <img src="./assets/alpha.png" alt="Alpha Agency"></span>')}</aside></footer>`
 chooseSlide(0);cards();swipe($('#home'),dir=>chooseSlide(dir))
}
function cards(){
 const visible=rooms.filter((r,i)=>filter==='all'||filter==='saved'&&loved(r)||filter==='family'&&i===4||filter==='suites'&&[1,2,3].includes(i))
 $('#cards').innerHTML=visible.map(r=>{const i=rooms.indexOf(r);return `<article class="card"><button class="cardimg" data-action="room:${i}">${pic(r.id,r.name)}</button>${btn('save:'+i,icon('heart',20),'round glass save '+(loved(r)?'loved':''),loved(r)?t('Remove from saved','حذف از دلخواه'):t('Save room','ذخیره اتاق'))}<div><h3>${btn('room:'+i,r.name)}</h3><span>${r.meta}</span></div>${btn('tour:'+i,icon('cube',18)+tour(),'tourlink')}${btn('room:'+i,t('Details','جزئیات')+arrow(),'detail')}</article>`}).join('')||`<p>${t('Tap the heart on a room to save it here.','با لمس قلب روی هر اتاق، آن را اینجا ذخیره کنید.')} ${btn('filter:all',roomTitle(),'textlink')}</p>`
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
function hideIntro(){const intro=$('#intro');if(!intro)return;intro.classList.add('leave');setTimeout(()=>intro.remove(),800)}
$('#skip').onclick=hideIntro
const routes=['rooms','dining','wellness','contact','events','home']
const closer=()=>btn('close',icon('close',21),'round glass x',t('Close','بستن'))
const panelHead=(title,tag='')=>`${closer()}<div class="phead"><span class="kicker">${tag}</span><h2>${title}</h2></div>`
const website=()=>link(hotelURL+t('en','fa'),t('Hotel website','وب‌سایت هتل')+' ↗')
function menu(){
 return `${panelHead(t('Explore the hotel','راهنمای هتل'),'Laleh Park')}<div class="menulist">${[...views().slice(1),['events','',t('Events','مراسم')],['contact','',t('Contact & directions','تماس و مسیریابی')]].map(([a,,l])=>btn('go:'+a,l+arrow())).join('')}${btn('install',t('Add to Home Screen','افزودن به صفحه اصلی')+icon('share',18))}${website()}</div>`
}
function roomView(){
 const r=rooms[current]
 return `${closer()}<div class="room-photo">${btn('album:room',pic(r.id,r.name,'eager')+'<span class="pill glass">'+icon('photo',18)+num(r.photos.length)+'</span>')}</div>
 <article><span class="kicker">${r.meta}</span><h2>${r.name}</h2><p>${r.detail}</p><div class="perks">${icon('food',18)}${t('Breakfast','صبحانه')}${icon('wifi',18)}${t('Free Wi-Fi','وای‌فای رایگان')}${icon('spa',18)}${t('Fitness centre','باشگاه')}</div><div class="actions">${btn('reserve:'+current,t('Request stay','درخواست رزرو')+arrow(),'pill dark')}${btn('tour:'+current,icon('cube',19)+tour(),'pill outline')}</div></article>`
}
function album(id){
 const all=id==='all'
 galleryLabel=all?gallery():id==='dining'?t('Dining','رستوران'):id==='events'?t('Events','مراسم'):rooms[current].name
 collection=all?[...new Set([...heroPics,...rooms.flatMap(r=>r.photos),'restaurant','table','buffet','wedding','conference'])]:id==='dining'?['restaurant','buffet','table','lobby']:id==='events'?['wedding','conference']:rooms[current].photos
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
function tourView(){
 return `<div class="stage">${pic(rooms[current].id,'','eager')}<div class="waiting">${t('Preparing the room…','آماده‌سازی اتاق…')}</div></div>
 <div class="tourtop"><div><span class="kicker">${t('Illustrative 3D tour','بازسازی سه‌بعدی تقریبی')}</span><label><select aria-label="${roomTitle()}" id="roomselect">${rooms.map((r,i)=>`<option value="${i}" ${current===i?'selected':''}>${r.name}</option>`).join('')}</select></label></div>${closer()}</div>
 <div class="tools">${[['sun','light',t('Change lighting','تغییر نور')],['plus','zoomIn',t('Zoom in','بزرگ‌نمایی')],['minus','zoomOut',t('Zoom out','کوچک‌نمایی')],['reset','reset',t('Reset view','بازگشت به نمای اول')]].map(([i,k,l])=>btn('camera:'+k,icon(i,20),'round glass',l)).join('')}</div>
 <div class="tourbottom">
 <div class="hint">${t('Drag to look around · Use arrows to turn','برای چرخش، تصویر را بکشید یا از کلیدهای جهت استفاده کنید')}</div>
 <div class="points glass">${[t('Bed','تخت'),current===4?t('Twin beds','دو تخت'):t('Lounge','نشیمن'),t('Desk','میز کار')].map((p,i)=>btn('spot:'+i,p,i===0?'on':'')).join('')}</div>
 <div class="actions">${btn('album:room',icon('photo',18)+t('Hotel photos','عکس‌های هتل'),'pill glass')}${btn('reserve:'+current,t('Reserve','رزرو')+arrow(),'pill light')}</div></div>`
}
async function runTour(){
 const key=renderKey,box=$('.stage')
 function fail(){
  if(key!==renderKey)return
  box.classList.add('unavailable')
  $('.waiting').textContent=t('3D is unavailable here. Browse the original room photos below.','نمای سه‌بعدی در دسترس نیست. از دکمه پایین عکس‌های اتاق را ببینید.')
  $$('.points,.tools,.hint').forEach(el=>el.hidden=true)
 }
 try{
  const {createTour}=await import('./tour.js')
  if(key!==renderKey)return
  scene=createTour(box,current,rooms[current].name,fail)
  box.classList.add('ready')
  box.onpointerdown=()=>$('.hint')?.classList.add('gone')
 }catch(e){console.error(e);fail()}
}
const closeMotion=()=>{modal.classList.add('closing');const key=++renderKey;setTimeout(()=>{if(key===renderKey){modal.close();panel.innerHTML='';document.body.classList.remove('locked');modal.className=''}},reduced.matches?0:280)}
function route(){
 const [page,arg]=location.hash.slice(1).split(':')
 scene?.dispose();scene=null;renderKey++
 mode=page
 let html=''
 if(['room','tour'].includes(page))current=rooms[+arg]?+arg:0
 if(page==='room')html=roomView()
 else if(page==='tour')html=tourView()
 else if(page==='album')html=album(arg||'all')
 else if(page==='menu')html=menu()
 else if(page==='install')html=install()
 else if(page==='reserve'){if(rooms[+arg])choice=+arg;html=book()}
 else {
  if(modal.open)closeMotion()
  if(routes.includes(page))document.getElementById(page).scrollIntoView({behavior:reduced.matches?'instant':'smooth'})
  return
 }
 const wasOpen=modal.open
 modal.className=page
 modal.setAttribute('aria-label',({room:rooms[current].name,tour:tour(),album:galleryLabel,menu:t('Menu','منو'),reserve:reserve(),install:t('Install','نصب')})[page])
 panel.innerHTML=html;panel.scrollTop=0;document.body.classList.add('locked')
 if(!wasOpen)modal.showModal()
 else if(!reduced.matches)panel.animate([{opacity:.42,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:285,easing:'ease-out'})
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
  if(arg==='reserve'){openPage('reserve');return}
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
 else if(a==='spot'&&scene){scene.move(+arg);$$('.points button').forEach(b=>b.classList.toggle('on',b===button))}
 else if(a==='camera')scene?.action(arg)
 else if(a==='native'){installPrompt?.prompt();installPrompt=null;button.remove()}
 else if(['album','tour','menu','install','room','reserve'].includes(a))openPage(id)
})
render()
history.replaceState({depth:0},'',location.href)
if(location.hash||reduced.matches||read('opened','')==='yes'&&performance.getEntriesByType('navigation')[0]?.type==='back_forward')$('#intro').remove()
else {$('#skip').firstChild.textContent=t('Skip ','رد کردن ');setTimeout(hideIntro,2650);write('opened','yes')}
route()
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
})();
