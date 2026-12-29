'use strict';
let chartIndex=null, focusMode='pomo', focusTask='', focusBack='today';
const minutesByMode={pomo:25,down:15,rest:5,up:0};
const focusNames=()=>({pomo:L('Pomodoro','پومودورو'),down:L('Timer','تایمر'),up:L('Stopwatch','کرنومتر'),rest:L('Break','استراحت')});
function seconds(t){return Math.max(0,Math.floor((t.elapsed+(t.since?Date.now()-t.since:0))/1000))}
function clock(t){
 const n=t.limit?Math.max(0,t.limit-seconds(t)):seconds(t);
 return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60)
}
function focusScreen(){
 const t=data.timer,mode=t?.mode||focusMode,up=mode==='up',dur=minutesByMode[mode];
 const task=find(t?.task||focusTask),label=task&&!task.deleted?esc(task.title):L('Open focus','تمرکز آزاد');
 const choices=mode==='rest'?[5,10,15]:mode==='pomo'?[15,25,50]:[10,20,30];
 const isLarge=t?(t.limit>=3600||seconds(t)>=3600):dur>=60;
 const tickMarks=seq(120).map(i=>`<path d="M150 14v${i%10===0?13:i%2?4:7}" transform="rotate(${i*3} 150 150)" stroke="${i%10===0?'var(--dim)':'currentColor'}" stroke-width="${i%10===0?1.65:1.2}"/>`).join('');
 const display=clock(t||{limit:dur*60,elapsed:0});
 return `<section class="focusStage ${t?'timing':''}">
 <div class="focusHead">${circle('go:'+focusBack,fa()?'right':'left',L('Back','برگشت'))}<h2>${title('focus')}</h2>${circle('focusHistory','insights',L('Focus history','سابقه تمرکز'))}</div>
 ${t?`<div class="activeMode">${focusNames()[mode]}</div>`:tabs('mode',focusNames(),mode)}
 <div class="dialWrap">
 <div class="dial" dir="ltr">
 <svg viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke-linecap="round">
 <circle cx="150" cy="150" r="143" stroke="var(--edge)" stroke-width="2.6"/>
 <g class="minutes">${tickMarks}</g>
 <g transform="rotate(-90 150 150)" stroke="var(--accent)">
 <circle id="timerRing" cx="150" cy="150" r="143" pathLength="100" stroke-width="3.6" stroke-dasharray="${up?'0':'100'} 100"/>
 <circle id="timerTip" cx="293" cy="150" r="4.3" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.5"/></g></g></svg>
 <div class="faceTime"><span class="timeValue ticker ${isLarge?'longTime':''}" role="timer">${display}</span><small>${t?(t.since?(up?L('Elapsed','سپری شده'):L('Remaining','مانده')):L('Paused','مکث')):up?L('Elapsed','سپری شده'):(isLarge?L('Hours','ساعت'):L('Minutes','دقیقه'))}</small></div></div>
 ${t?`<b dir="auto" class="timerTask">${label}</b>`:Btn('chooseTask',ic('task')+'<span class="cut" dir="auto">'+label+'</span>'+nextIcon(),'pickTask')}
 </div>
 <div class="timeFooter">
 ${t?`<div class="timeControl">${Btn('finish',L('Finish','پایان'),'finishButton')}${Btn('pause',ic(t.since?'pause':'play')+(t.since?L('Pause','مکث'):L('Resume','ادامه')),'startButton')}</div>${Btn('resetTimer',L('Discard session','لغو جلسه'),'link quiet')}`:
 (up?'':`<div class="durations">${choices.map(v=>Btn('setMinutes:'+v,num(v)+' '+L('min','دقیقه'),dur===v?'chosen':'')).join('')}${Btn('setMinutes:custom',L('Custom','دلخواه'),choices.includes(dur)?'':'chosen')}</div>`)+
 Btn('startFocus',ic('play')+L('Start','شروع'),'startButton')}
 </div></section>`
}
function updateTimer(){
 const t=data.timer;if(!t||locked)return;
 const v=clock(t);
 $$('.ticker').forEach(el=>{if(el.textContent!==v)el.textContent=v;if(el.classList?.contains('timeValue'))el.classList.toggle('longTime',v.length>5)});
 const f=t.limit?clamp((1-seconds(t)/t.limit)*100):seconds(t)%60*100/60;
 $('#timerRing')?.setAttribute('stroke-dasharray',f+' 100');
 $('#timerTip')?.setAttribute('transform','rotate('+(3.6*f)+' 150 150)');
 if(t.limit&&seconds(t)>=t.limit)finishTimer(true)
}
function startTimer(mode,task,duration){
 if(data.timer||!Object.hasOwn(focusNames(),mode)||mode!=='up'&&!(duration>=1&&duration<=720))return;
 data.timer={mode,task,limit:mode==='up'?0:duration*60,elapsed:0,since:Date.now()};
 save();go('focus')
}
function finishTimer(automatic=false){
 let t=data.timer;if(!t)return;
 const elapsed=Math.min(t.limit||Infinity,seconds(t));
 if(t.mode!=='rest'&&elapsed>0){
  const ended=new Date(Date.now()-(t.since?1000*(seconds(t)-elapsed):0));
  if(ended.getHours()<+p().cut)ended.setDate(ended.getDate()-1);
  data.sessions.push({date:dateKey(ended),task:t.task,seconds:elapsed})
 }
 data.timer=null;save();
 if(page==='focus')render();
 else {
  const hint=$('.pill .ticker');if(hint)hint.replaceWith(title('focus'));
  if(page==='insights'&&!sheet.open)render()
 }
 if(!sheet.open&&page==='focus')dialog(L('Session complete','پایان جلسه'),'<div class="sessionResult" dir="ltr">'+clock({elapsed:elapsed*1000})+'</div>'+(t.mode==='pomo'?Btn('rest',L('5 min break','۵ دقیقه استراحت'),'primary'):'')+Btn('close',L('Done','تمام'),'secondary'));
 else if(automatic)toast(L('Session complete','جلسه تمام شد'))
}
const average=values=>{const a=values.filter(Number.isFinite);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null};
let currentPlot=[];
function insights(){
 const end=reportTo||today(),start=reportFrom||shift(end,-6),len=gap(start,end)+1;
 const days=seq(len).map(i=>shift(start,i)),ss=days.map(score);
 const all=selectedReport==='all',values=ss.map(s=>all?s.value:s.rates[Number(selectedReport)]);
 const metric=v=>v==null?'–':num(v)+(all?'':'%'),mean=average(values);
 const stride=len<=31?1:len<=140?7:Math.ceil(len/24);
 const groups=seq(Math.ceil(len/stride)).map(i=>{
  const a=i*stride,b=Math.min(len,a+stride)-1;
  return {a,b,value:average(values.slice(a,b+1)),label:a===b?fmt(days[a],{weekday:'short',day:'numeric',month:'short'}):fmt(days[a])+' – '+fmt(days[b])}
 });
 currentPlot=days.map((day,i)=>({day,...ss[i],value:values[i]}));
 const picked=groups[chartIndex],shown=picked?picked.value:mean;
 const valid=values.filter(Number.isFinite);
 const rest=valid.length?num(valid.length)+L(' active days',' روز فعال'):L('No activity in this range','فعالیتی در این بازه ثبت نشده');
 const metrics={all:L('Score','امتیاز'),tasks:tasks(),habits:title('habit'),goals:title('goal')};
 const minutes=data.sessions.filter(x=>x.date>=start&&x.date<=end).reduce((a,b)=>a+b.seconds,0)/60;
 const total=k=>ss.reduce((a,s)=>a+(Number(s[k])||0),0);
 const long=groups.length>9;
 const cols=groups.map(({a,b,value:v,label},i)=>{
  let stamp=groups.length<8&&stride===1?fmt(days[a],fa()?{day:'numeric'}:{weekday:'short'}):fmt(days[i===groups.length-1?b:a],{day:'numeric',month:'short'});
  const showStamp=(groups.length<=7&&stride===1)||i===0||i===groups.length-1||i===Math.floor(groups.length/2);
  return `<button type="button" class="column ${v==null?'missing':v===0?'zero':''} ${picked?(chartIndex===i?'hot':''):b===len-1?'hot':''}" data-a="column:${i}" aria-label="${esc(label)} · ${metric(v)}" aria-pressed="${i===chartIndex}">
   <span class="shaft"><i style="height:${v||0}%"></i>${!long&&v!=null?`<b style="bottom:${v}%">${num(v)}</b>`:''}</span>
   <span class="stamp">${showStamp?stamp:''}</span></button>`
 }).join('');
 const custom=![7,30,90].includes(len)||end!==today();
 return `<div class="analytics">
 <div class="ranges">${[7,30,90].map(i=>Btn('range:'+i,num(i)+L(' days',' روز'),!custom&&len===i?'chosen':'')).join('')}${Btn('range:custom',L('Custom','دلخواه'),custom?'chosen':'')}</div>
 ${tabs('metric',metrics,['tasks','habits','goals'][+selectedReport]||'all')}
 <section class="analysisChart">
 <div class="bar"><div><small>${picked?picked.label:L('Daily average','میانگین روزانه')}</small><strong dir="ltr">${metric(shown)}${all&&shown!=null?'<small> / '+num(100)+'</small>':''}</strong></div>
 ${picked?circle('column:clear','x',L('Show average','نمایش میانگین')):circle('weights','tune',L('Score weights','وزن امتیازها'))}</div>
 <div class="plot ${long?'dense':''}" dir="ltr">
 <div class="axis">${[100,75,50,25,0].map(v=>`<span style="bottom:${v}%">${num(v)}</span>`).join('')}</div>
 <div class="columns">${cols}</div></div>
 <div class="plotFoot"><span>${fmt(start)} – ${fmt(end)}</span><span>${stride===1?rest:L('Average per ','میانگین هر ')+num(stride)+L(' days',' روز')}</span></div>
 </section>
 <div class="measurements">${[[L('Tasks done','کارهای انجام‌شده'),num(total('taskDone'))+' / '+num(total('ts'))],[L('Habit wins','عادت‌های موفق'),num(total('hDone'))+' / '+num(total('hs'))],[L('Focus minutes','دقیقه تمرکز'),num(Math.floor(minutes))],[L('Goal average','میانگین اهداف'),average(ss.map(s=>s.rates[2]))==null?'–':num(average(ss.map(s=>s.rates[2])))+'%']].map(([l,v])=>`<div><small>${l}</small><b dir="ltr">${v}</b></div>`).join('')}</div>
 ${row('dailyStats','planner',L('Daily breakdown','جزئیات روزانه'))}
 ${items('habit').map(h=>{let a=days.filter(d=>dueHabit(h,d)),wins=a.filter(d=>met(h,d)).length;return `<div class="habitResult"><div class="bar"><b dir="auto">${esc(h.title)}</b><small>${num(wins)} / ${num(a.length)}</small></div>${bar(ratio(wins,a.length))}</div>`}).join('')}</div>`
}
const studioActions={
 mode(k){if(data.timer)return;focusMode=k;render()},
 setMinutes(v){if(v==='custom')return dialog(L('Duration','مدت جلسه'),field('minutes',L('Minutes','دقیقه'),minutesByMode[focusMode],'number','inputmode="numeric" min="1" max="720" required'),'lengthForm');minutesByMode[focusMode]=+v;render()},
 chooseTask(){dialog(tasks(),list(row('associate','focus',L('Open focus','تمرکز آزاد'),!focusTask?ic('ok'):'')+items('task').filter(t=>!t.done).sort((a,b)=>Number(b.date===today())-Number(a.date===today())).map(t=>row('associate:'+t.id,'task',esc(t.title),t.id===focusTask?ic('ok'):fmt(t.date))).join('')))},
 associate(id=''){focusTask=id;closeSheet();render()},
 startFocus(){startTimer(focusMode,find(focusTask)?.deleted?'':focusTask,minutesByMode[focusMode])},
 focusHistory(){
  const s=data.sessions.slice(-50).reverse();
  dialog(L('Recent sessions','جلسات اخیر'),s.length?list(s.map(a=>`<div class="line"><div class="grow">${esc(find(a.task)?.title||title('focus'))}<small>${fmt(a.date)}</small></div><b dir="ltr">${clock({elapsed:a.seconds*1000})}</b></div>`).join('')):'<p class="minor">'+L('No completed sessions yet.','هنوز جلسه‌ای تمام نشده.')+'</p>')
 },
 column(i){chartIndex=i==='clear'||chartIndex===+i?null:+i;render()},
 dailyStats(pageIndex=0){
  const rows=currentPlot.slice().reverse().slice(31*pageIndex,31*(+pageIndex+1)),rate=v=>v==null?'–':num(v)+'%';
  dialog(L('Daily breakdown','جزئیات روزانه'),`<table class="breakdown"><thead><tr>${[L('Day','روز'),tasks(),title('habit'),title('goal'),L('Score','امتیاز')].map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(s=>`<tr><th>${fmt(s.day)}</th><td>${rate(s.rates[0])}</td><td>${rate(s.rates[1])}</td><td>${rate(s.rates[2])}</td><td>${s.value==null?'–':num(s.value)}</td></tr>`).join('')}</tbody></table><div class="bar">${+pageIndex?Btn('dailyStats:'+(+pageIndex-1),L('Newer','جدیدتر'),'link'):''}${31*(+pageIndex+1)<currentPlot.length?Btn('dailyStats:'+(+pageIndex+1),L('Older','قدیمی‌تر'),'link'):''}</div>`)
 }
};
