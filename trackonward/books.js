'use strict';
Object.assign(paths,{
 undo:'M9 4 3 10l6 6M3 10h11q7 0 7 6t-7 6',
 redo:'M15 4l6 6-6 6m6-6H10q-7 0-7 6t7 6',
 bullets:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',
 sendFolder:'M21 11V8a2 2 0 0 0-2-2h-7L10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6M3 9h18M13 17h9m-3.5-3.5L22 17l-3.5 3.5',
 returnItem:'M10 5 4 11l6 6M4 11h10q6 0 6 6v2',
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
function cleanText(n){
 let order=0;
 return paperLines(n).map(b=>{
  order=b.style==='number'?order+1:0;
  const lead=b.style==='check'?(b.ok?'☑ ':'☐ '):b.style==='heading'||b.style==='bullet'?'• ':order?order+'. ':b.style==='quote'?'› ':'';
  return lead+b.text
 }).join('\n')
}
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
 const previous=!!paper,inBook=isBook();
 if(previous)finishPaper();
 if(!inBook){bookBack=page;page='project';const group=id&&find(find(id)?.project);shelf=group&&!group.deleted?group.id:'all';shelfScroll=0;bookQuery=''}
 if(!previous)bookScroll=inBook?root.scrollTop:0;
 if(!shelf)shelf='all';
 paper=id?find(id):{id:uid(),kind:'note',title:'',notes:'',date:today(),modified:Date.now(),project:find(shelf)?.id||'',steps:[],files:[],days:[],lines:[{text:'',style:'plain'}]};
 paper.lines=paperLines(paper);
 if(!paper.lines.length)paper.lines.push({text:'',style:'plain'});
 writing=-1;noteSelection=caretAt(-1);pastEdits=[];futureEdits=[];lastTyping=0;displayBook();
 if(!id)focusBlock(-1)
}
function finishPaper(){
 if(!paper)return;
 if(persistPaper){clearTimeout(persistPaper);persistPaper=0;save()}
 paper=null;writing=-1;lastMove=null;pastEdits=[];futureEdits=[]
}
function recordPaper(immediate=false){
 if(!paper)return;
 const n=paper;
 if(!find(n.id)){
  if(!n.title.trim()&&!n.lines.some(b=>b.text.trim())&&!n.files.length)return;
  data.items.push(n)
 }
 syncFromNote(n);n.notes=cleanText(n);n.modified=Date.now();
 clearTimeout(persistPaper);persistPaper=0;
 if(immediate)return save();
 else persistPaper=setTimeout(()=>{persistPaper=0;save()},220)
}
function folderRow(k,count){
 return Btn((arranging&&find(k)?'renameFolder:':'shelf:')+k,ic('folder')+`<span class="folderText"><bdi>${esc(noteTitle(k))}</bdi><small>${num(count)}</small>${arranging&&find(k)?ic('compose'):nextIcon()}</span>`,'folderRow')
}
function thumbnail(n){
 const mini=paperLines(n).concat(paperTasks(n).map(t=>({text:t.title,style:'check',ok:!!t.done}))).slice(0,9).map(b=>`<span class="miniLine ${b.style==='heading'?'miniHead':''}">${b.style==='check'?'<i class="'+(b.ok?'marked':'')+'"></i>':b.style==='heading'?'• ':''}<span dir="auto">${esc(b.text.slice(0,100))}</span></span>`).join('');
 const photo=n.files.find(a=>a.url.startsWith('data:image/'));
 return Btn('paper:'+n.id,`<span class="thumb"><span class="miniSheet"><strong dir="auto" class="${n.highlight?'highlightTitle':''}">${esc(noteName(n))}</strong>${mini}${photo?'<img alt="" src="'+esc(photo.url)+'">':''}</span></span><b class="cut" dir="auto">${esc(noteName(n))}</b><small>${paperDate(n)}</small>`,'paperCard')
}
const bookHub=()=>page==='project'&&!shelf&&!paper&&p().nav.includes('project');
function bookResults(){
 const notes=shelf||bookQuery.trim()?shelfPapers(shelf||'all').filter(n=>!bookQuery||matches(bookQuery,n.title+' '+noteText(n))):[];
 if(!shelf&&!bookQuery.trim()){
  const counts=items('note').length;
  return `${bookHub()?'':'<h1>'+L('Folders','پوشه‌ها')+'</h1>'}<h2>${deviceTitle()}</h2><div class="folderList">
   ${folderRow('all',counts)}${folderRow('loose',shelfPapers('loose').length)}
   ${items('project').map(g=>folderRow(g.id,shelfPapers(g.id).length)).join('')}
   ${Btn('bin',ic('trash')+`<span class="folderText">${L('Recently Deleted','تازه حذف‌شده‌ها')}<small>${num(data.items.filter(x=>x.deleted).length)}</small>${nextIcon()}</span>`,'folderRow')}
  </div>`
 }
 const folder=find(shelf),linked=folder?live().filter(x=>x.project===folder.id&&x.kind!=='note'&&!linkedNote(x)&&matches(bookQuery,x.title)):[];
 const projects=!shelf?items('project').filter(x=>matches(bookQuery,x.title)):[];
 const extra=projects.length?'<div class="folderList">'+projects.map(g=>folderRow(g.id,shelfPapers(g.id).length)).join('')+'</div>':'';
 const grid=notes.length?'<div class="noteGrid">'+notes.map(thumbnail).join('')+'</div>':'';
 const associated=folder&&(showTaskWriter||linked.length)?`<section class="associated">${linked.length?`<h3>${L('Linked items','موارد مرتبط')}</h3><div class="notebook">${linked.map(x=>slot(x,false,true)).join('')}</div>`:''}${!bookQuery?`<div class="notebook">${writer(today(),folder.id)}</div>`:''}</section>`:'';
 return extra+grid+(!notes.length&&!projects.length&&!linked.length?(bookQuery?`<p class="noneFound">${L('No results','نتیجه‌ای نیست')}</p>`:Btn('compose',ic('compose')+unnamed(),'firstNote')):'')+associated
}
function renderBook(){
 dock.hidden=true;clearBookUI();
 const html=document.documentElement;
 const n=paper,hub=bookHub();
 html.dataset.book=n?'paper':'shelf';
 const count=shelfPapers(shelf).length;
 let top=n?backBook()+`<div class="bookButtons frost historyTools">${circle('undoNote','undo',L('Undo','بازگردانی'))}${circle('redoNote','redo',L('Redo','انجام دوباره'))}</div>`+moreBook()+circle('finishTyping','ok',doneText(),'finishTyping frost'):shelf?backBook()+`<div class="folderName"><b class="cut">${esc(noteTitle(shelf))}</b><small>${num(count)+' '+(count===1?singular('note'):title('note'))}</small></div>`+moreBook():
  (hub?circle('menu','menu',L('Menu','منو'),'frost'):backBook())+`<div class="bookButtons">${circle('newFolder','addFolder',L('New Folder','پوشهٔ جدید'),'frost')}${Btn('arrange',arranging?L('Done','تمام'):L('Edit','ویرایش'),'frost editFolders')}</div>`;
 const search=`<label class="bookSearch frost">${ic('search')}<input type="search" dir="auto" name="bookQuery" value="${esc(bookQuery)}" placeholder="${L('Search','جست‌وجو')}" aria-label="${L('Search','جست‌وجو')}"></label>`;
 const bar=n?`<div class="frost bookButtons writeTools">${Btn('formatMenu','Aa','circle typeButton','aria-label="'+L('Formatting','قالب‌بندی')+'"')}${circle('format:check','lines',L('Checklist','چک‌لیست'))}${circle('format:bullet','bullets',L('Bulleted list','فهرست نقطه‌ای'))}${circle('clip','clip',L('Attach','پیوست'))}${circle('mark:16','marker',L('Highlight','هایلایت'))}</div><input hidden type="file" id="bookFiles" multiple>${composeBook()}`:search+composeBook();
 root.className='bookUI';root.innerHTML=`<header class="bookTop">${top}</header>${hub?`<h1>${title('project')}</h1><div class="hubSearch">${search}${composeBook()}</div>`:''}<div id="bookResults">${n?paperContent(n):bookResults()}</div><div id="warning" role="alert" hidden></div>`;
 if(hub)syncDock();else root.insertAdjacentHTML('afterend',`<div id="bookBar" class="bookUI">${bar}</div>`);
 if(n)fitPaper();statusUI();updateTimer()
}
// Native, continuous text selection. Store typed text and format flags only.
const lineStyles=['plain','heading','check','bullet','number','subhead','quote'];
const listStyle=s=>['check','bullet','number'].includes(s);
const maskClasses=['heavy','slant','under','strike','highlight'];
function markedText(b){
 if(!b.marks?.length)return esc(b.text);
 let out='',at=0;
 for(const [a,z,m] of b.marks){
  const cls=maskClasses.filter((_,k)=>m&(1<<k)).join(' ');
  out+=esc(b.text.slice(at,a))+`<span class="${cls}" data-mark="${m}">${esc(b.text.slice(a,z))}</span>`;at=z
 }
 return out+esc(b.text.slice(at))
}
function offsetMarks(b,from,to,base=0){
 return (b.marks||[]).filter(([a,z])=>z>from&&a<to).map(([a,z,m])=>[Math.max(a,from)-from+base,Math.min(z,to)-from+base,m])
}
function setRanges(b,ranges){
 if(ranges.length)b.marks=ranges;else delete b.marks
}
function lineHTML(b,i){
 const type=lineStyles.includes(b.style)?b.style:'plain';
 return `<div dir="auto" data-block="${i}" class="bodyLine type-${type}">${b.text&&type==='heading'?'<span class="sectionInk">'+markedText(b)+'</span>':markedText(b)||'<br>'}</div>`
}
function paperContent(n){
 const stamp=n.modified?new Date(n.modified):n.date?at(n.date):new Date();
 return `<article class="paperBody"><time>${esc(stamp.toLocaleString(locale(),{calendar:mainCal(),day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit'}))}</time>
 <div class="paperLine ${n.highlight?'highlightTitle':''}"><textarea dir="auto" rows="1" class="blockInput" data-block="-1" placeholder="${L('Title','عنوان')}" aria-label="${L('Title','عنوان')}" enterkeyhint="enter">${esc(n.title)}</textarea></div>
 <div class="paperCanvas"><div id="paperLines" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${L('Note body','متن یادداشت')}" autocapitalize="sentences" spellcheck="true" data-hint="${L('Start writing…','شروع به نوشتن…')}">${n.lines.map(lineHTML).join('')}</div><div id="checkOverlay"></div></div>
 ${linkedRows(n)}<div id="paperFiles">${paperFiles(n)}</div></article>`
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
function fitPaper(resizeTitle=true){
 const title=resizeTitle&&$('.blockInput');if(title)fitBlock(title);
 const surface=$('#paperLines'),checks=$('#checkOverlay');if(!surface||!checks||!paper)return;
 surface.classList.toggle('emptyNote',paper.lines.length===1&&!paper.lines[0].text&&paper.lines[0].style==='plain'&&!paperTasks(paper).length);
 const linked=inlineTasks(paper);
 const overlay=paper.lines.map((b,i)=>{
  if(b.style!=='check')return '';
  const row=surface.children[i];if(!row)return '';
  const place=`style="top:${row.offsetTop}px" dir="${row.matches(':dir(rtl)')?'rtl':'ltr'}"`;
  const sun=b.text.trim()?dayButton('c'+i,b.text.trim(),linked.get(b.rowId),place):'';
  return sun+Btn('checkPaper:'+i,b.ok?ic('ok'):'','paperCheck '+(b.ok?'marked':''),`${place} aria-label="${esc(L('Check item','تیک زدن')+' '+(b.text||num(i+1)))}" aria-pressed="${!!b.ok}"`)
 }).join('');
 if(checks._layout!==overlay){checks.innerHTML=overlay;checks._layout=overlay}
 updateWritingTools()
}
const caretAt=(i,a=0)=>({i,a,j:i,z:a});
let noteSelection=caretAt(-1),pastEdits=[],futureEdits=[],lastTyping=0;
const blockInput=el=>!!el?.classList?.contains('blockInput');
const isNoteInput=el=>blockInput(el)||el?.id==='paperLines';
function bodyPoint(node,offset){
 const body=$('#paperLines');
 if(node===body){
  const i=Math.min(offset,paper.lines.length-1);
  return [i,offset>i?paper.lines[i].text.length:0]
 }
 const row=(node.nodeType===3?node.parentElement:node)?.closest('[data-block]');
 if(!row)return [0,0];
 const r=document.createRange();r.selectNodeContents(row);r.setEnd(node,offset);
 return [+row.dataset.block,r.toString().length]
}
function readCursor(){
 const el=document.activeElement;
 if(blockInput(el))return {i:-1,j:-1,a:el.selectionStart,z:el.selectionEnd};
 const s=window.getSelection();
 if(!s?.rangeCount||el?.id!=='paperLines')return noteSelection;
 const r=s.getRangeAt(0);
 if(!el.contains(r.commonAncestorContainer))return noteSelection;
 const [i,a]=bodyPoint(r.startContainer,r.startOffset),[j,z]=bodyPoint(r.endContainer,r.endOffset);
 return {i,a,j,z}
}
function rememberCursor(){
 if(!paper||!isNoteInput(document.activeElement))return;
 noteSelection=readCursor();writing=noteSelection.i;
 updateWritingTools()
}
function textPoint(row,offset){
 const walker=document.createTreeWalker(row,NodeFilter.SHOW_TEXT);let node,last;
 while(node=walker.nextNode()){
  if(node.length>=offset)return [node,offset];
  last=node;offset-=node.length
 }
 return last?[last,last.length]:[row,0]
}
function restoreCursor(c){
 const {i,a,j,z}=c;
 const el=i<0?$('.blockInput'):$('#paperLines');if(!el)return;
 el.focus({preventScroll:true});
 if(i<0)el.setSelectionRange(a,z);
 else{
  const range=document.createRange(),s=window.getSelection();
  range.setStart(...textPoint(el.children[i],a));range.setEnd(...textPoint(el.children[j],z));
  s.removeAllRanges();s.addRange(range)
 }
 writing=i;noteSelection=c;updateWritingTools();requestAnimationFrame(()=>keepVisible(el))
}
function focusBlock(i,pos){
 restoreCursor(caretAt(i,pos??(i<0?paper.title:paper.lines[i].text).length))
}
function updateWritingTools(){
 for(const [action,enabled] of [['undoNote',pastEdits.length],['redoNote',futureEdits.length]]){
  const el=$('[data-a="'+action+'"]');if(el)el.disabled=!enabled
 }
 for(const s of ['check','bullet']){
  const btn=$('[data-a="format:'+s+'"]');if(btn)btn.setAttribute('aria-pressed',String(paper?.lines[writing]?.style===s))
 }
}
function noteState(){
 ensureCheckKeys(paper);
 return {title:paper.title,lines:structuredClone(paper.lines),highlight:!!paper.highlight,cursor:readCursor()}
}
function checkpoint(typing=false){
 const now=Date.now();
 if(!typing||!lastTyping||now-lastTyping>700||pastEdits.at(-1)?.cursor.i!==writing){
  pastEdits.push(noteState());if(pastEdits.length>60)pastEdits.shift()
 }
 lastTyping=typing?now:0;futureEdits.length=0;updateWritingTools()
}
function redrawBody(c){
 const title=$('.blockInput');title.value=paper.title;title.parentElement.classList.toggle('highlightTitle',!!paper.highlight);
 $('#paperLines').innerHTML=paper.lines.map(lineHTML).join('');
 fitPaper();if(c)restoreCursor(c);recordPaper()
}
function travelEdits(redo=false){
 const [from,to]=redo?[futureEdits,pastEdits]:[pastEdits,futureEdits];
 if(!paper||!from.length)return;
 const s=from.pop();to.push(noteState());lastTyping=0;
 paper.title=s.title;paper.highlight=s.highlight;paper.lines=s.lines;
 redrawBody(s.cursor)
}
function replaceSelection(c,value,enter=false){
 const {i,a,j,z}=c,rows=value.replace(/\r\n?|\u2028|\u2029/g,'\n').split('\n');
 if(i<0){
  const rest=paper.title.slice(z);
  paper.title=paper.title.slice(0,a)+rows.shift();
  if(!rows.length){paper.title+=rest;return caretAt(-1,paper.title.length-rest.length)}
  if(enter&&!rest)return caretAt(0);
  const pos=rows.at(-1).length;
  rows[rows.length-1]+=rest;
  if(paper.lines.length===1&&!paper.lines[0].text&&paper.lines[0].style==='plain')paper.lines.length=0;
  paper.lines.unshift(...rows.map(text=>({text,style:'plain'})));return caretAt(rows.length-1,pos)
 }
 const blocks=paper.lines,b=blocks[i],end=blocks[j];
 if(enter&&i===j&&!b.text&&b.style!=='plain'){
  b.style='plain';b.ok=false;return caretAt(i)
 }
 const prefix=b.text.slice(0,a),tail=end.text.slice(z),pos=rows.at(-1).length+(rows.length===1?prefix.length:0);
 const chunk=rows.map((text,k)=>k===0?{...b,text:prefix+text}:{text,style:listStyle(b.style)?b.style:'plain'});
 chunk.at(-1).text+=tail;
 // A line break before a checkbox inserts a new item above the existing one.
 if(b.style==='check'&&i===j&&a===0&&z===0&&chunk.length>1){
  chunk.at(-1).rowId=b.rowId;chunk.at(-1).ok=b.ok;
  delete chunk[0].rowId;chunk[0].ok=false
 }
 const left=offsetMarks(b,0,a),right=offsetMarks(end,z,end.text.length,pos);
 setRanges(chunk[0],left);setRanges(chunk.at(-1),[...(chunk.at(-1).marks||[]),...right]);
 blocks.splice(i,j-i+1,...chunk);
 return caretAt(i+chunk.length-1,pos)
}
function replaceAtCursor(value,enter=false){
 const c=readCursor();checkpoint();redrawBody(replaceSelection(c,value,enter))
}
function boundaryDelete(forward=false){
 const c=readCursor(),{i,a,j,z}=c,all=paper.lines;
 if(i!==j||a!==z){replaceAtCursor('');return true}
 if(i<0)return false;
 if(forward){
  if(a!==all[i].text.length||i===all.length-1)return false;
  checkpoint();redrawBody(replaceSelection({...c,j:i+1,z:0},''));return true
 }
 if(a)return false;
 if(all[i].style!=='plain'){
  checkpoint();all[i].style='plain';all[i].ok=false;redrawBody(c)
 }else if(!i){focusBlock(-1)}
 else{
  checkpoint();redrawBody(replaceSelection({...c,i:i-1,a:all[i-1].text.length},''))
 }
 return true
}
function changeLineStyle(style){
 if(!paper)return;
 rememberCursor();const c=noteSelection;
 closeSheet();checkpoint();
 if(style==='title'){paper.highlight=!paper.highlight;redrawBody(c.i<0?c:caretAt(-1,paper.title.length));return}
 const start=Math.max(0,c.i),end=Math.max(0,c.j-(c.z===0&&c.j>c.i?1:0));
 const next=paper.lines[start].style===style?'plain':style;
 for(let k=start;k<=end;k++){
  const b=paper.lines[k];if(b.style===next)continue;
  b.style=next;b.ok=false
 }
 redrawBody(c.i<0?caretAt(0):c)
}
function toggleMark(bit){
 rememberCursor();const c=noteSelection;closeSheet();
 if(c.i<0){if(+bit===16)changeLineStyle('title');else focusBlock(0);return}
 const whole=c.i===c.j&&c.a===c.z;
 let clear=true;const updates=[];
 for(let k=c.i;k<=c.j;k++){
  const b=paper.lines[k],a=whole||k!==c.i?0:c.a,z=whole||k!==c.j?b.text.length:c.z;
  if(a>=z)continue;
  const mask=new Uint8Array(b.text.length);
  for(const [s,e,m] of b.marks||[])mask.fill(m,s,e);
  if(!mask.subarray(a,z).every(m=>m&bit))clear=false;
  updates.push({b,a,z,mask})
 }
 if(!updates.length){restoreCursor(c);return}
 checkpoint();
 for(const {b,a,z,mask} of updates){
  for(let k=a;k<z;k++)mask[k]=clear?mask[k]&~bit:mask[k]|bit;
  const ranges=[];
  for(let k=0,e;k<mask.length;k=e){
   for(e=k+1;e<mask.length&&mask[e]===mask[k];e++){}
   if(mask[k])ranges.push([k,e,mask[k]])
  }
  setRanges(b,ranges)
 }
 redrawBody(c)
}
function bookOptions(){
 const n=paper,g=find(shelf);
 if(n)dialog(esc(noteName(n)),list((noteChoices(n).length?row('pickToday','today',addTodayLabel()):'')+row('formatMenu','marker',L('Formatting','قالب‌بندی'))+row('relocate','folder',L('Move to folder','انتقال به پوشه'))+(find(n.id)?row('noteDetails','tune',L('Details & tags','جزئیات و برچسب‌ها'))+row('convert:task:'+n.id,'task',L('Copy as task','کپی به کار'))+row('convert:project:'+n.id,'project',L('Copy as project','کپی به پروژه'))+row('removePaper','trash',L('Delete note','حذف یادداشت')):'')));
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
 paper.project=o.project;followPaper(paper);recordPaper(true);shelf=o.project||'loose';bookQuery='';closeSheet()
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
 formatMenu:formatting,format:changeLineStyle,mark:toggleMark,
 undoNote:()=>travelEdits(),redoNote:()=>travelEdits(true),
 finishTyping(){rememberCursor();document.activeElement?.blur();window.getSelection()?.removeAllRanges();if(persistPaper)recordPaper(true)},
 checkPaper(i){
  checkpoint();const b=paper.lines[i];b.ok=!b.ok;$('#checkOverlay')._layout=null;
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
  const text=notes.map(n=>noteName(n)+'\n'+noteText(n)).join('\n\n');
  try{
   if(navigator.share)return await navigator.share({title:subject,text});
   await navigator.clipboard.writeText(text);toast(L('Copied','کپی شد'))
  }catch(e){if(e.name!=='AbortError')dialog(esc(subject),area('copy',L('Copy text','کپی متن'),text))}
 }
};
function isBookBack(){return !bookBack||['note','project','focus'].includes(bookBack)}
function parseRow(node,b){
 let text='';const ranges=[];
 function collect(n,flag){
  if(n.nodeType===3){
   const start=text.length;text+=n.data.replace(/\u00a0/g,' ');
   if(flag&&text.length>start)ranges.push([start,text.length,flag]);return
  }
  const m=+n.dataset?.mark||flag;
  for(const child of n.childNodes)collect(child,m)
 }
 collect(node,0);
 const result={...b,text};setRanges(result,ranges);return result
}
function readEditor(el,composing){
 if(blockInput(el)){
  const s=el.value;
  if(s.includes('\n')){
   const caret=s.slice(0,el.selectionStart).split('\n'),rows=s.split('\n');
   paper.title=rows.shift();paper.lines.unshift(...rows.map(text=>({text,style:'plain'})));
   redrawBody(caretAt(caret.length-2,caret.at(-1).length));return
  }
  paper.title=s;fitBlock(el)
 }else{
  const nodes=[...el.childNodes];
  // Recover from native input that replaced the entire editing host, including dictation.
  if(!nodes.length||nodes.some((r,i)=>r.dataset?.block!==String(i))||nodes.length!==paper.lines.length){
   if(composing)return;
   const lines=el.innerText.replace(/\n$/,'').split('\n');
   paper.lines=lines.map(text=>({text,style:'plain'}));
   redrawBody(caretAt(lines.length-1,lines.at(-1).length));return
  }
  for(const [i,row] of nodes.entries()){
   const b=paper.lines[i];
   if(row.textContent.replace(/\u00a0/g,' ')!==b.text)paper.lines[i]=parseRow(row,b)
  }
  if(!composing)fitPaper(false)
 }
 rememberCursor();requestAnimationFrame(()=>keepVisible(el));recordPaper()
}
document.addEventListener('focusin',rememberCursor);
document.addEventListener('selectionchange',rememberCursor);
document.addEventListener('keydown',e=>{
 if(!paper||!isNoteInput(e.target)||e.isComposing||e.keyCode===229)return;
 const key=e.key.toLowerCase(),mod=e.metaKey||e.ctrlKey;
 if(mod&&key==='z'){e.preventDefault();travelEdits(e.shiftKey);return}
 if(mod&&['b','i','u'].includes(key)){e.preventDefault();toggleMark({b:1,i:2,u:4}[key]);return}
 if(key==='enter'){e.preventDefault();replaceAtCursor('\n',true)}
 if((key==='backspace'||key==='delete')&&boundaryDelete(key==='delete'))e.preventDefault();
 if(key==='arrowdown'&&blockInput(e.target)){e.preventDefault();focusBlock(0,0)}
 if(key==='arrowup'&&e.target.id==='paperLines'&&readCursor().i===0&&readCursor().a===0){e.preventDefault();focusBlock(-1)}
});
document.addEventListener('beforeinput',e=>{
 if(!paper||!isNoteInput(e.target)||e.isComposing)return;
 const t=e.inputType;
 if(e.cancelable){
  if(t==='historyUndo'||t==='historyRedo'){e.preventDefault();travelEdits(t==='historyRedo');return}
  if(t==='insertLineBreak'||t==='insertParagraph'){e.preventDefault();replaceAtCursor('\n',true);return}
  if(t==='deleteContentBackward'||t==='deleteContentForward'){
   if(boundaryDelete(t==='deleteContentForward')){e.preventDefault();return}
  }
  if(t.startsWith('format')){
   e.preventDefault();const m={formatBold:1,formatItalic:2,formatUnderline:4,formatStrikeThrough:8}[t];if(m)toggleMark(m);return
  }
  const c=readCursor();
  if(t==='insertText'&&e.data===' '&&c.i>=0&&c.i===c.j&&c.a===c.z){
   const b=paper.lines[c.i],shortcuts={'[]':'check','[ ]':'check','-':'bullet','*':'bullet','1.':'number','>':'quote'};
   if(b.style==='plain'&&c.a===b.text.length&&Object.hasOwn(shortcuts,b.text)){
    e.preventDefault();checkpoint();paper.lines[c.i]={style:shortcuts[b.text],text:''};redrawBody(caretAt(c.i));return
   }
  }
  if((c.i!==c.j||e.data?.includes('\n'))&&(t==='insertText'||t==='insertReplacementText')&&typeof e.data==='string'){
   e.preventDefault();replaceAtCursor(e.data);return
  }
  if(t.startsWith('delete')&&c.i!==c.j){e.preventDefault();replaceAtCursor('');return}
 }
 checkpoint(true)
});
document.addEventListener('paste',e=>{
 if(!paper||!isNoteInput(e.target)||!e.clipboardData)return;
 e.preventDefault();const s=e.clipboardData.getData('text/plain');if(s)replaceAtCursor(s)
});
document.addEventListener('drop',e=>{if(paper&&e.target.closest('.paperCanvas'))e.preventDefault()});
document.addEventListener('compositionstart',e=>{if(paper&&isNoteInput(e.target))checkpoint()});
document.addEventListener('compositionend',e=>{if(paper&&isNoteInput(e.target))readEditor(e.target,false)});
document.addEventListener('input',e=>{if(paper&&isNoteInput(e.target))readEditor(e.target,e.isComposing)});
document.addEventListener('click',e=>{
 if(paper&&(e.target===root||e.target.matches('.paperBody,.paperCanvas,#bookResults'))&&!sheet.open&&!window.getSelection()?.toString())focusBlock(paper.lines.length-1)
});
function formatting(){
 rememberCursor();
 const types=[['plain',L('Body','متن')],['subhead',L('Heading','تیتر')],['heading',L('Section','بخش')],['quote',L('Quote','نقل‌قول')],['bullet',L('Bullets','فهرست')],['number',L('Numbered','شماره‌دار')],['check',L('Checklist','چک‌لیست')],['title',L('Highlight title','هایلایت عنوان')]];
 const marks=[['<b>B</b>',L('Bold','پررنگ')],['<i>I</i>',L('Italic','مورب')],['<u>U</u>',L('Underline','زیرخط')],['<s>S</s>',L('Strikethrough','خط زدن')],[ic('marker'),L('Highlight','هایلایت')]];
 dialog(L('Formatting','قالب‌بندی'),`<div class="markTools" dir="ltr">${marks.map(([icon,name],i)=>Btn('mark:'+2**i,icon,'',`aria-label="${name}"`)).join('')}</div>
 <div class="paragraphTools">${types.map(([type,name])=>Btn('format:'+type,name,'choice-'+type,`aria-pressed="${type==='title'?!!paper.highlight:paper.lines[writing]?.style===type}"`)).join('')}</div>`)
}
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

// Inline checklist links use stable row IDs. Both equal titles and changing row
// positions are common. The task is counted once, even when visible in both views.
function ensureCheckKeys(n){
 for(const b of n.lines||[])if(b.style==='check'&&!b.rowId)b.rowId=uid()
}
function checkForTask(n,t){
 return t.lineId&&n?.lines?.find(b=>b.rowId===t.lineId&&b.style==='check'&&b.text.trim())
}
function inlineTasks(n){
 return new Map(items('task').filter(t=>t.noteId===n.id&&t.lineId).map(t=>[t.lineId,t]))
}
function syncFromNote(n){
 const linked=inlineTasks(n);
 if(!linked.size)return;
 for(const b of n.lines){
  const t=linked.get(b.rowId);
  if(!t||b.style!=='check'||!b.text.trim())continue;
  t.title=b.text.trim();
  if(!!t.done!==!!b.ok)t.done=b.ok?today():''
 }
}
function syncFromTask(t){
 const n=t.noteId&&find(t.noteId);if(n?.kind!=='note')return;
 const b=checkForTask(n,t);
 if(b){
  if(b.text.trim()!==t.title){
   // Keep formatting on the unchanged parts of the line after a title edit.
   const old=b.text,next=t.title;let left=0,right=0;
   while(left<Math.min(old.length,next.length)&&old[left]===next[left])left++;
   while(right<Math.min(old.length,next.length)-left&&old.at(-1-right)===next.at(-1-right))right++;
   const covers=b.marks?.find(([a,z])=>a===0&&z===old.length);
   setRanges(b,covers?[[0,next.length,covers[2]]]:[...offsetMarks(b,0,left),...offsetMarks(b,old.length-right,old.length,next.length-right)]);
   b.text=next
  }
  b.ok=!!t.done;n.notes=cleanText(n)
 }
 n.modified=Date.now()
}
const onToday=t=>!!t&&!t.deleted&&t.date===today()&&!filed(t);
const addTodayLabel=()=>L('Add to Today','افزودن به امروز');
const shownTodayLabel=()=>L('In Today','در امروز');
function dayButton(key,name,t,attrs=''){
 const active=onToday(t),label=active?shownTodayLabel():addTodayLabel();
 return Btn('noteDay:'+key,tabIcon('today'),'noteDay',`${attrs} title="${label}" aria-label="${esc(label+' · '+name)}" aria-pressed="${active}"`)
}
function noteChoices(n){
 const inline=inlineTasks(n),choices=[];
 for(const [i,b] of n.lines.entries())if(b.style==='check'&&b.text.trim()){
  choices.push({key:'c'+i,name:b.text.trim(),b,t:inline.get(b.rowId)})
 }
 for(const t of paperTasks(n))choices.push({key:'t'+t.id,name:t.title,t});
 return choices
}
function pickToday(){
 if(!paper)return;
 const all=noteChoices(paper),available=all.filter(x=>!onToday(x.t));
 const hint=L('Keep these in the note and sync their checkmarks with Today.','این موارد در یادداشت می‌مانند و تیک‌ها با امروز هماهنگ می‌شوند.');
 if(!available.length)return dialog(shownTodayLabel(),list(row('go:today','today',L('Open Today','باز کردن امروز'))));
 dialog(addTodayLabel(),`<p class="minor">${hint}</p>${Btn('selectAllNote',L('Select all','انتخاب همه'),'link')}<div class="transferChecks">${available.map(x=>tick('key','<bdi>'+esc(x.name)+'</bdi>',false,x.key)).join('')}</div>`,'todayFromNote',addTodayLabel())
}
function refreshDayButtons(){
 fitPaper(false);
 const section=$('#paperTasks');if(section)section.outerHTML=linkedRows(paper)
}
function showNoteDay(key){
 if(!paper)return;
 const item=noteChoices(paper).find(x=>x.key===key);if(!item)return;
 if(!onToday(item.t))return addFromNote([key]);
 const t=item.t;
 dialog(esc(item.name),list(row('go:today','today',L('Open Today','باز کردن امروز'))+
 row('hideNoteDay:'+t.id,'note',L('Hide from Today','پنهان کردن از امروز'))+
 (t.lineId?'':row('returnTask:'+t.id,'returnItem',L('Move out of note to Today','انتقال به امروز و حذف از یادداشت'))))+
 '<small>'+L('Hiding keeps the task in this note and Planner.','با پنهان کردن، کار در این یادداشت و برنامه می‌ماند.')+'</small>')
}
async function addFromNote(keys){
 const n=paper;if(!n)return;
 const rows=noteChoices(n).filter(x=>keys.includes(x.key)&&!onToday(x.t));
 if(!rows.length)return notice(L('Select at least one task','حداقل یک کار انتخاب کن'));
 ensureCheckKeys(n);
 for(const {b,t,name} of rows){
  if(t){
   t.date=today();delete t.movedOn;delete t.skipDate
  }else{
   data.items.push({id:uid(),kind:'task',title:name,date:today(),noteId:n.id,lineId:b.rowId,
    project:n.project||'',sourceProject:n.project||'',priority:'medium',repeat:'none',done:b.ok?today():'',steps:[],files:[],days:[]})
  }
 }
 lastMove=null;closeSheet();
 const saved=recordPaper(true);refreshDayButtons();
 if(await saved&&paper===n)toast(rows.length===1?L('Added to Today','به امروز اضافه شد'):num(rows.length)+L(' tasks added to Today',' کار به امروز اضافه شد'))
}
function hideNoteDay(id){
 const t=find(id);
 if(!paper||!t||t.noteId!==paper.id||!onToday(t))return;
 t.movedOn=t.date;closeSheet();recordPaper(true);refreshDayButtons()
}

// Filing a task only changes where it appears. Planner and reports use the same record.
function linkedNote(t){
 const n=t.noteId&&find(t.noteId);
 return n?.kind==='note'&&!n.deleted&&(!t.lineId||checkForTask(n,t))?n:null
}
const filed=t=>!!t.movedOn&&t.movedOn===t.date&&!!linkedNote(t);
const todayTasks=()=>items('task').filter(t=>t.date===today()&&!filed(t));
function unfileTask(t){
 if(t.noteId)t.project=t.sourceProject||'';
 delete t.noteId;delete t.lineId;delete t.movedOn;delete t.sourceProject;
 return t
}
const paperTasks=n=>items('task').filter(t=>t.noteId===n.id&&!t.lineId);
function followPaper(n){for(const t of data.items)if(t.kind==='task'&&t.noteId===n.id)t.project=n.project||''}
const noteText=n=>[cleanText(n),...paperTasks(n).map(t=>(t.done?'☑ ':'☐ ')+t.title)].filter(Boolean).join('\n');
function taskTools(ts){
 return ts.length?Btn('chooseTasks',L('Select','انتخاب'),'link selectTasks')+tally(ts.filter(t=>t.done).length,ts.length):''
}
let moveIds=[],movingTasks=false,lastMove=null;
function chooseTasks(){
 flushLine();
 const rows=todayTasks().map(t=>tick('send','<bdi>'+esc(t.title)+'</bdi>',false,t.id)).join('');
 dialog(L('Select tasks','انتخاب کارها'),Btn('selectAllTasks',L('Select all','انتخاب همه'),'link')+'<div class="transferChecks">'+rows+'</div>','selectMoves',L('Choose note','انتخاب یادداشت'))
}
const moveLabel=()=>L('Move to Projects','انتقال به پروژه‌ها');
const ungrouped=()=>L('Unfiled notes','یادداشت‌های بدون پوشه');
function moveDestinations(q='',group='all'){
 const notes=shelfPapers(group).filter(n=>matches(q,[noteName(n),find(n.project)?.title,n.notes].join(' ')));
 return notes.length?list(notes.map(n=>{
  const g=find(n.project);
  return row('fileHere:'+n.id,'note',`<bdi>${esc(noteName(n))}</bdi><small>${esc(g&&!g.deleted?g.title:ungrouped())} · ${paperDate(n)}</small>`)
 }).join('')):`<p class="noneFound">${q?L('No results','نتیجه‌ای نیست'):L('No notes here yet','هنوز یادداشتی اینجا نیست')}</p>`
}
const destinationFolders=()=>Object.fromEntries(items('project').map(g=>[g.id,g.title]));
function movePicker(ids){
 if(!ids.length)return notice(L('Select at least one task','حداقل یک کار انتخاب کن'));
 moveIds=ids;
 const single=ids.length===1&&find(ids[0]);
 dialog(moveLabel(),`<div class="moveSummary"><bdi class="cut">${single?esc(single.title):num(ids.length)+' '+tasks()}</bdi>
 <small>${L('Choose a note. Dates and progress stay in Planner.','یک یادداشت انتخاب کن. تاریخ و پیشرفت در برنامه می‌ماند.')}</small></div>
 <div class="moveFilters"><label>${ic('search')}<input type="search" dir="auto" name="findNote" aria-label="${L('Search notes','جست‌وجوی یادداشت')}" placeholder="${L('Search','جست‌وجو')}"></label>
 ${select('filterFolder','',{'all':L('All folders','همهٔ پوشه‌ها'),loose:ungrouped(),...destinationFolders()},'all','aria-label="'+L('Folder','پوشه')+'"')}</div>
 ${Btn('fileNew',ic('compose')+unnamed(),'link newDestination')}
 <div id="moveNotes">${moveDestinations()}</div>
 ${single?Btn('move:'+single.id,L('Reschedule or reorder','تغییر تاریخ یا ترتیب'),'link'):''}`)
}
function updateDestinations(){
 $('#moveNotes').innerHTML=moveDestinations($('[name=findNote]').value,$('[name=filterFolder]').value)
}
function newDestination(){
 const group=$('[name=filterFolder]').value,existing=find(moveIds[0])?.project;
 dialog(unnamed(),field('noteTitle',L('Title','عنوان'),$('[name=findNote]').value,'text','required')+
 select('project',L('Folder','پوشه'),{'':ungrouped(),...destinationFolders(),create:L('New Folder…','پوشهٔ جدید…')},group==='all'?existing:group==='loose'?'':group)+
 '<div id="extraFolder" hidden>'+field('newFolder',L('Folder name','نام پوشه'),'','text','maxlength="100"')+'</div>','fileForm',L('Create & move','ساخت و انتقال'));
 $('#fileForm [name=noteTitle]').focus({preventScroll:true})
}
async function fileTasks(id,o){
 if(movingTasks||!moveIds.length)return;
 const ts=moveIds.map(find);
 if(ts.some(t=>!t||t.deleted||t.kind!=='task'||t.date!==today()||filed(t)))return notice(L('Reopen Today to refresh the list.','صفحهٔ امروز را دوباره باز کن.'));
 let n=find(id),group;
 if(o){
  if(!o.noteTitle.trim()||o.project==='create'&&!o.newFolder.trim())return notice(L('Enter a name','نام را وارد کن'));
  if(o.project==='create')group={id:uid(),title:o.newFolder.trim(),kind:'project',start:today(),progress:0,files:[],steps:[],days:[]};
  n={id:uid(),kind:'note',title:o.noteTitle.trim(),date:today(),project:group?.id||o.project,notes:'',steps:[],files:[],days:[],lines:[{text:'',style:'plain'}]}
 }
 if(n?.kind!=='note'||n.deleted)return;
 movingTasks=true;
 const before=ts.map(t=>({id:t.id,project:t.project,noteId:t.noteId,lineId:t.lineId,movedOn:t.movedOn,sourceProject:t.sourceProject})),prev=n.modified;
 if(group)data.items.push(group);if(o)data.items.push(n);
 for(const t of ts){
  if(!t.noteId)t.sourceProject=t.project||'';
  if(t.noteId!==n.id||!checkForTask(n,t))delete t.lineId;
  t.noteId=n.id;t.movedOn=t.date;t.project=n.project||''
 }
 n.modified=Date.now();
 try{
  if(!await save()){
   for(const state of before)Object.assign(find(state.id),state);
   n.modified=prev;if(o)data.items=data.items.filter(x=>x!==group&&x!==n);
   return notice(L('Couldn’t save. Tasks are still in Today.','ذخیره نشد. کارها در امروز باقی ماندند.'))
  }
  moveIds=[];lastMove={target:n.id,before,created:o&&JSON.stringify(n),group:group?.id};openPaper(n.id);
  requestAnimationFrame(()=>($('#paperTasks')||$('#checkOverlay .noteDay'))?.scrollIntoView({block:'nearest'}))
 }finally{movingTasks=false}
}
function linkedRows(n){
 const ts=paperTasks(n);if(!ts.length)return '';
 const undo=lastMove?.target===n.id?Btn('undoMove',L('Undo move','لغو انتقال'),'link'):'';
 return `<section id="paperTasks"><div class="bar"><h3>${tasks()}</h3>${undo}</div>${ts.map(t=>`<div class="paperTask" data-id="${t.id}">
 ${Btn('toggle:'+t.id,t.done?ic('ok'):'','paperCheck '+(t.done?'marked':''),`aria-label="${esc(L('Toggle ','تغییر وضعیت ')+t.title)}" aria-pressed="${!!t.done}"`)}
 ${Btn('edit:'+t.id,'<bdi>'+esc(t.title)+'</bdi>','taskText')}
 ${dayButton('t'+t.id,t.title,t)}
 </div>`).join('')}</section>`
}
const transferActions={
 noteDay:showNoteDay,pickToday,hideNoteDay,
 selectAllNote(){
  const labels=$$('#todayFromNote [name=key]'),all=labels.every(el=>el.checked);
  for(const el of labels)el.checked=!all;
  $('[data-a=selectAllNote]').textContent=all?L('Select all','انتخاب همه'):L('Deselect all','لغو انتخاب همه')
 },
 chooseTasks,
 selectAllTasks(){
  const labels=$$('#selectMoves [name=send]'),all=labels.every(el=>el.checked);
  for(const el of labels)el.checked=!all;
  $('[data-a=selectAllTasks]').textContent=all?L('Select all','انتخاب همه'):L('Deselect all','لغو انتخاب همه')
 },
 sendTask:id=>movePicker([id]),fileHere:id=>fileTasks(id),fileNew:newDestination,
 undoMove(){
  if(!lastMove||paper?.id!==lastMove.target)return;
  for(const state of lastMove.before){
   const t=find(state.id);if(t?.noteId===paper.id)Object.assign(t,state)
  }
  // Only roll back a freshly created, untouched destination.
  if(lastMove.created===JSON.stringify(paper)&&!paperTasks(paper).length){
   data.items=data.items.filter(x=>x!==paper);
   if(lastMove.group&&!data.items.some(x=>x.project===lastMove.group))data.items=data.items.filter(x=>x.id!==lastMove.group);
   save()
  }else recordPaper(true);
  lastMove=null;go('today')
 },
 returnTask(id){
  const t=find(id);if(!t||paper?.id!==t.noteId)return;
  closeSheet();unfileTask(t);t.date=today();lastMove=null;recordPaper(true);renderBook();toast(L('Returned to Today','به امروز برگشت'))
 }
};
document.addEventListener('input',e=>{if(e.target.name==='findNote')updateDestinations()});
document.addEventListener('change',e=>{
 if(e.target.name==='filterFolder')updateDestinations();
 if(e.target.name==='project'&&e.target.form?.id==='fileForm')$('#extraFolder').hidden=e.target.value!=='create'
});
