'use strict';
const paths={
 face:'M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8m8 0h2.5A2.5 2.5 0 0 1 21 5.5V8m0 8v2.5a2.5 2.5 0 0 1-2.5 2.5H16m-8 0H5.5A2.5 2.5 0 0 1 3 18.5V16M8 8.5v2M16 8.5v2m-4-2.3v4.3q0 .9-1 .9M8.4 15.8q3.6 3 7.2 0',
 today:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
 planner:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3h2',
 habit:'M3 11a9 9 0 0 1 16-5l2 3m0-5v5h-5m5 4a9 9 0 0 1-16 5l-2-3m0 5v-5h5m1-3 2 2 4-4',
 goal:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5m0 5 9-9m-4 0h4v4',
 insights:'M4 20v-6m5 6V7m6 13V4m5 16V10',
 task:'M4 5h16v15H4zM8 12l3 3 6-7',project:'M3 6q0-2 2-2h5l3 3h6q2 0 2 2v9q0 2-2 2H5q-2 0-2-2ZM3 10h18',
 note:'M4 5q0-2 2-2h12q2 0 2 2v10l-6 6H6q-2 0-2-2ZM14 21v-6h6M8 8h8m-8 4h5',
 focus:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 14l3-4m-6-8h6m-3 0v3m6 2 2-2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 menu:'M4 6h16M4 12h11M4 18h16',add:'M12 4v16M4 12h16',x:'M6 6l12 12M6 18 18 6',ok:'M4 12l5 5L20 6',
 right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',arrow:'M3 12h17m-7-7 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',
 inbox:'M2 15 6 4h12l4 11v5H2zm0 0h6l2 2h4l2-2h6',
 heart:'M12 21C-8 8 7-2 12 7c5-9 20 1 0 14Z',pin:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
 file:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
 trash:'M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7',
 grip:'M4 9h16M4 15h16',tune:'M3 6h9m5 0h4M3 12h3m5 0h10M3 18h11m5 0h2M12 4v4m-6 2v4m8 2v4',
 picture:'M4 4h16v16H4zm1 14 5-6 3 3 3-4 4 5M9 8h.1',
 play:'M7 4l13 8-13 8Z',pause:'M8 5v14m8-14v14',star:'M12 2v20M2 12h20M5 5l14 14m0-14L5 19',
 share:'M8 7l4-4 4 4M12 3v12M8 10H4v11h16V10h-4'
};
const ic=name=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]||paths.star}"/></svg>`;
const Btn=(a,v,cls='',attrs='')=>`<button type="button" class="${cls}" data-a="${esc(a)}" ${attrs}>${v}</button>`;
const circle=(a,i,title,cls='')=>Btn(a,ic(i),'circle '+cls,'aria-label="'+esc(title)+'"');
const names=()=>({today:L('Today','امروز'),planner:L('Planner','برنامه'),task:L('Task','کار'),habit:L('Habits','عادت‌ها'),goal:L('Goals','هدف‌ها'),note:L('Notes','یادداشت'),project:L('Projects','پروژه‌ها'),insights:L('Insights','گزارش'),focus:L('Focus','تمرکز'),inbox:L('Inbox','ورودی'),settings:L('Settings','تنظیمات'),search:L('Search','جست‌وجو')});
const title=k=>names()[k]||'', tasks=()=>L('Tasks','کارها'), cancel=()=>L('Cancel','انصراف'),doneText=()=>L('Save','ذخیره'), nextIcon=()=>ic(fa()?'left':'right');
const singular=k=>({habit:L('Habit','عادت'),goal:L('Goal','هدف'),note:L('Note','یادداشت'),project:L('Project','پروژه')})[k]||title(k);
const plus=k=>L('Add ','افزودن ')+singular(k);
const field=(key,label,value='',type='text',more='')=>`<label>${label}<input dir="auto" type="${type}" name="${key}" value="${esc(value)}" ${more}></label>`;
const select=(key,label,options,value,more='')=>`<label>${label}<select name="${key}" ${more}>${Object.entries(options).map(([k,v])=>`<option value="${esc(k)}" ${k==value?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
const area=(key,label,v='')=>`<label>${label}<textarea name="${key}" dir="auto">${esc(v)}</textarea></label>`;
const tick=(key,label,on,v='on')=>`<label class="toggle"><input type="checkbox" name="${key}" value="${esc(v)}" ${on?'checked':''}>${label}</label>`;
const submit=label=>`<button class="primary" type="submit">${label||doneText()}</button>`;
const row=(a,i,s,end=nextIcon())=>Btn(a,ic(i)+`<span class="grow">${s}</span><span class="end">${end}</span>`,'line');
const tabs=(prefix,opts,sel)=>`<div class="tabs">${Object.entries(opts).map(([k,v])=>Btn(prefix+':'+k,esc(v),sel===k?'active':'')).join('')}</div>`;
const cluster=(h,body,aside='')=>`<section class="cluster"><div class="bar"><h2>${h}</h2>${aside}</div>${body}</section>`;
const empty=(k,detail='')=>Btn('new:'+k,`<span class="bubble">${ic('add')}</span><span>${plus(k)}<small>${detail}</small></span>`,'empty row');
const list=content=>`<div class="list">${content}</div>`;
let page='today',view='day',date='',filter='',introStep=0,selectedReport='all',reportFrom,reportTo,goalView='list',lockRecord,editorFiles=[];
const dock=$('#dock');
const themes=()=>({chalk:['#fff',L('Paper','سفید')],rose:['#faf8f5',L('Linen','کتانی')],matcha:['#edeef0',L('Silver','نقره‌ای')],stone:['#373738',L('Slate','سنگی')],midnight:['#202021',L('Graphite','گرافیت')],ink:['#0b0b0c',L('Ink','مشکی')]});
const colors=['#f37021','#db520b','#f9904b','#56565a','#86868b','#202022'];
// Previous theme keys remain in place for backup compatibility.
const surface=()=>Object.hasOwn(themes(),p().surface)?p().surface:'chalk';
const tint=()=>Number.isInteger(p().tint)&&colors[p().tint]?p().tint:0;
function skin(){
 const el=document.documentElement, theme=surface(),light=['chalk','matcha','rose'].includes(theme);
 el.dir=fa()?'rtl':'ltr';el.lang=L('en','fa');el.dataset.theme=theme;
 el.style.setProperty('--accent',(light?colors:['#f37021','#f86415','#ffa66e','#b8b8bb','#d1d1d6','#fff'])[tint()]);
 el.style.setProperty('--action',light?['#b34506','#b74007','#b74c0e','#4c4c50','#606065','#202022'][tint()]:['#ff8b44','#ff7f44','#ffad74','#d5d5d6','#ddd','#fff'][tint()]);
 el.style.setProperty('--ink',tint()>=3&&light?'white':'#221810');
 $('meta[name=theme-color]').content=getComputedStyle(el).getPropertyValue('--bg').trim()
}
const symbol=`<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="10"><path pathLength="100" stroke="currentColor" d="M92 54a38 38 0 1 1-38-38"/><path pathLength="100" stroke="#f37021" d="M75 54a21 21 0 1 1-21-21"/><path pathLength="100" stroke="#f37021" d="M51 57l39-39M72 18h18v18"/></g>`;
const brand=()=>`<div class="brand"><svg viewBox="5 5 98 98">${symbol}</svg>TrackOnward</div>`;
function art(){return '<div class="art" aria-hidden="true"><svg viewBox="5 5 98 98">'+symbol+'</svg></div>'}
const tones=()=>({warm:L('Warm','صمیمی'),direct:L('Direct','مستقیم'),quiet:L('Quiet','آرام'),firm:L('Strict','سخت‌گیر')});
function opts(pref,choices){return Object.entries(choices).map(([k,v])=>Btn('pref:'+pref+':'+k,esc(v)+(p()[pref]==k?ic('ok'):''),'option '+(p()[pref]==k?'selected':''))).join('')}
function palette(){return `<div class="grid">${Object.entries(themes()).map(([k,[c,t]])=>Btn('pref:surface:'+k,`<span class="sample" style="background:${c}"></span>${t}${surface()===k?ic('ok'):''}`,'option')).join('')}</div><div class="swatches">${colors.map((c,i)=>Btn('pref:tint:'+i,'','swatch '+(tint()===i?'active':''),`aria-label="${L('Accent','رنگ')} ${i+1}" style="background:${c}"`)).join('')}</div>`}
function weekdays(){return Object.fromEntries(seq(7).map(i=>[i,fmt(shift('2026-01-04',i),{weekday:'long'})]))}
function calendarFields(){return select('calendar',L('Calendar','تقویم'),{both:L('Both calendars','شمسی و میلادی'),gregory:L('Gregorian','میلادی'),persian:L('Persian','شمسی')},p().calendar)+select('week',L('First day of the week','شروع هفته'),weekdays(),p().week)+select('cut',L('Start a new tracking day at','روز بعد از این ساعت شروع شود'),Object.fromEntries(seq(12).map(i=>[i,pad(i)+':00'])),p().cut)}
function onboarding(){
 skin();dock.hidden=true;root.className='setup';
 const s=introStep,f=p().name;
 let heading=[L('A place for today.','برای امروز'),L('What should we<br>call you?','چی صدات کنیم؟'),L('Find your rhythm.','ریتم روزت رو بساز'),L('Set the tone.','لحن رو انتخاب کن'),L('Make it yours.','رنگ دلخواهت رو پیدا کن'),L('All set, ','همه‌چیز آماده‌ست، ')+esc(f)][s];
 let contents=[L('Write a task on each line. Tap it to add details.','هر کار رو توی یک خط بنویس. برای جزئیات، روی همون کار بزن.'),L('This profile stays on your device.','پروفایلت روی همین دستگاه می‌مونه.'),L('Stay up late? Set the day to change after midnight.','شب‌زنده‌داری؟ شروع روز رو به بعد از نیمه‌شب ببر.'),L('Choose how your daily feedback sounds.','لحن گزارش‌های روزانه رو انتخاب کن.'),L('Choose a theme and an accent.','تم و رنگ مورد علاقه‌ات رو انتخاب کن.'),L('Start with one task or habit. You can change these settings anytime.','با یک کار یا عادت شروع کن. تنظیمات همیشه قابل تغییره.')][s];
 let part=[art(),field('name','',f,'text',`class="name" autocomplete="given-name" placeholder="${L('Your name','نام شما')}" required maxlength="36"`),calendarFields(),`<div class="grid">${opts('tone',tones())}</div><div class="panel">${greeting()}</div>`,palette(),art()][s];
 let handheld=/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches;
 root.innerHTML=`<form id="intro" class="intro ${s?'frame':'welcome'}"><div class="bar">${s?circle('prev',fa()?'right':'left',L('Back','برگشت')):'<b class="wordmark" dir="ltr">TrackOnward</b>'}${s?`<div class="pips">${seq(5).map(i=>`<i class="${s===i+1?'active':''}"></i>`).join('')}</div>`:''}${Btn('lang',L('فارسی','English'),'pill')}</div>${s===0?part:''}
 <div class="stack"><h1 class="${s?'':'heroText'}">${heading}</h1><p>${contents}</p>${s&&s!==5?part:''}</div>${s===5?part:''}
 <div class="stack">${!s&&handheld?`<div class="panel minor">${ic('share')} ${L('Install first in Safari using Share → Add to Home Screen. Open the icon before entering data.','اول در سافاری از Share گزینهٔ Add to Home Screen رو بزن. قبل از وارد کردن اطلاعات از آیکن باز کن.')}</div>`:''}${submit((!s?L('Get started','شروع کنیم'):s===5?L('Open my day','ورود به امروز'):L('Continue','ادامه'))+ic(fa()?'back':'arrow'))}
 <div class="setupNote">${s===0?Btn('restore',L('Restore a backup','بازیابی نسخهٔ پشتیبان'))+'　·　':''}<span class="offline"></span></div></div></form>`;
 statusUI();root.scrollTop=0
}
function greeting(){
 let h=new Date().getHours(),who='<bdi>'+esc(p().name)+'</bdi>';
 return ({warm:h<12?L('Good morning, ','صبح بخیر، '):h<18?L('Good afternoon, ','عصر بخیر، '):L('Good evening, ','شب بخیر، '),quiet:L('Welcome, ','خوش اومدی، '),direct:L('Your plan, ','برنامهٔ امروز، '),firm:L('Time to focus, ','وقت تمرکزه، ')})[p().tone]+who
}
function dialog(title,content,form='',saveLabel=''){
 flushLine();
 const editing=form==='editForm'||form==='folderForm'||form==='lengthForm';
 const close=circle('close','x',L('Close','بستن'));
 const saveButton=editing?`<button type="submit" class="sheetSave" form="${form}">${saveLabel||doneText()}</button>`:'';
 sheet.innerHTML=`<div class="sheetHead bar">${editing?close:''}<h2 id="modalTitle">${title}</h2>${editing?saveButton:close}</div><div class="sheetBody">${form?`<form id="${form}" class="stack">${content}${editing?'':submit(saveLabel)}</form>`:`<div class="stack">${content}</div>`}</div>`;
 sheet.setAttribute('aria-labelledby','modalTitle');if(!sheet.open)sheet.showModal();sheet.scrollTop=0;requestAnimationFrame(keyboardInset);updateTimer()
}
function closeSheet(){if(sheet.open)sheet.close();sheet.innerHTML='';requestAnimationFrame(keyboardInset)}
function notice(msg){let el=sheet.open?sheet:root;let e=el.querySelector('.message');if(!e){e=document.createElement('p');e.className='message danger';e.setAttribute('role','alert');(el.querySelector('form')||el).append(e)}e.textContent=msg;e.scrollIntoView({block:'nearest'})}
function quick(){dialog(L('Quick add','ثبت سریع'),'<div class="grid">'+['task','habit','goal','project','note','inbox'].map(k=>Btn(k==='inbox'?'new:task:inbox':'new:'+k,ic(k)+singular(k),'quick')).join('')+'</div>'+row('new:habit:challenge','star',L('Start a challenge','شروع چالش')))}
function menu(){dialog(brand(),list(['today','planner','habit','goal','insights','project','note','inbox','focus','search'].map(k=>row('go:'+k,k,title(k))).join(''))+list(row('settings','tune',title('settings'))+row('backup','file',L('Data & backups','داده و پشتیبان'))))}
// Keep a single glass surface mounted across page changes. Only the selection slides.
const tabPaths={
 today:'M12 2v2.1M12 19.9V22M2 12h2.1M19.9 12H22M4.93 4.93l1.5 1.5m11.14 11.14 1.5 1.5M4.93 19.07l1.5-1.5M17.57 6.43l1.5-1.5M16.7 12a4.7 4.7 0 1 1-9.4 0 4.7 4.7 0 1 1 9.4 0Z',
 planner:'M3.1 8.7h17.8M7.6 2.1v4M16.4 2.1v4M6.6 4.1h10.8q3.5 0 3.5 3.5v9.7q0 3.5-3.5 3.5H6.6q-3.5 0-3.5-3.5V7.6q0-3.5 3.5-3.5ZM7.7 12.6h.16m4.06 0h.16m4.06 0h.16m-8.6 4h.16m4.06 0h.16',
 habit:'M20.9 11.96a8.94 8.94 0 1 1-2.03-5.67M15.6 6.8l3.98.4.47-4.03M8.1 12.5l2.65 2.62 5.36-5.44',
 goal:'M21.1 11.2a9.15 9.15 0 1 1-8.3-8.3M16.8 11.55a4.81 4.81 0 1 1-4.35-4.35M12 12l5.5-5.5m0 0V4.4L20.2 1.8l.18 1.82 1.82.18-2.6 2.7Z',
 insights:'M4 19v-4.7M9.3 19V8.9M14.7 19V4M20 19v-8.2'
};
function tabIcon(k){
 if(k==='project')return ic('folder');
 if(!tabPaths[k])return ic(k);
 return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${k==='insights'?3:1.85}"><path d="${tabPaths[k]}"/></svg>`
}
function syncDock(){
 const signature=JSON.stringify([fa(),p().nav]);
 if(dock.dataset.layout!==signature){
  dock.dataset.layout=signature;
  const tabs=p().nav.map(k=>Btn('go:'+k,tabIcon(k)+`<span>${title(k)}</span>`,'navtab',`data-tab="${k}"`)).join('');
  dock.innerHTML=`<div class="nav"><nav aria-label="${L('Navigation','پیمایش')}"><i class="lens" aria-hidden="true"></i>${tabs}</nav>${circle('quick','add',L('Quick add','ثبت سریع'),'add')}</div>`
 }
 const pos=p().nav.indexOf(page);
 dock.style.setProperty('--selection',String((fa()?-1:1)*Math.max(0,pos)*100)+'%');
 dock.dataset.selected=pos<0?'none':'shown';
 for(const el of $$('#dock [data-tab]')){
  if(el.dataset.tab===page)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')
 }
 dock.hidden=false
}
function header(){
 let pic=p().photo?`<img src="${esc(p().photo)}" alt="">`:esc(p().name.slice(0,1).toUpperCase());
 return `<div class="bar"><div class="row">${Btn('settings',pic,'circle bubble',`aria-label="${title('settings')}"`)}<div class="grow"><small class="cut">${greeting()}</small><b class="minor cut">${labelDate(today())}</b></div></div><div class="row" style="flex:none">${circle('go:search','search',title('search'))}${circle('menu','menu',L('Menu','منو'))}</div></div><button id="warning" hidden data-a="backup"></button><button class="retryOffline link" hidden data-a="settings">${L('Finish offline setup','تکمیل نصب آفلاین')}</button>`
}
function rings(s){
 const v=s.value, label=L('Daily score','امتیاز روز'), text=v==null?'—':num(v);
 return Btn('go:insights',`<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-90 32 32)" fill="none" stroke-width="4.5"><circle cx="32" cy="32" r="28" stroke="var(--up)"/><circle cx="32" cy="32" r="28" stroke="var(--accent)" stroke-linecap="round" pathLength="100" stroke-dasharray="${v||0} 100" opacity="${v?1:0}"/></g></svg><span>${text}</span>`,'score',`aria-label="${label} ${text} ${L('out of','از')} ${num(100)}"`)
}
function strip(d){
 return `<div class="week">${seq(7).map(i=>{let v=shift(weekOf(d),i);return Btn('date:'+v,`<small>${fmt(v,{weekday:'narrow'})}</small>${num(partDate(v)[1])}<i></i>`,'day '+(v===d?'selected ':v===today()?'accent ':'')+(items('task').some(x=>x.date===v)?'mark':''),`data-day="${v}" aria-label="${labelDate(v)}"`)}).join('')}</div>`
}
function bar(n){return `<div class="barGraph"><i style="width:${clamp(n)}%"></i></div>`}
const priorities=()=>({low:L('Low','کم'),medium:L('Medium','متوسط'),high:L('High','زیاد')});
const periods=()=>({any:L('Any time','هر زمان'),am:L('Morning','صبح'),pm:L('Afternoon','بعدازظهر'),night:L('Evening','شب')});
function slot(x,drag=false,showDate=false){
 let h=x.kind==='habit',t=x.kind==='task',d=today(),v=h?habitValue(x,d):0,ok=h?met(x,d):!!x.done;
 const from=t&&linkedNote(x);
 let meta=[showDate&&x.date?fmt(x.date):'',x.time?x.time+(x.finish?' – '+x.finish:''):h?periods()[x.period]:'','',t&&x.repeat!=='none'&&x.repeat?'↻':'',from?noteName(from):x.project&&!find(x.project)?.deleted?find(x.project)?.title:'',t&&x.steps.length?x.steps.filter(a=>a.ok).length+'/'+x.steps.length:''].filter(Boolean).map(esc).join(' · ');
 return `<div class="slot ${ok?'done':''}" data-id="${x.id}">${h||t?Btn('toggle:'+x.id,ok?ic('ok'):'','check '+(ok?'on':x.priority==='high'?'high':''),`aria-label="${L('Toggle ','تغییر وضعیت ')+esc(x.title)}" aria-pressed="${ok}"`):ic(x.kind)}
 ${Btn((h?'habitdetail:':'edit:')+x.id,`<span class="itemname" dir="auto">${esc(x.title)}</span>${meta?'<small>'+meta+'</small>':''}`,'main')}
 ${h?Btn('log:'+x.id,num(v)+' / '+num(x.target),'mini'):drag&&page==='today'?Btn('sendTask:'+x.id,ic('sendFolder'),'grip sendFolder',`aria-label="${esc(moveLabel()+' · '+x.title)}"`):drag?Btn('move:'+x.id,ic('grip'),'grip',`aria-label="${L('Move','جابجایی')}"`):''}</div>`
}
function writer(day,project=''){
 let hint=L('New task','کار جدید');
 return `<div class="writeRow"><span aria-hidden="true">${ic('add')}</span><textarea class="writer" rows="1" dir="auto" enterkeyhint="enter" data-daykey="${esc(day)}" data-project="${esc(project)}" aria-label="${hint}" placeholder="${hint}"></textarea></div>`
}
const taskList=(a,d)=>`<div class="notebook">${a.map(x=>slot(x,true)).join('')}${writer(d)}</div>`;
const tally=(done,total)=>total?`<span class="tally" dir="ltr">${num(done)} / ${num(total)}</span>`:'';
function home(){
 const d=today(),s=score(d),ts=todayTasks(),hs=items('habit').filter(x=>dueHabit(x,d)),over=overdue(),show=k=>!p().hide.includes(k);
 let note=gap(data.backup||data.started,d)>=10?Btn('backup',ic('file')+L('Time for a local backup','وقت تهیهٔ پشتیبان است'),'secondary gap'):'';
 return `<div class="head bar"><h1>${title('today')}</h1><div class="row">${Btn('go:focus',ic('focus')+(data.timer?'<span class="ticker"></span>':title('focus')),'pill')}${show('score')?rings(s):''}</div></div>${show('week')?strip(d):''}
 ${over.length?Btn('review',num(over.length)+L(' overdue · Review',' کار عقب‌افتاده · بررسی'),'link gap'):''}
 ${cluster(tasks(),taskList(ts,d),`<div id="taskTally">${taskTools(ts)}</div>`)}
 ${show('habits')?cluster(title('habit'),hs.length?`<div class="notebook">${hs.map(h=>slot(h)).join('')}</div>`:Btn('new:habit',ic('add')+plus('habit'),'subAdd'),`<div class="row">${tally(s.hDone,s.hs)}${hs.length?circle('new:habit','add',plus('habit'),'transparent'):''}</div>`):''}
 ${show('goals')&&items('goal').length?cluster(title('goal'),items('goal').slice(0,2).map(goalCard).join('')):''}
 ${show('tools')?`<div class="todayTools">${['inbox',p().nav.includes('project')?'planner':'project','note'].map(k=>Btn('go:'+k,ic(k)+title(k))).join('')}</div>`:''}${note}`
}
function overdue(){return items('task').filter(t=>t.date&&t.date<today()&&!t.done&&t.skipDate!==t.date&&!filed(t))}
function dismissPast(moves=[]){
 for(const x of overdue()){
  if(moves.includes(x.id)){x.date=today();delete x.skipDate}
  else x.skipDate=x.date
 }
 onSave()
}
function review(){
 const a=overdue();
 if(!a.length)return closeSheet();
 dialog(L('Unfinished tasks','کارهای ناتمام'),`<p class="minor">${L('Choose what moves to today. Other tasks keep their dates.','کارهای مورد نظرت رو به امروز منتقل کن. تاریخ بقیه تغییر نمی‌کند.')}</p>`+a.map(t=>`<div class="bar">${tick('move',esc(t.title),false,t.id)}${Btn('edit:'+t.id,fmt(t.date),'mini')}</div>`).join('')+Btn('skipOld',L('Leave as is','همان‌جا بمانند'),'link'),'reviewForm',L('Move selected to today','انتقال انتخاب‌شده‌ها به امروز'))
}


function monthGrid(d){
 let start=monthFirst(d),n=gap(start,monthMove(start,1)),keys=new Set(items('task').map(t=>t.date));
 return '<div class="cal">'+seq(7).map(i=>'<small>'+fmt(shift(weekOf(d),i),{weekday:'narrow'})+'</small>').join('')+'<i></i>'.repeat(gap(weekOf(start),start))+seq(n).map(i=>{
 let v=shift(start,i);return Btn('date:'+v,num(i+1)+'<i></i>','cell '+(v===d?'selected ':v===today()?'now ':'')+(keys.has(v)?'mark':''),'data-day="'+v+'"')
 }).join('')+'</div>'
}
function planner(){
 const d=date||today(),modes={day:L('Day','روز'),week:L('Week','هفته'),month:L('Month','ماه'),year:L('Year','سال')};
 const heading=fmt(d,view==='year'?{year:'numeric'}:{month:'long',year:'numeric'});
 let body=tabs('view',modes,view)+`<div class="bar gap">${circle('navdate:-1',fa()?'right':'left',L('Previous','قبلی'))}${Btn('dates',heading,'pill')}${circle('navdate:1',fa()?'left':'right',L('Next','بعدی'))}</div>`;
 if(view==='year'){
  const jan=yearFirst(d);
  return body+'<div class="months">'+seq(12).map(i=>{let start=monthMove(jan,i),end=monthMove(start,1),n=items('task').filter(t=>t.date>=start&&t.date<end).length;return Btn('month:'+start,fmt(start,{month:'short'})+'<small>'+num(n)+' '+tasks()+'</small>')}).join('')+'</div>'
 }
 body+=view==='month'?monthGrid(d):strip(d);
 body+=' <div class="rail">'+Btn('date:'+today(),title('today'),'pill')+Btn('templates',L('Templates','الگوها'),'pill')+Btn('go:inbox',title('inbox'),'pill')+Btn('recurring',L('Repeating','تکرارها'),'pill')+'</div>';
 let dates=view==='week'?seq(7).map(i=>shift(weekOf(d),i)):[d];
 return body+dates.map(day=>{
  const ts=items('task').filter(x=>x.date===day);
  return cluster(fmt(day,{weekday:'short',day:'numeric',month:'short'}),taskList(ts,day),'<div class="dayTally">'+tally(ts.filter(x=>x.done).length,ts.length)+'</div>')
 }).join('')
}
function habitPage(){
 const hs=items('habit'),d=today();
 return `<div class="rail">${Btn('new:habit:challenge',ic('star')+L('Challenge','چالش'),'pill')}${Btn('new:habit:quit',L('Break a habit','ترک عادت'),'pill')}</div>`+(!hs.length?'<div class="gap">'+empty('habit')+'</div>':'')+hs.map(h=>{
 let s=habitStats(h);
 return `<div class="panel gap">${dueHabit(h,d)?slot(h):row('habitdetail:'+h.id,'habit',esc(h.title))}<div class="heat">${heat(h)}</div><div class="bar gap minor"><span>${h.quit?L('Avoid','پرهیز'):L('Build','ساخت')} · ${h.end?labelDate(h.end):esc(h.unit)}</span><b>${num(s.won)} ${L('wins','موفق')} · ${num(s.miss)} ${L('missed','از دست رفته')}</b></div></div>`
 }).join('')
}
function heat(h,n=28){return seq(n).map(i=>{
 let d=shift(today(),1+i-n),active=dueHabit(h,d);
 return `<i title="${fmt(d)}" style="background:${!active?'var(--edge)':met(h,d)?'var(--accent)':d===today()?'var(--up)':'color-mix(in srgb,var(--dim) 56%,transparent)'};${i===n-1?'outline:1px solid var(--dim)':''}"></i>`
}).join('')}
function habitDetail(h){
 let s=habitStats(h);
 dialog(esc(h.title),`<div class="grid">${[[L('Days achieved','روز موفق'),s.won],[L('Missed days','روز از دست رفته'),s.miss],[L('Current streak','پیاپی فعلی'),s.run],[L('Best streak','بهترین رکورد'),s.best]].map(([l,v])=>`<div class="quick"><small>${l}</small><b class="count">${num(v)}</b></div>`).join('')}</div>
 <div class="bar"><small>${L('Last 12 weeks','۱۲ هفته اخیر')}</small><b>${num(s.rate)}%</b></div><div class="heat">${heat(h,84)}</div><p class="minor">${L('Gray marks missed days. Each win stays in your total. Only today is editable.','خاکستری یعنی روز از دست رفته. روزهای موفق محفوظ می‌مانند. فقط امروز قابل ویرایش است.')}</p>${dueHabit(h,today())?Btn('log:'+h.id,L('Log today','ثبت امروز'),'primary'):''}${Btn('edit:'+h.id,L('Edit habit','ویرایش عادت'),'secondary')}
`)
}
function goalCard(g){
 let v=progress(g),person=g.kind==='goal',unit=esc(g.unit||''),left=g.end?gap(today(),g.end)+1:0;
 const pace=person&&g.current<g.target&&left>0&&g.method==='manual'?num(Math.ceil((g.target-g.current)/left*100)/100)+' '+unit+L(' / day',' در روز'):'';
 return Btn('edit:'+g.id,`<div class="stack"><div class="bar"><b dir="auto">${esc(g.title)}</b><b class="accent" dir="ltr">${num(v)}%</b></div>${bar(v)}<div class="bar"><small>${person?num(g.current)+' / '+num(g.target)+' '+unit:esc(g.stage||'')}</small><small>${pace||labelDate(g.end)}</small></div></div>`,'block gap')
}
function goals(){
 let gs=items('goal');
 return tabs('goalview',{list:L('Progress','پیشرفت'),vision:L('Vision board','تابلوی آرزوها')},goalView)+(goalView==='list'?gs.map(goalCard).join(''):'<div class="cards gap">'+gs.map(g=>Btn('edit:'+g.id,(g.files.find(a=>a.url.startsWith('data:image/'))?`<img src="${esc(g.files.find(a=>a.url.startsWith('data:image/')).url)}" alt="">`:ic('goal'))+'<b>'+esc(g.title)+'</b>','poster')).join('')+'</div>')+(!gs.length?empty('goal'):goalView==='vision'?'<p class="minor">'+L('Add a photo to a goal to set its cover.','برای هر هدف یک عکس جلد انتخاب کن.')+'</p>':'')
}

function results(s){return list(live().filter(x=>[x.title,x.notes,x.tags,x.category,...(x.steps||[]).map(v=>v.title)].join(' ').toLowerCase().includes(s.toLowerCase())).map(x=>row('edit:'+x.id,x.kind,esc(x.title),singular(x.kind))).join('')||'<p class="line minor">'+L('No results','نتیجه‌ای نیست')+'</p>')}
function render(animate=false){
 if(locked)return;
 if(!data.started)return onboarding();
 flushLine();skin();root.className='';root.dataset.page=page;
 if(isBook()){renderBook();return}
 clearBookUI();
 if(!date)date=today();
 const bodies={today:home,planner,habit:habitPage,goal:goals,insights:insights,focus:focusScreen,inbox:()=>taskList(items('task').filter(x=>!x.date),''),search:()=>field('query','',filter,'search',`placeholder="${L('Tasks, notes, tags…','کارها، یادداشت‌ها، برچسب‌ها…')}"`)+'<div class="gap" id="results">'+results(filter)+'</div>'};
 let k=page==='planner'||page==='inbox'?'task':page;
 if(page==='focus'){
  root.innerHTML=focusScreen();syncDock();statusUI();updateTimer();return
 }
 root.innerHTML=header()+`<div class="${animate?'frame':''}">${page==='today'?'':`<div class="bar head"><h1>${title(page)}</h1>${['task','habit','goal','note','project'].includes(k)?circle('new:'+k,'add',plus(k),'solid'):''}</div>`}${bodies[page]()}</div>`;syncDock();
 statusUI();updateTimer()
}
function go(k){flushLine();closeSheet();finishPaper();
 if(k==='project'||k==='note')return enterBook(k);
 if(k==='focus'&&page!=='focus')focusBack=page;
 page=k;if(k==='planner')date=today();if(k==='search')filter='';render(true);root.scrollTop=0;if(k==='search')$('[name=query]').focus()}
function weekFields(x){return `<div class="wrap">${Object.entries(weekdays()).map(([k,v])=>tick('days',v,x.days?.includes(+k),k)).join('')}</div>`}
function more(t,c,open=false){return `<details ${open?'open':''}><summary>${t}</summary><div class="stack">${c}</div></details>`}
const blank=()=>L('None','بدون انتخاب');
function picker(k,x){return select(k,singular(k),{'':blank(),...Object.fromEntries(items(k).map(q=>[q.id,q.title]))},x[k])}
const datesField=(key,l,d,extra='')=>field(key,l,d||'','date',extra)+`<small data-for="${key}">${labelDate(d)}</small>`;
function checks(x){
 return `<div id="steps" class="stack">${(x.steps||[]).map((s,i)=>`<div class="row"><input aria-label="${L('Done','انجام شد')}" type="checkbox" name="checked" value="${i}" ${s.ok?'checked':''}><input dir="auto" name="step" value="${esc(s.title)}"></div>`).join('')}</div>`+Btn('step',ic('add')+L('Add a step','افزودن مرحله'),'secondary')
}
function attachments(){
 return editorFiles.map((a,i)=>`<div class="row">${a.url.startsWith('data:image/')?`<img class="avatar" src="${esc(a.url)}" alt="">`:ic('file')}${Btn('download:'+i,esc(a.name),'link grow')}${circle('unfile:'+i,'x',L('Remove','حذف'))}</div>`).join('')
}
function editor(k,id='',arg='',prefill={}){
 if(k==='note'&&!Object.keys(prefill).length)return openPaper(id);
 if(k==='project'&&!id&&!Object.keys(prefill).length){if(!isBook()||paper)enterBook('project');return folderDialog()}
 const x=id?find(id):{kind:k,date:arg==='inbox'||page==='inbox'?'':k==='task'&&arg?arg:((page==='planner'&&date)||today()),start:today(),...prefill};
 editorFiles=[...(x.files||[])];
 const t=k==='task',h=k==='habit',g=k==='goal',j=k==='project',n=k==='note';
 let fields=`<input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="kind" value="${k}">`+field('title',L('Title','عنوان'),x.title,'text','required autocomplete="off"');
 if(t){
 fields+=`<div class="grid">${field('date',L('Date · clear for Inbox','تاریخ · خالی برای ورودی'),x.date,'date')}${select('priority',L('Priority','اولویت'),priorities(),x.priority||'medium')}</div><small data-for="date">${labelDate(x.date)}</small>
 <div class="grid">${field('time',L('Start','شروع'),x.time,'time')}${field('finish',L('End','پایان'),x.finish,'time')}</div>`;
 fields+=select('repeat',L('Repeat','تکرار'),{none:blank(),daily:L('Every day','هر روز'),weekly:L('Every week','هفتگی'),monthly:L('Every month','ماهانه'),yearly:L('Every year','سالانه'),interval:L('Every N days','هر چند روز'),days:L('Selected weekdays','روزهای مشخص')},x.repeat)+`<div id="freq" class="stack" hidden><div id="interval">${field('every',L('Interval in days','فاصله به روز'),x.every||2,'number','min="1" max="3650"')}</div><div id="specific">${weekFields(x)}</div>${datesField('until',L('Last repeat · optional','پایان تکرار · دلخواه'),x.until)}<small>${L('Changes apply from this task onward.','تغییرات از این کار به بعد اعمال می‌شوند.')}</small></div>`;
 fields+=more(L('Subtasks','زیرکارها'),checks(x),!!x.steps?.length)+more(L('Deadline, estimate & link','مهلت، تخمین و لینک'),datesField('deadline',L('Deadline','مهلت'),x.deadline)+field('estimate',L('Estimated minutes','تخمین به دقیقه'),x.estimate,'number','min="0"')+field('url',L('Link','لینک'),x.url,'url','pattern="https?://.+"')+(x.url&&/^https?:\/\//.test(x.url)?`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${L('Open link','باز کردن لینک')}</a>`:''));
 }
 if(h){
 const challenge=arg==='challenge';
 fields+=select('style',L('Intention','نوع عادت'),{build:L('Build a habit','ساخت عادت'),quit:L('Break a habit','ترک عادت')},x.quit||arg==='quit'?'quit':'build')+`<div class="grid">${field('target',L('Daily target','هدف روزانه'),x.target||1,'number','min="0.01" step="any" required')}${field('unit',L('Unit','واحد'),x.unit||L('times','بار'))}</div>`+select('period',L('Routine','بازه'),periods(),x.period)+field('time',L('Exact time · optional','ساعت دقیق · اختیاری'),x.time,'time')+`<small>${L('Days · leave empty for every day','روزها · خالی یعنی هر روز')}</small>${weekFields(x)}`+
 datesField('start',L('Starts','شروع'),x.start,id?'required readonly':'required min="'+today()+'"')+datesField('end',L('Challenge ends · optional','پایان چالش · اختیاری'),x.end||(challenge?shift(today(),29):''),'min="'+today()+'"')+`<small>${L('For a break habit, check off a successful day. Past entries are locked.','برای عادت منفی روز موفق در پرهیز را تیک بزن. گذشته قابل تغییر نیست.')}</small>`
 }
 if(g){
 fields+=`<div class="grid">${field('current',L('Current','مقدار فعلی'),x.current||0,'number','min="0" step="any" required')}${field('target',L('Target','هدف'),x.target||100,'number','min=".01" step="any" required')}</div>`+field('unit',L('Unit or currency','واحد یا ارز'),x.unit||'%','text','list="units"')+'<datalist id="units"><option>USD</option><option>EUR</option><option>AED</option><option>تومان</option><option>%</option></datalist>'+select('method',L('Progress','محاسبه پیشرفت'),{manual:L('Current / target','مقدار فعلی نسبت به هدف'),auto:L('Linked items & steps','موارد مرتبط و مراحل'),mixed:L('Average of both','میانگین هر دو')},x.method)+more(L('Milestones','مراحل هدف'),checks(x),!!x.steps?.length)
 }
 if(j){
 fields+=field('stage',L('Status','وضعیت'),x.stage||L('Active','فعال'))+field('progress',L('Progress %','درصد پیشرفت'),x.progress||0,'number','min="0" max="100"')+more(L('Contract','قرارداد'),field('unit',L('Currency','ارز'),x.unit)+['budget','contract','received'].map((a,i)=>field(a,[L('Budget','بودجه'),L('Contract value','مبلغ قرارداد'),L('Paid','دریافتی')][i],x[a],'number','min="0" step="any"')).join('')+`<p id="balance"></p>`,!!x.contract)
 }
 if(g||j)fields+=datesField('start',L('Starts','شروع'),x.start)+datesField('end',L('Target date','تاریخ هدف'),x.end);
 if(n&&!id)fields+=area('notes',L('Write an idea','ایده یا متن یادداشت'),x.notes);
 if(!g)fields+=more(L('Organize','دسته‌بندی و ارتباط'),(!j?picker('project',x):'')+picker('goal',x),!!(x.project||x.goal));
 if(!h)fields+=more(L('Details & attachments','جزئیات و پیوست‌ها'),field('category',L('Category','دسته‌بندی'),x.category,'text','list="cats"')+'<datalist id="cats">'+[L('Work','کار'),L('Personal','شخصی'),L('Education','آموزش'),L('Health','سلامت'),L('Finance','مالی'),L('Family','خانواده'),L('Travel','سفر'),...new Set(live().map(t=>t.category).filter(Boolean))].map(s=>'<option>'+esc(s)+'</option>').join('')+'</datalist>'+field('tags',L('Tags','برچسب‌ها'),x.tags)+(!n?area('notes',L('Notes','توضیحات'),x.notes):'')+field('file',L('Files · 8 MB each','فایل‌ها · هر کدام ۸ مگابایت'),'','file','multiple')+'<div id="files">'+attachments()+'</div>',!!(g||n||x.files?.length||x.notes));
 if(id&&!n)fields+=(n?Btn('convert:task:'+id,L('Copy as task','کپی به کار'),'secondary')+Btn('convert:project:'+id,L('Copy as project','کپی به پروژه'),'secondary'):'')+Btn('trash:'+id,L('Move to trash','انتقال به سطل زباله'),'link danger');
 dialog(id?L('Edit ','ویرایش ')+singular(k):plus(k),fields,'editForm');
 formState();if(!id)$('#editForm [name=title]').focus({preventScroll:true});requestAnimationFrame(keyboardInset)
}
function formState(){
 let f=$('#editForm');if(!f)return;
 if($('#freq')){let r=f.elements.repeat.value;$('#freq').hidden=r==='none';$('#interval').hidden=r!=='interval';$('#specific').hidden=r!=='days'}
 if($('#balance'))$('#balance').textContent=L('Remaining ','مانده ')+num(+f.elements.contract.value- +f.elements.received.value)
}
function futureSeries(x){return x.series?items('task').filter(a=>a.series===x.series&&a.date>x.date&&!a.done):[]}
function storeItem(f,obj,fd){
 let old=find(obj.id),id=obj.id||uid(),kind=obj.kind;
 const x={...old,...obj,id,files:editorFiles,title:obj.title.trim(),days:fd.getAll('days').map(Number)};
 delete x.file;delete x.step;delete x.checked;
 if(!x.title)return notice(L('Enter a title.','عنوان را وارد کن.'));
 for(const prop of ['target','current','every','progress','budget','contract','received','estimate'])if(prop in x)x[prop]=+x[prop];
 if(x.end&&x.start&&x.end<x.start)return notice(L('End date must follow the start.','تاریخ پایان قبل از شروع است.'));
 x.steps=fd.getAll('step').map((title,i)=>({title:title.trim(),ok:fd.getAll('checked').includes(String(i))})).filter(s=>s.title);
 if(kind==='task'){
  if(x.repeat!=='none'&&(!x.date||(x.repeat==='days'&&!x.days.length)||(x.until&&x.until<x.date)))return notice(L('Check the repeat dates and days.','تاریخ و روزهای تکرار را بررسی کن.'));
  if(x.finish&&(!x.time||x.finish<=x.time))return notice(L('Choose a later end time.','زمان پایان باید بعد از شروع باشد.'));
  if(x.time&&x.date&&items('task').some(a=>a.id!==id&&a.date===x.date&&a.time&&a.time<=(x.finish||x.time)&&(a.finish||a.time)>=x.time&&a.finish!==x.time&&a.time!==x.finish)&&!confirm(L('This overlaps another task. Save anyway?','با کار دیگری تداخل دارد. ذخیره شود؟')))return;
  if(old?.noteId&&x.project!==old.project){delete x.lineId;delete x.noteId;delete x.sourceProject;delete x.movedOn;delete old.lineId;delete old.noteId;delete old.sourceProject;delete old.movedOn}
  if(old?.series)for(const y of futureSeries(old))y.deleted=Date.now();
  x.series=x.repeat==='none'?'':old?.series||uid();x.spawned=false;x.anchor=x.date?partDate(x.date)[1]:1
 }
 if(kind==='habit'){x.quit=x.style==='quit';x.log=old?.log||{};x.records=old?.records||{};if(old&&x.start<today()){for(let d=x.start;d<today();d=shift(d,1))if(!(d in x.records))x.records[d]=dueHabit(old,d)?old.target:0}}
 if(old)Object.assign(old,x);else data.items.push(x);
 if(kind==='task'&&x.noteId)syncFromTask(x);
 if(kind==='note'&&paper?.id===id){followPaper(paper);paper.modified=Date.now();shelf=paper.project||'loose'}
 expand();closeSheet();save();render();toast(L('Saved','ذخیره شد'))
}
