'use strict';
const paths={
 dash:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 people:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87',
 calendar:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3M7 3v4m10-4v4M3 10h18M8 15l2.5 2.5L16 13',
 car:'M3 11l2-6q.3-1 2-1h10q1.7 0 2 1l2 6m-18 0h18m-18 0q-1 1-1 2v5h20v-5q0-1-1-2M3 18v2.5h3V18m12 0v2.5h3V18M5 14h2m10 0h2M2 9l2 1m18-1-2 1',
 store:'M4 11v10h16V11M3 8l2-5h14l2 5v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zm6 0 1-5m5 5-1-5M9 21v-6h6v6',
 report:'M3 3v17h18M7 15v-4m5 4V5m5 10V8',
 gear:'M10 2h4l.8 2.4 2.1 1.2 2.5-.5 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.5-.5-2.1 1.2L14 22h-4l-.8-2.4-2.1-1.2-2.5.5-2-3.5 1.8-1.9v-3L2.6 8.6l2-3.5 2.5.5 2.1-1.2ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
 bell:'M18 8a6 6 0 0 0-12 0q0 6-3 9h18q-3-3-3-9M10 21q2 2 4 0',
 down:'m6 9 6 6 6-6',left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',back:'M4 12h16m-6-6 6 6-6 6',
 add:'M5 12h14m-7-7v14',close:'M6 6l12 12M18 6 6 18',check:'m5 12 4 4L19 6',more:'M4 11h.1v1H4zM11.9 11h.1v1h-.1zM20 11h.1v1H20Z',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 eye:'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 phone:'M6 3h3l1 5-2.5 2q2.5 5 6.5 6.5l2-2.5 5 1v4q0 2-3 2C10 20 4 14 3 6q0-3 3-3Z',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21q0-6 8-6t8 6',
 card:'M5 5h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M7 15h4',
 send:'M21 3 3 10l8 3 3 8ZM11 13 21 3',
 edit:'m16 4 4 4M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15Z',
 trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 5v5m4-5v5',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',rise:'m5 17 13-13M6 4h12v12',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.4',
 web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2Q3 12 12 22 21 12 12 2',
 shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 12l3 3 5-6',
 box:'M3 7 12 2l9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10'
}
const I=(n,s=20)=>`<svg class="ico" width="${s}" height="${s}" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[n]}"/></svg>`
const btn=(a,txt,icon='',cls='btn',extra='')=>`<button type="button" class="${cls}" data-a="${a}" ${extra}>${icon?I(icon,18):''}${txt}</button>`
const ib=(a,icon,label,cls='ib')=>btn(a,'',icon,cls,`aria-label="${esc(label)}" title="${esc(label)}"`)
const link=(hash,title='مشاهده همه')=>`<a class="link" href="#${hash}">${title}${I('left',15)}</a>`
const pill=(txt,col='blue')=>`<span class="pill ${col}">${esc(txt)}</span>`
const pic=(c,cls='')=>c?.image?.startsWith('data:image/jpeg;base64,')?`<img alt="${esc(c.name)}" class="photo custom ${cls}" src="${esc(c.image)}">`:c?.pic>=0?`<span class="photo p${c.pic} ${cls}" role="img" aria-label="${esc(c.name)}"></span>`:`<span class="photo none ${cls}">${I('car',28)}</span>`
const avatar=l=>`<span class="avatar ${['sky','purple','green','orange','blue'][l.agent%5]}">${esc(l.name.split(/\s+/).slice(0,2).map(x=>x.slice(0,1)).join('‌'))}</span>`
const person=l=>`<span class="person">${avatar(l)}<span><b>${esc(l.name)}</b><small dir="ltr">${esc(fa(l.phone))}</small></span></span>`
const vehicle=c=>`<span class="person">${pic(c)}<b dir="ltr">${esc(c?.name||'بدون مدل')}</b></span>`
const options=(list,sel)=>list.map((it,i)=>{let [v,n]=Array.isArray(it)?it:[i,it];return `<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(n)}</option>`}).join('')
const choose=(name,list,sel,label,cl='')=>`<select name="${name}" class="${cl}" aria-label="${esc(label)}">${options(list,sel)}</select>`
const empty=(title,help='')=>`<div class="empty">${I('box',29)}<b>${title}</b>${help}</div>`
const nav=[['home','dash','داشبورد'],['customers','people','مشتریان'],['tasks','calendar','پیگیری‌ها'],['cars','car','خودروها'],['site','web','مدیریت سایت'],['reports','report','گزارش‌ها'],['settings','gear','تنظیمات']]
const titleMap={home:'داشبورد فروش',customers:'مشتریان',tasks:'پیگیری‌ها و بازدیدها',cars:'موجودی خودروها',site:'مدیریت سایت',reports:'گزارش فروش',settings:'تنظیمات مجموعه',preview:'پیش‌نمایش سایت'}
let route='home',q='',filter=-1,period=7,page=0,tab='today',assignee=-1
const dialog=$('#dialog'), shell=$('#shell')
let notice,closing
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.add('up');clearTimeout(notice);notice=setTimeout(()=>t.classList.remove('up'),3100)}
function popup(title,body,cls='',focus){
 clearTimeout(closing)
 dialog.className=cls
 dialog.innerHTML=`<div class="modal-head"><h2 id="dlgTitle">${esc(title)}</h2>${ib('close','close','بستن')}</div><div class="inside">${body}</div>`
 if(!dialog.open)dialog.showModal()
 document.body.classList.add('locked')
 $('.inside',dialog).scrollTop=0
 if(focus)$(focus,dialog)?.focus()
}
function closeDialog(immediate=false){
 if(!dialog.open)return
 function finish(){dialog.close();dialog.className='';dialog.innerHTML='';document.body.classList.remove('locked')}
 clearTimeout(closing)
 if(immediate)return finish()
 dialog.classList.add('closing');closing=setTimeout(finish,165)
}
const branchList=()=>db.branches.map(b=>b.name)
const brand=`<img class="brand" src="./logo.svg" alt="Lachin Khodro Aras">`
const credit=`<div class="credit" dir="ltr">Designed by <img src="./alpha.png" alt="Alpha Agency"></div>`
const due=()=>todos().filter(t=>!t.done&&t.date<=today())
function navLink([r,icon,name]){
 const n=r==='tasks'?due().length:0
 return `<a class="navlink ${route===r?'active':''}" ${route===r?'aria-current="page"':''} href="#${r}">${I(icon,21)}<span>${name}</span>${n?`<em>${fa(n)}</em>`:''}</a>`
}
function frame(){
 const b=choose('branchTop',[[-1,'همه شعب'],...branchList().map((x,i)=>[i,x])],branch,'انتخاب شعبه')
 return `<aside class="rail"><a class="logo" href="#home">${brand}</a><div class="navgroup">میز کار</div><nav>${nav.slice(0,3).map(navLink).join('')}</nav><div class="navgroup">نمایشگاه</div><nav>${nav.slice(3,6).map(navLink).join('')}</nav><div class="endrail">${navLink(nav[6])}<a class="navlink view-link" href="#preview">${I('eye')} پیش‌نمایش سایت${I('rise',15)}</a>${credit}</div></aside>
 <div class="workspace">
 <header class="bar"><a class="small-logo" href="#home">${brand}</a>${btn('search',`<span>جستجوی مشتری، خودرو یا شماره تماس</span><kbd dir="ltr">⌘ K</kbd>`,'search','search','aria-label="جستجو"')}
 <div class="barleft"><label class="branchpick">${I('pin',18)}${b}${I('down',16)}</label>${ib('alerts','bell','یادآوری‌ها','ib bell'+(due().length?' has':''))}
 <button class="profile" data-a="profile"><span class="avatar navy">م‌ف</span><span>مدیر فروش<small>لاچین خودرو</small></span>${I('down',15)}</button></div></header>
 <main id="main"></main><footer><button data-a="privacy">${I('info',15)}نسخه نمایشی · ذخیره در این مرورگر</button>${credit}</footer></div>
 <nav class="dock">${nav.slice(0,4).map(navLink).join('')}${btn('more','<span>بیشتر</span>','more','navlink '+(nav.slice(4).some(([r])=>r===route)?'active':''))}</nav>`
}
const primary=(a,txt,ic='add')=>btn(a,txt,ic,'btn primary')
const header=(actions='',sub='')=>`<div class="heading"><div><h1>${titleMap[route]}</h1><div class="subtitle">${sub||I('calendar',16)+date(today(),'long')}${route==='home'?'<button data-a="privacy" class="demo">دمو</button>':''}</div></div><div class="actions">${actions}</div></div>`
const panelTitle=(title,action='')=>`<div class="panelhead"><h2>${title}</h2>${action}</div>`
const numbers=(list,fn)=>list.reduce((v,item)=>v+Number(fn(item)),0)
const trend=(a,b)=>a===b?'بدون تغییر':!b?'جدید':fa(Math.abs(Math.round((a-b)*100/b)))+'٪'
function metrics(){
 const ls=people(),ts=todos(),cs=autos()
 const recent=ls.filter(l=>l.created>=day(-6))
 const won=ls.filter(l=>l.stage===4),live=ls.filter(l=>l.stage<4)
 const tiles=[
 ['customers/active','مشتریان فعال',live.length,'people','blue',`${num(recent.length)} درخواست در ۷ روز اخیر`],
 ['tasks','پیگیری امروز',ts.filter(t=>!t.done&&t.date===today()).length,'calendar','orange',`${num(ts.filter(t=>!t.done&&t.date<today()).length)} پیگیری عقب‌افتاده`],
 ['cars/available','خودروهای موجود',cs.filter(c=>!c.status).length,'car','purple',`${num(cs.filter(c=>c.status===1).length)} دستگاه رزرو شده`],
 ['reports/month','فروش قطعی',won.filter(l=>l.created>=day(-29)).length,'card','green','از درخواست‌های ۳۰ روز اخیر']
 ]
 return `<div class="metrics">${tiles.map(([id,label,n,icon,col,desc],i)=>`<a href="#${id}" class="tile"><div><span class="tileicon ${col}">${I(icon,22)}</span>${label}</div><strong>${num(n)}</strong><small>${desc}</small>${I('left',17)}</a>`).join('')}</div>`
}
function curve(values){
 let p=`M${values[0].join(' ')}`
 for(let i=1;i<values.length;i++){
  let [x,y]=values[i],[a,b]=values[i-1]
  p+=` C${a+(x-a)*.45},${b} ${x-(x-a)*.45},${y} ${x},${y}`
 }
 return p
}
function chart(){
 const list=people(),range=Array.from({length:period},(_,i)=>day(i-period+1))
 const vals=off=>range.map(d=>list.filter(l=>l.created===day(off,d)).length)
 const a=vals(0),b=vals(-period),sum=v=>numbers(v,n=>n),max=Math.max(4,Math.ceil(Math.max(...a,...b)/4)*4)
 const coords=arr=>arr.map((v,i)=>[600*i/(period-1),176-v*168/max]),line=curve(coords(a))
 const weekdays=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه']
 return `<section class="panel chart">${panelTitle('روند درخواست‌ها',choose('period',[[7,'۷ روز اخیر'],[14,'۱۴ روز اخیر'],[30,'۳۰ روز اخیر']],period,'بازه نمودار','short'))}
 <div class="totals"><strong>${num(sum(a))}</strong> درخواست ${sum(b)&&sum(a)!==sum(b)?`<span class="change ${sum(a)>sum(b)?'green':'red'}">${I('rise',14)}${trend(sum(a),sum(b))}</span>`:''}<span class="key"><i></i>این دوره<i></i>دوره قبل</span></div>
 <div class="plot" dir="ltr" role="group" aria-label="ورودی مشتریان در ${num(period)} روز اخیر">
 ${[0,1,2,3,4].map(t=>`<div class="tick" style="bottom:${t*168/176*25}%"><span>${fa(max*t/4)}</span></div>`).join('')}
 <svg viewBox="0 0 600 176" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#2975fb" stop-opacity=".25"/><stop offset="1" stop-color="#2975fb" stop-opacity=".008"/></linearGradient></defs>
 <path d="${line} L600 176 L0 176Z" fill="url(#fade)"/><path class="previous" d="${curve(coords(b))}"/><path class="current" d="${line}"/></svg>
 ${coords(a).map(([x,y],i)=>`<button type="button" style="left:${x/6}%;width:${100/period}%;--h:${y*100/176}%" class="point ${i===0?'first':i===period-1?'last':''}" aria-label="${date(range[i])}، ${fa(a[i])} درخواست"><i></i><span dir="rtl">${date(range[i])}<br>${num(a[i])} درخواست<br>دوره قبل ${num(b[i])}</span></button>`).join('')}
 ${range.map((d,i)=>period===7||i%(period===30?6:3)===0||i===period-1?`<span class="xlab" style="left:${i*100/(period-1)}%">${period===7?weekdays[new Date(d+'T12:00Z').getUTCDay()]:date(d,'tiny')}</span>`:'').join('')}</div>
 </section>`
}
function agenda(list,compact=false){
 return list.length?list.map(t=>{
 const l=lead(t.lead)
 return `<div class="plan ${t.done?'done':''}">
 <button type="button" class="check" aria-pressed="${t.done}" aria-label="انجام پیگیری ${esc(l.name)}" data-a="done:${t.id}">${I('check',14)}</button>
 <button class="task" data-a="task:${t.id}"><span class="text"><b>${types[t.type]} ${[0,3].includes(t.type)?'با ':''}${esc(l.name)}</b><small>${esc(car(l.model)?.name)}${compact?'':' · '+esc(db.team[l.agent])}${!compact&&t.note?' · '+esc(t.note):''}</small></span><span class="time ${!t.done&&t.date<today()?'late':''}">${fa(t.time)}${!compact?`<small>${nice(t.date)}</small>`:''}</span></button>
 ${compact?'':ib('show:'+l.id,'user','پرونده مشتری')}
 </div>`}).join(''):empty('پیگیری‌ای در این بخش ندارید.',primary('newtask','ثبت پیگیری'))
}
function table(list,short=false){
 if(!list.length)return empty('درخواستی با این مشخصات پیدا نشد.',btn('clear','پاک کردن فیلترها'))
 return `<div class="records ${short?'slim':''}"><div class="tr th"><span>نام مشتری</span><span>خودروی درخواستی</span><span>شعبه</span><span>کارشناس</span><span>وضعیت</span><span></span></div>${list.map(l=>`<button class="tr" data-a="show:${l.id}">${person(l)}${vehicle(car(l.model))}<span class="place">${esc(db.branches[l.branch].name)}</span><span class="seller">${esc(db.team[l.agent])}</span>${pill(stages[l.stage],colors[l.stage])}${I('left',16)}</button>`).join('')}</div>`
}
function dashboard(){
 const list=todos().filter(t=>t.date===today()).sort((a,b)=>+a.done-+b.done),ls=people()
 return header(primary('customer','مشتری جدید'))+metrics()+`<div class="overview">${chart()}<section class="panel agenda">${panelTitle('برنامه امروز',link('tasks'))}<div class="planlist">${agenda(list.slice(0,4),true)}</div></section></div><section class="panel last">${panelTitle('آخرین درخواست‌ها',link('customers'))}${table(ls.slice(0,5),true)}</section>`
}
const entries=(a,all='همه')=>[[-1,all],...a.map((v,i)=>[i,v])]
const match=(l,s)=>[l.name,l.phone,car(l.model)?.name,car(l.model)?.fa,db.team[l.agent]].some(k=>norm(k).includes(norm(s)))
const matched=()=>people().filter(l=>match(l,q)&&(assignee<0||l.agent===assignee)&&(filter===-1||l.stage===filter||filter===6&&l.stage<4))
const searchField=hint=>`<label class="inlineSearch">${I('search',18)}<input type="search" name="filterText" placeholder="${hint}" aria-label="${hint}" value="${esc(q)}"></label>`
function leadResults(){
 const ls=matched(),n=ls.length,start=page*12
 return table(ls.slice(start,start+12))+`<div class="pagination"><span>${num(n)} مشتری</span><div>${btn('prev',I('right',17),'','ib',page===0?'disabled aria-label="قبلی"':'aria-label="قبلی"')} ${fa(page+1)} از ${fa(Math.max(Math.ceil(n/12),1))} ${btn('next',I('left',17),'','ib',n<=start+12?'disabled aria-label="بعدی"':'aria-label="بعدی"')}</div></div>`
}
function customers(){
 return header(btn('export','خروجی CSV','download','btn soft')+primary('customer','مشتری جدید'),`${num(people().length)} پرونده مشتری`)+`<section class="panel space"><div class="filters">${searchField('نام، موبایل یا خودرو')}${choose('filter',entries([...stages,'مشتریان فعال'],'همه وضعیت‌ها'),filter,'وضعیت')}${choose('agentFilter',entries(db.team,'همه کارشناسان'),assignee,'کارشناس')}</div><div id="results">${leadResults()}</div></section>`
}
function tasks(){
 const lists={today:['امروز',t=>t.date===today()],overdue:['عقب‌افتاده',t=>!t.done&&t.date<today()],future:['آینده',t=>!t.done&&t.date>today()],done:['انجام شده',t=>t.done]}
 let all=todos().filter(t=>assignee<0||lead(t.lead).agent===assignee)
 return header(primary('newtask','ثبت پیگیری'))+`<section class="panel space"><div class="filters"><div class="tabs">${Object.entries(lists).map(([k,[n,f]])=>btn('tab:'+k,n+' '+num(all.filter(f).length),'',tab===k?'sel':'')).join('')}</div>${choose('agentFilter',entries(db.team,'همه کارشناسان'),assignee,'کارشناس')}</div>${agenda(all.filter(lists[tab][1]))}</section>`
}
function carsResults(){
 let data=autos().filter(c=>(filter===-1||c.status===filter)&&norm(c.name+c.fa+c.year+c.trim+c.paint).includes(norm(q)))
 return data.length?`<div class="vehicles">${data.map(c=>`<article class="panel vcard"><button data-a="editcar:${c.id}" class="vehicleImg">${pic(c)}${pill(stocks[c.status],['green','orange','grey','blue'][c.status])}</button>
 <div class="vinfo"><h2 dir="ltr">${esc(c.name)}</h2><p>${fa(c.year)} · ${esc(c.paint)} · ${esc(db.branches[c.branch].name)}</p><strong>${formatPrice(c.price)}</strong>
 <div class="vfoot">${btn('editcar:'+c.id,'ویرایش','edit','link')}${btn('visible:'+c.id,c.show?'نمایش در سایت':'مخفی از سایت','',`toggle ${c.show?'on':''}`,`role="switch" aria-checked="${c.show}"`)}</div></div></article>`).join('')}</div>`:empty('خودرویی برای نمایش پیدا نشد.',btn('clear','پاک کردن فیلترها'))
}
function carsPage(){
 return header(primary('editcar','خودروی جدید'),`${fa(autos().length)} خودرو در فهرست شعب انتخابی`)+`<div class="filters standalone">${searchField('مدل، سال یا رنگ خودرو')}${choose('filter',entries(stocks,'همه وضعیت‌ها'),filter,'وضعیت خودرو')}</div><div id="results">${carsResults()}</div>`
}
const field=(title,inner,wide=false)=>`<label class="field ${wide?'wide':''}"><span>${title}</span>${inner}</label>`
const input=(name,value='',more='')=>`<input name="${name}" maxlength="80" autocomplete="off" ${more} value="${esc(value)}">`
const note=(name,v='',rows=3)=>`<textarea rows="${rows}" name="${name}" maxlength="800">${esc(v)}</textarea>`
const submit=(txt='ذخیره تغییرات')=>`<button class="btn primary" type="submit">${I('check',17)}${txt}</button>`
const actions=(txt,extra='')=>`<div class="formactions">${extra}${submit(txt)}${btn('close','انصراف','','btn soft')}</div>`
const visible=()=>db.cars.filter(c=>c.show)
const feature=()=>visible().find(c=>c.id===db.site.feature)||visible()[0]
function featureArt(c){
 return !c?'':c.pic===5?`<img src="./hero.webp" alt="${esc(c.name)}">`:pic(c)
}
function site(){
 const s=db.site,feat=feature()
 return header(`<a class="btn primary" href="#preview">${I('eye',18)}پیش‌نمایش سایت</a>`,'تغییرات فقط در پیش‌نمایش پنل اعمال می‌شوند.')+`<div class="two">
 <form data-form="site" class="panel pad">${panelTitle('صفحه اصلی')}<div class="forms">
 ${field('عنوان اصلی',input('headline',s.headline,'required'),true)}${field('متن معرفی',note('sub',s.sub),true)}
 ${field('خودروی شاخص',choose('feature',visible().map(c=>[c.id,c.name]),feat?.id,'خودروی شاخص'),true)}
 ${field('حساب اینستاگرام',input('instagram',s.instagram,'dir="ltr" pattern="[A-Za-z0-9._]{1,30}" required'),true)}
 </div><div class="formactions">${submit('ذخیره در نسخه نمایشی')}</div></form>
 <div><div class="panel mini">${featureArt(feat)}<div class="pad"><h2>${esc(s.headline)}</h2><p>${esc(s.sub)}</p><b dir="ltr">${esc(feat?.name)}</b></div></div>
 <section class="panel pad mt">${panelTitle('ویترین خودروها',link('cars','مدیریت خودروها'))}<p>${num(visible().length)} خودرو از ${num(db.cars.length)} خودرو در پیش‌نمایش دیده می‌شود.</p></section></div></div>
 <section class="panel pad mt">${panelTitle('اطلاعات شعب')}<div class="branchlist">${db.branches.map((b,i)=>`<button data-a="branch:${i}" class="row">${I('pin')}<span><b>${esc(b.name)}</b><small>${esc(b.address)}</small></span><b dir="ltr">${esc(fa(b.phone))}</b>${I('edit',17)}</button>`).join('')}</div></section>`
}
function preview(){
 const feat=feature(),s=db.site
 return `<div class="preview"><div class="previewbar"><a href="#site">${I('back',19)} بازگشت به مدیریت</a><span>پیش‌نمایش آزمایشی</span></div><section class="showhero">${featureArt(feat)}<div>${brand}<h1>${esc(s.headline)}</h1><p>${esc(s.sub)}</p>${feat?`<h2 dir="ltr">${esc(feat.name)}</h2>${primary('request:'+feat.id,'درخواست مشاوره','phone')}`:''}</div></section>
 <div class="showbody"><h2>ویترین خودروها</h2><div class="vehicles">${visible().map(c=>`<article class="panel vcard">${pic(c)}<div class="vinfo"><h2 dir="ltr">${esc(c.name)}</h2><p>${fa(c.year)} · ${esc(c.paint)} · ${esc(c.trim)}</p><p>${esc(c.desc)}</p><strong>${formatPrice(c.price)}</strong><div class="vfoot">${pill(stocks[c.status],['green','orange','grey','blue'][c.status])}${btn('request:'+c.id,'درخواست مشاوره','phone','link')}</div></div></article>`).join('')||empty('هیچ خودرویی برای نمایش انتخاب نشده است.')}</div>
 <section class="panel pad mt">${panelTitle('شعب لاچین خودرو')}<div class="branchlist">${db.branches.map(b=>`<div class="row">${I('pin')}<span><b>${esc(b.name)}</b><small>${esc(b.address)}</small></span><b dir="ltr">${esc(fa(b.phone))}</b></div>`).join('')}</div><p dir="ltr">@${esc(s.instagram)}</p></section></div>${credit}</div>`
}
function bars(pairs,photo=false){
 const max=Math.max(...pairs.map(p=>p[1]),1)
 return pairs.map(([label,v,c])=>`<div class="brow">${photo?pic(c):''}<div><span>${esc(label)}<b>${num(v)}</b></span><div class="meter"><i style="width:${100*v/max}%"></i></div></div></div>`).join('')
}
function reports(){
 const data=people().filter(l=>l.created>=day(1-period)),won=data.filter(l=>l.stage===4)
 return header(btn('export','خروجی CSV','download'),`از ${date(day(1-period))} تا ${date(today())}`)+`<div class="two">${chart()}<section class="panel pad">${panelTitle('مسیر فروش',pill('نرخ تبدیل '+fa(data.length?Math.round(100*won.length/data.length):0)+'٪','green'))}${bars(stages.map((s,i)=>[s,data.filter(l=>l.stage===i).length]))}</section>
 <section class="panel pad">${panelTitle('تقاضا به تفکیک خودرو')}${bars(db.cars.map(c=>[c.name,data.filter(l=>l.model===c.id).length,c]).sort((a,b)=>b[1]-a[1]),true)}</section><section class="panel pad">${panelTitle('منبع درخواست‌ها')}${bars(sources.map((s,i)=>[s,data.filter(l=>l.source===i).length]))}</section></div>
 <section class="panel pad mt">${panelTitle('عملکرد کارشناسان')}<div class="agentrow th"><span>کارشناس</span><span>درخواست</span><span>فروش</span><span>نرخ تبدیل</span></div>${db.team.map((n,i)=>{let all=data.filter(l=>l.agent===i).length,w=won.filter(l=>l.agent===i).length;return `<div class="agentrow"><b>${esc(n)}</b><span>${num(all)}</span><span>${num(w)}</span><span>${all?fa(Math.round(100*w/all))+'٪':'—'}</span></div>`}).join('')}</section>`
}
const disclaimer='اطلاعات این دمو فقط در مرورگر فعلی ذخیره می‌شود. برای آزمایش از نام و شماره ساختگی استفاده کنید. تغییرات به سایت اصلی یا پیامک متصل نیست.'
function settings(){
 return header('','تنظیمات مشترک همه شعب')+`<div class="two"><section class="panel pad">${panelTitle('کارشناسان فروش',btn('staff','کارشناس جدید','add','link'))}${db.team.map((n,i)=>`<button class="row" data-a="staff:${i}">${I('user')}<span>${esc(n)}</span>${I('edit',16)}</button>`).join('')}</section>
 <section class="panel pad">${panelTitle('داده‌های نمایشی')}<p>${disclaimer}</p><div class="buttonrow">${btn('export','دریافت لیست مشتریان','download')}${btn('reset','بازنشانی دمو','trash','btn danger')}</div><p>برای افزودن پنل به صفحه اصلی آیفون، در Safari از بخش Share گزینه Add to Home Screen را انتخاب کنید.</p></section></div>
 <section class="panel pad mt">${panelTitle('فعالیت‌های اخیر')}${db.logs.slice(0,12).map(x=>`<div class="row">${I('clock',17)}<span>${esc(x.text)}</span><small>${nice(x.date)} · ${fa(x.time)}</small></div>`).join('')||empty('هنوز تغییری ثبت نشده است.')}</section>`
}
function render(){
 document.title=titleMap[route]+' | مدیریت لاچین خودرو'
 if(route==='preview'){shell.innerHTML=preview();return}
 shell.innerHTML=frame()
 $('#main').innerHTML=({home:dashboard,customers,tasks,cars:carsPage,site,reports,settings})[route]()
}
function change(){
 closeDialog(true)
 const [key,sub]=location.hash.slice(1).split('/')
 route=Object.hasOwn(titleMap,key)?key:'home'
 if(sub==='month')period=30
 q='';filter=sub==='active'?6:sub==='available'?0:-1;page=0;assignee=-1;tab='today'
 render()
 if(route==='customers'&&lead(sub))showLead(sub)
 window.scrollTo(0,0)
}
const form=(kind,id,body,caption,extra='')=>`<form data-form="${kind}" data-id="${id||''}"><div class="forms">${body}</div>${actions(caption,extra)}</form>`
const sel=(label,name,arr,value,wide=false)=>field(label,choose(name,arr,value,label),wide)
const req='required pattern=".*\\S.*"'
const warning=`<div class="hint wide">${I('info',17)}<span>نسخه نمایشی است. از نام و شماره واقعی استفاده نکنید.</span></div>`
function customerForm(id='',request=''){
 let l=lead(id),r=car(request),cur=l??{name:'',phone:'',branch:request?r.branch:Math.max(branch,0),agent:0,model:request||autos()[0]?.id||db.cars[0].id,goal:0,stage:0,source:0,note:''}
 popup(r?'درخواست مشاوره':l?'ویرایش پرونده':'ثبت مشتری جدید',form(r?'request':'customer',id,
 warning+field('نام و نام خانوادگی',input('name',cur.name,req+' minlength="2" placeholder="نام مشتری"'))+
 field('شماره موبایل',input('phone',cur.phone,'inputmode="tel" dir="ltr" placeholder="09…" required'))+
 sel('خودرو','model',(r?visible():db.cars).map(c=>[c.id,c.name]),cur.model)+sel('شعبه','branch',branchList(),cur.branch)+
 sel('موضوع درخواست','goal',goals,cur.goal,r?true:false)+
 (r?'':sel('کارشناس مسئول','agent',db.team,cur.agent)+sel('وضعیت فروش','stage',stages,cur.stage)+sel('مسیر آشنایی','source',sources,cur.source))+
 field('توضیحات',note('note',cur.note),true),r?'ثبت درخواست آزمایشی':l?'ذخیره تغییرات':'ثبت مشتری'),'',l?'':'[name=name]')
}
function showLead(id){
 const l=lead(id),c=car(l.model),ts=db.tasks.filter(t=>t.lead===id&&!t.done).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))
 let rows=[['موضوع',goals[l.goal]],['مسیر آشنایی',sources[l.source]],['شعبه',db.branches[l.branch].name],['کارشناس',db.team[l.agent]]]
 popup('پرونده مشتری',`<div class="leadhead">${person(l)}${btn('customer:'+id,'ویرایش','edit','link')}</div>
 <div class="leadcar">${vehicle(c)}${choose('stageQuick',stages,l.stage,'وضعیت فروش','short')}<input type="hidden" id="leadid" value="${id}"></div>
 <div class="info">${rows.map(([label,value])=>`<div><small>${label}</small><b>${esc(value)}</b></div>`).join('')}</div>
 ${l.note?`<p class="copy">${esc(l.note)}</p>`:''}
 ${panelTitle('پیگیری‌ها',btn('newtask:'+id,'زمان‌بندی','add','link'))}${ts.length?agenda(ts):'<small>پیگیری بازی ندارید.</small>'}
 <form class="addnote" data-form="log" data-id="${id}">${input('body','','placeholder="یادداشت یا نتیجه تماس" aria-label="یادداشت" '+req)}<button class="btn primary">ثبت</button></form>
 <div class="timeline">${l.events.map(e=>`<div><span>${esc(e.text)}</span><small>${nice(e.date)} ${fa(e.time||'')}</small></div>`).join('')}</div>
 <div class="formactions">${btn('customer:'+id,'ویرایش پرونده','edit','btn soft')}${btn('remove:'+id,'حذف پرونده','trash','link danger')}</div>`,'detail')
}
function taskForm(id='',leadid=''){
 const t=task(id),options=people().filter(c=>c.stage<4||c.id===leadid||c.id===t?.lead)
 if(!options.length&&!t&&!leadid)return popup('ثبت پیگیری',empty('ابتدا یک مشتری فعال ثبت کنید.',primary('customer','مشتری جدید')))
 if((t||leadid)&&!options.some(l=>l.id===(leadid||t?.lead)))options.unshift(lead(t?.lead||leadid))
 const arr=Array.from({length:120},(_,i)=>[day(i),i<=1?nice(day(i))+' · '+date(day(i)):date(day(i),'long')])
 if(t&&!arr.some(([v])=>v===t.date))arr.unshift([t.date,date(t.date,'long')])
 popup(t?'جزئیات پیگیری':'ثبت پیگیری',form('task',id,
 sel('مشتری','lead',options.map(l=>[l.id,l.name+' · '+car(l.model).name]),t?.lead||leadid,true)+
 sel('نوع پیگیری','type',types,t?.type||0)+field('ساعت تهران',input('time',t?.time||'11:00','type="time" required dir="ltr"'))+
 sel('تاریخ','date',arr,t?.date||today(),true)+field('یادداشت',note('note',t?.note||''),true)+(t?`<label class="checkline wide"><input type="checkbox" name="finished" ${t.done?'checked':''}> انجام شده</label>`:''),
 t?'ذخیره تغییرات':'ثبت پیگیری',t?ib('deleteTask:'+id,'trash','حذف پیگیری','ib danger'):''))
}

async function uploadPhoto(input){
 const f=input.form, file=input.files[0],status=$('.imageStatus',f),button=$('[type=submit]',f)
 if(!file)return
 input.setCustomValidity('')
 if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>12*1024*1024){
  input.value='';status.textContent='یک تصویر JPG، PNG یا WebP تا ۱۲ مگابایت انتخاب کنید.';return
 }
 const u=URL.createObjectURL(file),im=new Image()
 button.disabled=true;status.textContent='در حال آماده‌سازی عکس…'
 try{
  im.src=u;await im.decode()
  const canvas=document.createElement('canvas')
  const r=Math.min(1,1200/im.naturalWidth,900/im.naturalHeight)
  canvas.width=Math.max(1,Math.round(im.naturalWidth*r))
  canvas.height=Math.max(1,Math.round(im.naturalHeight*r))
  const g=canvas.getContext('2d')
  g.fillStyle='#edf2f8';g.fillRect(0,0,canvas.width,canvas.height);g.drawImage(im,0,0,canvas.width,canvas.height)
  let src=canvas.toDataURL('image/jpeg',.80)
  if(src.length>480000)src=canvas.toDataURL('image/jpeg',.58)
  if(src.length>600000)throw new Error()
  f.localPhoto=src
  const sel=$('[name=pic]',f)
  if(!$('option[value="-2"]',sel))sel.add(new Option('عکس انتخابی','-2'))
  sel.value='-2'
  status.innerHTML=pic({image:src,name:'تصویر انتخابی'})+'عکس آماده ذخیره است.'
 }catch{
  status.textContent='نشد عکس را باز کرد. فایل کوچک‌تری انتخاب کنید.'
 }finally{
  URL.revokeObjectURL(u);button.disabled=false;input.value=''
 }
}

function carForm(id){
 const c=car(id)||{name:'',fa:'',paint:'',trim:'',branch:Math.max(branch,0),pic:-1,year:2025,price:'',status:0,show:false,desc:''}
 popup(id?'ویرایش خودرو':'افزودن خودرو',form('vehicle',id,
 field('نام انگلیسی خودرو',input('name',c.name,'dir="ltr" '+req))+field('نام فارسی',input('fa',c.fa,req))+
 field('سال مدل (میلادی)',input('year',c.year,'dir="ltr" inputmode="numeric" required'))+field('رنگ بدنه',input('paint',c.paint,req))+
 field('تیپ خودرو',input('trim',c.trim))+sel('شعبه','branch',branchList(),c.branch)+
 field('قیمت به تومان',input('price',c.price,'inputmode="numeric" placeholder="استعلام قیمت"'))+sel('وضعیت','status',stocks,c.status)+
 sel('تصویر ویترین','pic',[...(c.image?[[-2,'عکس انتخابی']]:[]),[-1,'بدون تصویر'],...models.map((m,i)=>[i,m[0]])],c.image?-2:c.pic,true)+
 `<div class="wide upload"><label>بارگذاری عکس خودرو<input aria-label="بارگذاری عکس خودرو" type="file" id="uploadPhoto" accept="image/jpeg,image/png,image/webp"></label><span class="imageStatus" aria-live="polite">${c.image?pic(c):'JPG، PNG یا WebP تا ۱۲ مگابایت'}</span></div>`+
 field('متن معرفی',note('desc',c.desc,2),true)+`<label class="checkline wide"><input type="checkbox" name="listed" ${c.show?'checked':''}> نمایش در پیش‌نمایش سایت</label>`,
 id?'ذخیره خودرو':'ثبت خودرو',id&&!db.leads.some(l=>l.model===id)?ib('deleteCar:'+id,'trash','حذف خودرو','ib danger'):''))
}
function findItems(s=''){
 let list=people().filter(l=>match(l,s)).slice(0,8),cs=autos().filter(c=>norm(c.name+c.fa+c.year+c.paint).includes(norm(s))).slice(0,8)
 return `<h3>مشتریان</h3>${list.map(l=>`<button class="row" data-a="show:${l.id}">${person(l)}${pill(stages[l.stage],colors[l.stage])}</button>`).join('')||'<small>مشتری پیدا نشد.</small>'}<h3>خودروها</h3>${cs.map(c=>`<button class="row" data-a="editcar:${c.id}">${vehicle(c)}${I('left',16)}</button>`).join('')||'<small>خودرو پیدا نشد.</small>'}`
}
function branchForm(i){
 const b=db.branches[i]
 popup('ویرایش اطلاعات شعبه',form('branch',i,field('نام شعبه',input('name',b.name,req),true)+field('تلفن',input('phone',b.phone,'inputmode="tel" dir="ltr"'),true)+field('نشانی',note('address',b.address),true),'ذخیره در پیش‌نمایش'))
}
function ask(action,title,copy){popup(title,`<p>${copy}</p><div class="formactions">${btn('confirm:'+action,'تأیید','','btn danger')}${btn('close','انصراف','','btn soft')}</div>`,'compact')}
function act(action){
 const [a,id,sub]=action.split(':'),l=lead(id),t=task(id),c=car(id)
 switch(a){
 case 'close':return closeDialog()
 case 'privacy':return popup('نسخه نمایشی لاچین خودرو',`<p>${disclaimer}</p><p>این لینک عمومی است. برای کار با اطلاعات واقعی به حساب کاربری و پایگاه داده اختصاصی نیاز است.</p><a class="btn primary" href="#preview">ورود به پیش‌نمایش سایت</a>`,'compact')
 case 'alerts':return popup('یادآوری‌های امروز',due().length?agenda(due()):empty('پیگیری سررسیدشده ندارید.')+link('tasks','برنامه پیگیری'))
 case 'profile':case 'more':return popup('مدیریت لاچین خودرو',`<nav class="extra">${nav.slice(4).map(navLink).join('')}<a href="#preview" class="navlink">${I('eye')}پیش‌نمایش سایت</a>${btn('privacy','درباره دمو','info','navlink')}</nav>`,'compact')
 case 'search':return popup('جستجو',`<div class="inlineSearch">${I('search')}${input('lookup','','aria-label="جستجو" placeholder="نام، شماره تلفن یا خودرو" type="search"')}</div><div id="searchlist">${findItems()}</div>`,'','[name=lookup]')
 case 'customer':return customerForm(id)
 case 'request':return customerForm('',id)
 case 'show':return showLead(id)
 case 'task':return taskForm(id)
 case 'newtask':return taskForm('',id)
 case 'done':{
   const from=dialog.open?$('#leadid')?.value||'alerts':''
   t.done=!t.done
   const msg=types[t.type]+(t.done?' انجام شد':' به برنامه برگشت')
   historyItem(lead(t.lead),msg);save(msg);render()
   if(from==='alerts')act('alerts');else if(from)showLead(from)
   return
 }
 case 'clear':filter=-1;q='';page=0;assignee=-1;break
 case 'prev':page=Math.max(0,page-1);break
 case 'next':page++;break
 case 'tab':tab=id;break
 case 'editcar':return carForm(id)
 case 'visible':c.show=!c.show;save(c.show?'خودرو در ویترین نمایشی قرار گرفت':'خودرو از ویترین نمایشی پنهان شد');break
 case 'branch':return branchForm(id)
 case 'staff':return popup('کارشناس فروش',form('staff',id,field('نام و نام خانوادگی',input('name',db.team[id]||'',req),true),'ذخیره'))
 case 'reset':return ask('reset','بازنشانی نسخه نمایشی','تمام تغییرات پنل روی این مرورگر پاک می‌شود و داده‌های نمونه برمی‌گردند. ادامه می‌دهید؟')
 case 'remove':return ask('remove:'+id,'حذف پرونده','پرونده '+esc(l.name)+' و تمام پیگیری‌های مربوط به آن حذف شوند؟')
 case 'deleteTask':return ask('deleteTask:'+id,'حذف پیگیری','این پیگیری از برنامه حذف شود؟')
 case 'deleteCar':return ask('deleteCar:'+id,'حذف خودرو','خودرو از فهرست موجودی و ویترین حذف شود؟')
 case 'confirm':{
   closeDialog(true)
   if(id==='reset'){db=seed();setBranch(-1);save('داده‌های نمونه بازنشانی شد')}
   if(id==='remove'){db.leads=db.leads.filter(x=>x.id!==sub);db.tasks=db.tasks.filter(x=>x.lead!==sub);page=0;save('پرونده حذف شد')}
   if(id==='deleteTask'){historyItem(lead(task(sub).lead),'پیگیری حذف شد');db.tasks=db.tasks.filter(x=>x.id!==sub);save('پیگیری حذف شد')}
   if(id==='deleteCar'&&!db.leads.some(x=>x.model===sub)){db.cars=db.cars.filter(x=>x.id!==sub);save('خودرو حذف شد')}
   break
 }
 case 'export':return exportCSV()
 }
 render()
}
function setBranch(v){branch=v;page=0;try{sessionStorage.setItem(PREF,String(v))}catch{}}
function exportCSV(){
 const rows=route==='reports'?people().filter(l=>l.created>=day(1-period)):matched()
 const csv=[['نام مشتری','شماره','خودرو','درخواست','شعبه','وضعیت','کارشناس','ثبت','مسیر آشنایی'],...rows.map(l=>[l.name,l.phone,car(l.model).name,goals[l.goal],db.branches[l.branch].name,stages[l.stage],db.team[l.agent],date(l.created,'long'),sources[l.source]])].map(row=>row.map(v=>'"'+String(v).replace(/^[\s]*[=+\-@\t\r]/,"'$&").replace(/"/g,'""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));a.download='Lachin-customers-'+today()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function invalid(f,n,text){
 const el=f.elements.namedItem(n)
 el.setCustomValidity(text);el.reportValidity();el.addEventListener('input',()=>el.setCustomValidity(''),{once:true})
}
function submitForm(f){
 const kind=f.dataset.form,id=f.dataset.id,l=lead(id),t=task(id),c=car(id),v=Object.fromEntries([...new FormData(f)].map(([k,x])=>[k,x.trim()]))
 for(const name of ['stage','pic','type','agent','goal','branch','source','status'])if(name in v)v[name]=+v[name]
 let show='',msg=''
 if(kind==='customer'||kind==='request'){
  v.phone=en(v.phone).replace(/[\s‐-]/g,'')
  if(!/^09\d{9}$/.test(v.phone)&&(!l||v.phone!==l.phone.replace(/\s/g,'')))return invalid(f,'phone','شماره موبایل ۱۱ رقمی با ۰۹ وارد کنید.')
  if(l&&v.phone===l.phone.replace(/\s/g,''))v.phone=l.phone
  if(l){
   if(v.stage!==l.stage)historyItem(l,'تغییر وضعیت به '+stages[v.stage])
   else historyItem(l,'ویرایش مشخصات مشتری')
   Object.assign(l,v);msg='پرونده به‌روز شد';show=l.id
  }else{
   const item={id:uid(),created:today(),stage:0,agent:0,source:0,events:[],...v}
   historyItem(item,kind==='request'?'درخواست از پیش‌نمایش سایت':'مشتری ثبت شد')
   db.leads.unshift(item);page=0;msg='درخواست ثبت شد';show=item.id
   if(kind==='request'){
    if(branch!==-1&&branch!==item.branch)setBranch(item.branch)
    save(msg)
    return popup('درخواست آزمایشی ثبت شد',`<p>درخواست ${esc(item.name)} در پرونده مشتریان همین نسخه ذخیره شد. پیامی ارسال نشد.</p><a class="btn primary" href="#customers/${item.id}">مشاهده پرونده در پنل</a>`,'compact')
   }
  }
  if(branch>=0&&branch!==v.branch)setBranch(v.branch)
 }else if(kind==='log'){
  historyItem(l,v.body);show=id;msg='یادداشت ثبت شد'
 }else if(kind==='task'){
  const data={lead:v.lead,type:v.type,time:v.time,date:v.date,note:v.note,done:!!v.finished}
  if(t){if(t.lead!==v.lead)historyItem(lead(t.lead),'پیگیری به پرونده دیگری منتقل شد');Object.assign(t,data)}else db.tasks.push({...data,id:uid()})
  msg=v.finished?'پیگیری انجام شد':'زمان '+types[v.type]+' ثبت شد'
  historyItem(lead(v.lead),msg+' · '+date(v.date)+' ساعت '+fa(v.time))
  tab=v.finished?'done':v.date===today()?'today':v.date<today()?'overdue':'future'
  if(route==='customers')show=v.lead
 }else if(kind==='vehicle'){
  v.year=Number(en(v.year));v.price=en(v.price).replace(/[٬,\s]/g,'')
  if(!Number.isInteger(v.year)||v.year<1900||v.year>2100)return invalid(f,'year','سال میلادی ۴ رقمی وارد کنید.')
  if(v.price&&!/^[1-9][0-9]{0,14}$/.test(v.price))return invalid(f,'price','قیمت را به تومان و به‌صورت عدد مثبت وارد کنید.')
  v.show=!!v.listed;delete v.listed
  v.image=v.pic===-2?(f.localPhoto||c?.image):''
  if(v.image&&db.cars.filter(x=>x.id!==id).reduce((n,x)=>n+(x.image?.length||0),v.image.length)>3400000)return invalid(f,'pic','فضای عکس‌های دمو پر است. عکس کوچک‌تری انتخاب کنید یا تصویری را از ویترین بردارید.')
  if(c)Object.assign(c,v);else db.cars.unshift({id:uid(),...v})
  if(branch>=0&&branch!==v.branch)setBranch(v.branch)
  q='';filter=-1;msg='خودرو ذخیره شد'
 }else if(kind==='site'){
  db.site=v;msg='پیش‌نمایش سایت به‌روز شد'
 }else if(kind==='branch'){
  v.phone=en(v.phone).replace(/[ -]/g,'')
  if(v.phone&&!/^0\d{10}$/.test(v.phone))return invalid(f,'phone','شماره ۱۱ رقمی وارد کنید یا فیلد را خالی بگذارید.')
  db.branches[id]=v;msg='اطلاعات شعبه ذخیره شد'
 }else if(kind==='staff'){
  if(id)db.team[id]=v.name;else db.team.push(v.name)
  msg='کارشناس ذخیره شد'
 }
 save(msg);render()
 if(show)showLead(show);else closeDialog()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]'),a=e.target.closest('a[href^="#"]')
 if(b)act(b.dataset.a)
 if(a&&a.hash===location.hash)change()
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}
})
document.addEventListener('submit',e=>{e.preventDefault();submitForm(e.target)})
document.addEventListener('input',({target:t})=>{
 if(t.name==='lookup')$('#searchlist').innerHTML=findItems(t.value)
 if(t.name==='filterText'){q=t.value;page=0;$('#results').innerHTML=route==='customers'?leadResults():carsResults()}
})
document.addEventListener('change',({target:t})=>{
 if(t.id==='uploadPhoto')return uploadPhoto(t)
 if(t.name==='stageQuick'){
  const l=lead($('#leadid').value);l.stage=+t.value
  historyItem(l,'تغییر وضعیت به '+stages[l.stage]);save('وضعیت فروش به‌روز شد');render();showLead(l.id);return
 }
 if(t.name==='period')period=+t.value
 else if(t.name==='branchTop')setBranch(+t.value)
 else if(t.name==='filter'){filter=+t.value;page=0}
 else if(t.name==='agentFilter'){assignee=+t.value;page=0}
 else return
 render()
})
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog()})
window.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!dialog.open&&route!=='preview'){e.preventDefault();act('search')}})
window.addEventListener('hashchange',change)
window.addEventListener('storage',e=>{if(e.key===KEY){db=readDB();change();notify('تغییرات پنجره دیگر دریافت شد')}})
change()
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})
