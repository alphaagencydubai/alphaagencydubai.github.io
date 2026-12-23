'use strict'
const cars=[
 ['xc60','Volvo XC60','ولوو XC60','سوئد',471,'خانوادگی و شهری','اگر ارتفاع دید شاسی‌بلند را دوست دارید ولی بیشتر در شهر رانندگی می‌کنید، این مدل حدود ۲۴ سانتی‌متر از XC90 کوتاه‌تر است.','دوربین ۳۶۰ درجه و نوع سیستم انتقال قدرت'],
 ['e300','Mercedes-Benz E300','مرسدس بنز E300','آلمان',492,'سفرهای جاده‌ای','برای سفرهای طولانی و رفت‌وآمد کاری، فضای ردیف عقب و تنظیمات صندلی را در بازدید بررسی کنید. امکانات دو دستگاه هم‌سال هم می‌تواند متفاوت باشد.','نوع تعلیق و سابقه سرویس گیربکس'],
 ['corolla','Toyota Corolla','تویوتا کرولا','ژاپن',463,'رفت‌وآمد روزانه','کوتاه‌ترین سدان این مجموعه است. اگر بیشتر مسیرهای شهری را طی می‌کنید، ابعاد کرولا را با جای پارک خانه مقایسه کنید.','نوع پیشرانه، مصرف سوخت و تیپ خودرو'],
 ['s90','Volvo S90','ولوو S90','سوئد',497,'رفت‌وآمد کاری','اگر سرنشینان عقب در سفرهای طولانی همراهتان هستند، فضای پای ردیف دوم را بررسی کنید. برای پارکینگ کوچک، مقایسه طول خودرو با E300 مفید است.','نسخه بدنه، فاصله محورها و امکانات ردیف عقب'],
 ['jetta','Volkswagen Jetta','فولکس‌واگن جتا','آلمان',474,'شهر و جاده','برای رفت‌وآمد روزانه و سفرهای آخر هفته، ابعاد جتا بین کرولا و سدان‌های بزرگ‌تر این مجموعه قرار می‌گیرد.','نوع گیربکس، کارکرد و سابقه سرویس'],
 ['xc90','Volvo XC90','ولوو XC90','سوئد',495,'خانواده‌های پرجمعیت','برای سفرهای خانوادگی، فضای ردیف سوم و حجم صندوق با صندلی‌های باز را از نزدیک ببینید. نسخه هفت‌نفره را با XC60 پنج‌نفره مقایسه کنید.','تعداد صندلی‌ها و فضای صندوق با ردیف سوم باز']
].map(([id,name,fa,country,cm,use,text,ask],i)=>({id,name,fa,country,cm,use,text,ask,i,group:i===0||i===5?'شاسی‌بلند':'سدان',seats:i===5?'۷':'۵'}))
const branches=[
 ['جلفا، شعبه اول','منطقه آزاد ارس، جلفا، خیابان ولیعصر (ساتی)','09145039000'],
 ['جلفا، مجتمع پیام','منطقه آزاد ارس، نرسیده به شهر جلفا، مجتمع پیام','09379809000'],
 ['جلفا، مجتمع ریورساید','منطقه آزاد ارس، جلفا، مجتمع ریورساید',''],
 ['تبریز، هتل مرمر','تبریز، روبه‌روی قنادی کریمی، هتل مرمر','09145979000'],
 ['انزلی','برای دریافت نشانی و هماهنگی بازدید با فروش مرکزی تماس بگیرید.','']
]
const nav=[['index','home','خانه'],['cars','car','خودروها'],['compare','compare','مقایسه'],['saved','heart','علاقه‌مندی‌ها'],['studio','pin','شعب ما']]
const titles=Object.fromEntries([...nav.map(([key,,label])=>[key,label]),...cars.map(c=>[c.id,c.fa]),['sedan','سدان'],['suv','شاسی‌بلند'],['review','مشاوره خرید'],['history','پیش‌نویس مشاوره']])
const paths={
 home:'M3 10.4 12 3l9 7.4v9a1.6 1.6 0 0 1-1.6 1.6H15v-7H9v7H4.6A1.6 1.6 0 0 1 3 19.4Z',
 car:'m3.3 10 2.2-5A2 2 0 0 1 7.3 4h9.4a2 2 0 0 1 1.8 1l2.2 5M3 10h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1ZM5.5 14h2m9 0h2M4 18v2m16-2v2',
 heart:'M20.6 5.3c-2.2-2.2-5.8-2.1-8 .1L12 6l-.6-.6c-2.2-2.2-5.8-2.3-8-.1s-2.1 5.8.1 8L12 21l8.5-7.7c2.2-2.2 2.3-5.8.1-8Z',
 compare:'M3 7h17m-4.5-4 4.7 4.1-4.7 4.1M21 17H4m4.5 4-4.7-4.1 4.7-4.1',
 pin:'M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 phone:'M5.2 3h3l2.1 5.2-2.4 2.4a14.8 14.8 0 0 0 5.5 5.5l2.4-2.4 5.2 2.1v3A2.2 2.2 0 0 1 18.6 21C10.7 20.7 3.3 13.3 3 5.4A2.2 2.2 0 0 1 5.2 3Z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.1 5.4L21 21',
 right:'m9 5 7 7-7 7',left:'m15 5-7 7 7 7',arrow:'M21 12H3m7-7-7 7 7 7',close:'m6 6 12 12M6 18 18 6',
 share:'M5 9H3v12h18V9h-2M12 15V2m-5 5 5-5 5 5',
 send:'M21 11.5a9 9 0 0 1-9 9 11 11 0 0 1-4.2-.9L3 21l1.5-4.5a9.1 9.1 0 1 1 16.5-5ZM8 11h.2m3.6 0h.2m3.6 0h.2',
 ig:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5Zm8.2 9a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 1 1 8.4 0ZM17.6 6.5h.2',
 ruler:'M2 7h20v10H2zM6 7v5m4-5v3m4-3v5m4-5v3'
}
Object.assign(paths,{
 pano:'M6 6C3.5 6.6 2 7.6 2 9v6c0 2.2 4.5 4 10 4s10-1.8 10-4V9c0-1.4-1.5-2.4-4-3M2 9c0 2.2 4.5 4 10 4s10-1.8 10-4M9 5h6m-2.5-2.5L15 5l-2.5 2.5',
 zoomIn:'M5 12h14M12 5v14', zoomOut:'M5 12h14',
 reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
 wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 11h6l2.8 3.2V22m2.4 0v-7.8L16 11h6M12 11h.1',
 camera:'M8 6l1.5-2h5L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0'
})
const cabins={
 "xc90": {
  "paint": "نقره‌ای",
  "trim": "B5 Plus Bright Theme",
  "year": 2024,
  "stock": 29134993,
  "frames": [
   [
    "open",
    "راننده",
    true,
    9,
    -29
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p15",
    "نمایشگر"
   ],
   [
    "p18",
    "کنسول"
   ],
   [
    "p21",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p22",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 },
 "xc60": {
  "paint": "آبی تیره",
  "trim": "T6 Inscription",
  "year": 2021,
  "stock": 29289621,
  "frames": [
   [
    "open",
    "راننده",
    true,
    10,
    -24
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p15",
    "نمایشگر"
   ],
   [
    "p19",
    "کنسول"
   ],
   [
    "p22",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p23",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 },
 "e300": {
  "paint": "خاکستری",
  "trim": "E 300",
  "year": 2019,
  "stock": 70346222,
  "frames": [
   [
    "open",
    "راننده",
    true,
    10,
    -24
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p15",
    "نمایشگر"
   ],
   [
    "p18",
    "کنسول"
   ],
   [
    "p21",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p22",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 },
 "s90": {
  "paint": "خاکستری تیره",
  "trim": "B6 Ultimate",
  "year": 2023,
  "stock": 28514532,
  "frames": [
   [
    "open",
    "راننده",
    true,
    9,
    -22
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p16",
    "نمایشگر"
   ],
   [
    "p18",
    "کنسول"
   ],
   [
    "p21",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p22",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 },
 "corolla": {
  "paint": "سفید",
  "trim": "LE",
  "year": 2023,
  "stock": 29169040,
  "frames": [
   [
    "open",
    "راننده",
    true,
    8,
    -26
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p16",
    "نمایشگر"
   ],
   [
    "p18",
    "کنسول"
   ],
   [
    "p20",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p21",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 },
 "jetta": {
  "paint": "قرمز",
  "trim": "SE",
  "year": 2024,
  "stock": 29374594,
  "frames": [
   [
    "open",
    "راننده",
    true,
    6,
    -28
   ],
   [
    "rear",
    "ردیف عقب",
    true,
    0,
    -11
   ],
   [
    "p10",
    "داشبورد"
   ],
   [
    "p11",
    "فرمان"
   ],
   [
    "p12",
    "صندلی جلو"
   ],
   [
    "p15",
    "نمایشگر"
   ],
   [
    "p17",
    "کنسول"
   ],
   [
    "p20",
    "صندلی عقب"
   ],
   [
    "p13",
    "پنل در"
   ],
   [
    "p21",
    "صندوق"
   ],
   [
    "p1",
    "نمای جلو"
   ],
   [
    "p2",
    "نمای پشت"
   ]
  ]
 }
}
const I=(k,w=21)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const fa=n=>String(n).replace(/\d/g,k=>'۰۱۲۳۴۵۶۷۸۹'[+k])
const esc=s=>String(s).replace(/[<>&"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[k])
const by=id=>cars.find(c=>c.id===id)
const phone=j=>'+98'+(branches[j][2]||branches[0][2]).slice(1)
const logo='<img class="brand" src="logo.svg" width="160" height="50" alt="Lachin Khodro Aras">'
const alpha=`<span class="alpha" dir="ltr"><img width="39" height="30" src="alpha.png" alt=""><span><small>POWERED BY</small>Alpha Agency</span></span>`
const boot=`<div id="boot" aria-hidden="true"><div class="mark">${logo}<div class="streak"></div></div>${alpha}</div>`
function header(id){
 const active=by(id)||['suv','sedan'].includes(id)?'cars':id==='history'?'saved':id
 return `<header><div class="wrap head"><a class="brandlink" href="./" aria-label="لاچین خودرو، خانه">${logo}</a><nav class="dock frost" aria-label="ناوبری اصلی">${nav.map(([key,icon,label])=>`<a href="${key==='index'?'./':key+'.html'}"${active===key?' aria-current="page"':''}>${I(icon,22)}<span>${label}</span></a>`).join('')}</nav><div class="tools"><button class="round frost" data-act="search" aria-label="جستجوی خودرو">${I('search')}</button><button class="pill frost contact" data-act="call" aria-label="تماس با فروش">${I('phone',19)}<span>تماس با ما</span></button></div></div></header>`
}
const footer=`<footer><div class="wrap"><div class="foot-top"><div><a href="./">${logo}</a><p>واردات مستقیم خودروهای خارجی با پلاک منطقه آزاد</p></div><div class="foot-links"><a href="studio.html">شعب و تماس</a><a href="review.html">مشاوره خرید</a><button data-act="install">${I('share',17)} نصب برنامه</button><a aria-label="اینستاگرام لاچین خودرو" href="https://www.instagram.com/lachinkhodro.co/" target="_blank" rel="noopener noreferrer">${I('ig',23)}</a></div></div><div class="foot-bottom"><span>نسخه نمایشی لاچین خودرو ارس</span><a href="https://alphaa.agency/" target="_blank" rel="noopener noreferrer">${alpha}</a></div></div></footer>`
const state={saved:[],pair:['xc90','xc60'],garage:520,slide:0,draft:null,q:'',ios:false}
const fav=c=>`<button class="round like frost" data-act="like" data-id="${c.id}" aria-pressed="${state.saved.includes(c.id)}" aria-label="علاقه‌مندی، ${c.fa}">${I('heart')}</button>`
const shot=c=>`<div class="pic pic${c.i}" role="img" aria-label="تصویر نمایشی ${c.fa}"></div>`
const featured=[cars[5],cars[1],cars[0]]
function hero(){
 const i=state.slide,c=featured[i]
 return `<section class="hero" aria-label="منتخب لاچین" aria-roledescription="اسلاید"><div class="scene scene${i}">${i?shot(c):'<img fetchpriority="high" src="hero.webp" alt="نمای ولوو XC90 در کوهستان">'}</div>
 <div class="wrap pitch" aria-live="polite"><div class="headline"><div class="eyebrow">منتخب لاچین خودرو</div>
 <h1 class="latin" dir="ltr">${i===1?'Benz E300':c.name}</h1>
 <p class="meta"><span>${c.group}</span><b></b><span>${c.seats} نفره</span><b></b><span>پلاک منطقه آزاد</span></p>
 <div class="actions"><a href="${c.id}.html" class="pill light">جزئیات خودرو ${I('arrow',18)}</a>${cabinButton(c,'داخل خودرو')}${fav(c)}</div></div></div>
 <div class="wrap hero-bar"><div class="stepper" dir="ltr"><button data-act="prev" class="frost round" aria-label="خودروی قبلی">${I('left')}</button><button data-act="next" class="frost round" aria-label="خودروی بعدی">${I('right')}</button></div>
 <div class="dots" dir="ltr"><span>0${i+1}</span>${featured.map((f,n)=>`<button data-act="slide" data-id="${n}" aria-label="${f.name}" aria-pressed="${i===n}"></button>`).join('')}<span>03</span></div></div></section>`
}
const grid=list=>list.map(c=>`<article class="card"><a href="${c.id}.html"><div class="cover">${shot(c)}<span class="cabin-tag">${I('pano',17)} <bdi dir="ltr">360°</bdi></span></div><div class="caption"><div><h3>${c.fa}</h3><span>${c.group} <b>·</b> ${c.seats} نفره <b>·</b> ${c.country}</span></div><span class="round goto">${I('arrow',20)}</span></div></a>${fav(c)}</article>`).join('')
const notice='<p class="fineprint">تصاویر و مشخصات برای معرفی مدل‌ها هستند. قیمت، تیپ و موجودی روز را از شعبه بپرسید.</p>'
const allLink=`<a href="cars.html" class="more">مشاهده همه ${I('arrow',19)}</a>`
const back=(where='index',label='خانه')=>`<a class="back" href="${where==='index'?'./':where+'.html'}">${I('right',16)} ${label}</a>`
const searchField=q=>`<label class="search">${I('search')}<input type="search" maxlength="64" value="${esc(q)}" placeholder="نام خودرو یا برند" aria-label="نام خودرو یا برند" autocomplete="off"></label>`
const empty=`<div class="empty">${I('search',30)}<h3>خودرویی پیدا نشد</h3><a href="review.html" class="more">پرس‌وجو از فروش ${I('arrow')}</a></div>`
const home=()=>hero()+`<section class="wrap shelf"><div class="shelf-head"><h2>ویترین خودروها</h2>${allLink}</div>
 <div class="grid">${grid(cars.slice(0,3))}</div>${notice}
 <div class="guides"><div><h2>کدام خودرو مناسب شماست؟</h2><p>ابعاد دو مدل را با هم و با طول پارکینگتان مقایسه کنید.</p><a class="more" href="compare.html">مقایسه خودروها ${I('arrow',19)}</a></div>
 <div><h2>از نزدیک ببینید</h2><p>برای بازدید در جلفا، تبریز یا انزلی با تیم فروش هماهنگ کنید.</p><a class="more" href="studio.html">مشاهده شعب ${I('arrow',19)}</a></div></div></section>`
function filter(id,q){
 const clean=str=>str.toLowerCase().replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/[\s‌-]/g,'')
 return cars.filter(c=>(id==='cars'||c.group===titles[id])&&clean(c.fa+c.name+c.country+c.group).includes(clean(q)))
}
function props(c){return [['نوع بدنه',c.group],['ظرفیت نمونه',c.seats+' نفر'],['طول تقریبی',fa(c.cm)+' سانتی‌متر'],['کشور برند',c.country],['پیشنهاد برای',c.use]]}
const cabinButton=(c,title='نمای داخل خودرو')=>`<button class="enter-cabin" data-act="cabin" data-id="${c.id}" aria-label="${title} ${c.fa}">${I('pano',22)}<span>${title}</span><bdi dir="ltr">360°</bdi></button>`
function media(c){
 const f=cabins[c.id]
 return `<div class="portfolio">
 <div class="vehicle"><button data-act="cabin" data-id="${c.id}" class="gateway" aria-label="ورود به کابین ${c.fa}">${shot(c)}</button>${fav(c)}<button class="round frost share" data-act="share" aria-label="اشتراک‌گذاری">${I('share',19)}</button>${cabinButton(c)}</div>
 <div class="previews" aria-label="گالری تصاویر واقعی">
 ${[0,1,2,5,f.frames.length-2].map((j,i)=>{const [file,label]=f.frames[j]
 return `<button data-act="cabin" data-id="${c.id}" data-index="${j}" aria-label="${label} ${c.fa}"><img width="125" height="86" src="cabin/${c.id}/${file}-t.webp" alt="${label}">${i<2?'<bdi dir="ltr">360°</bdi>':i===4?'<span>'+fa(f.frames.length-4)+'+</span>':''}</button>`}).join('')}
 </div></div>`
}
function detail(c){
 return `${back('cars','خودروها')}<div class="detail">${media(c)}<div class="summary">
 <div class="kicker" dir="ltr">${c.name}</div><h1>${c.fa}</h1><div class="tour-year"><span>نمونهٔ تصویری</span><bdi dir="ltr">${cabins[c.id].year} · ${cabins[c.id].trim}</bdi><span>${cabins[c.id].paint}</span></div><p>${c.text}</p>
 <dl>${props(c).slice(0,4).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <div class="actions"><a class="pill primary" href="review.html?car=${c.id}">${I('send',20)} استعلام قیمت و موجودی</a><a class="pill border" href="compare.html?car=${c.id}">${I('compare',19)} مقایسه</a></div>
 <p class="tip"><strong>هنگام بازدید بپرسید</strong> ${c.ask}</p></div></div><p class="fineprint gallery-credit">تصویر اصلی برای معرفی مدل است. عکس‌های گالری و تور ۳۶۰ درجه مربوط به یک خودروی نمونه از <a href="https://www.carmax.com/car/${cabins[c.id].stock}" target="_blank" rel="noopener noreferrer" dir="ltr">CarMax ↗</a> هستند. رنگ دقیق، تودوزی و امکانات خودروی موجود را با شعبه بررسی کنید.</p>
 <div class="shelf-head"><h2>مدل‌های دیگر</h2>${allLink}</div><div class="grid">${grid(cars.filter(i=>i!==c).slice(0,3))}</div>`
}
const choices=cars.map(c=>[c.id,c.fa])
const select=(key,label,data,current)=>`<label class="choice"><span>${label}</span><select name="${key}">${data.map(([v,t])=>`<option value="${v}" ${v===current?'selected':''}>${t}</option>`).join('')}</select></label>`
const clearance=()=>state.pair.map(id=>{
 const car=by(id),difference=state.garage-car.cm
 return `<div><span>${car.fa}</span><strong>${fa(Math.abs(difference))} سانتی‌متر ${difference<0?'کمبود':'فضای اضافه'}</strong></div>`}).join('')
function compare(){
 const [a,b]=state.pair.map(by)
 return `${back()}<h1>مقایسه خودروها</h1><div class="versus">${[a,b].map((c,i)=>`<div><a href="${c.id}.html">${shot(c)}</a>${select('car'+i,i?'خودروی دوم':'خودروی اول',choices.filter(([id])=>id!==state.pair[1-i]),c.id)}</div>`).join('')}</div>
 <div class="data">${props(a).map(([name,value],i)=>`<div><span>${value}</span><b>${name}</b><span>${props(b)[i][1]}</span></div>`).join('')}</div>
 <section class="garage"><h2>${I('ruler',25)} طول پارکینگ شما</h2><div class="range" dir="ltr"><input aria-label="طول پارکینگ به سانتی‌متر" type="range" min="400" max="700" step="1" value="${state.garage}"><output dir="rtl">${fa(state.garage)} سانتی‌متر</output></div><div class="clearance">${clearance()}</div>
 <p class="fineprint">این عدد فقط اختلاف طول پارکینگ و بدنه است. فضای باز شدن درها و مانور را جداگانه در نظر بگیرید.</p></section>
 ${notice}<div class="actions"><a href="review.html?car=${a.id}&amp;other=${b.id}" class="pill primary">مشاوره برای این دو مدل ${I('arrow')}</a></div>`
}
const goals=['قیمت و موجودی روز','هماهنگی بازدید','شرایط خرید و پلاک','مقایسه دو مدل']
const fresh=()=>({car:'',branch:0,other:'',goal:0,note:''})
function message(d){
 const model=[by(d.car)?.fa,by(d.other)?.fa].filter(Boolean).join(' و ')
 return `سلام، برای ${goals[d.goal]}${model?' '+model:''} از لاچین خودرو راهنمایی می‌خواهم.\nشعبه موردنظر من ${branches[d.branch][0]} است.${d.note.trim()?'\n'+d.note.trim():''}`
}
function review(){
 const d=state.draft||fresh()
 return `${back()}<h1>مشاوره خرید</h1><p>خودرو و شعبه را انتخاب کنید تا متن پیام آماده شود.</p><form id="enquiry">
 ${select('car','خودرو',[['','برای انتخاب خودرو راهنمایی می‌خواهم'],...choices],d.car)}
 ${select('branch','شعبه',branches.map(([name],i)=>[i,name]),d.branch)}
 ${select('goal','موضوع',goals.map((name,i)=>[i,name]),d.goal)}
 ${d.goal===3?select('other','خودروی دوم',choices.filter(([k])=>k!==d.car),d.other):''}
 <label class="choice"><span>توضیحات شما (اختیاری)</span><textarea rows="3" maxlength="240" name="note" placeholder="مثلاً رنگ دلخواه یا زمان پیشنهادی برای بازدید">${esc(d.note)}</textarea></label>
 <p class="fineprint">پیش‌نویس روی همین دستگاه ذخیره می‌شود. پیام فقط با تأیید شما در برنامه پیامک ارسال خواهد شد.</p><button class="pill primary" type="submit">بررسی پیام ${I('arrow')}</button></form>`
}
function historyView(){
 const d=state.draft
 if(!d)return `${back('saved','علاقه‌مندی‌ها')}<div class="empty"><h1>پیش‌نویسی ندارید</h1><a class="pill primary" href="review.html">مشاوره خرید</a></div>`
 return `${back('review','ویرایش درخواست')}<h1>پیش‌نویس مشاوره</h1>
 <div class="draft-body"><p>${esc(message(d))}</p><button data-act="copy" class="more">کپی متن</button></div>
 <p>${branches[d.branch][2]?branches[d.branch][0]:'فروش مرکزی'} · <bdi dir="ltr">${branches[d.branch][2]||branches[0][2]}</bdi></p>
 <p class="fineprint">هنوز پیامی ارسال نشده است. ارسال را در برنامه پیامک گوشی تأیید کنید.</p>
 <div class="actions"><a class="pill primary" href="sms:${phone(d.branch)}${state.ios?'&amp;':'?'}body=${encodeURIComponent(message(d).toWellFormed?.()??message(d))}">${I('send',18)} باز کردن پیامک</a><a class="pill border" href="tel:${phone(d.branch)}">${I('phone',18)} تماس</a></div><button data-act="delete" class="remove">حذف پیش‌نویس</button>`
}
function studio(){
 return `${back()}<h1>شعب لاچین خودرو</h1><p>برای اطمینان از حضور خودرو، پیش از حرکت با شعبه هماهنگ کنید.</p><div class="branches">${branches.map(([label,addr,num],j)=>`<article><h2>${I('pin',23)} ${label}</h2><p>${addr}</p><div class="actions"><a class="pill primary" href="tel:${phone(j)}">${I('phone',18)} ${num?`<bdi dir="ltr">${num}</bdi>`:'فروش مرکزی'}</a>${j<4?`<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent('لاچین خودرو '+addr)}" target="_blank" rel="noopener noreferrer" class="more">جستجو روی نقشه ${I('arrow',16)}</a>`:''}</div><a class="more" href="review.html?branch=${j}">هماهنگی بازدید ${I('left',16)}</a></article>`).join('')}</div>`
}
function inside(id){
 if(by(id))return detail(by(id))
 if(id==='studio')return studio()
 if(id==='compare')return compare()
 if(id==='review')return review()
 if(id==='history')return historyView()
 if(id==='saved')return `${back()}<div class="shelf-head"><h1>علاقه‌مندی‌ها</h1>${allLink}</div>${state.saved.length?`<div class="grid">${grid(state.saved.map(by))}</div>`:`<div class="empty">${I('heart',37)}<h2>هنوز خودرویی ذخیره نکرده‌اید</h2><p>قلب کنار هر خودرو را بزنید تا اینجا بماند.</p><a class="pill primary" href="cars.html">دیدن خودروها ${I('arrow')}</a></div>`}<a class="draft" href="${state.draft?'history':'review'}.html">${I('send')}<span>${state.draft?'ادامه پیش‌نویس مشاوره':'درخواست مشاوره'}</span>${I('left',18)}</a>`
 return `${back()}<h1>خودروها</h1><div class="catalog-tools"><div class="tabs">${['cars','suv','sedan'].map(key=>`<a href="${key}.html" ${id===key?'aria-current="page"':''}>${key==='cars'?'همه':titles[key]}</a>`).join('')}</div>${searchField(state.q)}</div><div class="grid" data-results aria-live="polite">${grid(filter(id,state.q))||empty}</div>${notice}`
}
const content=id=>id==='index'?home():`<section class="wrap interior ${['review','history','compare'].includes(id)?'compact':''}">${inside(id)}</section>`
const renderPage=id=>header(id)+`<main id="main" tabindex="-1">${content(id)}</main>`+footer