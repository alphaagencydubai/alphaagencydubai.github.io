'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], root=$('#root'), sheet=$('#sheet');
const esc=x=>String(x??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'), uid=()=>crypto.randomUUID(), pad=x=>String(x).padStart(2,'0');
const seq=n=>Array.from({length:Math.max(0,n)},(_,i)=>i), clamp=(n,max=100)=>Math.max(0,Math.min(max,n)), ratio=(a,b)=>b?clamp(Math.round(a*100/b)):0;
const dateKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()), at=d=>new Date(d+'T12:00:00'), shift=(d,n)=>{let x=at(d);x.setDate(x.getDate()+n);return dateKey(x)},gap=(a,b)=>Math.round((at(b)-at(a))/86400000);
const defaults=()=>({version:1,profile:{name:'',fa:false,week:6,cut:0,calendar:'both',theme:'chalk',accent:0,tone:'warm',navEdition:2,nav:['today','project','habit','goal','insights'],hide:[],weights:[45,40,15]},items:[],started:'',backup:'',history:{},sessions:[],templates:[],timer:null});
let data=defaults(), db, revision=0, queue=Promise.resolve(), ready=false, pendingSW=null, locked=false, activeDay, fatal=false;
const p=()=>data.profile,fa=()=>p().fa,L=(a,b)=>fa()?b:a,locale=()=>L('en-US','fa-IR'),num=n=>Number(n).toLocaleString(locale(),{maximumFractionDigits:2});
function today(){let d=new Date();if(d.getHours()<+p().cut)d.setDate(d.getDate()-1);return dateKey(d)}
function fmt(d,options={month:'short',day:'numeric'},cal){
 if(!d)return '';
 const primary=cal||(p().calendar==='both'?L('gregory','persian'):p().calendar);
 return at(d).toLocaleDateString(locale(),{...options,calendar:primary})
}
function labelDate(d){if(!d)return "";return fmt(d)+(p().calendar==='both'?' · '+fmt(d,undefined,L('persian','gregory')):'')}
const weekday=d=>at(d).getDay(),weekOf=d=>shift(d,-((weekday(d)-p().week+7)%7));
const partDate=(d,cal)=>{let xs=at(d).toLocaleDateString('en-US',{calendar:cal||mainCal(),year:'numeric',month:'numeric',day:'numeric'}).split('/');return xs.map(v=>parseInt(v,10))};
const mainCal=()=>p().calendar==='both'?L('gregory','persian'):p().calendar;
function monthFirst(d){return shift(d,1-partDate(d)[1])}
function monthMove(d,n){let start=monthFirst(d);for(let i=0;i<Math.abs(n);i++)start=monthFirst(shift(start,n>0?32:-1));return start}
function yearFirst(d){return monthMove(d,1-partDate(d)[0])}
const live=()=>data.items.filter(x=>!x.deleted), items=k=>live().filter(x=>x.kind===k), find=id=>data.items.find(x=>x.id===id);
const dueHabit=(h,d)=>h.records&&d in h.records?h.records[d]>0:h.start<=d&&(!h.end||d<=h.end)&&(!h.days?.length||h.days.includes(weekday(d)));
const habitValue=(h,d)=>Number(h.log?.[d]||0);
const met=(h,d)=>habitValue(h,d)>=(h.records?.[d]||h.target);
function habitStats(h,d=today()){
 let total=0,won=0,run=0,best=0,miss=0;
 for(let i=h.start;i<=d&&(!h.end||i<=h.end);i=shift(i,1)){
  if(!dueHabit(h,i))continue;
  if(met(h,i)){won++;run++;best=Math.max(best,run);total++}
  else if(i<d){total++;run=0;miss++}
 }
 return {won,run,best,miss,rate:ratio(won,total),total}
}
function linked(g){
 const a=live().filter(x=>x.goal===g.id&&x.kind!=="note"&&!(x.series&&x.date>today()&&!x.done));
 const sums=a.map(x=>x.kind==='habit'?habitStats(x).rate:x.kind==='project'?+x.progress:x.done?100:0);
 if(g.steps?.length)sums.push(ratio(g.steps.filter(i=>i.ok).length,g.steps.length));
 return sums.length?Math.round(sums.reduce((a,b)=>a+b,0)/sums.length):null
}
function progress(g){
 if(g.kind==='project')return +g.progress;
 const own=ratio(g.current,g.target),v=g.method==='manual'?null:linked(g);
 return v==null?own:g.method==='mixed'?Math.round((v+own)/2):v
}
function score(d){
 if(d<today()&&data.history[d])return data.history[d];
 const t=items('task').filter(x=>x.date===d),h=items('habit').filter(x=>dueHabit(x,d)),g=d===today()?items('goal').filter(x=>!x.start||x.start<=d):[];
 const taskDone=t.filter(x=>x.done).length,hDone=h.filter(x=>met(x,d)).length;
 const rates=[t.length?ratio(taskDone,t.length):null,h.length?Math.round(h.reduce((a,x)=>a+clamp(habitValue(x,d)/(x.records?.[d]||x.target),1),0)*100/h.length):null,g.length?Math.round(g.reduce((a,x)=>a+progress(x),0)/g.length):null];
 let total=0,weights=0;rates.forEach((v,i)=>{if(v!=null){total+=v*p().weights[i];weights+=+p().weights[i]}});
 return {rates,value:weights?Math.round(total/weights):null,taskDone,hDone,ts:t.length,hs:h.length}
}
function snapshot(){if(activeDay===today())data.history[activeDay]=score(activeDay)}
function nextDate(t){
 let d=t.date;
 if(t.repeat==='daily')return shift(d,1);
 if(t.repeat==='weekly')return shift(d,7);
 if(t.repeat==='interval')return shift(d,Math.max(1,t.every||1));
 if(t.repeat==='days'&&t.days?.length){for(let i=1;i<=7;i++)if(t.days.includes(weekday(shift(d,i))))return shift(d,i)}
 if(['monthly','yearly'].includes(t.repeat)){
  let m=monthMove(d,t.repeat==='monthly'?1:12);
  return shift(m,Math.min(t.anchor||partDate(d)[1],gap(m,monthMove(m,1)))-1)
 }
 return ''
}
function expand(){
 const todayKey=today();
 for(const x of items('task').filter(x=>x.date&&x.repeat&&x.repeat!=='none'&&!x.spawned)){
  let t=x;
  for(let i=0;i<3660&&t.date<=todayKey;i++){
   let d=nextDate(t);if(!d||d<=t.date||(t.until&&d>t.until))break;
   t.spawned=true;
   const n={...t,id:uid(),date:d,done:'',spawned:false,deadline:t.deadline?shift(t.deadline,gap(t.date,d)):'',steps:t.steps.map(x=>({...x,ok:false}))};
   unfileTask(n);
   data.items.push(n);t=n
  }
 }
}
function roll(){
 // Change the old Planner slot once. Later tab choices are explicit.
 if(!p().navEdition){
  if(!p().nav.includes('project'))p().nav=p().nav.map(k=>k==='planner'?'project':k);
  p().navEdition=2
 }
 activeDay=today();
 data.items=data.items.filter(x=>!x.deleted||Date.now()-x.deleted<2592000000);
 expand();snapshot()
}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),3500)}
function openDB(){return new Promise((ok,no)=>{
 let req=indexedDB.open('trackonward.private.v1',1);
 req.onupgradeneeded=()=>req.result.createObjectStore('vault');
 req.onsuccess=()=>{db=req.result;db.onversionchange=()=>db.close();ok()};
 req.onerror=()=>no(req.error)
})}
function readDB(){return new Promise((ok,no)=>{const r=db.transaction('vault').objectStore('vault').get('profile');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function writeDB(record){return new Promise((ok,no)=>{
 const tx=db.transaction('vault','readwrite'), store=tx.objectStore('vault');
 const check=store.get('profile');
 check.onsuccess=()=>{if((check.result?.rev||0)!==revision){fatal=true;tx.abort();return}
 store.put({...record,rev:revision+1},'profile')};
 tx.oncomplete=()=>{revision++;ok()};tx.onabort=()=>no(tx.error)
})}
const bytes=str=>new TextEncoder().encode(str);
async function derive(pin,s){
 const base=await crypto.subtle.importKey('raw',bytes(pin),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:600000},base,{name:'AES-GCM',length:256},false,['decrypt'])
}
async function decryptRecord(record,pin){
 const k=await derive(pin,record.salt);
 return decryptWithKey(record,k)
}
async function decryptWithKey(record,k){
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv},k,record.cipher);
 return {k,value:JSON.parse(new TextDecoder().decode(raw))}
}
let saving=0, failed=false;
function save(){
 if(locked||fatal||!db)return Promise.resolve(false);
 snapshot();const json=JSON.stringify(stagedProfile());saving++;
 queue=queue.then(async()=>{
  if(fatal)throw Error();
  await writeDB({json});
  failed=false;return true
 }).catch(()=>{failed=true;return false}).finally(()=>{saving--;statusUI()});
 return queue
}
function statusUI(){
 const a=$('#warning');
 if(a){a.hidden=!failed;a.textContent=fatal?L('Another tab changed your data. Save a backup and reopen.','اطلاعات در صفحه دیگری عوض شد. بکاپ بگیرید و دوباره باز کنید.'):L('Save failed. Back up your work before leaving.','ذخیره نشد. قبل از خروج بکاپ بگیرید.')}
 for(const el of $$('.offline'))el.textContent=offlineState();
 for(const el of $$('.retryOffline'))el.hidden=ready||offlineChecking;
 const repair=$('#repairOffline');if(repair)repair.disabled=offlineChecking
}
let registration,offlineChecking=false,workerHooks=false,offlineAttempt=0;
function offlineState(){
 return ready?L('Ready offline','آمادهٔ استفاده آفلاین'):offlineChecking?L('Checking offline access…','در حال بررسی اجرای آفلاین…'):L('Offline setup incomplete','نصب آفلاین کامل نشده')
}
function checkUpdate(){
 const worker=registration?.waiting;
 pendingSW=worker&&navigator.serviceWorker.controller?worker:null;
 const btn=$('#upgrade');if(btn)btn.hidden=!pendingSW
}
function watchWorker(reg){
 registration=reg;
 const watch=()=>{
  const worker=reg.installing;
  if(worker)worker.onstatechange=()=>{
   checkUpdate();
   if(worker.state==='redundant'&&!ready&&!reg.active){offlineChecking=false;statusUI()}
  };
  checkUpdate()
 };
 reg.onupdatefound=watch;watch()
}
async function inspectOffline(){
 // Exercise the real fetch path, including the HTML launch URL. A registration
 // alone does not mean this Home Screen window is controlled.
 if(!navigator.serviceWorker?.controller)return false;
 const version=document.documentElement.dataset.release;
 const urls=['./',...Array.from(document.querySelectorAll('link[href],script[src]'),el=>el.href||el.src),'./small.png?v='+version];
 const responses=await Promise.all(urls.map(async path=>{
  const r=await fetch(path,{cache:'no-store'});
  if(!r.ok||r.headers.get('X-TrackOnward-Shell')!==version)return false;
  return (await r.arrayBuffer()).byteLength>0
 }));
 return responses.every(Boolean)
}
async function bootSW(repair=false){
 const sw=navigator.serviceWorker;if(!sw){statusUI();return}
 const attempt=++offlineAttempt;
 if(!workerHooks){
  workerHooks=true;
  sw.addEventListener('controllerchange',()=>{checkUpdate();bootSW()});
  window.addEventListener('online',()=>{if(!ready)bootSW(true)})
 }
 offlineChecking=true;statusUI();
 const timeout=setTimeout(()=>{if(attempt===offlineAttempt){offlineChecking=false;statusUI()}},12000);
 try{
  // Use the active local registration even when an online update check fails.
  const scope=new URL('./',location.href).href;
  const known=await sw.getRegistration(scope).catch(()=>null);
  if(attempt!==offlineAttempt)return;
  const own=known?.scope===scope&&known.active?.scriptURL===new URL('sw.js',scope).href;
  const reg=own?known:await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
  if(attempt!==offlineAttempt)return;
  watchWorker(reg);
  if(own&&navigator.onLine)reg.update().catch(()=>{});
  if(!reg.active||!sw.controller){
   await sw.ready;
   if(attempt!==offlineAttempt)return
  }
  let ok=await inspectOffline();
  if(!ok&&repair&&navigator.onLine&&!reg.waiting){
   await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
   ok=await inspectOffline()
  }
  if(attempt===offlineAttempt){
   ready=ok;
   if(ok&&(navigator.standalone||matchMedia('(display-mode: standalone)').matches))navigator.storage?.persist?.().catch(()=>{})
  }
 }catch{if(attempt===offlineAttempt)ready=false}
 finally{clearTimeout(timeout);if(attempt===offlineAttempt){offlineChecking=false;checkUpdate();statusUI()}}
}
bootSW();
