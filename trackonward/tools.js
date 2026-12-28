'use strict';
function insights(){
 let end=reportTo||today(),start=reportFrom||shift(end,-6),len=gap(start,end)+1;
 const days=seq(len).map(i=>shift(start,i)),ss=days.map(score),values=ss.map(s=>selectedReport==='all'?s.value:s.rates[Number(selectedReport)]);
 let valid=values.filter(x=>x!=null),mean=valid.length?num(Math.round(valid.reduce((a,b)=>a+b)/valid.length)):'—',best=valid.length?days[values.indexOf(Math.max(...valid))]:null;
 const stride=Math.ceil(len/40),col=seq(Math.ceil(len/stride)).map(i=>{let chunk=values.slice(i*stride,(i+1)*stride).filter(x=>x!==null);return chunk.length?chunk.reduce((a,b)=>a+b)/chunk.length:null});
 const w=310/col.length;
 const minutes=data.sessions.filter(x=>x.date>=start&&x.date<=end).reduce((a,b)=>a+b.seconds,0)/60;
 const tip=best?L('Your strongest day was ','بهترین روزت ')+fmt(best,{weekday:'long',month:'short',day:'numeric'})+L(' at ',' با امتیاز ')+num(Math.max(...valid))+'.':L('Your trend appears after your first entry.','بعد از اولین ثبت، نمودار عملکردت اینجا می‌آد.');
 return `<div class="stack"><div class="rail">${[7,30,90].map(i=>Btn('range:'+i,num(i)+L(' days',' روز'),'pill '+(len===i&&end===today()?'selected':''))).join('')}${Btn('range:custom',L('Custom','دلخواه'),'pill')}</div>${tabs('metric',{all:L('Score','امتیاز'),0:tasks(),1:title('habit'),2:title('goal')},selectedReport)}
 <div class="panel stack"><div class="bar"><div><small>${L('Daily average','میانگین روزانه')}</small><span class="count">${mean}</span> <small style="display:inline">/ ${num(100)}</small></div>${circle('weights','tune',L('Weights','وزن‌ها'))}</div>
 <svg class="chart" viewBox="0 0 310 136" role="img" aria-label="${mean}">${[8,68,128].map(i=>`<path d="M0 ${i}h310" stroke="var(--edge)" stroke-dasharray="3 4"/>`).join('')}${col.map((n,i)=>`<rect x="${w*(i+.16)}" y="${128-Math.max(2,n*1.2)}" width="${w*.68}" height="${Math.max(2,n*1.2)}" rx="${w*.33}" fill="${n===null?'var(--edge)':i===col.length-1?'var(--accent)':'var(--dim)'}"/>`).join('')}</svg>
 <div class="chartLabel"><span>${fmt(start)}</span><span>${fmt(end)}</span></div><p>${tip}</p><small>${L('Days without a plan are excluded.','روزهای بدون برنامه در میانگین لحاظ نمی‌شوند.')}</small></div>
 <div class="grid">${[[L('Tasks done','کار انجام‌شده'),ss.reduce((a,s)=>a+s.taskDone,0)],[L('Habit wins','ثبت موفق'),ss.reduce((a,s)=>a+s.hDone,0)],[L('Focus minutes','دقیقه تمرکز'),Math.floor(minutes)],[L('Goals reached','اهداف محقق‌شده'),items('goal').filter(x=>progress(x)>=100).length]].map(([l,v])=>`<div class="panel"><div class="count">${num(v)}</div><small>${l}</small></div>`).join('')}</div>
 ${items('habit').map(h=>{let a=days.filter(d=>dueHabit(h,d)),wins=a.filter(d=>met(h,d)).length;return `<div class="panel stack"><div class="bar"><b>${esc(h.title)}</b><small>${num(wins)} / ${num(a.length)}</small></div>${bar(ratio(wins,a.length))}</div>`}).join('')}</div>`
}
const focusNames=()=>({pomo:L('Pomodoro','پومودورو'),down:L('Countdown','شمارش معکوس'),up:L('Stopwatch','کرنومتر'),rest:L('Break','استراحت')});
function seconds(t){return Math.max(0,Math.floor((t.elapsed+(t.since?Date.now()-t.since:0))/1000))}
function clock(t){let n=t.limit?Math.max(0,t.limit-seconds(t)):seconds(t);return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60)}
function focusScreen(){
 let t=data.timer;
 if(!t)return `<form id="timerForm" class="stack panel">${select('mode',L('Timer','زمان‌سنج'),focusNames(),'pomo')}${select('task',tasks(),{'':L('Open focus','تمرکز آزاد'),...Object.fromEntries(items('task').filter(t=>!t.done).map(t=>[t.id,t.title]))},'')}${field('minutes',L('Minutes','دقیقه'),25,'number','min="1" max="720" required')}${submit(ic('play')+L('Start','شروع'))}</form>`;
 return `<section class="panel stack centered"><small>${focusNames()[t.mode]}</small><h2>${esc(find(t.task)?.title||'')}</h2><div class="ringbox" style="width:min(100%,320px)"><svg viewBox="0 0 200 200"><g fill="none" stroke-width="6"><circle cx="100" cy="100" r="95" stroke="var(--edge)"/><circle id="timerRing" cx="100" cy="100" r="95" transform="rotate(-90 100 100)" pathLength="100" stroke="var(--accent)" stroke-linecap="round"/></g></svg><div class="clock ticker center"></div></div>
 <div class="grid" style="width:100%">${Btn('pause',t.since?ic('pause'):ic('play'),'secondary','aria-label="'+L('Pause or resume','مکث یا ادامه')+'"')}${Btn('finish',L('Finish','پایان'),'primary')}</div>${Btn('resetTimer',L('Discard session','لغو جلسه'),'link')}</section>`
}
function updateTimer(){
 const t=data.timer;if(!t||locked)return;
 $$('.ticker').forEach(el=>el.textContent=clock(t));
 $('#timerRing')?.setAttribute('stroke-dasharray',(t.limit?clamp(seconds(t)*100/t.limit):seconds(t)%60*100/60)+' 100');
 if(t.limit&&seconds(t)>=t.limit)finishTimer(true)
}
function startTimer(mode,task,duration){data.timer={mode,task,limit:mode==='up'?0:duration*60,elapsed:0,since:Date.now()};save();go('focus')}
function finishTimer(automatic=false){
 let t=data.timer;if(!t)return;
 if(t.mode!=='rest')data.sessions.push({date:today(),task:t.task,seconds:Math.min(t.limit||Infinity,seconds(t))});
 data.timer=null;save();render();
 if(!sheet.open&&(page==='focus'||automatic))dialog(L('Session complete','پایان جلسه'),(t.mode==='pomo'?Btn('rest',L('5 min break','۵ دقیقه استراحت'),'primary'):'')+Btn('close',L('Done','تمام'),'secondary'))
}
function settings(){
 dialog(title('settings'),`<div class="row">${p().photo?`<img class="avatar" src="${esc(p().photo)}">`:ic('goal')}<div><h2>${esc(p().name)}</h2><small>${num(items('task').filter(t=>t.done).length)} ${L('tasks done','کار انجام شده')} · ${num(items('goal').length)} ${title('goal')}</small></div></div>`+
 list(row('profile','tune',L('Profile & calendar','پروفایل و تقویم'))+row('lang','star',L('Language','زبان'),L('فارسی','English'))+row('theme','picture',L('Appearance','ظاهر'))+row('layout','menu',L('Home & navigation','صفحه اول و منو'))+row('weights','insights',L('Daily score','امتیاز روزانه')))+list(row('face','face','Face ID',onOff())+row('pin','pin',key?L('Manage PIN','مدیریت رمز'):L('Set a PIN','فعال کردن رمز'))+row('backup','file',L('Backup & export','پشتیبان و خروجی'))+row('bin','trash',L('Trash','سطل زباله'))+row('install','share',L('Install on iPhone','نصب روی آیفون')))+`<small>TrackOnward 1.2.1 · <span class="offline"></span></small>${Btn('checkUpdate',L('Check for updates','بررسی نسخهٔ جدید'),'link','id="checkUpdate"')}<button class="primary" data-a="update" id="upgrade" ${pendingSW?'':'hidden'}>${L('Apply update','دریافت نسخهٔ جدید')}</button>`);statusUI()
}
// The optional web font lives separately from personal records, even with a PIN.
let yekanFace;
async function loadYekan(buffer,install=false){
 if(!buffer)return;
 const font=new FontFace('OnwardYekan',buffer,{weight:'100 1000',unicodeRange:'U+0600-06FF,U+0750-077F,U+0870-089F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF'});
 await font.load();
 if(install)await new Promise((resolve,reject)=>{
  const tx=db.transaction('vault','readwrite');
  tx.objectStore('vault').put(buffer,'typography.iranYekan');
  tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error)
 });
 if(yekanFace)document.fonts.delete(yekanFace);
 document.fonts.add(font);yekanFace=font;
 const state=$('#fontStatus');if(state)state.textContent=L('IRANYekan X · Ready offline','ایران‌یکان X · آمادهٔ استفاده آفلاین')
}
function readFont(){
 try{
  const req=db.transaction('vault').objectStore('vault').get('typography.iranYekan');
  req.onsuccess=()=>{if(!yekanFace&&req.result)loadYekan(req.result).catch(()=>{})}
 }catch{}
}
function fontControl(){
 const label=L('Persian typeface','فونت فارسی');
 return `<div class="fontSection"><h3>${label}</h3><div class="fontSample" dir="rtl" lang="fa">امروز، ${labelDate(today())}</div><small id="fontStatus">${yekanFace?L('IRANYekan X · Ready offline','ایران‌یکان X · آمادهٔ استفاده آفلاین'):L('Select your IRANYekan X file once on this device.','یک‌بار فایل ایران‌یکان X رو از Files انتخاب کن.')}</small><label class="fontPick">${ic('file')}${yekanFace?L('Change font file','تغییر فایل فونت'):L('Add IRANYekan X','افزودن ایران‌یکان X')}<input name="yekan" type="file" aria-label="${label}"></label></div>`
}
document.addEventListener('change',async e=>{
 if(e.target.name!=='yekan')return;
 const file=e.target.files?.[0];if(!file)return;
 try{
  if(!/\.(woff2?|ttf|otf)$/i.test(file.name)||file.size>2500000)throw Error();
  await loadYekan(await file.arrayBuffer(),true);
  if(e.target.isConnected)themesDialog()
 }catch{if(e.target.isConnected)notice(L('Select a valid WOFF2, WOFF or TTF font file.','فایل معتبر WOFF2، WOFF یا TTF انتخاب کن.'))}
 finally{e.target.value=''}
});
function themesDialog(){dialog(L('Appearance','ظاهر'),palette()+fontControl()+Btn('settings',L('Done','تمام'),'primary'))}
function profile(){dialog(L('Profile & calendar','پروفایل و تقویم'),field('name',L('Name','نام'),p().name,'text','required maxlength="36"')+field('photo',L('Picture','عکس'),'','file','accept="image/*"')+(p().photo?tick('clearPhoto',L('Remove picture','حذف عکس'),false):'')+select('tone',L('Tone','لحن'),tones(),p().tone)+calendarFields(),'profileForm')}
function layout(){
 dialog(L('Home & navigation','صفحه اول و منو'),`<p>${L('Show on Today','نمایش در امروز')}</p>`+Object.entries({week:L('Week','هفته'),score:L('Rings','حلقه‌ها'),tools:L('Shortcuts','میانبرها'),habits:title('habit'),goals:title('goal')}).map(([k,v])=>tick('visible',v,!p().hide.includes(k),k)).join('')+'<p>'+L('Choose five different tabs','پنج صفحهٔ متفاوت انتخاب کن')+'</p>'+p().nav.map((k,i)=>select('nav',num(i+1),Object.fromEntries(['today','planner','habit','goal','project','note','insights','focus','inbox','search'].map(a=>[a,title(a)])),k)).join(''),'layoutForm')
}
function backup(){
 dialog(L('Data & backups','داده و پشتیبان'),`<p class="minor">${L('Only this device holds your records. Save a JSON copy to Files every 10 days. It includes attachments and is not encrypted.','اطلاعات فقط روی این دستگاه است. هر ۱۰ روز نسخهٔ JSON را در Files ذخیره کن. شامل پیوست‌هاست و رمزگذاری نشده.')}</p>`+Btn('export:json',ic('file')+L('Save full backup','ذخیرهٔ پشتیبان کامل'),'primary')+Btn('restore',L('Restore from JSON','بازیابی از فایل JSON'),'secondary')+`<p>${L('Export summary','خروجی خلاصه')}</p><div class="wrap">${['PDF','Excel','CSV'].map(t=>Btn('export:'+t,t,'pill')).join('')}</div><small>${L('For PDF use Print, then share the preview to Files.','برای PDF از گزینهٔ چاپ، پیش‌نمایش را در Files ذخیره کن.')}</small>`)
}
const safeDataURL=s=>/^data:[\w.+-]*\/?[\w.+-]*;base64,[A-Za-z0-9+/=]*$/.test(s);
function readFile(file){
 if(file.size>8388608)throw Error(L('8 MB maximum per file.','حداکثر حجم ۸ مگابایت است.'));
 return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(file)})
}
function download(name,content,type){
 const a=document.createElement('a'),src=type?URL.createObjectURL(new Blob([content],{type})):content;
 a.href=src;a.download=name;document.body.appendChild(a);a.click();a.remove();if(type)setTimeout(()=>URL.revokeObjectURL(src),60000)
}
function reportRows(){
 return [[L('Type','نوع'),L('Title','عنوان'),L('Date','تاریخ'),L('Progress','پیشرفت'),L('Notes','یادداشت')],...live().map(x=>[singular(x.kind),x.title,x.date||x.start||'',x.kind==='habit'?habitStats(x).rate+'%':x.kind==='note'?'':x.kind==='task'?(x.done?'✓':'—'):progress(x)+'%',x.notes||''])]
}
function exportData(type){
 let name='TrackOnward-'+today(),rows=reportRows();
 if(type==='json'){
  download(name+'.json',JSON.stringify(data),'application/json');
  dialog(L('Keep your copy safe','نسخه را امن نگه دار'),'<p>'+L('Did you save the file?','فایل را ذخیره کردی؟')+'</p>'+Btn('backed',L('Yes, remind me in 10 days','بله، ۱۰ روز دیگر یادآوری کن'),'primary')+Btn('close',cancel(),'link'));return
 }
 if(type==='CSV')return download(name+'.csv','\uFEFF'+rows.map(a=>a.map(v=>'"'+String(v).replace(/^(\s*[=+\-@])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8');
 if(type==='Excel')return download(name+'.xlsx',workbook(rows),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
 closeSheet();$('#paper').innerHTML='<h1>TrackOnward</h1>'+labelDate(today())+rows.slice(1).map(a=>'<section><h3>'+esc(a[1])+'</h3><div>'+a.filter((z,i)=>i!==1&&i!==4).map(esc).join(' · ')+'</div><p>'+esc(a[4])+'</p></section>').join('');window.print();$('#paper').innerHTML=''
}
function workbook(rows){
 const ns='http://schemas.openxmlformats.org/',rel=ns+'officeDocument/2006/relationships',sheetNs=ns+'spreadsheetml/2006/main',ty='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 const relationship=(t,url)=>`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="rId1" Type="${rel}/${t}" Target="${url}"/></Relationships>`;
 let files={'[Content_Types].xml':`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${ty}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${ty}worksheet+xml"/></Types>`,
 '_rels/.rels':relationship('officeDocument','xl/workbook.xml'),
 'xl/workbook.xml':`<workbook xmlns="${sheetNs}" xmlns:r="${rel}"><sheets><sheet name="TrackOnward" sheetId="1" r:id="rId1"/></sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':relationship('worksheet','worksheets/sheet1.xml'),
 'xl/worksheets/sheet1.xml':`<worksheet xmlns="${sheetNs}"><cols><col min="1" max="5" width="26" customWidth="1"/></cols><sheetData>${rows.map(a=>'<row>'+a.map(z=>'<c t="inlineStr"><is><t xml:space="preserve">'+esc(String(z).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').slice(0,32767))+'</t></is></c>').join('')+'</row>').join('')}</sheetData></worksheet>`};
 let pos=0,local=[],central=[];
 const le=(...v)=>v.flatMap(x=>[x&255,x>>8&255]),large=x=>le(x,x>>>16);
 for(const [name,src] of Object.entries(files)){
  let b=bytes(src),crc=-1;
  for(let n of b){crc^=n;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const base=[...le(20,0,0,0,33),...large(~crc),...large(b.length),...large(b.length),...le(name.length,0)];
  const hdr=new Uint8Array([80,75,3,4,...base,...bytes(name)]);
  central.push(...[80,75,1,2,...le(20),...base,...le(0,0,0,0,0),...large(pos),...bytes(name)]);
  local.push(hdr,b);pos+=hdr.length+b.length
 }
 return new Blob([...local,new Uint8Array(central),new Uint8Array([80,75,5,6,...le(0,0,5,5),...large(central.length),...large(pos),0,0])])
}


function bin(){
 let arr=data.items.filter(x=>x.deleted);
 dialog(L('Trash','سطل زباله'),'<p class="minor">'+L('You can restore items for 30 days.','امکان بازیابی تا ۳۰ روز وجود دارد.')+'</p>'+list(arr.map(x=>row('recover:'+x.id,x.kind,esc(x.title),L('Restore','بازیابی'))).join('')||'<p class="line">'+L('Empty','خالی است')+'</p>'))
}
function templates(){
 let exists=items('task').some(x=>x.date===date);
 dialog(L('Day templates','الگوهای روز'),'<p>'+labelDate(date)+'</p>'+list(data.templates.map(t=>row('apply:'+t.id,'planner',esc(t.name),L('Apply','اعمال'))).join(''))+(exists?field('name',L('Save this day as a template','ذخیرهٔ این روز به عنوان الگو'),'','text','required maxlength="60"'):'<p class="minor">'+L('Add tasks to this day to save a template.','برای ساخت الگو به این روز کار اضافه کن.')+'</p>'),exists?'templateForm':'')
}
function onSave(){closeSheet();save();render()}
// No credential or PIN is sent to the site. The authenticator's PRF protects
// the same AES key as the PIN. The encrypted profile format is unchanged.
const randomBytes=n=>crypto.getRandomValues(new Uint8Array(n));
const faceAvailable=()=>!!(window.isSecureContext&&window.PublicKeyCredential&&navigator.credentials?.create&&navigator.credentials?.get&&window.top===window.self);
const rp=()=>location.hostname;
function b64url(bytes){
 return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function checkClient(cred,challenge,kind){
 if(!cred||cred.type!=='public-key'||!cred.rawId?.byteLength)throw Error('No credential');
 const fields=JSON.parse(new TextDecoder().decode(cred.response.clientDataJSON));
 if(fields.type!==kind||fields.challenge!==b64url(challenge)||fields.origin!==location.origin||fields.crossOrigin===true)throw Error('Invalid client')
}
const prfOf=cred=>cred.getClientExtensionResults().prf;
async function registerFace(){
 const challenge=randomBytes(32),input=randomBytes(32),user=randomBytes(32);
 const handle='TrackOnward · '+b64url(user).slice(0,5);
 const created=await navigator.credentials.create({publicKey:{
  challenge,rp:{id:rp(),name:'TrackOnward'},user:{id:user,name:handle,displayName:handle},
  pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
  authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'required',requireResidentKey:true,userVerification:'required'},
  attestation:'none',timeout:90000,extensions:{prf:{eval:{first:input}}}
 }});
 checkClient(created,challenge,'webauthn.create');
 const ext=prfOf(created);
 if(ext?.enabled===false)throw Error('no-prf');
 return {id:new Uint8Array(created.rawId),input,initial:ext?.results?.first}
}
async function deviceSecret(binding,signal){
 const challenge=randomBytes(32);
 const assertion=await navigator.credentials.get({signal,publicKey:{
  challenge,rpId:rp(),userVerification:'required',timeout:90000,
  allowCredentials:[{type:'public-key',id:binding.id,transports:['internal']}],
  extensions:{prf:{eval:{first:binding.input}}}
 }});
 checkClient(assertion,challenge,'webauthn.get');
 const flags=new Uint8Array(assertion.response.authenticatorData),hash=await crypto.subtle.digest('SHA-256',bytes(rp()));
 if(b64url(assertion.rawId)!==b64url(binding.id)||flags.length<37||(flags[32]&5)!==5||b64url(flags.subarray(0,32))!==b64url(hash))throw Error('Verification failed');
 const result=prfOf(assertion)?.results?.first;
 if(result?.byteLength!==32)throw Error('no-prf');
 return result
}
const wrapParams=entry=>({name:'AES-GCM',iv:entry.iv,additionalData:bytes('TrackOnward/v1/'+rp()+'/'+b64url(entry.id))});
async function deviceKey(raw){
 if(raw?.byteLength!==32)throw Error('no-prf');
 return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['wrapKey','unwrapKey'])
}
async function unseal(entry,raw){
 return crypto.subtle.unwrapKey('raw',entry.wrapped,await deviceKey(raw),wrapParams(entry),{name:'AES-GCM'},false,['encrypt','decrypt'])
}
async function pairDevice(reg,temp,record){
 const verified=await deviceSecret(reg);
 const entry={id:reg.id,input:reg.input,iv:randomBytes(12)};
 entry.wrapped=await crypto.subtle.wrapKey('raw',temp,await deviceKey(reg.initial||verified),wrapParams(entry));
 // Require a verified assertion that actually opens the current local data.
 await decryptWithKey(record,await unseal(entry,verified));
 return entry
}
async function openWithFace(record,signal){
 const binding=record.face;
 return decryptWithKey(record,await unseal(binding,await deviceSecret(binding,signal)))
}
let pairing=null,authBusy=false,pendingEdit=null;
function resetPairing(){
 if(pairing)clearTimeout(pairing.expiry);
 pairing=null
}
function faceFailure(err){
 if(err?.message==='no-prf'||err?.name==='NotSupportedError')return L('This passkey provider doesn’t support encrypted unlock. Use your PIN.','ارائه‌دهندهٔ کلید عبور از باز کردن اطلاعات رمزگذاری‌شده پشتیبانی نمی‌کند. از رمز استفاده کن.');
 if(err?.name==='NotAllowedError'||err?.name==='AbortError')return L('Verification canceled or unavailable. Retry or use your PIN.','تأیید انجام نشد. دوباره امتحان کن یا رمز رو وارد کن.');
 return L('Couldn’t verify this passkey. Your PIN still works.','این کلید تأیید نشد. رمز همچنان قابل استفاده است.')
}
async function authWork(job){
 if(authBusy)return;
 authBusy=true;
 const node=sheet.open?sheet:root;
 node.setAttribute('aria-busy','true');
 try{await job()}catch(e){notice(faceFailure(e))}
 finally{authBusy=false;node.removeAttribute('aria-busy')}
}
const faceMark=()=>`<div class="faceMark">${ic('face')}</div>`;
const onOff=()=>faceBinding?L('On','روشن'):L('Off','خاموش');
function faceSettings(){
 resetPairing();
 if(faceBinding)return dialog('Face ID',faceMark()+`<p>${L('TrackOnward requests Face ID automatically when you open or return to the app. Your PIN is always available.','هنگام باز کردن اپ و برگشت به آن، درخواست Face ID خودکار نمایش داده می‌شود. ورود با رمز هم امکان‌پذیر است.')}</p>`+Btn('lock',L('Lock now','همین حالا قفل کن'),'primary')+Btn('faceOff',L('Turn off Face ID','خاموش کردن Face ID'),'secondary')+`<small>${L('Turning this off keeps PIN protection. It doesn’t remove your passkey from Passwords.','با خاموش کردن این گزینه رمز باقی می‌مونه. کلید عبور از Passwords پاک نمی‌شه.')}</small>`);
 if(!faceAvailable())return dialog('Face ID',faceMark()+`<p>${L('Passkeys are unavailable here. Use your PIN on this device.','در این محیط کلید عبور در دسترس نیست. از رمز استفاده کن.')}</p>`+Btn('pin',L('PIN settings','تنظیمات رمز'),'secondary'));
 const pin=key?field('current',L('Confirm your app PIN','رمز فعلی اپ'),'','password','inputmode="numeric" autocomplete="off" required'):pinFields().replaceAll('type="password"','type="password" required');
 dialog('Face ID',faceMark()+`<p>${L('Use Face ID with a passkey to open TrackOnward. Your device may offer another verification method.','با کلید عبور و Face ID وارد اپ شو. ممکنه دستگاه روش تأیید دیگری پیشنهاد بده.')}</p><small>${key?L('Your existing PIN stays available as a backup.','رمز فعلی برای ورود جایگزین باقی می‌مونه.'):L('First, choose a backup PIN for this app. It stays on if you cancel passkey setup.','اول رمز پشتیبان این اپ رو انتخاب کن. حتی اگر ساخت کلید عبور رو لغو کنی، رمز فعال می‌مونه.')}</small>`+pin,'faceForm',key?L('Continue','ادامه'):L('Set PIN & continue','ثبت رمز و ادامه'))
}
async function prepareFace(o){
 await queue;
 if(!faceAvailable()||failed||fatal)return notice(L('Check local storage and try again.','حافظه رو بررسی و دوباره تلاش کن.'));
 const existing=!!key,pin=existing?o.current:o.code;
 if(!existing&&(!pin||pin!==o.again||!/^\d{6,12}$/.test(pin)))return notice(L('Enter the same 6–12 digit PIN twice.','دو بار رمز یکسان ۶ تا ۱۲ رقمی وارد کن.'));
 if(!existing){
  const old=[key,salt];
  await setKey(pin);
  if(!await save()){[key,salt]=old;return notice(L('Could not save PIN.','ذخیرهٔ رمز ممکن نشد.'))}
 }
 const record=await readDB();
 if(!record?.cipher||record.rev!==revision)return notice(L('Reopen the app and try again.','اپ رو ببند و دوباره باز کن.'));
 const temp=await derive(pin,record.salt,true);
 try{await decryptWithKey(record,temp)}catch{return notice(L('Incorrect PIN','رمز اشتباه است'))}
 resetPairing();
 pairing={temp,record,expiry:setTimeout(resetPairing,180000)};
 dialog('Face ID',faceMark()+`<h3>${L('Your PIN is ready','رمزت آماده است')}</h3><p>${L('Create a TrackOnward passkey, then verify it once. Choose Passwords on iPhone.','یک کلید عبور برای TrackOnward بساز و بعد یک بار تأییدش کن. در آیفون Passwords رو انتخاب کن.')}</p><small>${L('Passkeys can sync with your provider. Your planner stays on this device.','کلیدهای عبور ممکنه همگام‌سازی بشن. اطلاعات برنامه روی همین دستگاه می‌مونه.')}</small>`+Btn('faceCreate',L('Create passkey','ساخت کلید عبور'),'primary')+Btn('close',L('Keep PIN only','فقط رمز'),'link'))
}
async function faceCreate(){
 if(!pairing)return faceSettings();
 const job=pairing;
 job.reg=await registerFace();
 if(pairing!==job)return faceSettings();
 dialog('Face ID',faceMark()+`<p>${L('Verify the passkey you just created to finish setup.','برای تکمیل راه‌اندازی، همون کلید عبور رو با Face ID تأیید کن.')}</p>`+Btn('faceVerify',L('Verify with Face ID','تأیید با Face ID'),'primary')+Btn('close',L('Keep PIN only','فقط رمز'),'link'))
}
async function faceVerify(){
 const job=pairing;
 if(!job?.reg)return faceSettings();
 const entry=await pairDevice(job.reg,job.temp,job.record);
 if(pairing!==job||job.record.rev!==revision||!sheet.open||!key)return faceSettings();
 faceBinding=entry;
 if(!await save()){faceBinding=null;return notice(L('Could not save. Use your PIN.','ذخیره نشد. از رمز استفاده کن.'))}
 resetPairing();faceSettings()
}
async function disableFace(){
 if(!faceBinding)return;
 const old=faceBinding;faceBinding=null;
 if(!await save()){faceBinding=old;return notice(L('Could not save. Try again.','ذخیره نشد. دوباره تلاش کن.'))}
 settings()
}
let faceRequest=null,autoPending=false;
function showLock(){
 const bio=lockRecord.face&&faceAvailable();
 const touch=bio?`<button class="primary bioButton" type="button" data-a="faceUnlock">${ic('face')}${L('Unlock with Face ID','ورود با Face ID')}</button>`:'';
 root.scrollTop=0;dock.hidden=true;root.className='setup';
 root.innerHTML=`<form class="lockView" id="unlock">${art()}<div class="stack"><h1 dir="ltr">TrackOnward</h1>${touch}<div class="pinLine">${field('pin',L('App PIN','رمز اپ'),'','password','inputmode="numeric" autocomplete="off" required maxlength="12"')}${submit(L('Unlock','ورود'))}</div></div></form>`
}
// Arm only on launch and a real return. Focusing a dismissed system sheet
// must never start a second prompt, and "Lock now" stays locked.
function armFaceUnlock(){
 autoPending=!!(locked&&lockRecord?.face&&faceAvailable()&&!authBusy);
 return tryAutoUnlock()
}
function tryAutoUnlock(){
 if(!autoPending||!locked||authBusy||document.hidden||document.hasFocus?.()===false)return;
 autoPending=false;
 return requestFaceUnlock(true)
}
window.addEventListener('focus',tryAutoUnlock);
window.addEventListener('pageshow',tryAutoUnlock);
function requestFaceUnlock(automatic=false){
 if(!locked||authBusy||!lockRecord?.face||!faceAvailable())return;
 autoPending=false;
 return authWork(async()=>{
  const request=faceRequest=new AbortController();
  root.innerHTML='<div class="lockView">'+art()+'<div class="stack"><h1 dir="ltr">TrackOnward</h1>'+
   Btn('usePIN',L('Use PIN','ورود با رمز'),'link')+'</div></div>';
  let error;
  try{
   await unlockFace(request.signal)
  }catch(e){
   if(!request.signal.aborted&&!(automatic&&['NotAllowedError','AbortError'].includes(e.name)))error=e
  }finally{
   faceRequest=null;
   if(locked){
    showLock();
    if(error)notice(faceFailure(error))
   }
  }
 })
}
async function lock(resume=false){
 if(locked||!db)return;
 flushLine();await queue;
 let rec;
 if(!failed){try{rec=await readDB()}catch{failed=true}}
 if((failed||!rec?.cipher)&&key){
  const iv=randomBytes(12);
  const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes(JSON.stringify(data)));
  rec={cipher,iv,salt,face:faceBinding,rev:revision,rtl:fa()}
 }
 if(!rec?.cipher)return;
 if(resume&&sheet.open&&$('#editForm')&&revision===rec.rev){
  pendingEdit={nodes:[...sheet.childNodes],files:editorFiles,rev:revision,page,date,top:sheet.scrollTop};
  sheet.replaceChildren()
 }
 closeSheet();lockRecord=rec;locked=true;data=defaults();data.profile.fa=!!rec.rtl;
 key=null;salt=null;faceBinding=null;editorFiles=[];filter='';page='today';date='';
 skin();showLock()
}
function acceptUnlock({k,value}){
 if(!locked||document.hidden)return;
 autoPending=false;
 const rec=lockRecord;
 key=k;salt=rec.salt;revision=rec.rev;faceBinding=rec.face||null;data=value;locked=false;lockRecord=null;
 const draft=pendingEdit;pendingEdit=null;
 if(draft&&draft.rev===revision){
  roll();page=draft.page;date=draft.date;render();editorFiles=draft.files;
  sheet.replaceChildren(...draft.nodes);sheet.showModal();sheet.scrollTop=draft.top
 }else begin()
}
async function unlockFace(signal){
 if(!locked||!lockRecord?.face)return;
 const record=lockRecord;
 const opened=await openWithFace(record,signal);
 if(!signal?.aborted&&record===lockRecord)acceptUnlock(opened)
}
const act={
 face:faceSettings,faceCreate:()=>authWork(faceCreate),faceVerify:()=>authWork(faceVerify),faceUnlock:()=>requestFaceUnlock(),faceOff:()=>authWork(disableFace),
 go,close:closeSheet,menu,settings,quick,review,theme:themesDialog,profile,layout,backup,bin,templates,lock,
 install:()=>dialog(L('Install on iPhone','نصب روی آیفون'),ic('share')+'<p>'+L('Open this link in Safari. Choose Share → Add to Home Screen → Open as Web App → Add. Open the new icon once online and check for “Ready offline”.','در سافاری از Share گزینه Add to Home Screen و سپس Open as Web App و Add را بزن. آیکن جدید را بار اول آنلاین باز کن و وضعیت آفلاین را بررسی کن.')+'</p><p>'+L('Safari and Home Screen data can be separate. Transfer with a JSON backup.','داده‌های سافاری و هوم‌اسکرین ممکن است جدا باشند. با پشتیبان JSON منتقل کن.')+'</p>'),
 lang(){if(!data.started){if($('#intro [name=name]'))p().name=$('#intro [name=name]').value;p().fa=!fa();onboarding()}else{p().fa=!fa();onSave();settings()}},
 prev(){introStep=Math.max(0,introStep-1);onboarding()},
 pref(k,v){p()[k]=k==='tint'?+v:v;if(!data.started)onboarding();else{save();render();themesDialog()}},
 new:(k,arg)=>k==='task'?startLine(arg):editor(k,'',arg),edit:id=>editor(find(id).kind,id),
 convert(k,id){const x=find(id);editor(k,'','',{title:x.title,notes:x.notes,project:x.project,goal:x.goal,files:x.files})},
 habitdetail:id=>habitDetail(find(id)),
 toggle(id){
  const x=find(id);
  if(x.kind==='habit'){if(!dueHabit(x,today()))return;if(x.target>1)return act.log(id);x.log[today()]=met(x,today())?0:x.target}
  else{x.done=x.done?'':today()}
  onSave()
 },
 log(id){
  const x=find(id),value=habitValue(x,today());
  dialog(esc(x.title),`<input type="hidden" name="id" value="${id}"><input type="hidden" name="day" value="${today()}">`+field('value',title('today')+' · '+esc(x.unit),value,'number','min="0" step="any" required')+'<div class="row">'+Btn('bump:-1','−1','secondary')+Btn('bump:1','+1','secondary')+Btn('bump:max',num(x.target),'secondary')+'</div>','logForm')
 },
 bump(v){let el=$('#logForm [name=value]');el.value=v==='max'?find($('#logForm [name=id]').value).target:Math.max(0,+el.value+ +v)},
 step(){const list=$('#steps');list.insertAdjacentHTML('beforeend',`<div class="row"><input aria-label="${L('Done','انجام شد')}" type="checkbox" name="checked" value="${list.children.length}"><input dir="auto" name="step"></div>`);list.lastElementChild.lastElementChild.focus()},
 unfile(i){editorFiles.splice(+i,1);$('#files').innerHTML=attachments()},
 download(i){let a=editorFiles[+i];download(a.name,a.url)},
 trash(id){
  let x=find(id);if(!confirm(x.series?L('Move this and future unfinished repeats to Trash?','این مورد و تکرارهای انجام‌نشدهٔ بعدی به سطل زباله بروند؟'):L('Move to Trash?','به سطل زباله منتقل شود؟')))return;
  let time=Date.now();for(let t of [x,...futureSeries(x)])t.deleted=time;onSave()
 },
 recover(id){let x=find(id);let del=x.deleted;for(let t of data.items)if(t.id===id||(t.series&&t.series===x.series&&del===t.deleted))delete t.deleted;expand();save();render();bin()},
 move(id){let x=find(id);dialog(esc(x.title),datesField('date',L('Reschedule','تغییر روز'),x.date)+`<input type="hidden" name="id" value="${x.id}">`+Btn('first:'+x.id,L('Move to top','انتقال به بالا'),'secondary'),'moveForm')},
 first(id){let x=find(id);data.items.splice(data.items.indexOf(x),1);data.items.unshift(x);onSave()},
 date(d){date=d;if(page!=='planner'){page='planner';view='day'}render();root.scrollTop=0},
 dates(){dialog(L('Go to date','انتخاب تاریخ'),datesField('date',L('Date','تاریخ'),date,'required'),'datesForm')},
 month(d){date=d;view='month';render()},
 view(k){view=k;render()},
 navdate(n){date=view==='month'||view==='year'?monthMove(date,n*(view==='month'?1:12)):shift(date,n*(view==='week'?7:1));render()},
 goalview(v){goalView=v;render()},
 recurring(){dialog(L('Repeating tasks','کارهای تکراری'),list(items('task').filter(t=>t.series&&!t.spawned).map(x=>row('edit:'+x.id,'habit',esc(x.title),fmt(x.date))).join('')||'<p class="line">'+L('No repeat rules','تکراری نیست')+'</p>'))},
 apply(id){let t=data.templates.find(i=>i.id===id);if(!confirm(L('Add these tasks to ','کارها اضافه شوند به ')+labelDate(date)+'?'))return;
 const dayitems=items('task').filter(a=>a.date===date);if(t.entries.some(e=>e.time&&dayitems.some(a=>a.time&&a.time<=(e.finish||e.time)&&e.time<=(a.finish||a.time)))&&!confirm(L('Time overlap. Continue?','تداخل زمانی هست. ادامه بدیم؟')))return;
 for(let a of t.entries)data.items.push({...structuredClone(a),id:uid(),date});onSave()},
 metric(v){selectedReport=v;render()},
 range(v){if(v==='custom')return dialog(L('Report dates','بازهٔ گزارش'),datesField('start',L('From','از'),reportFrom||shift(today(),-6),'required')+datesField('end',L('To','تا'),reportTo||today(),'required max="'+today()+'"'),'rangeForm');reportTo=today();reportFrom=shift(today(),1-v);render()},
 weights(){dialog(L('Score weights','وزن امتیازها'),'<p class="minor">'+L('The score averages available categories by weight. Tasks count completions, habits count partial progress and goals count overall progress.','میانگین وزنی بخش‌های فعال از تکمیل کارها، میزان انجام عادت‌ها و درصد پیشرفت هدف‌هاست.')+'</p>'+[tasks(),title('habit'),title('goal')].map((s,i)=>field('weight',s,p().weights[i],'number','min="0" max="100" required')).join(''),'weightsForm')},
 pause(){let t=data.timer;if(t.since){t.elapsed+=Date.now()-t.since;t.since=0}else t.since=Date.now();onSave()},
 finish:()=>finishTimer(),rest:()=>startTimer('rest','',5),resetTimer(){if(confirm(L('Discard timer?','تایمر لغو شود؟'))){data.timer=null;onSave()}},
 pin(){dialog(L('PIN lock','قفل رمز'),(faceBinding?'<small>'+L('Changing or removing the PIN turns off Face ID. You can set it up again.','تغییر یا حذف رمز، Face ID رو غیرفعال می‌کنه و باید دوباره تنظیمش کنی.')+'</small>':'')+(key?field('old',L('Current PIN','رمز فعلی'),'','password','inputmode="numeric" required'):'')+pinFields()+(key?tick('disable',L('Remove PIN','حذف قفل'),false):''),'pinForm')},
 export:exportData,backed(){data.backup=today();onSave()},
 restore(){dialog(L('Restore backup','بازیابی پشتیبان'),field('json',L('TrackOnward backup','نسخهٔ پشتیبان'),'','file','accept=".json,application/json" required')+'<p class="minor">'+L('Only use your own backup. Restoring replaces your current records. Save a copy first.','فقط فایل خودت را وارد کن. اطلاعات فعلی جایگزین می‌شوند. اول یک نسخه ذخیره کن.')+'</p>','restoreForm',L('Restore','بازیابی'))},
 async checkUpdate(){
   if(!registration||!navigator.onLine)return notice(L('Connect to check for updates.','برای بررسی نسخه به اینترنت وصل شو.'));
   const b=$('#checkUpdate');b.disabled=true;
   try{
    await registration.update();
    if(registration.waiting){pendingSW=registration.waiting;$('#upgrade')?.removeAttribute('hidden')}
    b.textContent=pendingSW?L('Update available','نسخهٔ جدید آماده است'):registration.installing?L('Downloading…','در حال دریافت…'):L('Up to date','آخرین نسخه')
   }catch{notice(L('Could not check. Try again.','بررسی ممکن نشد، دوباره تلاش کن.'))}
   finally{b.disabled=false}
 },
 async update(){if(pendingSW&&!lineField&&await save()){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});pendingSW.postMessage('update')}}
};
function validate(d){
 const bad=()=>{throw Error(L('Invalid backup.','پشتیبان نامعتبر است.'))};
 if(!d||d.version!==1||!d.profile?.name||!Array.isArray(d.items)||!Array.isArray(d.templates)||!Array.isArray(d.sessions)||!d.history||!Array.isArray(d.profile.weights)||!Array.isArray(d.profile.hide)||!Array.isArray(d.profile.nav)||d.profile.nav.length!==5||d.profile.nav.some(x=>!Object.keys(names()).includes(x)||['settings','task'].includes(x))||!Object.hasOwn(themes(),d.profile.theme)||!Object.hasOwn(tones(),d.profile.tone)||!['both','gregory','persian'].includes(d.profile.calendar)||!d.started)bad();
 if(d.profile.photo&&(!d.profile.photo.startsWith('data:image/')||!safeDataURL(d.profile.photo)))bad();
 const validDay=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&dateKey(at(v))===v&&+v.slice(0,4)>=1900;
 if(!validDay(d.started)||d.backup&&!validDay(d.backup)||typeof d.profile.name!=='string'||new Set(d.profile.nav).size!==5||d.profile.weights.length!==3||!d.profile.weights.every(n=>Number.isFinite(n)&&n>=0)||!Number.isInteger(d.profile.cut)||d.profile.cut<0||d.profile.cut>23||!Number.isInteger(d.profile.week)||d.profile.week<0||d.profile.week>6)bad();
 if(d.timer&&(!Object.hasOwn(focusNames(),d.timer.mode)||!Number.isFinite(d.timer.since)||!Number.isFinite(d.timer.elapsed)))bad();
 for(let [day,score] of Object.entries(d.history))if(!validDay(day)||!Array.isArray(score.rates)||score.rates.length!==3||[...score.rates,score.value].some(n=>n!==null&&!Number.isFinite(n)))bad();
 for(let t of d.templates)if(!/^[a-f0-9-]{36}$/.test(t.id)||!Array.isArray(t.entries)||t.entries.some(x=>x.kind!=='task')||typeof t.name!=='string')bad();
 for(let x of [...d.items,...d.templates.flatMap(t=>t.entries)]){
  if(!/^[a-f0-9-]{36}$/.test(x.id))bad();
  if(x.entries||x.days&&!Array.isArray(x.days)||x.steps?.some(t=>typeof t.title!=='string')||x.kind==='habit'&&(!Number.isFinite(x.target)||x.target<=0||typeof x.log!=='object'||x.records&&typeof x.records!=='object'))bad();
  if(!['habit','task','goal','note','project'].includes(x.kind)||typeof x.title!=='string'||!Array.isArray(x.files)||!Array.isArray(x.steps)||x.files.some(f=>!safeDataURL(f.url))||x.kind==='habit'&&(!x.start||!x.log))bad();
  for(let k of ['start','end','date','deadline','until'])if(x[k]&&(!/^\d{4}-\d\d-\d\d$/.test(x[k])||dateKey(at(x[k]))!==x[k]||+x[k].slice(0,4)<1900))bad()
 }
}
function checkCode(v){if(v.code!==v.again||v.code&&!/^[0-9]{6,12}$/.test(v.code))throw Error(L('Check the PIN and confirmation.','رمز و تکرار آن را بررسی کن.'))}
function setProfile(o){for(let k of ['calendar','week','cut','name','tone'])if(k in o)p()[k]=['week','cut'].includes(k)?+o[k]:o[k]}
async function submitForm(f){
 const fd=new FormData(f),o=Object.fromEntries(fd);
 switch(f.getAttribute('id')){
 case 'intro':
  if(introStep===1&&!o.name.trim())return notice(L('Enter your name.','نامت رو بنویس.'));
  if(introStep===5){checkCode(o);await setKey(o.code)}
  if(introStep===6){
   data.started=today();roll();if(!await save()){data.started='';return notice(L('Unable to save. Check device storage.','ذخیره نشد. حافظه را بررسی کن.'))}
   navigator.storage?.persist?.().catch(()=>{});return go('today')
  }
  setProfile(o);introStep++;return onboarding();
 case 'faceForm':return authWork(()=>prepareFace(o));
 case 'unlock':{
   autoPending=false;
   return authWork(async()=>{let opened;try{opened=await decryptRecord(lockRecord,o.pin)}catch{return notice(L('Incorrect PIN','رمز اشتباه است'))}acceptUnlock(opened)})
 }
 case 'editForm':return storeItem(f,o,fd);
 case 'datesForm':closeSheet();return act.date(o.date);
 case 'logForm':{let h=find(o.id);if(o.day!==today()||!dueHabit(h,today()))return notice(L('Only today can be edited.','فقط امروز قابل ویرایش است.'));h.log[today()]=+o.value;break}
 case 'reviewForm':for(let id of fd.getAll('move'))find(id).date=today();break;
 case 'moveForm':find(o.id).date=o.date;break;
 case 'rangeForm':if(gap(o.start,o.end)<0||gap(o.start,o.end)>3660)return notice(L('Select a valid range up to 10 years.','بازهٔ معتبر تا ۱۰ سال انتخاب کن.'));reportFrom=o.start;reportTo=o.end;break;
 case 'weightsForm':if(!fd.getAll('weight').some(x=>+x))return notice(L('Choose a positive weight.','حداقل یک وزن مثبت لازم است.'));p().weights=fd.getAll('weight').map(Number);break;
 case 'layoutForm':if(new Set(fd.getAll('nav')).size!==5)return notice(L('Choose different tabs.','صفحه‌های تکراری انتخاب نکن.'));p().nav=fd.getAll('nav');p().hide=['week','tools','score','habits','goals'].filter(k=>!fd.getAll('visible').includes(k));break;
 case 'profileForm':
  if(!o.name.trim())return notice(L('Enter a name.','نام را وارد کن.'));
  if(o.photo.size&&o.photo.type.startsWith('image/'))p().photo=await readFile(o.photo);
  if(o.clearPhoto)p().photo='';setProfile(o);roll();break;
 case 'pinForm':{
  if(key){await queue;let record=await readDB();try{await decryptRecord(record,o.old)}catch{return notice(L('Incorrect PIN','رمز اشتباه است'))}}
  if(!o.disable){checkCode(o);if(!o.code)return notice(L('Enter a PIN.','رمز را وارد کن.'))}
  const old=[key,salt,faceBinding];await setKey(o.disable?'':o.code);faceBinding=null;
  if(!await save()){[key,salt,faceBinding]=old;return notice(L('Could not update PIN.','تغییر رمز انجام نشد.'))}
  closeSheet();render();return
 }
 case 'restoreForm':{
   let d=JSON.parse(await o.json.text());validate(d);
   if(!confirm(L('Replace current data with this backup?','پشتیبان جایگزین اطلاعات فعلی شود؟')))return;
   const prior=data;try{data=d;roll();if(!await save())throw Error(L('Restore failed','بازیابی نشد'))}catch(e){data=prior;throw e}
   return go('today')
 }
 case 'timerForm':return startTimer(o.mode,o.task,+o.minutes);
 case 'templateForm':data.templates.push({id:uid(),name:o.name,entries:items('task').filter(x=>x.date===date).map(x=>({...x,files:[],series:'',repeat:'none',done:'',deadline:'',steps:x.steps.map(a=>({...a,ok:false}))}))});break;
 }
 onSave()
}
sheet.addEventListener('cancel',e=>{if(authBusy)e.preventDefault();else resetPairing()});
document.addEventListener('submit',async e=>{
 e.preventDefault();const f=e.target;if(authBusy||f.dataset.pending)return;f.dataset.pending='1';const btn=f.querySelector('[type=submit]');if(btn)btn.disabled=true;
 try{await submitForm(f)}catch(err){console.error(err.name);notice(err instanceof SyntaxError?L('Invalid file.','فایل نامعتبر است.'):err.message)}
 finally{delete f.dataset.pending;if(btn)btn.disabled=false}
});
document.addEventListener('input',e=>{
 let el=e.target;
 if(el.name==='query'){filter=el.value;$('#results').innerHTML=results(filter)}
 if(el.type==='date'){const hint=$('[data-for="'+el.name+'"]');if(hint)hint.textContent=labelDate(el.value)}
 if(el.name==='mode'){let m=$('[name=minutes]');m.value=el.value==='rest'?5:25;m.parentElement.hidden=el.value==='up'}
 formState()
});
document.addEventListener('change',async e=>{
 if(e.target.name!=='file')return;
 let f=$('#editForm'),btn=f.querySelector('[type=submit]');btn.disabled=true;
 try{for(let file of e.target.files){let url=await readFile(file);if(!f.isConnected)return;if(!safeDataURL(url))throw Error(L('Unsupported file','فایل پشتیبانی نمی‌شود'));editorFiles.push({name:file.name,url})}}
 catch(err){notice(err.message)}
 finally{if(f.isConnected){$('#files').innerHTML=attachments();e.target.value='';btn.disabled=false}}
});
// Typing never recreates the field. The encrypted or plain profile snapshot
// includes in-progress text, even if iOS suspends the app without Return.
let lineField=null,staged=null,lineTimer=0,composing=false;
function newLine(el,value){
 return {id:uid(),kind:'task',title:value,date:el.dataset.daykey,project:el.dataset.project||'',priority:'medium',repeat:'none',done:'',files:[],steps:[],days:[]}
}
function stagedProfile(){
 return staged?{...data,items:[...data.items,staged]}:data
}
function followCaret(el){
 if(!el||document.activeElement!==el||!el.isConnected)return;
 const r=el.getBoundingClientRect(),main=root.getBoundingClientRect(),vb=window.visualViewport;
 const low=Math.min(main.bottom-(dock.hidden||document.documentElement.dataset.keyboard==="up"?0:dock.offsetHeight),vb?vb.offsetTop+vb.height:main.bottom)-18;
 const high=Math.max(main.top,vb?vb.offsetTop:0)+16;
 if(r.bottom>low)root.scrollTop+=r.bottom-low;
 else if(r.top<high)root.scrollTop+=r.top-high
}
function sizeLine(el){
 el.style.height='1px';
 el.style.height=Math.min(el.scrollHeight,168)+'px';
 requestAnimationFrame(()=>followCaret(el))
}
function stageLine(el){
 lineField=el;
 const value=el.value.trim();
 if(value&&staged)staged.title=value;
 else staged=value?newLine(el,value):null;
 clearTimeout(lineTimer);
 lineTimer=setTimeout(()=>{lineTimer=0;if(!locked)save()},300);
 sizeLine(el)
}
function refreshListing(el){
 const d=el.dataset.daykey;
 if(d)for(const cell of $$('[data-day]'))if(cell.dataset.day===d)cell.classList.add('mark');
 const count=el.closest('.cluster')?.querySelector('.dayTally,#taskTally');
 if(count){
  const ts=items('task').filter(x=>x.date===d);
  count.innerHTML=tally(ts.filter(x=>x.done).length,ts.length)
 }
 const ring=$('.score');
 if(ring)ring.outerHTML=rings(score(today()))
}
function flushLine(el=lineField,keep=false){
 if(!el||locked)return;
 clearTimeout(lineTimer);
 const changed=!!(staged||lineTimer);
 lineTimer=0;
 const lines=el.value.split(/\r\n?|\n|\u2028|\u2029/).map(s=>s.trim()).filter(Boolean);
 const added=lines.map((s,i)=>!i&&staged?{...staged,title:s}:newLine(el,s));
 staged=null;lineField=keep?el:null;
 el.value='';el.style.height='';
 if(added.length){
  for(const t of added)data.items.push(t);
  const project=!!el.dataset.project;
  el.parentElement.insertAdjacentHTML('beforebegin',added.map(t=>slot(t,!project,project)).join(''));
  refreshListing(el);
 }
 if(added.length||changed)save();
 if(keep)requestAnimationFrame(()=>followCaret(el))
}
function startLine(arg){
 const day=arg==='inbox'||(!arg&&page==='inbox')?'':arg||(page==='planner'?date:today());
 closeSheet();
 if(!day&&page!=='inbox')go('inbox');
 if(day&&page==='planner'&&view==='year'){view='day';render()}
 if(day&&!['planner','today'].includes(page))go('today');
 const el=$$('.writer').find(e=>e.dataset.daykey===day&&!e.dataset.project);
 if(el){el.focus({preventScroll:true});followCaret(el)}
}
const isLine=el=>el?.classList?.contains('writer');
document.addEventListener('focusin',e=>{
 if(locked&&e.target.name==='pin')autoPending=false;
 if(!isLine(e.target))return;
 lineField=e.target;requestAnimationFrame(()=>followCaret(e.target))
});
document.addEventListener('focusout',e=>{
 if(isLine(e.target)&&lineField===e.target){composing=false;flushLine(e.target)}
});
document.addEventListener('compositionstart',e=>{if(isLine(e.target))composing=true});
document.addEventListener('compositionend',e=>{if(isLine(e.target)){composing=false;stageLine(e.target)}});
document.addEventListener('keydown',e=>{
 if(!isLine(e.target)||composing||e.isComposing||e.keyCode===229)return;
 if(e.key==='Enter'){
  e.preventDefault();flushLine(e.target,true)
 }else if(e.key==='Escape')e.target.blur()
});
document.addEventListener('beforeinput',e=>{
 if(!isLine(e.target)||e.isComposing||composing)return;
 if(e.cancelable&&['insertLineBreak','insertParagraph'].includes(e.inputType)){
  e.preventDefault();flushLine(e.target,true)
 }
});
document.addEventListener('input',e=>{
 if(!isLine(e.target))return;
 if(!composing&&!e.isComposing&&/[\r\n\u2028\u2029]/.test(e.target.value))flushLine(e.target,true);
 else stageLine(e.target)
});
window.addEventListener('pagehide',()=>{if(lineField)flushLine()});
// Keep the dock anchored to the layout viewport. Only the content pane
// gains scrolling room when the keyboard covers the bottom of the screen.
function keyboardInset(){
 const vv=window.visualViewport;
 if(!vv)return;
 const inset=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);
 const typing=document.activeElement?.matches?.('input,textarea,[contenteditable=true]');
 document.documentElement.dataset.keyboard=typing&&inset>90?'up':'down';
 document.documentElement.style.setProperty('--keyboard',(typing&&inset>90?inset:0)+'px');
 if(lineField&&typing)followCaret(lineField)
}
window.visualViewport?.addEventListener('resize',keyboardInset);
window.visualViewport?.addEventListener('scroll',keyboardInset);
document.addEventListener('focusin',keyboardInset);
document.addEventListener('focusout',()=>requestAnimationFrame(keyboardInset));
for(const name of ['gesturestart','gesturechange','gestureend']){
 document.addEventListener(name,e=>e.preventDefault(),{passive:false})
}
document.addEventListener('touchmove',e=>{
 if(e.touches.length>1&&e.cancelable)e.preventDefault()
},{passive:false});
document.addEventListener('wheel',e=>{
 if(e.ctrlKey&&e.cancelable)e.preventDefault()
},{passive:false});
let drag=null,suppress=0;
document.addEventListener('click',e=>{
 if(e.target.closest('.writeRow')&&!isLine(e.target)){e.target.closest('.writeRow').querySelector('.writer').focus();return}
 const el=e.target.closest('[data-a]');
 if(locked&&el?.dataset.a==='usePIN'){faceRequest?.abort();return}
 if(!el||authBusy||Date.now()<suppress)return;
 const [cmd,...args]=el.dataset.a.split(':');
 if(!locked&&data.started&&activeDay!==today()){roll();save();render();if(cmd==='toggle')return}
 if(Object.hasOwn(act,cmd))act[cmd](...args)
});
document.addEventListener('pointerdown',e=>{
 const grip=e.target.closest('.grip');if(!grip)return;
 const el=grip.closest('[data-id]');drag={el,x:e.clientX,y:e.clientY,grip};grip.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 if(!drag||Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
 drag.moved=true;drag.el.classList.add('drag');drag.over?.classList.remove('dragover');
 drag.over=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-id],[data-day]');drag.over?.classList.add('dragover')
});
function endDrag(e){
 if(!drag)return;
 const {el,over,moved}=drag;drag=null;el.classList.remove('drag');over?.classList.remove('dragover');
 if(!moved)return;suppress=Date.now()+300;if(!over||over===el||e.type==='pointercancel')return;
 const item=find(el.dataset.id),target=find(over.dataset.id);
 if(target?.kind==='task'){item.date=target.date;let i=data.items.indexOf(target);data.items.splice(data.items.indexOf(item),1);data.items.splice(i,0,item)}
 else if(over.dataset.day)item.date=over.dataset.day;else return;
 onSave()
}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
let finger;
document.addEventListener('touchstart',e=>{finger=e.touches.length!==1||e.target.closest('input,textarea,select,.rail,.grip,dialog,#dock')?null:e.touches[0]},{passive:true});
document.addEventListener('touchend',e=>{if(!finger||e.touches.length||locked||!data.started||sheet.open)return;let dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY;finger=null;if(Math.abs(dx)>95&&Math.abs(dy)<45){let i=p().nav.indexOf(page),v=p().nav[i+Math.sign(dx)*(fa()?1:-1)];if(i>=0&&v)go(v)}},{passive:true});
function begin(){roll();page='today';date=today();render();if(overdue().length&&!sheet.open)review()}
let hiddenAt=0,returnToLock=false;
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden){
  returnToLock=locked&&!authBusy;
  if(!locked&&lineField)flushLine();
  if(!locked&&data.started&&key&&!authBusy){
   hiddenAt=Date.now();document.body.classList.add('covered')
  }
  return
 }
 const elapsed=hiddenAt?Date.now()-hiddenAt:0,shouldLock=!!hiddenAt&&key&&(!!faceBinding||elapsed>=60000);
 const resumeFace=returnToLock||shouldLock;
 hiddenAt=0;returnToLock=false;
 if(shouldLock&&!locked&&!authBusy)await lock(true);
 if(!document.hidden)document.body.classList.remove('covered');
 if(locked)return resumeFace?armFaceUnlock():tryAutoUnlock();
 if(authBusy||!data.started)return;
 if(!sheet.open&&navigator.onLine&&registration)registration.update().catch(()=>{});
 if(activeDay!==today()&&!sheet.open){begin();save()}
 updateTimer()
});
async function boot(){
 bootSW();try{
 await openDB();readFont();const rec=await readDB();revision=rec?.rev||0;
 if(rec?.cipher){await lock();armFaceUnlock()}
 else if(rec?.json){data=JSON.parse(rec.json);begin()}
 else onboarding();
 setInterval(()=>{if(document.hidden||authBusy||hiddenAt)return;if(!locked&&data.started&&!sheet.open&&!lineField&&activeDay!==today()){begin();save()}updateTimer()},500)
 }catch(err){root.innerHTML='<div class="stack">'+brand()+'<p>Local storage unavailable. Reopen in Safari with device storage available.</p><p dir="rtl">حافظهٔ محلی در دسترس نیست. فضای دستگاه را بررسی و در سافاری باز کن.</p></div>';console.error(err.name)}
}
boot();
