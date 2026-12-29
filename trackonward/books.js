'use strict';
Object.assign(paths,{
 folder:'M2.5 8.5h19M4.6 20h14.8q2.1 0 2.1-2V8q0-2-2-2h-8L9 3.8H4.6q-2.1 0-2.1 2V18q0 2 2.1 2Z',
 addFolder:'M3 9h10m8 4v5q0 2-2 2H5q-2 0-2-2V6q0-2 2-2h4l2 2h2m5.5-3v7M15 6.5h7',
 compose:'M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M9 15l.6-3L19 2.6q1-1 2 .1t.2 2L12 14Z',
 more:'M5 12h.2M12 12h.2M19 12h.2',
 lines:'M10 5h11M10 12h11M10 19h11M2 5l1.5 1.5 3-3M2 12l1.5 1.5 3-3M6 19a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0',
 clip:'M20 11 11 20a5.4 5.4 0 0 1-7.6-7.6l10-10a3.7 3.7 0 0 1 5.2 5.2L9.1 17.1a2 2 0 0 1-2.8-2.8L15 5.6',
 marker:'M3 21h7M5 16l2.2-4.1 5 5.1L8 19ZM7.2 11.9 16.7 2.4l5 5.1-9.5 9.5'
});
let showTaskWriter=false,shelf=null, bookBack='today', bookQuery='', arranging=false, paper=null, writing=-1, bookScroll=0, shelfScroll=0, persistPaper=0;
const isBook=()=>page==='note'||page==='project';
const allNotes=()=>L('All Notes','همهٔ یادداشت‌ها');
const deviceTitle=()=>L('On My iPhone','روی آیفون من');
const unnamed=()=>L('New Note','یادداشت جدید');
const noteName=n=>n.title?.trim()||n.lines?.find(b=>b.text.trim())?.text.trim().slice(0,70)||unnamed();
function paperLines(n){
 return Array.isArray(n.lines)?n.lines:String(n.notes||'').split(/\r?\n/).map(text=>({text,style:'plain'}))
}
const cleanText=n=>paperLines(n).map(b=>(b.style==='check'?(b.ok?'☑ ':'☐ '):b.style==='heading'?'• ':'')+b.text).join('\n');
const noteTitle=k=>k==='all'?allNotes():k==='loose'?title('note'):find(k)?.title||title('note');
const matches=(q,s)=>String(s).toLowerCase().includes(q.trim().toLowerCase());
const shelfPapers=k=>items('note').filter(x=>k==='all'||(k==='loose'?(!x.project||!find(x.project)||!!find(x.project).deleted):x.project===k)).sort((a,b)=>(b.modified||0)-(a.modified||0));
function paperDate(n){
 const d=n.modified?dateKey(new Date(n.modified)):n.date;
 return d===today()?title('today'):d===shift(today(),-1)?L('Yesterday','دیروز'):d?fmt(d):''
}
const backBook=()=>circle('bookBack',fa()?'right':'left',L('Back','برگشت'),'frost');
const moreBook=()=>`<div class="bookButtons frost">${circle('shareBook','share',L('Share','اشتراک‌گذاری'))}${circle('bookMore','more',L('More','بیشتر'),'moreIcon')}</div>`;
const composeBook=()=>circle('compose','compose',unnamed(),'frost');
function clearBookUI(){
 $('#bookBar')?.remove();delete document.documentElement.dataset.book
}
function enterBook(k){
 if(!isBook())bookBack=page;
 finishPaper();page=k;shelf=k==='note'?'all':null;bookQuery='';arranging=false;bookScroll=shelfScroll=0;
 displayBook()
}
function displayBook(scroll=0){
 closeSheet();render();root.scrollTop=scroll
}
function openPaper(id=''){
 if(!id&&paper&&!find(paper.id)){focusBlock(-1);return}
 const previous=!!paper;
 if(previous)finishPaper();
 if(!isBook()){bookBack=page;page='project';shelf=id&&find(id)?.project||'all';bookQuery=''}
 if(!previous)bookScroll=root.scrollTop;
 if(!shelf)shelf='all';
 paper=id?find(id):{id:uid(),kind:'note',title:'',notes:'',date:today(),project:find(shelf)?.id||'',steps:[],files:[],days:[],lines:[{text:'',style:'plain'}]};
 paper.lines=paperLines(paper);
 if(!paper.lines.length)paper.lines.push({text:'',style:'plain'});
 writing=-1;displayBook();
 if(!id)focusBlock(-1)
}
function finishPaper(){
 if(!paper)return;
 if(persistPaper){clearTimeout(persistPaper);persistPaper=0;save()}
 paper=null;writing=-1
}
function recordPaper(immediate=false){
 if(!paper)return;
 const n=paper;
 if(!find(n.id)){
  if(!n.title.trim()&&!n.lines.some(b=>b.text.trim())&&!n.files.length)return;
  data.items.push(n)
 }
 n.notes=cleanText(n);n.modified=Date.now();
 clearTimeout(persistPaper);persistPaper=0;
 if(immediate)save();
 else persistPaper=setTimeout(()=>{persistPaper=0;save()},220)
}
function folderRow(k,count){
 return Btn((arranging&&find(k)?'renameFolder:':'shelf:')+k,ic('folder')+`<span class="folderText"><bdi>${esc(noteTitle(k))}</bdi><small>${num(count)}</small>${arranging&&find(k)?ic('compose'):nextIcon()}</span>`,'folderRow')
}
function thumbnail(n){
 const mini=paperLines(n).slice(0,9).map(b=>`<span class="miniLine ${b.style==='heading'?'miniHead':''}">${b.style==='check'?'<i class="'+(b.ok?'marked':'')+'"></i>':b.style==='heading'?'• ':''}<span dir="auto">${esc(b.text.slice(0,100))}</span></span>`).join('');
 const photo=n.files.find(a=>a.url.startsWith('data:image/'));
 return Btn('paper:'+n.id,`<span class="thumb"><span class="miniSheet"><strong dir="auto" class="${n.highlight?'highlightTitle':''}">${esc(noteName(n))}</strong>${mini}${photo?'<img alt="" src="'+esc(photo.url)+'">':''}</span></span><b class="cut" dir="auto">${esc(noteName(n))}</b><small>${paperDate(n)}</small>`,'paperCard')
}
function bookResults(){
 const notes=shelfPapers(shelf||'all').filter(n=>matches(bookQuery,n.title+' '+n.notes));
 if(!shelf&&!bookQuery.trim()){
  const counts=items('note').length;
  return `<h1>${L('Folders','پوشه‌ها')}</h1><h2>${deviceTitle()}</h2><div class="folderList">
   ${folderRow('all',counts)}${folderRow('loose',shelfPapers('loose').length)}
   ${items('project').map(g=>folderRow(g.id,shelfPapers(g.id).length)).join('')}
   ${Btn('bin',ic('trash')+`<span class="folderText">${L('Recently Deleted','تازه حذف‌شده‌ها')}<small>${num(data.items.filter(x=>x.deleted).length)}</small>${nextIcon()}</span>`,'folderRow')}
  </div>`
 }
 const folder=find(shelf),linked=folder?live().filter(x=>x.project===folder.id&&x.kind!=='note'&&matches(bookQuery,x.title)):[];
 const projects=!shelf?items('project').filter(x=>matches(bookQuery,x.title)):[];
 const extra=projects.length?'<div class="folderList">'+projects.map(g=>folderRow(g.id,shelfPapers(g.id).length)).join('')+'</div>':'';
 const grid=notes.length?'<div class="noteGrid">'+notes.map(thumbnail).join('')+'</div>':'';
 const associated=folder&&(showTaskWriter||linked.length)?`<section class="associated">${linked.length?`<h3>${L('Linked items','موارد مرتبط')}</h3><div class="notebook">${linked.map(x=>slot(x,false,true)).join('')}</div>`:''}${!bookQuery?`<div class="notebook">${writer(today(),folder.id)}</div>`:''}</section>`:'';
 return extra+grid+(!notes.length&&!projects.length&&!linked.length?(bookQuery?`<p class="noneFound">${L('No results','نتیجه‌ای نیست')}</p>`:Btn('compose',ic('compose')+unnamed(),'firstNote')):'')+associated
}
function renderBook(){
 dock.hidden=true;clearBookUI();
 const html=document.documentElement;
 const n=paper;
 html.dataset.book=n?'paper':'shelf';
 const count=shelfPapers(shelf).length;
 let top=n?backBook()+moreBook():shelf?backBook()+`<div class="folderName"><b class="cut">${esc(noteTitle(shelf))}</b><small>${num(count)+' '+(count===1?singular('note'):title('note'))}</small></div>`+moreBook():
  backBook()+`<div class="bookButtons">${circle('newFolder','addFolder',L('New Folder','پوشهٔ جدید'),'frost')}${Btn('arrange',arranging?L('Done','تمام'):L('Edit','ویرایش'),'frost editFolders')}</div>`;
 const search=`<label class="bookSearch frost">${ic('search')}<input type="search" dir="auto" name="bookQuery" value="${esc(bookQuery)}" placeholder="${L('Search','جست‌وجو')}" aria-label="${L('Search','جست‌وجو')}"></label>`;
 const bar=n?`<div class="frost bookButtons writeTools">${circle('format:check','lines',L('Checklist','چک‌لیست'))}${circle('clip','clip',L('Attach','پیوست'))}${circle('formatMenu','marker',L('Formatting','قالب‌بندی'))}</div><input hidden type="file" id="bookFiles" multiple>${composeBook()}`:search+composeBook();
 root.className='bookUI';root.innerHTML=`<header class="bookTop">${top}</header><div id="bookResults">${n?paperContent(n):bookResults()}</div><div id="warning" role="alert" hidden></div>`;
 root.insertAdjacentHTML('afterend',`<div id="bookBar" class="bookUI">${bar}</div>`);
 if(n)fitPaper();statusUI();updateTimer()
}
function blockHTML(b,i){
 const isTitle=i===-1,style=isTitle?'title':b.style;
 const control=style==='check'?Btn('checkPaper:'+i,b.ok?ic('ok'):'','paperCheck '+(b.ok?'marked':''),`aria-label="${L('Check item','تیک زدن')}" aria-pressed="${!!b.ok}"`):style==='heading'?'<span class="bullet">•</span>':'';
 const hint=isTitle?L('Title','عنوان'):i===0?L('Start writing…','شروع به نوشتن…'):'';
 return `<div class="paperLine ${isTitle?(paper.highlight?'highlightTitle':''):style==='heading'?'colorHead':style==='check'?'checkLine':''}">${control}<textarea dir="auto" rows="1" class="blockInput" data-block="${i}" placeholder="${hint}" aria-label="${isTitle?L('Title','عنوان'):L('Line ','خط ')+num(i+1)}" enterkeyhint="enter">${esc(b.text)}</textarea></div>`
}
function paperContent(n){
 const stamp=n.modified?new Date(n.modified):n.date?at(n.date):new Date();
 return `<article class="paperBody"><time>${esc(stamp.toLocaleString(locale(),{calendar:mainCal(),day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}))}</time>
 ${blockHTML({text:n.title},-1)}<div id="paperLines">${n.lines.map(blockHTML).join('')}</div>
 <div id="paperFiles">${paperFiles(n)}</div></article>`
}
function paperFiles(n){
 return n.files.map((a,i)=>`<div class="bar">${Btn('getAttachment:'+i,(a.url.startsWith('data:image/')?'<img alt="" src="'+esc(a.url)+'">':ic('file'))+esc(a.name),'fileLink')+circle('removeAttachment:'+i,'x',L('Remove','حذف'))}</div>`).join('')
}
function fitBlock(el){
 const holder=el.parentElement;
 if(holder.classList.contains('colorHead')||holder.classList.contains('highlightTitle')){
  let mirror=holder.querySelector('.markerInk');
  if(!mirror){
   mirror=document.createElement('span');mirror.className='markerInk';mirror.setAttribute('aria-hidden','true');
   mirror.appendChild(document.createElement('span'));holder.insertBefore(mirror,el)
  }
  mirror.firstChild.textContent=el.value;
  mirror.dir='auto'
 }else holder.querySelector('.markerInk')?.remove();
 el.style.height='auto';el.style.height=el.scrollHeight+'px'
}
function fitPaper(){for(const el of $$('.blockInput'))fitBlock(el)}
function focusBlock(i,pos){
 writing=i;const el=$('[data-block="'+i+'"]');if(!el)return;
 el.focus({preventScroll:true});const at=pos??el.value.length;el.setSelectionRange(at,at);
 requestAnimationFrame(()=>keepVisible(el))
}
function remakeLines(i,pos){
 $('#paperLines').innerHTML=paper.lines.map(blockHTML).join('');
 fitPaper();focusBlock(i,pos)
}
function splitLine(el){
 const i=+el.dataset.block, all=paper.lines;
 const a=el.value.slice(0,el.selectionStart),b=el.value.slice(el.selectionEnd);
 if(i===-1){
  if(b){paper.title=el.value=a;all.unshift({style:'plain',text:b})}
  else {focusBlock(0,0);return}
 }else if(!el.value&&all[i].style!=='plain'){
  all[i].style='plain';all[i].ok=false;remakeLines(i);recordPaper();return
 }else{
  all[i].text=a;all.splice(i+1,0,{style:all[i].style==='check'?'check':'plain',text:b,ok:false})
 }
 remakeLines(i+1,0);recordPaper()
}
function joinLine(el){
 const i=+el.dataset.block,all=paper.lines;
 if(i<0||el.selectionStart!==0||el.selectionEnd!==0)return false;
 const pos=i?all[i-1].text.length:paper.title.length;
 if(!i&&all[i].style!=='plain'){all[i].style='plain';all[i].ok=false;remakeLines(i,0);recordPaper();return true}
 if(!i){paper.title+=el.value;$('[data-block="-1"]').value=paper.title}
 else all[i-1].text+=el.value;
 all.splice(i,1);if(!all.length)all.push({style:'plain',text:''});
 remakeLines(i-1,pos);recordPaper();return true
}

function bookOptions(){
 const n=paper,g=find(shelf);
 if(n)dialog(esc(noteName(n)),list(row('formatMenu','marker',L('Formatting','قالب‌بندی'))+row('relocate','folder',L('Move to folder','انتقال به پوشه'))+(find(n.id)?row('noteDetails','tune',L('Details & tags','جزئیات و برچسب‌ها'))+row('convert:task:'+n.id,'task',L('Copy as task','کپی به کار'))+row('convert:project:'+n.id,'project',L('Copy as project','کپی به پروژه'))+row('removePaper','trash',L('Delete note','حذف یادداشت')):'')));
 else dialog(esc(noteTitle(shelf)),list(row('compose','compose',unnamed())+(g?row('addFolderTask','task',plus('task'))+row('renameFolder:'+g.id,'folder',L('Edit folder','ویرایش پوشه'))+row('edit:'+g.id,'tune',L('Project details','جزئیات پروژه')):'')+row('newFolder','addFolder',L('New Folder','پوشهٔ جدید'))))
}
function folderDialog(id=''){
 dialog(id?L('Edit Folder','ویرایش پوشه'):L('New Folder','پوشهٔ جدید'),`<input type="hidden" name="id" value="${esc(id)}">`+field('folderName',L('Name','نام'),find(id)?.title,'text','required maxlength="100"')+(id?row('edit:'+id,'tune',L('Project details','جزئیات پروژه'))+Btn('discardFolder:'+id,L('Delete folder','حذف پوشه'),'link danger'):''),'folderForm');
 $('#folderForm [name=folderName]').focus({preventScroll:true})
}
function saveFolder(o){
 const v=o.folderName.trim();if(!v)return notice(L('Enter a name','نام را وارد کن'));
 if(o.id)find(o.id).title=v;
 else data.items.push({id:uid(),title:v,kind:'project',start:today(),progress:0,files:[],steps:[],days:[]});
 arranging=false;bookQuery='';onSave()
}
function movePaper(o){
 if(!paper)return;
 paper.project=o.project;recordPaper(true);shelf=o.project||'loose';bookQuery='';closeSheet()
}
const bookActions={
 bookBack(){
  if(paper){finishPaper();displayBook(bookScroll)}
  else if(shelf&&page==='project'){shelf=null;bookQuery='';displayBook(shelfScroll)}
  else go(isBookBack()? 'today':bookBack)
 },
 addFolderTask(){showTaskWriter=true;closeSheet();renderBook();const el=$('.writer');el?.focus({preventScroll:true});if(el)followCaret(el)},
 shelf(k){showTaskWriter=false;shelfScroll=root.scrollTop;shelf=k;arranging=false;bookQuery='';displayBook()},
 arrange(){arranging=!arranging;renderBook()},
 newFolder:()=>folderDialog(),renameFolder:id=>folderDialog(id),
 discardFolder(id){
  if(!confirm(L('Move this folder to Trash? Notes remain in All Notes.','پوشه به سطل زباله برود؟ یادداشت‌ها در همهٔ یادداشت‌ها می‌مانند.')))return;
  find(id).deleted=Date.now();shelf=null;arranging=false;onSave()
 },
 paper:id=>openPaper(id),compose:()=>openPaper(),bookMore:bookOptions,
 removePaper(){
  if(!confirm(L('Move note to Trash?','یادداشت به سطل زباله برود؟')))return;
  paper.deleted=Date.now();save();bookActions.bookBack()
 },
 relocate(){dialog(L('Move to folder','انتقال به پوشه'),picker('project',paper),'relocateForm')},
 noteDetails(){editor('note',paper.id,'',{metadata:true})},
 formatMenu(){dialog(L('Formatting','قالب‌بندی'),list(row('format:title','marker',L('Highlight title','هایلایت عنوان'))+row('format:heading','note',L('Section heading','تیتر بخش'))+row('format:check','lines',L('Checklist','چک‌لیست'))+row('format:plain','compose',L('Body','متن ساده'))))},
 format(style){
  closeSheet();if(!paper)return;
  if(style==='title'){
   paper.highlight=!paper.highlight;$('[data-block="-1"]').parentElement.classList.toggle('highlightTitle',paper.highlight);fitPaper();focusBlock(-1)
  }else{
   const i=Math.max(0,writing),line=paper.lines[i];
   line.style=line.style===style?'plain':style;line.ok=false;remakeLines(i)
  }
  recordPaper()
 },
 checkPaper(i){
  const b=paper.lines[i];b.ok=!b.ok;
  const btn=$('[data-a="checkPaper:'+i+'"]');btn.classList.toggle('marked',b.ok);btn.setAttribute('aria-pressed',String(b.ok));btn.innerHTML=b.ok?ic('ok'):'';
  recordPaper(true)
 },
 clip(){ $('#bookFiles').click() },
 getAttachment(i){const a=paper.files[+i];download(a.name,a.url)},
 removeAttachment(i){if(confirm(L('Remove attachment?','پیوست حذف شود؟'))){paper.files.splice(+i,1);$('#paperFiles').innerHTML=paperFiles(paper);recordPaper(true)}},
 async shareBook(){
  const notes=paper?[paper]:shelfPapers(shelf);
  if(!notes.length)return toast(L('No notes to share','یادداشتی برای اشتراک نیست'));
  const subject=paper?noteName(paper):noteTitle(shelf);
  const text=notes.map(n=>noteName(n)+'\n'+cleanText(n)).join('\n\n');
  try{
   if(navigator.share)return await navigator.share({title:subject,text});
   await navigator.clipboard.writeText(text);toast(L('Copied','کپی شد'))
  }catch(e){if(e.name!=='AbortError')dialog(esc(subject),area('copy',L('Copy text','کپی متن'),text))}
 }
};
function isBookBack(){return !bookBack||['note','project','focus'].includes(bookBack)}
const blockInput=el=>!!el?.classList?.contains('blockInput');
document.addEventListener('focusin',e=>{if(paper&&blockInput(e.target)){writing=+e.target.dataset.block;const btn=$('[data-a="format:check"]');if(btn)btn.setAttribute('aria-pressed',String(paper.lines[writing]?.style==='check'))}});
document.addEventListener('keydown',e=>{
 if(!paper||!blockInput(e.target)||e.isComposing||e.keyCode===229)return;
 if(e.key==='Enter'){e.preventDefault();splitLine(e.target)}
 if(e.key==='Backspace'&&joinLine(e.target))e.preventDefault()
});
document.addEventListener('beforeinput',e=>{
 if(!paper||!blockInput(e.target)||e.isComposing||!e.cancelable)return;
 if(['insertLineBreak','insertParagraph'].includes(e.inputType)){e.preventDefault();splitLine(e.target)}
 if(e.inputType==='deleteContentBackward'&&joinLine(e.target))e.preventDefault()
});
document.addEventListener('input',e=>{
 const el=e.target;if(!paper||!blockInput(el))return;
 const i=+el.dataset.block,rows=el.value.split('\n'),first=rows.shift();
 if(i<0){paper.title=first;if(!el.value)el.removeAttribute('dir');else el.dir='auto'}
 else paper.lines[i].text=first;
 if(rows.length){
  el.value=first;
  paper.lines.splice(i+1,0,...rows.map(text=>({text,style:i>=0&&paper.lines[i].style==='check'?'check':'plain'})));
  remakeLines(i+rows.length)
 }else{fitBlock(el);requestAnimationFrame(()=>keepVisible(el))}
 recordPaper()
});
document.addEventListener('change',async e=>{
 const input=e.target;if(input.id!=='bookFiles'||!paper)return;
 const owner=paper;
 try{
  for(const file of input.files){
   const url=await readFile(file);if(paper!==owner)return;
   if(!safeDataURL(url))throw Error(L('Unsupported file','فایل پشتیبانی نمی‌شود'));
   paper.files.push({name:file.name,url});recordPaper(true);$('#paperFiles').innerHTML=paperFiles(paper)
  }
 }catch(err){toast(err.message)}
 finally{input.value=''}
});
window.addEventListener('resize',()=>{if(paper)fitPaper()});
window.addEventListener('pagehide',()=>{if(persistPaper)recordPaper(true)});
