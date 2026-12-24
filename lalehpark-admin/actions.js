'use strict'
let toastTimer,calField,calMonth,confirmed
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
function fail(message){const el=$('#sheet[open] .error')||$('#main .error');if(el){el.textContent=message;el.scrollIntoView({block:'nearest'})}else toast(message)}
function modal(title,content,wide=false){
 SHEET.className=wide?'wide':''
 SHEET.innerHTML=`<div class="modalHead"><h2 id="modalTitle">${esc(title)}</h2>${ib('close','x','بستن')}</div><div class="modalBody">${content}<div class="error" role="alert"></div></div>`
 if(!SHEET.open)SHEET.showModal()
 SHEET.scrollTop=0
}
function confirmAction(text,cb){confirmed=cb;CONF.innerHTML=`<h3>${esc(text)}</h3><div class="actions">${btn('ok','تأیید','btn primary')}${btn('no','انصراف','btn')}</div>`;CONF.showModal()}
function commit(label,after){
 db.log.unshift({label,...stamp()});db.log=db.log.slice(0,100)
 const ok=save()
 if(SHEET.open)SHEET.close()
 render();toast(ok?label:'تغییرات در این مرورگر ذخیره نشد.')
 if(after)after()
}
const pair=(k,v)=>`<div class="pair"><span>${k}</span><b>${v}</b></div>`
const field=(k,label,value='',type='text',other='required')=>`<label>${label}<input name="${k}" type="${type}" value="${esc(value)}" maxlength="100" ${other}></label>`
const area=(k,label,v='')=>`<label>${label}<textarea name="${k}" maxlength="600" rows="3">${esc(v)}</textarea></label>`
const select=(k,label,arr,v)=>`<label>${label}<select name="${k}">${opts(arr,v)}</select></label>`
const check=(k,label,v)=>`<label class="checkbox"><input type="checkbox" name="${k}" ${v?'checked':''}>${label}</label>`
const dateField=(name,label,v)=>`<div class="dateField"><span>${label}</span><input type="hidden" name="${name}" value="${v}">${btn('pick:'+name,I('cal',17)+date(v,true),'picker')}</div>`
const row=(...fields)=>`<div class="row">${fields.join('')}</div>`
const form=(job,content,submit='ذخیره تغییرات')=>`<form data-job="${job}" autocomplete="off">${content}<button class="btn primary full">${submit}</button></form>`
const settingsForm=()=>form('settings',field('name','نام هتل',db.info.name)+row(field('phone','تلفن',db.info.phone,'tel'),field('email','ایمیل',db.info.email,'email'))+row(field('arrival','ساعت ورود',db.info.arrival,'time'),field('departure','ساعت خروج',db.info.departure,'time')))+'<div class="error"></div>'
const note=(s)=>`<p class="muted">${s}</p>`
function mediaForm(){
 modal('افزودن تصویر',form('upload',`<label>فایل عکس<input type="file" id="uploadFile" accept="image/jpeg,image/webp,image/png" required></label>${field('title','عنوان تصویر')}${note('فقط عکس‌های غیرحساس را برای نمایش در پنل انتخاب کنید. فایل با فرمت JPG، PNG یا WebP تا ۸ مگابایت پذیرفته می‌شود و فقط روی همین مرورگر می‌ماند.')}`,'ذخیره در کتابخانه'))
}
async function saveImage(title){
 const field=$('#uploadFile'),file=field.files[0],submit=field.form.querySelector('button')
 if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024**2)return fail('یک تصویر معتبر تا ۸ مگابایت انتخاب کنید.')
 if(temporary)return fail('ذخیره تصاویر در این مرورگر امکان‌پذیر نیست.')
 submit.disabled=true
 const blob=URL.createObjectURL(file)
 try{
  const source=new Image();source.src=blob;await source.decode()
  if(!field.isConnected||!SHEET.open)return
  const ratio=Math.min(1,1400/Math.max(source.naturalHeight,source.naturalWidth))
  const c=document.createElement('canvas');c.width=Math.max(1,Math.round(source.naturalWidth*ratio));c.height=Math.max(1,Math.round(source.naturalHeight*ratio))
  const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(source,0,0,c.width,c.height)
  const url=c.toDataURL('image/jpeg',.84)
  if(JSON.stringify(db).length+url.length>2050000)return fail('فضای نسخه نمایشی پر است. عکس کوچک‌تری انتخاب کنید یا یک عکس شخصی بدون استفاده را بردارید.')
  db.media.unshift({key:'local'+next(),title,url});commit('تصویر در کتابخانه این مرورگر ذخیره شد')
 }catch{fail('امکان خواندن این تصویر وجود ندارد.')}finally{URL.revokeObjectURL(blob);submit.disabled=false}
}
function removeUpload(id){
 if(db.types.some(x=>x.photos.includes(id))||[...db.sections,...db.services].some(x=>x.image===id))return fail('این تصویر در سایت، خدمات یا تور اتاق استفاده شده است. ابتدا تصویر را جایگزین کنید.')
 confirmAction('این عکس از کتابخانه نمایشی مرورگر برداشته شود؟',()=>{db.media=db.media.filter(x=>x.key!==id);commit('تصویر از کتابخانه برداشته شد')})
}
function calendar(d){
 calMonth=d-dayMonth(d)+1
 const offset=(new Date(calMonth*DAY).getUTCDay()+1)%7
 const n=Array.from({length:31},(_,i)=>calMonth+i).filter((v,i)=>dayMonth(v)===i+1)
 CAL.innerHTML=`<div class="line">${ib('month:-1','right','ماه قبل')}<b>${monthTitle.format(calMonth*DAY)}</b>${ib('month:1','left','ماه بعد')}</div><div class="days">${'ش ی د س چ پ ج'.split(' ').map(x=>`<small>${x}</small>`).join('')}${'<span></span>'.repeat(offset)}${n.map((v,i)=>btn('date:'+v,num(i+1),v===+calField.value?'chosen':v===nowDay()?'today':'')).join('')}</div><div class="line">${btn('date:'+nowDay(),'امروز','lite')}${btn('cancelCal','بستن','lite')}</div>`
 if(!CAL.open)CAL.showModal()
}
function roomOpts(start,end,except,n){
 return db.rooms.filter(r=>n===r.n||r.state!=='fix'&&type(r.n).active&&!conflict(r.n,start,end,except)).sort((a,b)=>start===nowDay()?Number(status(a)!=='free')-Number(status(b)!=='free'):0).map(r=>[r.n,`${fa(r.n)} · ${type(r.n).name}${start===nowDay()&&status(r)==='in'?' (پس از خروج)':r.state==='clean'?' (نظافت)':''}`])
}
function bookForm(id,n,g){
 const b=id?find('bookings',id):null,guestData=b?guest(b):find('guests',g)
 const start=b?.start??nowDay(),end=b?.end??start+1,choices=roomOpts(start,end,b?.id,b?.n)
 const rn=b?.n||(+n||choices[0]?.[0])
 if(n&&!choices.some(x=>x[0]===+n))choices.unshift([+n,fa(n)+' · تغییر تاریخ لازم است'])
 const contact=guestData?pair('مهمان',esc(guestData.name)):`${select('existing','انتخاب مهمان',[['','مهمان جدید'],...db.guests.map(g=>[g.id,g.name+' · '+num(g.id)])],'')}<div id="newGuest">${row(field('name','نام و نام خانوادگی'),field('contact','تلفن (اختیاری)','','tel',''))}</div>`
 modal(b?'ویرایش رزرو':'رزرو جدید',form(`book:${b?.id||0}:${guestData?.id||0}`,contact+
 row(dateField('start','تاریخ ورود',start),dateField('end','تاریخ خروج',end))+
 row(select('n','اتاق آزاد',choices,rn),field('count','تعداد مهمان',b?.count??1,'number','min="1" max="4" required'))+
 row(field('time','ساعت ورود',b?.time||db.info.arrival,'time'),select('source','منبع رزرو',channels.map(c=>[c,c]),b?.source))+
 field('rate','نرخ هر شب (تومان)',b?.rate??(rn?type(rn).rate:0),'number','min="1" max="99999999999" required')+
 area('note','توضیحات',b?.note)+`<div id="calc"></div>`,b?'ذخیره رزرو':'ثبت رزرو'))
 calc()
}
function calc(change=''){
 const f=$('form[data-job^="book:"]');if(!f)return
 const el=f.elements,b=find('bookings',f.dataset.job.split(':')[1])
 const start=+el.start.value,end=+el.end.value,prev=+el.n.value
 if(change==='date'){
  const list=roomOpts(start,end,b?.id,b?.n)
  if(prev&&!list.some(a=>a[0]===prev))list.unshift([prev,fa(prev)+' · رزرو شده'])
  el.n.innerHTML=opts(list,prev)
 }
 if(change==='n'||prev!==+el.n.value)el.rate.value=el.n.value?type(el.n.value).rate:0
 const amt=(end-start)*el.rate.value
 $('#calc').innerHTML=end<=start?'تاریخ خروج باید بعد از ورود باشد.':!el.n.value?'اتاق آزادی در این بازه وجود ندارد.':conflict(+el.n.value,start,end,b?.id)?'اتاق در این تاریخ رزرو است. تاریخ یا اتاق دیگری را انتخاب کنید.':pair(num(end-start)+' شب اقامت',money(amt))+`<small>ظرفیت اتاق ${num(type(el.n.value).cap)} نفر</small>`
}
function booking(id){
 const b=find('bookings',id),g=guest(b),due=balance(b),open=b.state==='booked',active=b.state==='in'
 modal('جزئیات رزرو',`<div class="line">${btn('guest:'+g.id,avatar(g.name,g.id)+esc(g.name),'person')}${badge(b.state)}</div>
 ${pair('کد رزرو',`<bdi>LP-${fa(b.id)}</bdi>`)}${pair('اتاق',esc(type(b.n).name)+' · '+num(b.n))}${pair('ورود',date(b.start,true)+' · '+fa(b.time))}${pair('خروج',date(b.end,true)+' · '+fa(db.info.departure))}${pair('مهمانان',num(b.count)+' نفر')}${pair('منبع',esc(b.source))}${b.note?note(esc(b.note)):''}
 ${b.state==='cancel'?'':pair('مانده',money(due))+`<div class="stack">${open?primary('checkin:'+id,'ثبت ورود','arrive')+btn('book:'+id,'ویرایش رزرو','btn'):''}${active?primary('checkout:'+id,'ثبت خروج','depart')+btn('extend:'+id,'تغییر تاریخ خروج','btn'):''}${btn('invoice:'+id,'صورتحساب و پرداخت‌ها','btn')}${open?btn('cancel:'+id,'لغو رزرو','btn danger'):''}</div>`}`)
}
function invoice(id){
 const b=find('bookings',id),due=balance(b)
 modal('صورتحساب',`<section class="invoice"><div class="line"><h3>${esc(db.info.name)}</h3><bdi>LP-${fa(id)}</bdi></div>${pair('مهمان',esc(guest(b).name))}${pair('اتاق',num(b.n))}${pair(date(b.start)+' تا '+date(b.end),num(b.end-b.start)+' شب')}${pair('هزینه اقامت',money(b.rate*(b.end-b.start)))}${b.extras.map(x=>pair(esc(x.label),money(x.amount))).join('')}${pair('جمع کل',money(total(b)))}${db.ledger.filter(x=>x.ref===b.id).map(x=>pair(esc(x.method)+' · '+date(x.day),money(x.amount))).join('')}${pair('مانده حساب',money(due))}${note('نسخه نمایشی · فاقد اعتبار مالی')}</section>
 <div class="stack">${due?primary('pay:'+id,'ثبت پرداخت','cash'):''}${b.state==='in'?btn('extra:'+id,'افزودن هزینه','btn')+(!due?btn('checkout:'+id,'ثبت خروج','btn'):''):''}${btn('print',I('print',18)+'چاپ صورتحساب','btn')}</div>`)
}
const staffOptions=value=>[['','تعیین نشده'],...db.staff.filter(s=>s.active||s.id===value).map(s=>[s.id,s.name+' · '+teams[s.team]])]
function roomForm(n){
 const r=room(n),b=current(n),future=db.bookings.filter(x=>x.n===r.n&&x.state==='booked')
 modal('اتاق '+num(r.n),`<div class="cover">${img(type(n).photos[0])}</div>${pair(esc(type(n).name)+' · طبقه '+num(r.floor),badge(status(r)))}
 ${b?btn('booking:'+b.id,'اقامت '+esc(guest(b).name),'btn full'):''}
 ${future.map(x=>btn('booking:'+x.id,'رزرو '+esc(guest(x).name)+' · '+date(x.start),'btn full')).join('')}`+
 (b?btn('request::'+n,'ثبت درخواست برای اتاق','btn full'):form('room:'+n,select('state','وضعیت',[['free','آماده'],['clean','نظافت'],['fix','خارج از سرویس']],r.state)+select('staff','مسئول',staffOptions(r.staff),r.staff)+area('note','شرح کار',r.note))+(r.state!=='fix'?btn('book::'+n,'رزرو این اتاق','btn full'):''))
 )
}
function requestForm(id,n){
 const r=find('requests',id),services=db.services.filter(s=>s.active||s.id===r?.service),s=r?.service??services[0]?.id
 if(!services.length)return toast('ابتدا یک خدمت را فعال کنید.')
 const occupied=db.rooms.filter(rr=>current(rr.n))
 if(!occupied.length&&!r)return toast('ابتدا ورود مهمان را ثبت کنید.')
 const list=r&&!current(r.n)?[room(r.n),...occupied]:occupied
 modal(r?'درخواست مهمان':'درخواست جدید',form('request:'+(id||0),row(select('n','اتاق',list.map(rr=>[rr.n,fa(rr.n)+' · '+(current(rr.n)?guest(current(rr.n)).name:'خارج‌شده')]),r?.n??n),select('service','خدمت',services.map(s=>[s.id,s.name]),s))+
 row(dateField('day','روز',r?.day??nowDay()),field('time','زمان',r?.time||timeNow(),'time'))+
 select('staff','ارجاع به همکار',staffOptions(r?.staff),r?r.staff:db.staff.find(p=>p.active&&p.team===find('services',s).team)?.id)+area('detail','شرح درخواست',r?.detail)+select('state','وضعیت',['todo','doing','done','cancel'].map(k=>[k,stateNames[k]]),r?.state)+check('urgent','اولویت فوری',r?.urgent),r?'ذخیره درخواست':'ثبت درخواست'))
}
function guestForm(id){
 const g=find('guests',id)
 modal(g?'پرونده مهمان':'مهمان جدید',form('guest:'+(id||0),field('name','نام و نام خانوادگی',g?.name)+field('contact','تلفن (اختیاری)',g?.contact,'tel','')+area('note','یادداشت داخلی',g?.note),g?'ذخیره اطلاعات':'ثبت مهمان')+(g?`<div class="stack">${btn('reservGuest:'+id,'رزرو جدید برای این مهمان','btn')}${db.bookings.filter(x=>x.guest===g.id).map(b=>btn('booking:'+b.id,`اتاق ${num(b.n)} · ${date(b.start)} ${badge(b.state)}`,'btn')).join('')}</div>`:''))
}
function editCatalog(k,id){
 const x=find(({section:'sections',type:'types',service:'services',staff:'staff'})[k],id)
 const name=field('name','عنوان',x?.name),english=field('english','عنوان انگلیسی',x?.english)
 let body=''
 if(k==='type')body=name+english+row(field('rate','نرخ هر شب (تومان)',x.rate,'number','min="1" max="99999999999" required'),field('cap','ظرفیت',x.cap,'number','min="1" max="4" required'))+area('desc','توضیحات',x.desc)
 if(k==='staff')body=field('name','نام و نام خانوادگی',x?.name)+select('team','واحد',teams.map((t,i)=>[i,t]),x?.team)+select('shift','شیفت',['صبح','عصر','شب'].map(v=>[v,v]),x?.shift)
 if(k==='section'||k==='service')body=`<div class="cover">${img(x?.image||'arrival')}</div>`+name+(k==='section'?english+area('desc','توضیحات',x.desc):field('hours','ساعت ارائه خدمت',x?.hours)+select('team','واحد مسئول',teams.map((v,i)=>[i,v]),x?.team))+select('image','انتخاب تصویر',imageOptions(),x?.image||'arrival')
 modal(({section:'بخش '+x?.label,service:'مشخصات خدمت',type:'مشخصات اتاق',staff:'مشخصات همکار'})[k],form(k+':'+(id??'new'),body+((k==='staff'||k==='section')&&x?.id===0?'':check('active','فعال',x?.active??true))))
}
let photos=[]
function photoEditor(id,init=true){
 if(init)photos=find('types',id).photos.slice()
 modal('تور '+find('types',id).name,note('تصویر اول، عکس اصلی اتاق است. ترتیب نمایش را با پیکان‌ها تغییر دهید.')+`<div class="photos">${photos.map((pic,i)=>`<div>${img(pic)}<b>${num(i+1)}</b>${i?ib('move:'+id+':'+i+':-1','right','انتقال به قبل'):''}${i<photos.length-1?ib('move:'+id+':'+i+':1','left','انتقال به بعد'):''}${photos.length>1?ib('remove:'+id+':'+i,'x','حذف از تور'):''}</div>`).join('')}</div>${select('newPic','افزودن تصویر به تور',[['','از گالری هتل انتخاب کنید'],...imageOptions().filter(([p])=>!photos.includes(p))],'')}${btn('photosave:'+id,'ذخیره گالری','btn primary full')}`)
}
function preview(){
 modal('پیش‌نمایش داخلی',`<div class="preview">${db.sections.filter(s=>s.active).map((s,i)=>`<article>${img(s.image)}<h3>${esc(s.name)}</h3><small>${esc(s.english)}</small><p>${esc(s.desc)}</p></article>`+(i===0?`<h3>اتاق‌ها و سوئیت‌ها</h3>${db.types.filter(t=>t.active).map(t=>`<div class="strip">${t.photos.map(p=>img(p)).join('')}</div>${pair(esc(t.name),money(t.rate))}<p>${esc(t.desc)}</p>`).join('')}`:'')).join('')}<h3>خدمات مهمان</h3>${db.services.filter(s=>s.active).map(s=>pair(esc(s.name),esc(s.hours))).join('')}<p dir="ltr">${esc(db.info.email)} · ${esc(db.info.phone)}</p></div>`,true)
}
document.addEventListener('submit',event=>{
 event.preventDefault()
 const f=event.target,[job,id,ref]=f.dataset.job.split(':'),data=new FormData(f)
 const v=Object.fromEntries(Array.from(data,([k,s])=>[k,s.trim()]))
 for(const field of f.querySelectorAll('[required]'))if(!field.value.trim())return fail('همه فیلدهای ضروری را کامل کنید.')
 const b=find('bookings',id)
 switch(job){
 case 'upload':return saveImage(v.title)
 case 'settings':
  db.info=v;return commit('مشخصات هتل ذخیره شد')
 case 'book':{
  const n=+v.n,start=+v.start,end=+v.end,count=+v.count,rate=+v.rate
  if(end<=start||start<nowDay()||end-start>365)return fail('تاریخ ورود از امروز و مدت اقامت بین یک تا ۳۶۵ شب باشد.')
  if(!n||room(n).state==='fix'||!type(n).active&&n!==b?.n)return fail('اتاق فعال انتخاب کنید.')
  if(conflict(n,start,end,b?.id))return fail('اتاق برای این تاریخ قبلاً رزرو شده است.')
  if(count>type(n).cap)return fail('تعداد مهمان بیشتر از ظرفیت اتاق است.')
  if(b&&paid(b)>rate*(end-start))return fail('مبلغ جدید کمتر از دریافتی است.')
  let guestId=+ref||+v.existing
  if(!guestId){
   if(!v.name)return fail('نام مهمان را وارد کنید.')
   guestId=next();db.guests.push({id:guestId,name:v.name,contact:v.contact||'',note:''})
  }
  const record={guest:guestId,n,start,end,count,rate,time:v.time,source:v.source,note:v.note}
  const rid=b?.id??next()
  if(b)Object.assign(b,record)
  else db.bookings.push({...record,id:rid,state:'booked',extras:[]})
  return commit('رزرو اتاق '+num(n)+' ذخیره شد',()=>booking(rid))
 }
 case 'extend':{
  if(+v.end<=b.start||+v.end<nowDay()||+v.end-b.start>365||conflict(b.n,b.start,+v.end,b.id))return fail('تاریخ خروج معتبر نیست یا با رزرو دیگری تداخل دارد.')
  if(balance(b)+(+v.end-b.end)*b.rate<0)return fail('مبلغ اقامت کمتر از پرداختی می‌شود.')
  b.end=+v.end;return commit('تاریخ خروج به‌روزرسانی شد',()=>booking(id))
 }
 case 'pay':
 case 'extra':{
  const amount=+v.amount
  if(!(amount>0)||!Number.isSafeInteger(amount))return fail('مبلغ صحیح را به تومان وارد کنید.')
  if(job==='pay'){
   if(amount>balance(b))return fail('مبلغ از مانده صورتحساب بیشتر است.')
   db.ledger.unshift({id:next(),ref:b.id,...stamp(),amount,method:v.method})
  }else b.extras.push({amount,label:v.label})
  return commit(job==='pay'?'پرداخت نمونه ثبت شد':'هزینه به اتاق اضافه شد',()=>invoice(id))
 }
 case 'room':{
  if(current(id))return fail('اتاق در حال استفاده است.')
  if(v.state==='fix'&&db.bookings.some(b=>b.n===+id&&b.state==='booked'))return fail('ابتدا رزروهای این اتاق را جابه‌جا کنید.')
  Object.assign(room(id),{state:v.state,staff:v.state==='free'||v.staff===''?null:+v.staff,note:v.state==='free'?'':v.note})
  return commit('اتاق '+num(id)+' · '+stateNames[v.state])
 }
 case 'request':{
  const r=find('requests',id)
  if(!v.n||!current(v.n)&&!['done','cancel'].includes(v.state))return fail('برای ثبت درخواست، یک اتاق دارای مهمان انتخاب کنید.')
  if(+v.day<nowDay()&&!['done','cancel'].includes(v.state)&&!r)return fail('تاریخ درخواست در گذشته است.')
  const obj={...v,n:+v.n,service:+v.service,day:+v.day,staff:v.staff===''?null:+v.staff,urgent:!!v.urgent}
  if(r)Object.assign(r,obj);else db.requests.unshift({...obj,id:next()})
  return commit('درخواست اتاق '+num(v.n)+' · '+stateNames[v.state])
 }
 case 'guest':{
  const g=find('guests',id)
  if(g)Object.assign(g,v);else db.guests.push({...v,id:next()})
  return commit('مشخصات مهمان ذخیره شد')
 }
 case 'type':
 case 'staff':
 case 'service':
 case 'section':{
  const key={type:'types',staff:'staff',service:'services',section:'sections'}[job],x=find(key,id)
  v.active=!!v.active||(['staff','section'].includes(job)&&id==='0')
  if('team'in v)v.team=+v.team
  if(job==='staff'&&!v.active&&(pending().some(r=>r.staff===+id)||db.rooms.some(r=>r.staff===+id&&r.state!=='free')))return fail('ابتدا کارهای باز این همکار را به شخص دیگری واگذار کنید.')
  if(job==='type'){v.rate=+v.rate;v.cap=+v.cap}
  if(x)Object.assign(x,v);else db[key].push({...v,id:next()})
  return commit('تغییرات «'+v.name+'» ذخیره شد')
 }
 }
})
function download(data,name,type){
 const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a')
 a.href=url;a.download='lalehpark-admin-'+name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function exportFile(){
 let rows
 if(page==='reports')rows=[['تاریخ','دریافتی (تومان)'],...Array.from({length:period},(_,i)=>[date(nowDay()-i,true),income(nowDay()-i)])]
 else if(tab==='ledger')rows=[['تاریخ','مرجع','روش','مبلغ'],...records().map(x=>[date(x.day,true),x.ref||'سایر',x.method,x.amount])]
 else rows=[['کد','نام','اتاق','ورود','خروج','وضعیت','کل (تومان)','پرداخت','مانده'],...records().map(b=>[b.id,guest(b).name,b.n,date(b.start,true),date(b.end,true),stateNames[b.state],total(b),paid(b),balance(b)])]
 const quote=s=>'"'+String(s).replace(/^[\s]*[=+\-@]/,"'$&").replaceAll('"','""')+'"'
 download('\ufeff'+rows.map(row=>row.map(quote).join(',')).join('\r\n'),page+'.csv','text/csv;charset=utf-8')
}
function search(val){
 const q=norm(val),list=[]
 const add=(cmd,i,name,sub)=>list.push(btn(cmd,I(i)+`<span>${esc(name)}<small>${esc(sub)}</small></span>${I('left',16)}`,'task'))
 for(const [key,[title,icon]] of Object.entries(titles))if(norm(title).includes(q))add('link:'+key,icon,title,'پنل هتل')
 if(q){
  db.rooms.filter(r=>String(r.n).includes(q)).slice(0,4).forEach(r=>add('room:'+r.n,'rooms','اتاق '+fa(r.n),stateNames[status(r)]))
  db.bookings.filter(b=>[guest(b).name,b.n,'LP-'+b.id].some(v=>norm(v).includes(q))).slice(-6).reverse().forEach(b=>add('booking:'+b.id,'cal',guest(b).name,'اتاق '+fa(b.n)+' · '+stateNames[b.state]))
  db.guests.filter(g=>norm(g.name+g.contact).includes(q)).slice(-5).forEach(g=>add('guest:'+g.id,'guests',g.name,'پرونده مهمان'))
  db.requests.filter(r=>norm(r.detail+r.n+find('services',r.service).name).includes(q)).slice(0,4).forEach(r=>add('request:'+r.id,'request','اتاق '+fa(r.n),r.detail))
 }
 $('#matches').innerHTML=list.join('')||none('نتیجه‌ای پیدا نشد.')
}
function routeTo(key,sub){
 document.body.classList.remove('menuOpen')
 if(SHEET.open)SHEET.close()
 const h='#'+key+(sub?':'+sub:'')
 if(location.hash===h)loadPage();else location.hash=h
}
function act(a,id,arg,extra){
 const b=find('bookings',id)
 switch(a){
 case 'link':return routeTo(id,arg)
 case 'tab':tab=id;part=0;query='';history.replaceState(null,'','#'+page+(tab==='all'?'':':'+tab));return render()
 case 'dash':dashTab=id;return render()
 case 'menu':document.body.classList.toggle('menuOpen');return
 case 'part':part=+id;$('#results').innerHTML=listView();$('#main').scrollIntoView();return
 case 'close':SHEET.close();return
 case 'no':CONF.close();return
 case 'ok':CONF.close();confirmed?.();return
 case 'demo':return modal('نسخه نمایشی آلفا',`<h3>پنل مدیریت لاله پارک</h3><p>تمام مهمانان، رزروها، پرداخت‌ها و وضعیت اتاق‌ها نمونه هستند. تغییرات در همین مرورگر ذخیره می‌شوند و به سایت مهمان یا سامانه هتل ارسال نمی‌شوند. اطلاعات واقعی وارد نکنید.</p>${btn('link:settings','تنظیمات و بازنشانی','btn')}`)
 case 'search':modal('جستجو در پنل',`<input autofocus id="finder" type="search" placeholder="نام مهمان، شماره اتاق، کد رزرو یا خدمت"><div id="matches"></div>`);$('#finder').focus();return search('')
 case 'alerts':return modal('درخواست‌های باز',pending().map(r=>btn('request:'+r.id,I('request')+`<span>اتاق ${fa(r.n)} · ${esc(find('services',r.service).name)}<small>${esc(r.detail)}</small></span>${r.urgent?'<em>فوری</em>':''}`,'task')).join('')||none())
 case 'profile':return editCatalog('staff','0')
 case 'pick':calField=$(`input[name="${id}"]`);return calendar(+calField.value)
 case 'month':return calendar(calMonth+(+id>0?32:-1))
 case 'date':calField.value=id;calField.nextElementSibling.innerHTML=I('cal',17)+date(+id,true);CAL.close();calc('date');return
 case 'cancelCal':CAL.close();return
 case 'book':return bookForm(id,arg)
 case 'reservGuest':return bookForm(null,null,id)
 case 'guest':return guestForm(id)
 case 'room':return roomForm(id)
 case 'request':return requestForm(id,arg)
 case 'booking':return booking(id)
 case 'assign':return modal('انتخاب اتاق',select('roomTask','اتاق',db.rooms.filter(r=>!current(r.n)).map(r=>[r.n,fa(r.n)+' · '+stateNames[r.state]]))+btn('roomTask','مدیریت وضعیت','btn primary full'))
 case 'roomTask':return roomForm($('[name=roomTask]').value)
 case 'checkin':
  if(b.start>nowDay()||b.end<=nowDay())return fail('تاریخ اقامت را برای امروز تنظیم کنید.')
  if(status(room(b.n))!=='free')return fail('اتاق هنوز آماده نیست. وضعیت اتاق را از فهرست اتاق‌ها بررسی کنید.')
  return confirmAction('ورود مهمان به اتاق '+num(b.n)+' ثبت شود؟',()=>{b.state='in';commit('مهمان اتاق '+num(b.n)+' پذیرش شد')})
 case 'checkout':
  if(balance(b)>0)return fail('ابتدا مانده صورتحساب را تسویه کنید.')
  if(b.end>nowDay())return fail('برای خروج زودتر، ابتدا تاریخ خروج را اصلاح کنید.')
  if(pending().some(r=>r.n===b.n))return fail('ابتدا درخواست‌های باز این اتاق را تعیین تکلیف کنید.')
  return confirmAction('خروج مهمان ثبت و اتاق برای نظافت ارسال شود؟',()=>{
   b.state='out';b.left=nowDay();Object.assign(room(b.n),{state:'clean',staff:db.staff.find(p=>p.active&&p.team===2)?.id??null,note:'نظافت پس از خروج مهمان'});commit('خروج ثبت شد و اتاق به صف نظافت رفت')
  })
 case 'cancel':
  if(paid(b))return fail('رزرو دارای پرداخت ثبت شده است. لغو نیاز به بررسی مالی دارد.')
  return confirmAction('این رزرو لغو شود؟',()=>{b.state='cancel';commit('رزرو لغو شد')})
 case 'extend':return modal('تغییر تاریخ خروج',form('extend:'+id,dateField('end','تاریخ خروج جدید',b.end)))
 case 'invoice':return invoice(id)
 case 'pay':return modal('ثبت پرداخت نمونه',form('pay:'+id,field('amount','مبلغ (تومان)',balance(b),'number',`required min="1" max="${balance(b)}"`)+select('method','روش پرداخت',['کارت‌خوان','نقدی','انتقال بانکی'].map(v=>[v,v])),'ثبت پرداخت'))
 case 'extra':return modal('افزودن هزینه به اتاق',form('extra:'+id,field('label','عنوان هزینه')+field('amount','مبلغ (تومان)','','number','min="1" required max="99999999999"'),'ثبت هزینه'))
 case 'print':return window.print()
 case 'day':return modal('دریافت‌های '+date(+id,true),pair('جمع دریافت‌ها',money(income(+id)))+ledgerTable(db.ledger.filter(x=>x.day===+id)),true)
 case 'type':case 'staff':case 'section':case 'service':return editCatalog(a,id)
 case 'upload':return mediaForm()
 case 'photoView':return modal(imageOptions().find(x=>x[0]===id)[1],'<div class="fullPic">'+img(id)+'</div>'+(db.media.some(m=>m.key===id)?btn('removeUpload:'+id,'حذف از کتابخانه','btn danger full'):''),true)
 case 'removeUpload':return removeUpload(id)
 case 'photo':return photoEditor(id)
 case 'move':{const j=+arg+Number(extra);[photos[j],photos[arg]]=[photos[arg],photos[j]];return photoEditor(id,false)}
 case 'remove':photos.splice(+arg,1);return photoEditor(id,false)
 case 'photosave':find('types',id).photos=photos.slice();return commit('تصاویر تور در پنل به‌روزرسانی شد')
 case 'preview':return preview()
 case 'contentExport':return download(JSON.stringify({hotel:db.info,media:db.media,sections:db.sections,services:db.services,rooms:db.types},null,2),'content.json','application/json')
 case 'export':return exportFile()
 case 'backup':return download(JSON.stringify(db),'sample.json','application/json')
 case 'reset':return confirmAction('تغییرات همین پنل در این مرورگر پاک و نمونه اولیه بازیابی شود؟',()=>{db=seed(nowDay());commit('اطلاعات نمونه بازیابی شد')})
 }
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-a]')
 if(target)return act(...target.dataset.a.split(':'))
 const link=e.target.closest('a[href^="#"]')
 if(link){document.body.classList.remove('menuOpen');if(link.hash===location.hash)loadPage()}
 if([SHEET,CONF,CAL].includes(e.target)){const r=e.target.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()
 }
})
document.addEventListener('input',e=>{
 const t=e.target
 if(t.id==='filter'){query=t.value;part=0;$('#results').innerHTML=listView()}
 if(t.id==='finder')search(t.value)
 if(t.name==='rate')calc()
})
document.addEventListener('change',e=>{
 const t=e.target
 if(t.id==='period'){period=+t.value;return render()}
 if(t.id==='floor'||t.id==='typefilter'){if(t.id==='floor')floor=t.value;else filter=t.value;part=0;$('#results').innerHTML=listView()}
 if(t.name==='n')calc('n')
 if(t.name==='existing'){$('#newGuest').hidden=!!t.value;$$('#newGuest input').forEach(i=>i.disabled=!!t.value)}
 if(t.name==='service'){const s=find('services',t.value);$('[name=staff]').value=db.staff.find(p=>p.team===s.team&&p.active)?.id??''}
 if(t.name==='image')$('.cover img').src=asset(t.value)
 if(t.name==='newPic'&&t.value){photos.push(t.value);photoEditor($('[data-a^="photosave:"]').dataset.a.split(':')[1],false)}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.body.classList.remove('menuOpen')
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!SHEET.open){e.preventDefault();act('search')}
})
window.addEventListener('hashchange',loadPage)
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==loaded)location.reload()})
setInterval(()=>{$('#clock').textContent=fa(timeNow())},30000)
loadPage()
