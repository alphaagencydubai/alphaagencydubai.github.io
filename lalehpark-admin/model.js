'use strict'
const KEY='lph-admin:sample:1'
const DAY=86400000
const tehran=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'})
const nowDay=()=>Math.floor(Date.parse(tehran.format(new Date()))/DAY)
const timeNow=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())
const fa=(v='')=>String(v).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
const en=v=>String(v).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
const norm=v=>en(v).toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌-]/g,'')
const num=n=>Number(n).toLocaleString('fa-IR')
const money=n=>num(n)+' تومان'
const mil=n=>num(Math.round(n/1e5)/10)
const esc=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const fmt=options=>new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'UTC',...options})
const short=fmt({month:'short',day:'numeric'}),long=fmt({year:'numeric',month:'long',day:'numeric'}),week=fmt({weekday:'long'}),monthTitle=fmt({year:'numeric',month:'long'}),monthDay=fmt({day:'numeric'})
const date=(d,full=false)=>(full?long:short).format(d*DAY)
const dayMonth=d=>Number(en(monthDay.format(d*DAY)))
const stamp=()=>({day:nowDay(),time:timeNow()})
const stateNames={booked:'رزرو شده',in:'مقیم',out:'تسویه شده',cancel:'لغو شده',free:'آماده',clean:'در حال نظافت',fix:'خارج از سرویس',todo:'جدید',doing:'در حال انجام',done:'انجام شده',on:'فعال',off:'غیرفعال',due:'بدهکار',paid:'پرداخت شده'}
const roomKeys=['in','free','clean','fix'],roomTitles=['اشغال','آماده','نظافت','خارج از سرویس']
const channels=['پذیرش','وب‌سایت','تلفنی','آژانس']
const teams=['مدیریت','پذیرش','خانه‌داری','رستوران','اسپا','ترابری','تأسیسات']
const photoIDs='arrival lobby hotel deluxe deluxe-window deluxe-desk deluxe-bath junior junior-bed junior-sofa executive executive-bedroom executive-bed executive-counter executive-lounge executive-living executive-sofa executive-tv royal royal-salon royal-lounge royal-table royal-study royal-bedroom royal-bed royal-bath connect connect-bed connect-door connect-bath restaurant table buffet pool gym massage sauna wedding conference spa'.split(' ')
function seed(day){
 const types=[
 ['دلوکس','Deluxe Room',35,2,5200000,3,7,'یک تخت دونفره یا دو تخت مجزا، میز کار و فضای نشیمن کنار پنجره.'],
 ['سوئیت جونیور','Junior Suite',64,2,7400000,7,10,'فضای نشیمن، کاناپه تخت‌خواب‌شو و دستگاه اسپرسوساز.'],
 ['سوئیت اگسکیوتیو','Executive Suite',62,2,8950000,10,18,'اتاق خواب و نشیمن مجزا با دو سرویس بهداشتی.'],
 ['سوئیت رویال','Royal Suite',163,2,16900000,18,26,'اتاق خواب، سالن پذیرایی، میز کار و فضای غذاخوری در طبقه سیزدهم.'],
 ['کانکت','Connecting Rooms',0,4,10400000,26,30,'دو اتاق متصل با تخت دونفره و دو تخت مجزا، مناسب خانواده.']
 ].map(([name,english,size,cap,rate,a,b,desc],id)=>({id,name,english,size,cap,rate,desc,photos:photoIDs.slice(a,b),active:true}))
 const services=[
 ['رستوران اصلی',3,'شبانه‌روزی','restaurant'],['روم‌سرویس',3,'شبانه‌روزی','table'],['استخر و سونا',4,'استعلام سانس روز','pool'],['ماساژ و حمام ترک',4,'با تعیین وقت','massage'],['سالن بدنسازی',4,'استعلام سانس روز','gym'],['ویتامین بار',3,'۹ تا ۲۳','buffet'],['تاکسی و ترانسفر',5,'شبانه‌روزی','hotel'],['خانه‌داری',2,'با هماهنگی پذیرش','deluxe-bath'],['تماس بیدارباش',1,'شبانه‌روزی','executive-bedroom']
 ].map(([name,team,hours,image],id)=>({id,name,team,hours,image,active:true}))
 const staff=['مریم رحیمی','آرمان تبریزی','سارا رضایی','نیما احمدی','بهار شریفی','علی نوری','سینا نعمتی','الهام حیدری','سمیرا فلاحی','کاوه کیانی'].map((name,i)=>({name,id:i,team:i<7?i:i===7?2:1,shift:['صبح','عصر','شب'][i<7?0:i%3],active:true}))
 const rooms=Array.from({length:220},(_,i)=>{
   const floor=3+Math.floor(i/20),unit=i%20+1,n=floor*100+unit
   return {n,floor,type:n===1301?3:unit>18?4:unit>16?2:unit>13?1:0,state:'free',note:'',staff:2}
 })
 const order=rooms.slice().sort((a,b)=>(a.n*73%997)-(b.n*73%997))
 const first='پارسا نازنین کامران ترانه آریا رها امیر سمانه آرش غزل عباس بهناز سهراب مونا رضا سپیده محمد لیلا فرهاد نیلوفر کوروش هانیه علی مرجان بهرام زهرا اشکان زینب کیان نرگس'.split(' ')
 const last='کریمی صادقی شریفی رحمانی مهدوی سجادی رضایی حسینی محمدی قربانی کاظمی رستگار افشاری نوری نجفی نظری پوریا احمدی جعفری مرادی مرندی علیزاده کاشانی یوسفی سالاری سلیمانی فراهانی امینی سعیدی ملکی موسوی'.split(' ')
 const guests=[],bookings=[],ledger=[]
 let seq=6400
 function add(i,r,start,end,state){
   const g={id:++seq,name:first[i%first.length]+' '+last[i*7%last.length],contact:'',note:''}
   guests.push(g)
   const booking={id:++seq,guest:g.id,n:r.n,start,end,state,rate:types[r.type].rate,count:1+(i%2),time:`${String(14+i%6).padStart(2,'0')}:${['00','15','30','45'][i%4]}`,source:channels[(i+1)%4],note:'',extras:[]}
   bookings.push(booking)
   if(state==='in')ledger.push({id:++seq,ref:booking.id,day:start,amount:booking.rate*((i%3===0||start===day)?(end-start):1),method:'کارت‌خوان',time:'14:30'})
 }
 order.forEach((r,i)=>{
   if(i<167)add(i,r,day-(i<9?0:i%4+1),day+(i>=9&&i<23?0:i%6+1),'in')
   else if(i<200)add(i,r,day+(i<188?0:1+i%6),day+(i<188?2+i%3:9),'booked')
   else {r.state=i<214?'clean':'fix';r.note=i<214?'نظافت پس از خروج مهمان':'بررسی سیستم تهویه';r.staff=i<214?(i%2?2:7):6}
 })
 const requests=[
 [7,'دو حوله و یک بالش اضافه',true],[6,'هماهنگی خودرو برای فرودگاه',true],[1,'صبحانه برای دو نفر',false],[3,'رزرو ماساژ برای عصر',false],[2,'استعلام سانس استخر',false],[0,'رزرو میز کنار پنجره',false],[8,'بیدارباش برای پرواز صبح',false],[4,'برنامه سالن ورزش',false],[7,'تعویض ملحفه',false]
 ].map(([service,detail,urgent],i)=>({id:++seq,n:order[11+i*13].n,day:i===6?day+1:day,time:['09:15','10:00','09:30','18:00','15:30','13:45','05:30','10:00','11:00'][i],service,detail,urgent,staff:services[service].team,state:i>4?'doing':'todo'}))
 const sections=[
 ['صفحه اول','هتل لاله پارک','Laleh Park Hotel','تبریز، ایران','arrival'],
 ['رستوران','رستوران و کافه','Dining','صبحانه بوفه و غذاهای ایرانی و بین‌المللی.','restaurant'],
 ['تندرستی','استخر و اسپا','Pool & Spa','استخر سرپوشیده، سالن ورزش، ماساژ و سونا.','pool'],
 ['مراسم','جلسات و مراسم','Events','هفت سالن کنفرانس و تالار ویژه برگزاری همایش و مراسم.','wedding'],
 ['تماس','ارتباط با هتل','Contact','تبریز، اتوبان پاسداران، میدان شهید فهمیده، جنب مرکز خرید لاله پارک','hotel']
 ].map(([label,name,english,desc,image],id)=>({id,label,name,english,desc,image,active:true}))
 const archive=Array.from({length:32},(_,i)=>({day:day-i-1,amount:[520,70,320,78,912,811,960,736,425,710,602,386,470,496,664,713,475,560,802,681,482,580,420,531,615,380,250,442,391,663,580,812][i]*1e6,method:'جمع سایر دریافت‌ها',time:'23:59',ref:null,id:++seq}))
 archive.push({id:++seq,day,amount:1150000000,method:'جمع سایر دریافت‌ها',time:'00:00',ref:null})
 return {media:[],seq,day,types,rooms,bookings,guests,staff,requests,services,sections,ledger:[...ledger,...archive],log:[],info:{name:'هتل لاله پارک',phone:'04136600000',email:'info@hotellalehpark.com',arrival:'14:00',departure:'12:00'}}
}
let db,temporary=false,loaded
try{loaded=localStorage.getItem(KEY);db=JSON.parse(loaded)}catch{temporary=true}
if(!db?.bookings||(!db.log.length&&db.day!==nowDay()))db=seed(nowDay())
db.media??=[]
const find=(key,id)=>id==null||id===''?undefined:db[key].find(x=>x.id===Number(id))
const room=n=>db.rooms.find(r=>r.n===+n)
const guest=b=>find('guests',b.guest)
const type=n=>db.types[room(n).type]
const current=n=>db.bookings.find(b=>b.state==='in'&&b.n===+n)
const status=r=>current(r.n)?'in':r.state
const balance=b=>total(b)-paid(b)
const total=b=>b.state==='cancel'?0:(b.end-b.start)*b.rate+b.extras.reduce((a,x)=>a+x.amount,0)
const paid=b=>db.ledger.reduce((n,x)=>x.ref===b.id?n+x.amount:n,0)
const income=d=>db.ledger.reduce((n,x)=>x.day===d?n+x.amount:n,0)
const occupied=d=>db.bookings.filter(b=>b.state!=='cancel'&&b.start<=d&&b.end>d).length
const conflict=(n,start,end,except)=>db.bookings.some(b=>b.n===+n&&b.id!==except&&b.state!=='cancel'&&b.start<end&&b.end>start)
const dueIn=()=>db.bookings.filter(b=>b.state==='booked'&&b.start<=nowDay()).sort((a,b)=>a.start-b.start||a.time.localeCompare(b.time))
const dueOut=()=>db.bookings.filter(b=>b.state==='in'&&b.end<=nowDay())
const pending=()=>db.requests.filter(r=>['todo','doing'].includes(r.state)).sort((a,b)=>b.urgent-a.urgent||a.day-b.day||a.time.localeCompare(b.time))
const next=()=>++db.seq
function save(){
 if(temporary)return false
 try{
  const raw=JSON.stringify(db)
  if(localStorage.getItem(KEY)!==loaded){location.reload();return false}
  localStorage.setItem(KEY,raw);loaded=raw;return true
 }catch{temporary=true;return false}
}
if(!loaded||!db.log.length)save()
