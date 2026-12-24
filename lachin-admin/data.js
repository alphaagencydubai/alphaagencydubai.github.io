'use strict';
const KEY='lachin-admin:desk-1', PREF='lachin-admin:branch', $=(q,p=document)=>p.querySelector(q)
const num=n=>Number(n).toLocaleString('fa-IR'), fa=n=>String(n).replace(/[0-9]/g,x=>'۰۱۲۳۴۵۶۷۸۹'[+x]),en=s=>String(s).replace(/[۰-۹٠-٩]/g,x=>(x.charCodeAt(0)&15)),norm=s=>en(s).trim().toLowerCase().replace(/[یي]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\-،.]/g,'')
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
const tf=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'})
const today=()=>tf.format(new Date()),day=(n=0,start=today())=>new Date(Date.parse(start+'T12:00Z')+86400000*n).toISOString().slice(0,10)
const date=(d,mode='short')=>new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',day:'numeric',month:mode==='tiny'?'numeric':'long',...(mode==='long'?{year:'numeric',weekday:'long'}:{})}).format(new Date(d+'T12:00Z'))
const nice=d=>d===today()?'امروز':d===day(1)?'فردا':d===day(-1)?'دیروز':date(d)
const now=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'}).format(new Date())
const uid=()=>crypto.randomUUID(), stages=['جدید','در حال پیگیری','بازدید','مذاکره','خرید قطعی','انصراف'], colors=['blue','orange','purple','sky','green','grey']
const goals=['قیمت و موجودی روز','هماهنگی بازدید','شرایط خرید و پلاک','مقایسه دو مدل'],sources=['وب‌سایت','اینستاگرام','تماس تلفنی','حضوری','معرفی']
const types=['تماس','بازدید','ارسال مشخصات','جلسه فروش'], stocks=['موجود','رزرو شده','فروخته شده','در مسیر']
const models=[
 ['Volvo XC60','ولوو XC60',2021,'آبی تیره','T6 Inscription',0,0],
 ['Mercedes-Benz E300','مرسدس بنز E300',2019,'خاکستری','E 300',3,1],
 ['Toyota Corolla','تویوتا کرولا',2023,'سفید','LE',1,0],
 ['Volvo S90','ولوو S90',2023,'خاکستری تیره','B6 Ultimate',2,3],
 ['Volkswagen Jetta','فولکس‌واگن جتا',2024,'قرمز','SE',4,0],
 ['Volvo XC90','ولوو XC90',2024,'نقره‌ای','B5 Plus Bright Theme',3,0]
]
const branches=[
 ['جلفا · شعبه اول','منطقه آزاد ارس، جلفا، خیابان ولیعصر (ساتی)','09145039000'],
 ['جلفا · مجتمع پیام','منطقه آزاد ارس، نرسیده به شهر جلفا، مجتمع پیام','09379809000'],
 ['جلفا · ریورساید','منطقه آزاد ارس، جلفا، مجتمع ریورساید',''],
 ['تبریز · هتل مرمر','تبریز، روبه‌روی قنادی کریمی، هتل مرمر','09145979000'],
 ['انزلی','برای دریافت نشانی با فروش مرکزی تماس بگیرید.','']
]
const noteSamples=['درخواست قیمت روز و زمان تحویل','برای بازدید حضوری بعدازظهر هماهنگ شود.','درباره شرایط خرید با پلاک منطقه آزاد سوال دارد.','مقایسه فضای کابین دو مدل برای خرید خانوادگی']
function seed(){
 let cars=models.map(([name,fa,year,paint,trim,branch,status],i)=>({id:'v'+i,name,fa,year,paint,trim,branch,status,pic:i,price:'',show:true,desc:['شاسی‌بلند خانوادگی برای رفت‌وآمد شهری','سدان مناسب سفرهای طولانی','سدان جمع‌وجور شهری','سدان جادار برای سرنشینان عقب','سدان شهری و خانوادگی','شاسی‌بلند هفت‌نفره برای سفر خانوادگی'][i]}))
 const team=['نیما کریمی','آیدا رحیمی','آرش بهرامی','سارا محمدی','علی کاویانی'],leads=[],tasks=[]
 const first=['امیرحسین','نگار','علی','مریم','رضا','سارا','آرمان','رها','شاهین','زهرا','بهرام','آناهیتا','کیان','آوا','فرهاد','نازنین','رامین','هلیا','آرش','مهسا','کامران','نیلوفر','یوسف']
 const last=['احمدی','نوری','کاظمی','شریفی','زارع','صادقی','بهشتی','یزدانی','رضایی','اسدی','محمدی','زمانی','پارسایی','توحیدی','الهی','غفاری','فخری','موسوی','مهدوی','رحیمی','کریم‌زاده','عباسی','شمس','سلطانی','قاسمی','حسینی','نادری','نصیری','اسکندری']
 const recent=[11,8,13,9,6,10,5,7,5,8,5,7,4,3]
 for(let i=0;i<60;i++){
  const count=recent[i]||((i*7+9)%6+2)
  for(let j=0;j<count;j++){
   const k=leads.length,date=day(-i),id='l'+k,goal=(k+i)%4,branch=[3,0,1,3,4,2,0][(k+i)%7],stage=k<6?[0,1,2,0,3,1][k]:i===0?1:i<7?(k*7+i)%5:i<18?[4,5,4,1,3,2][k%6]:k%5===0?4:5
   leads.push({id,name:first[k%first.length]+' '+last[k%last.length],phone:'09•• ••• '+String(1430+(k*463)%8100),model:'v'+[5,1,0,2,5,3,4,1,5,0][(k+i)%10],source:[0,1,2,0,3,1,4][(k+2*i)%7],branch,stage,agent:(k*3+i)%5,goal,created:date,note:noteSamples[goal],events:[{date,text:'ثبت درخواست '+goals[goal]}]})
  }
 }
 ;[[0,1,0,'09:00',true],[0,2,1,'10:30'],[0,4,3,'12:00'],[0,5,0,'14:30'],[0,3,2,'16:00'],[0,0,0,'17:15'],[-1,7,0,'11:30'],[-2,9,2,'16:00'],[1,8,1,'10:00'],[1,11,0,'11:30'],[1,12,3,'13:30'],[2,14,1,'11:00'],[3,15,0,'15:00']].forEach(([d,l,type,time,done=false],i)=>tasks.push({id:'t'+i,lead:'l'+l,type,time,date:day(d),done,note:''}))
 return {cars,leads,tasks,team,branches:branches.map(([name,address,phone])=>({name,address,phone})),site:{headline:'لاچین خودرو ارس',sub:'واردات مستقیم خودروهای خارجی با پلاک منطقه آزاد',feature:'v5',instagram:'lachinkhodro.co'},logs:[]}
}
function readDB(){
 try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.leads&&s.cars&&s.site&&s.branches)return s}catch{}
 return seed()
}
let db=readDB(),branch=-1
try{branch=Number(sessionStorage.getItem(PREF)??-1)}catch{}
const car=id=>db.cars.find(c=>c.id===id),lead=id=>db.leads.find(c=>c.id===id),task=id=>db.tasks.find(t=>t.id===id)
const own=r=>branch===-1||r.branch===branch,people=()=>db.leads.filter(own),autos=()=>db.cars.filter(own),todos=()=>db.tasks.filter(t=>lead(t.lead)&&own(lead(t.lead))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
const historyItem=(l,text)=>l.events.unshift({date:today(),time:now(),text})
const formatPrice=v=>v?num(v)+' تومان':'استعلام قیمت'
function save(msg){
 db.logs.unshift({date:today(),time:now(),text:msg})
 db.logs=db.logs.slice(0,60)
 try{localStorage.setItem(KEY,JSON.stringify(db));notify(msg)}catch{notify('فضای ذخیره‌سازی در دسترس نیست. تغییرات تا بستن صفحه حفظ می‌شود.')}
}
