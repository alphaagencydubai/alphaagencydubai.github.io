'use strict'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const icons={
 main:'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM15 3h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H4q-1 0-1-1v-5q0-1 1-1ZM15 14h5q1 0 1 1v5q0 1-1 1h-5q-1 0-1-1v-5q0-1 1-1Z',
 cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7q0-2 2-2M7.5 3v4m9-4v4M3 10h18m-13 5h.2m3.8 0h.2m3.8 0h.2',
 rooms:'M2 19v-5q0-2 2-2h16q2 0 2 2v5M2 17h20M4 12V6q0-1 1-1h14q1 0 1 1v6M6 12v-2q0-1 1-1h3q1 0 1 1v2m2 0v-2q0-1 1-1h3q1 0 1 1v2',
 guests:'M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1m6.5-9a3.8 3.8 0 1 1 .01 0M16 4a3.5 3.5 0 0 1 0 7m2 3a5 5 0 0 1 4 5v1',
 request:'M3 17h18m-17-3a8 8 0 0 1 16 0Zm6-11h4m-2 0v3M5 20h14',
 clean:'M10 10l6-7a2 2 0 0 1 3 3l-7 6m-4-3 6 6-2 2-6-6ZM6 11l-4 7q6 5 10-1M18 13v7m-3-3h6M5 3v4M3 5h4',
 reports:'M3 3v16q0 2 2 2h16M8 16v-5m5 5V5m5 11V8',
 cash:'M19 8V5q0-2-2-2H6a3 3 0 0 0 0 6h13q2 0 2 2v8q0 2-2 2H6q-3 0-3-3V6m18 7h-5a2 2 0 1 0 0 4h5',
 web:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20m-10-10c6 5 6 15 0 20-6-5-6-15 0-20Z',
 sliders:'M3 6h9m4 0h5M3 12h3m4 0h11M3 18h10m4 0h4M16 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM10 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 team:'M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM9 12l2 2 4-4',
 search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 5.5 5.5',
 bell:'M5 10a7 7 0 1 1 14 0v3l2 4H3l2-4zm5 10q2 2 4 0',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',left:'m15 5-7 7 7 7',right:'M9 5l7 7-7 7',down:'m5 9 7 7 7-7',arrow:'M21 12H3m6 6-6-6 6-6',x:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 edit:'m15 5 4 4M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1ZM14 21h7',
 arrive:'M14 4h5q2 0 2 2v12q0 2-2 2h-5M3 12h12M9 6l6 6-6 6',
 depart:'M10 4H5Q3 4 3 6v12q0 2 2 2h5M9 12h12m-6-6 6 6-6 6',
 download:'M12 2v13m-5-5 5 5 5-5M3 16v3q0 2 2 2h14q2 0 2-2v-3',
 menu:'M3 5h18M3 12h18M3 19h18',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 print:'M6 9V3h12v6M6 18H3V9h18v9h-3M6 14h12v7H6ZM6 12h.1',
 image:'M3 4h18v16H3ZM3 17l6-6 5 5 3-3 4 4M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 log:'M3 5v5h5M3 10a9 9 0 1 1 1 7m8-10v5l4 2',
 up:'m5 16 5-6 4 4 6-9m-6 0h6v6',more:'M4 12h.2m7.8 0h.2m7.8 0h.2'
}
const I=(id,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${id==='more'?3:1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[id]}"/></svg>`
const btn=(a,html,cl='',label='')=>`<button type="button" class="${cl}" data-a="${a}" ${label?`aria-label="${esc(label)}" title="${esc(label)}"`:''}>${html}</button>`
const ib=(a,i,label)=>btn(a,I(i,18),'iconbtn',label)
const badge=s=>`<span class="badge ${s}">${stateNames[s]}</span>`
const avatar=(nm,id)=>`<i class="avatar c${id%5}">${esc(nm.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join(''))}</i>`
const asset=id=>db.media.find(m=>m.key===id)?.url||`assets/${photoIDs.includes(id)?id:'hotel'}.webp`
const img=(id,alt='')=>`<img loading="lazy" src="${asset(id)}" alt="${esc(alt)}">`
const titles={home:['داشبورد','main'],book:['رزروها','cal'],rooms:['اتاق‌ها','rooms'],guests:['مهمانان','guests'],requests:['درخواست‌ها','request'],clean:['خانه‌داری','clean'],finance:['امور مالی','cash'],reports:['گزارش‌ها','reports'],website:['مدیریت سایت','web'],services:['خدمات و تعرفه‌ها','sliders'],staff:['کارکنان','team'],settings:['تنظیمات','sliders']}
const groups=[['', 'home','book','rooms','guests'],['عملیات هتل','requests','clean','finance','reports'],['مدیریت','website','services','staff','settings']]
const SHEET=$('#sheet'),CAL=$('#calendar'),CONF=$('#confirm')
let page='home',tab='all',filter='',floor='',query='',part=0,period=14,dashTab='arrive',menuOn=false
const activeLink=k=>`<a href="#${k}" class="navitem ${page===k?'selected':''}" ${page===k?'aria-current="page"':''}>${I(titles[k][1],20)}<span>${titles[k][0]}</span>${k==='requests'&&pending().length?`<b>${num(pending().length)}</b>`:''}</a>`
function shell(){
 document.title=titles[page][0]+' | مدیریت '+db.info.name
 $('#side').innerHTML=`<a href="#home" class="brand"><img src="assets/lp.svg" alt=""><div><strong>${esc(db.info.name)}</strong><small>LALEH PARK HOTEL</small></div></a>
 <nav>${groups.map(([title,...keys])=>`<div>${title?`<h4>${title}</h4>`:''}${keys.map(activeLink).join('')}</div>`).join('')}</nav>
 <div class="signature"><img src="assets/alpha.png" alt="Alpha Agency"><span>Designed by Alpha</span></div>`
 $('#top').innerHTML=`${btn('menu',I('menu'),'mobile iconbtn','فهرست')}<div class="day">${I('cal',18)}<span>${week.format(nowDay()*DAY)}، ${date(nowDay(),true)}</span><i></i><time dir="ltr" id="clock">${fa(timeNow())}</time></div><button data-a="demo" class="demo"><i></i>نسخه نمایشی</button>
 <div class="spacer"></div>${btn('search',`${I('search',18)}<span>جستجو در پنل</span><kbd dir="ltr">⌘ K</kbd>`,'global','جستجو در پنل')}
 ${btn('alerts',I('bell',21)+(pending().length?'<i></i>':''),'bell iconbtn','اعلان‌ها')}
 <span class="sep"></span>${btn('profile',`${avatar(db.staff[0].name,0)}<span><b>${esc(db.staff[0].name)}</b><small>مدیر هتل</small></span>${I('down',15)}`,'profile','حساب مدیریت')}`
 $('#bottom').innerHTML=['home','book','rooms','requests'].map(activeLink).join('')+btn('menu',I('menu')+'بیشتر','navitem')
}
const head=(title,extra='')=>`<div class="heading"><h1>${title}</h1><div class="actions">${extra}</div></div>`
const primary=(action,label,i='plus')=>btn(action,I(i,19)+label,'btn primary')
const csv=(action='export',label='خروجی اکسل')=>btn(action,I('download',17)+label,'btn')
const goAll=k=>`<a class="all" href="#${k}">مشاهده همه ${I('left',14)}</a>`
const none=(s='موردی برای نمایش وجود ندارد')=>`<div class="empty">${I('search',25)}${s}</div>`
function path(points){
 return points.map(([x,y],i)=>{if(!i)return 'M'+x+' '+y
  const [a,b]=points[i-1],m=(x-a)*.45
  return `C${a+m} ${b} ${x-m} ${y} ${x} ${y}`}).join(' ')
}
function spark(k){
 const line=path([[31,25,28,19,21,10,15,6],[29,19,24,13,21,9,15,5],[25,13,20,8,14,11,22,17],[25,17,26,20,10,16,8,13]][k].map((y,i)=>[i*13,y]))
 return `<svg class="spark" viewBox="0 0 91 40" aria-hidden="true"><defs><linearGradient id="fill${k}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".2"/><stop offset="100%" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${line} V40 H0Z" fill="url(#fill${k})"/><path d="${line}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
}
function metrics(){
 const stays=db.bookings.filter(b=>b.state==='in'),a=dueIn().length,d=dueOut().length,p=pending()
 return `<div class="metrics">${[
  ['اتاق‌های اشغال',stays.length,'rooms','rooms:in',`از ${num(db.rooms.length)} اتاق`],
  ['ورود امروز',a+stays.filter(b=>b.start===nowDay()).length,'arrive','book:arrive',`${num(a)} در انتظار پذیرش`],
  ['خروج امروز',d+db.bookings.filter(b=>b.state==='out'&&(b.left??b.end)===nowDay()).length,'depart','book:depart',`${num(d)} در انتظار تسویه`],
  ['درخواست‌های باز',p.length,'request','requests:open',`${num(p.filter(r=>r.urgent).length)} درخواست فوری`]
 ].map(([title,count,i,link,memo],k)=>btn('link:'+link,`<span class="kpiName"><i>${I(i,21)}</i>${title}</span><strong>${num(count)}</strong><small>${memo}</small>${spark(k)}`,`panel kpi c${k}`)).join('')}</div>`
}
function revenue(){
 const days=Array.from({length:period},(_,i)=>nowDay()+1-period+i)
 const vals=days.map(d=>income(d)/1e6),sum=vals.reduce((a,b)=>a+b,0),max=Math.max(400,Math.ceil(Math.max(...vals)/400)*400)
 const line=path(vals.map((v,i)=>[i*600/(period-1),160*(1-v/max)]))
 return `<section class="panel revenue"><div class="line"><h2>روند درآمد</h2><select id="period" aria-label="بازه درآمد">${[7,14,30].map(v=>`<option value="${v}" ${v===period?'selected':''}>${num(v)} روز اخیر</option>`).join('')}</select></div>
 <div class="sum"><b>${num(Math.round(sum*10)/10)}</b> میلیون تومان</div>
 <div class="plot" dir="ltr">${[0,1,2,3,4].map(i=>`<div class="gridline" style="top:${i*25}%"><span>${num(max-i*max/4)}</span></div>`).join('')}
 <svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lav" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#536df3" stop-opacity=".25"/><stop offset="1" stop-color="#536df3" stop-opacity=".012"/></linearGradient></defs><path d="${line}V160 H0Z" fill="url(#lav)"/><path d="${line}" stroke="#4764ea" stroke-width="3" vector-effect="non-scaling-stroke" fill="none" stroke-linejoin="round"/></svg>
 ${days.map((d,i)=>`<button class="node ${i===period-1?'tipend':''}" data-a="day:${d}" aria-label="${date(d)}، ${money(income(d))}" style="left:${100*i/(period-1)}%;--y:${100-vals[i]/max*100}%;width:${100/period}%"><i></i><span dir="rtl" style="--align:${i>period*.75?'-95':i<period*.25?'-5':'-50'}%">${date(d)}<br>${mil(income(d))} میلیون تومان</span></button>`).join('')}
 <div class="axis">${Array.from({length:6},(_,i)=>`<span>${date(days[Math.round(i*(period-1)/5)])}</span>`).join('')}</div></div></section>`
}
function donut(){
 let start=0
 const counts=roomKeys.map(s=>db.rooms.filter(r=>status(r)===s).length),rate=(counts[0]*100/db.rooms.length).toFixed(1)
 return `<section class="panel donut"><div class="line"><h2>وضعیت اتاق‌ها</h2>${goAll('rooms')}</div><div class="circle"><svg viewBox="0 0 130 130">${counts.map((n,k)=>{if(!n)return ''
  const len=100*n/db.rooms.length,out=`<circle class="c${k}" cx="65" cy="65" r="56" pathLength="100" stroke-dasharray="${Math.max(.15,len-.75)} 100" stroke-dashoffset="${-start}" fill="none" stroke="currentColor" stroke-width="13"/>`;start+=len;return out
 }).join('')}</svg><div><b>${num(rate)}٪</b><span>ضریب اشغال</span></div></div>
 <div class="legend">${roomKeys.map((s,i)=>btn('link:rooms:'+s,`<i class="dot c${i}"></i>${roomTitles[i]}<b>${num(counts[i])}</b>`)).join('')}</div></section>`
}
const guestCell=b=>btn('booking:'+b.id,avatar(guest(b).name,b.guest)+`<span>${esc(guest(b).name)}<small dir="ltr">LP-${fa(b.id)}</small></span>`,'person')
const roomCell=n=>`<b>${fa(n)}</b> <small>${esc(type(n).name)}</small>`
const table=(cols,rows)=>rows.length?`<div class="scroll"><table><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:none()
const tabs=(data,value=tab,cmd='tab')=>`<div class="tabs">${data.map(([k,v])=>btn(cmd+':'+k,v,k===value?'chosen':'')).join('')}</div>`
function dashboard(){
 const a=dashTab==='arrive',q=a?dueIn():dueOut()
 return head('نمای کلی هتل',primary('book','رزرو جدید'))+metrics()+`<div class="two">${revenue()}${donut()}
 <section class="panel front"><div class="line"><h2>پذیرش امروز</h2>${tabs([['arrive','ورود'],['depart','خروج']],dashTab,'dash')}${goAll('book')}</div>
 ${table(['نام مهمان','اتاق',a?'ساعت ورود':'ساعت خروج','عملیات'],q.slice(0,5).map(b=>[guestCell(b),roomCell(b.n),fa(a?b.time:db.info.departure),btn('booking:'+b.id,a?'پذیرش':'تسویه','lite')]))}</section>
 <section class="panel latest"><div class="line"><h2>درخواست‌های مهمانان</h2>${goAll('requests')}</div>${pending().slice(0,5).map((r,i)=>btn('request:'+r.id,`<i class="box c${i%4}">${I(['clean','depart','request','cal'][i%4],19)}</i><span><b>${esc(find('services',r.service).name)}</b><small>اتاق ${fa(r.n)} · ${fa(r.time)}</small></span>${r.urgent?'<em>فوری</em>':badge(r.state)}${I('left',15)}`,'task')).join('')||none()}</section></div>`
}
const inputSearch=()=>`<label class="search">${I('search',18)}<input type="search" autocomplete="off" id="filter" aria-label="جستجو" placeholder="جستجو…" value="${esc(query)}"></label>`
const opts=(values,value)=>values.map(([id,label])=>`<option ${String(value)===String(id)?'selected':''} value="${esc(id)}">${esc(label)}</option>`).join('')
const match=(...xs)=>!query||xs.some(x=>norm(x).includes(norm(query)))
function paged(items,render,size=12){
 const pages=Math.ceil(items.length/size)
 part=Math.min(part,Math.max(0,pages-1))
 return render(items.slice(part*size,(part+1)*size))+`<div class="pager"><span>${num(items.length)} مورد</span>${pages>1?`<button data-a="part:${part-1}" ${part?'':'disabled'} aria-label="قبلی">${I('right',16)}</button>${num(part+1)} از ${num(pages)}<button data-a="part:${part+1}" ${part+1<pages?'':'disabled'} aria-label="بعدی">${I('left',16)}</button>`:''}</div>`
}
const allTab=['all','همه']
const choices={
 book:[allTab,['arrive','ورودی‌ها'],['depart','خروجی‌ها'],['booked','رزرو شده'],['in','مقیم'],['out','تسویه شده'],['cancel','لغو شده']],
 rooms:[allTab,...roomKeys.map((k,i)=>[k,roomTitles[i]])],
 clean:[allTab,['clean','نظافت'],['fix','تعمیرات']],
 requests:[allTab,['open','باز'],['urgent','فوری'],['todo','جدید'],['doing','در حال انجام'],['done','انجام شده'],['cancel','لغو شده']],
 finance:[allTab,['due','مانده‌دار'],['paid','تسویه شده'],['ledger','دریافت‌ها']],
 services:[['all','خدمات هتل'],['types','اتاق‌ها و نرخ‌ها']],
 website:[['all','بخش‌های سایت'],['photos','گالری و تور اتاق‌ها'],['library','کتابخانه تصاویر']],
 staff:[allTab,['on','فعال'],['off','غیرفعال']]
}
function records(){
 if(page==='book'||page==='finance'){
  if(tab==='ledger')return db.ledger.filter(l=>match(l.method,l.ref,date(l.day),l.amount)).sort((a,b)=>b.day-a.day||b.time.localeCompare(a.time))
  const list=tab==='arrive'?dueIn():tab==='depart'?dueOut():db.bookings.slice().reverse()
  return list.filter(b=>(page==='finance'?b.state!=='cancel'&&(tab==='all'||(balance(b)>0?'due':'paid')===tab):['arrive','depart','all',b.state].includes(tab))&&match(guest(b).name,guest(b).contact,b.n,'LP-'+b.id,b.source,type(b.n).name))
 }
 if(page==='guests')return db.guests.slice().reverse().filter(g=>match(g.name,g.contact,g.id,...db.bookings.filter(b=>b.guest===g.id).map(b=>b.n)))
 if(page==='rooms'||page==='clean')return db.rooms.filter(r=>(page==='rooms'||['clean','fix'].includes(status(r)))&&(tab==='all'||status(r)===tab)&&(!floor||+floor===r.floor)&&(filter===''||+filter===r.type)&&match(r.n,type(r.n).name,r.note,current(r.n)?guest(current(r.n)).name:''))
 if(page==='requests')return (tab==='open'||tab==='urgent'?pending():db.requests.slice().sort((a,b)=>Number(['done','cancel'].includes(a.state))-Number(['done','cancel'].includes(b.state))||b.urgent-a.urgent||b.id-a.id)).filter(r=>(['all','open',r.state].includes(tab)||tab==='urgent'&&r.urgent)&&match(r.n,r.detail,find('services',r.service).name,find('staff',r.staff)?.name))
 if(page==='staff')return db.staff.filter(p=>(tab==='all'||p.active===(tab==='on'))&&match(p.name,teams[p.team]))
 return []
}
const ledgerTable=list=>table(['تاریخ','ساعت','مرجع','روش پرداخت','مبلغ (تومان)'],list.map(l=>[date(l.day,true),fa(l.time),l.ref?btn('invoice:'+l.ref,'LP-'+fa(l.ref),'all'):'سایر درآمدها',esc(l.method),num(l.amount)]))
function listView(){
 const items=records()
 if(page==='rooms')return paged(items,list=>`<div class="roomGrid">${list.map(r=>{const b=current(r.n),s=status(r)
  return btn('room:'+r.n,`<div class="line"><strong>${fa(r.n)}</strong>${badge(s)}</div><div>${esc(type(r.n).name)} · طبقه ${num(r.floor)}</div><small>${b?I('guests',15)+esc(guest(b).name):s==='free'?'آماده پذیرش':esc(r.note||'در انتظار بررسی')}</small>`,`rc ${s}`)
 }).join('')||none()}</div>`,24)
 if(page==='book')return paged(items,list=>table(['نام مهمان','اتاق','ورود','خروج','منبع','وضعیت',''],list.map(b=>[guestCell(b),roomCell(b.n),date(b.start),date(b.end),esc(b.source),badge(b.state),ib('booking:'+b.id,'left','جزئیات رزرو')])))
 if(page==='clean')return paged(items,list=>table(['اتاق','وضعیت','مسئول','توضیحات','عملیات'],list.map(r=>[roomCell(r.n),badge(r.state),esc(find('staff',r.staff)?.name||'تعیین نشده'),esc(r.note),btn('room:'+r.n,'مدیریت','lite')])))
 if(page==='requests')return paged(items,list=>table(['درخواست','اتاق','زمان','مسئول','وضعیت',''],list.map(r=>[btn('request:'+r.id,esc(find('services',r.service).name)+(r.urgent?'<em>فوری</em>':''),'rowname'),fa(r.n),date(r.day)+' · '+fa(r.time),esc(find('staff',r.staff)?.name||'تعیین نشده'),badge(r.state),ib('request:'+r.id,'edit','ویرایش درخواست')])))
 if(page==='guests')return paged(items,list=>table(['نام مهمان','شماره تماس','دفعات رزرو','آخرین اتاق','آخرین وضعیت',''],list.map(g=>{
  const stays=db.bookings.filter(b=>b.guest===g.id),b=stays.at(-1)
  return [btn('guest:'+g.id,avatar(g.name,g.id)+esc(g.name),'person'),fa(esc(g.contact))||'—',num(stays.length),b?fa(b.n):'—',b?badge(b.state):'—',ib('guest:'+g.id,'left','پرونده مهمان')]
 })))
 if(page==='finance')return paged(items,list=>tab==='ledger'?ledgerTable(list):table(['مهمان','اتاق','صورتحساب (تومان)','پرداختی','مانده',''],list.map(b=>[guestCell(b),fa(b.n),num(total(b)),num(paid(b)),num(balance(b)),btn('invoice:'+b.id,'صورتحساب','lite')])))
 if(page==='staff')return paged(items,list=>table(['نام همکار','واحد','شیفت','کارهای باز','وضعیت',''],list.map(p=>[btn('staff:'+p.id,avatar(p.name,p.id)+esc(p.name),'person'),teams[p.team],esc(p.shift),num(pending().filter(r=>r.staff===p.id).length+db.rooms.filter(r=>r.staff===p.id&&['clean','fix'].includes(r.state)).length),badge(p.active?'on':'off'),ib('staff:'+p.id,'edit','ویرایش همکار')])))
 return ''
}
const photoTitles=['نمای اتاق','لابی هتل','نمای بیرونی هتل','دلوکس · تخت و نشیمن','دلوکس · پنجره','دلوکس · میز کار','دلوکس · حمام','جونیور · نشیمن','جونیور · اتاق خواب','جونیور · مبلمان','اگسکیوتیو · اتاق خواب','اگسکیوتیو · کنار تخت','اگسکیوتیو · پنجره','اگسکیوتیو · پذیرایی','اگسکیوتیو · نشیمن','اگسکیوتیو · مبلمان','اگسکیوتیو · کاناپه','اگسکیوتیو · تلویزیون','رویال · غذاخوری','رویال · سالن','رویال · نشیمن','رویال · میز غذاخوری','رویال · میز کار','رویال · اتاق خواب','رویال · کنار تخت','رویال · حمام','کانکت · توئین','کانکت · در ورودی','کانکت · دبل','کانکت · حمام','رستوران','میز پذیرایی','بوفه','استخر','باشگاه','ماساژ','سونا','تالار','اتاق کنفرانس','اسپا']
const imageOptions=()=>[...db.media.map(a=>[a.key,a.title]),...photoIDs.map((v,i)=>[v,photoTitles[i]||'عکس '+num(i+1)])]
function libraryView(){
 return `<div class="line mediaHead"><h2>${num(photoIDs.length+db.media.length)} تصویر</h2>${btn('upload',I('image',18)+'افزودن تصویر','btn')}</div><div class="mediaGrid">${imageOptions().map(([id,title])=>btn('photoView:'+id,img(id)+`<span>${esc(title)}</span>`,'panel')).join('')}</div>`
}
function cardsView(){
 if(page==='website'&&tab==='library')return libraryView()
 const services=page==='services',kind=services?(tab==='types'?'type':'service'):(tab==='photos'?'photo':'section')
 const data={type:db.types,photo:db.types,service:db.services,section:db.sections}[kind]
 return `<div class="contentGrid">${data.map(x=>`<article class="panel tile">${img(x.image||x.photos[0])}<div><div class="line"><h3>${esc(x.label||x.name)}</h3>${badge(x.active?'on':'off')}</div><p>${kind==='type'?money(x.rate)+' در شب':kind==='photo'?num(x.photos.length)+' نمای اتاق':esc(x.hours||x.name)}</p>${btn(kind+':'+x.id,I(kind==='photo'?'image':'edit',16)+(kind==='photo'?'مدیریت تصاویر':'ویرایش'),'lite')}</div></article>`).join('')}</div>`
}
function amounts(){
 const b=db.bookings.filter(x=>x.state!=='cancel')
 return `<div class="amounts">${[['دریافتی امروز',income(nowDay())],['دریافتی ۷ روز اخیر',Array.from({length:7},(_,i)=>income(nowDay()-i)).reduce((s,v)=>s+v,0)],['مانده اقامت‌های جاری',b.reduce((s,x)=>s+(x.state==='in'?balance(x):0),0)]].map(([label,n])=>`<div class="panel"><small>${label}</small><b>${num(n)}</b> تومان</div>`).join('')}</div>`
}
function pageView(){
 if(page==='home')return dashboard()
 const log=`<section class="panel pad"><div class="line"><h2>آخرین فعالیت‌ها</h2></div>${db.log.slice(0,30).map(x=>`<div class="pair"><span>${esc(x.label)}</span><small>${date(x.day)} · ${fa(x.time)}</small></div>`).join('')||none('هنوز تغییری ثبت نشده است.')}</section>`
 if(page==='settings')return head('تنظیمات هتل',btn('profile',I('edit',17)+'پروفایل من','btn'))+`<div class="two"><section class="panel pad"><h2>مشخصات هتل</h2>${settingsForm()}</section><section class="panel pad"><h2>داده‌های نمایشی</h2><p>این پنل از سایت مهمان جداست. داده‌ها فقط در مرورگر شما ذخیره می‌شوند. از اطلاعات واقعی استفاده نکنید.</p><div class="stack">${btn('backup',I('download')+'دریافت نسخه داده‌ها','btn')}${btn('reset','بازنشانی اطلاعات نمونه','btn danger')}</div></section>${log}</div>`
 if(page==='reports')return head('گزارش‌های مدیریتی',csv('export','خروجی CSV'))+amounts()+`<div class="two">${revenue()}${donut()}<section class="panel pad"><h2>رزروها به تفکیک کانال</h2>${channels.map(c=>`<div class="pair">${c}<b>${num(db.bookings.filter(b=>b.source===c&&b.state!=='cancel').length)}</b></div>`).join('')}</section>${log}</div>`
 const catalog=page==='services'||page==='website'
 const tools={book:csv('export','خروجی CSV')+primary('book','رزرو جدید'),rooms:primary('book','رزرو جدید'),clean:btn('assign',I('clean')+'تعیین وضعیت اتاق','btn'),guests:primary('guest','مهمان جدید'),requests:primary('request','درخواست جدید'),finance:csv('export','خروجی CSV'),staff:primary('staff','همکار جدید'),services:tab==='all'?primary('service','خدمت جدید'):'',website:btn('contentExport',I('download',18)+'خروجی محتوا','btn')+primary('preview','پیش‌نمایش','eye')}
 const controls=`<div class="toolbar">${choices[page]?tabs(choices[page]):''}${!catalog?inputSearch():''}</div>`
 return head(titles[page][0],tools[page]||'')+(page==='finance'?amounts():'')+(catalog?controls+`<p class="muted hint">${page==='website'?'ویرایش‌ها فقط در پیش‌نمایش این پنل دیده می‌شوند.':'نرخ جدید به رزروهای بعدی اعمال می‌شود. خدمات غیرفعال در درخواست‌های جدید نمایش داده نمی‌شوند.'}</p>`+cardsView():`<section class="panel list">${controls}${page==='rooms'?`<div class="options"><select aria-label="طبقه" id="floor">${opts([['','همه طبقات'],...Array.from({length:11},(_,i)=>[3+i,'طبقه '+num(i+3)])],floor)}</select><select id="typefilter" aria-label="نوع اتاق">${opts([['','همه اتاق‌ها'],...db.types.map(t=>[t.id,t.name])],filter)}</select></div>`:''}<div id="results">${listView()}</div></section>`)
}
function render(){
 shell()
 $('#main').innerHTML=(temporary?'<div class="alert">ذخیره‌سازی مرورگر در دسترس نیست. تغییرات موقتی هستند.</div>':'')+pageView()
}
function loadPage(){
 const [target,sub]=location.hash.slice(1).split(':')
 page=Object.hasOwn(titles,target)?target:'home'
 tab=choices[page]?.some(([id])=>id===sub)?sub:'all'
 filter=floor=query='';part=0
 document.body.classList.remove('menuOpen')
 for(const d of [CAL,CONF,SHEET])if(d.open)d.close()
 render();window.scrollTo(0,0)
}
