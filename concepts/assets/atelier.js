'use strict';
(() => {
 const d=window.brand;
 const by=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
 const money=(currency,price)=>{if(!currency||price==null||price==='')return '';try{return new Intl.NumberFormat('en',{style:'currency',currency,maximumFractionDigits:2}).format(Number(price))}catch{return ''}};
 const key='alpha.atelier.1.'+d.slug;
 let data={rows:[],drafts:[],current:null};
 try{Object.assign(data,JSON.parse(localStorage.getItem(key))||{})}catch{}
 function persist(){try{localStorage.setItem(key,JSON.stringify(data));return true}catch{return false}}
 const status=(id,t)=>{const a=by(id);if(a)a.textContent=t};
 function counts(){document.querySelectorAll('[data-board-count]').forEach(a=>{let n=data.rows.reduce((s,r)=>s+r.quantity,0)+data.drafts.length; if(!a.dataset.label)a.dataset.label=a.textContent; a.textContent=a.dataset.label+(n?' ('+n+')':'')})}
 counts();
 const page=document.body.dataset.page;
 if(page==='catalog'){
  const filter=()=>{const q=by('search').value.toLocaleLowerCase().trim(),group=by('group-filter').value;let n=0;document.querySelectorAll('.listing').forEach(el=>{el.hidden=!el.dataset.name.includes(q)||(group!==''&&!el.dataset.groups.split(',').includes(group));if(!el.hidden)n++});status('matches',n?n+(n===1?' item':' items'):'No matches. Try another name or collection.')};
  by('search').addEventListener('input',filter);by('group-filter').addEventListener('change',filter);filter()
 }
 if(page==='detail'){
  const id=Number(document.body.dataset.item),p=d.items[id],opts=[...document.querySelectorAll('.variant')];
  const values=()=>opts.map(v=>v.value), variant=()=>(p.variants||[]).find(v=>!opts.length||v.values.every((v,i)=>values()[i]===v));
  const refresh=()=>{const v=variant(),missing=opts.length&&!v;by('add').disabled=Boolean(missing);by('price').textContent=missing?'This combination is not listed.':money(p.currency,v?.price??p.price)};
  opts.forEach(el=>el.addEventListener('change',refresh));refresh();
  document.querySelectorAll('.thumb').forEach(el=>el.onclick=()=>document.querySelector('.main-image').src=el.dataset.photo);
  by('add').onclick=()=>{if(!by('quantity').reportValidity())return;const qty=Number(by('quantity').value);if(!Number.isInteger(qty)||qty<1||qty>99)return;const variations=values();let r=data.rows.find(r=>r.id===id&&JSON.stringify(r.options)===JSON.stringify(variations));if(!r)data.rows.push(r={id,options:variations,quantity:0});r.quantity=Math.min(999,qty+r.quantity);counts();status('status',persist()?p.name+' saved on this device.':'Added for this visit. Browser storage is unavailable.')};
 }
 const tool=d.tool, items=d.items;
 const descriptors={
 write:['Writing paper','Message','Sign the page'],week:['Weekly spread','Plan for the day','Day'],chain:['Strand layout','Add a piece','Thread another'],arrange:['Placement board','Choose an object','Place object'],wall:['Pinboard','Choose a work','Pin work'],loom:['Pattern swatch','Reference piece','Start a new swatch'],paint:['Colour study','Study reference','Mix colours'],light:['Lighting study','Light or object','Light study'],study:['Detail viewer','Study object','Study detail'],camera:['Viewfinder','Photograph or camera','Frame study'],compare:['Side by side','Left choice','Right choice'],scent:['Scent strips','Select a scent','Add strip'],flight:['Tasting order','Select a sample','Add sample'],tray:['Group order sheet','Choose from the menu','Add to the run'],table:['Table setting','Select for the table','Set on table'],routine:['Routine sequence','Select a step','Add step'],itinerary:['Running order','Choose a stop','Add to plan'],pack:['Packing list','Select an item','Pack item'],rail:['Selection rail','Choose a piece','Hang on rail']
 };
 const info=descriptors[tool], src=i=>items[i]?.photos?.[0]||'', photo=(i,cls='')=>src(i)?'<img class="'+cls+'" src="'+esc(src(i))+'" alt="'+esc(items[i].name)+'">':'';
 const session=()=>({rows:[],focus:d.firstPiece||0,pair:[0,Math.min(1,items.length-1)],decisions:[null,null],words:'',recipient:'',sign:'',days:Array(7).fill(''),day:0,cells:Array(64).fill(0),colours:[d.palette[2],d.palette[3],d.palette[1]],colour:0,patches:[0,1,2,1,0],level:50,tint:40,angle:0,photo:0,caption:'',guest:'',time:'09:00',active:0,checked:[],orientation:0});
 let w=Object.assign(session(),data.current||{});
 function sync(){data.current=w;return persist()}
 const val=(id)=>by(id)?.value||'';
 const select=(id,idx,label)=>'<label class="field">'+esc(label)+'<select id="'+id+'">'+items.map((p,i)=>'<option value="'+i+'"'+(i===idx?' selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label>';
 const control=(id,text,variant='minor')=>'<button type="button" class="'+variant+'" id="'+id+'">'+esc(text)+'</button>';
 const input=(id,label,value='',type='text')=>'<label class="field">'+esc(label)+'<input id="'+id+'" type="'+type+'" value="'+esc(value)+'" maxlength="160"></label>';
 const field=(id,label,value)=>'<label class="field">'+esc(label)+'<textarea id="'+id+'" maxlength="1000">'+esc(value)+'</textarea></label>';
 const range=(id,label,value,min=0,max=100,step=1)=>'<label class="knob">'+esc(label)+' <output id="'+id+'-out">'+value+'</output><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
 const prefs=()=>d.decisions.map((q,i)=>'<fieldset><legend>'+esc(q.label)+'</legend><div class="choices">'+q.options.map((o,j)=>'<button type="button" data-choice="'+i+'-'+j+'" aria-pressed="'+(w.decisions[i]===j)+'">'+esc(o)+'</button>').join('')+'</div></fieldset>').join('');
 const selectedText=()=>d.decisions.map((q,i)=>q.options[w.decisions[i]]).filter(Boolean);
 if(d.slug==='alwany-studio'){info[0]='Watercolour worktable';info[1]='Choose a supply';info[2]='Place on table'}
 const isRows=['chain','arrange','wall','scent','flight','tray','table','routine','itinerary','pack','rail'].includes(tool);
 const variantPick=()=>((items[w.focus]?.options)||[]).map((o,j)=>'<label class="field">'+esc(o.label)+'<select class="work-option" data-j="'+j+'">'+o.values.map(v=>'<option>'+esc(v)+'</option>').join('')+'</select></label>').join('');
 const optionRow=()=>'<div class="pickline">'+select('piece',w.focus,info[1])+control('insert',info[2])+'</div>';
 const dayNames=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 const photoSrc=()=>{const product=items[w.focus];return (product?.photos?.length?product.photos:d.gallery)[w.photo%(product?.photos?.length||d.gallery.length)]};
 function workSettings(){
  if(tool==='write')return input('recipient',d.brief?.[0]||'For',w.recipient)+field('words',d.slug==='anyo'?'Study notes':'Your message',w.words)+input('sign','Signature',w.sign);
  if(tool==='week')return '<div class="weekdays">'+dayNames.map((x,j)=>'<button class="weekday" type="button" data-day="'+j+'" aria-pressed="'+(w.day===j)+'">'+x+'</button>').join('')+'</div>'+field('day-entry',dayNames[w.day],w.days[w.day]);
  if(tool==='compare')return select('left',w.pair[0],info[1])+select('right',w.pair[1],info[2]);
  if(tool==='loom')return select('piece',w.focus,info[1])+control('invert','Reverse the pattern')+control('clear-swatch','Clear the swatch');
  if(tool==='paint')return select('piece',w.focus,info[1])+'<div class="pigments">'+w.colours.map((c,i)=>input('colour-'+i,'Colour '+(i+1),c,'color')).join('')+'</div>';
  if(['study','camera','light'].includes(tool))return select('piece',w.focus,info[1])+control('next-photo','Next photograph')+range('level',tool==='light'?'Brightness':'Magnification',w.level)+range('tint',tool==='light'?'Warmth':tool==='study'?'Horizontal detail':'Horizontal framing',w.tint)+(tool==='camera'?control('turn','Rotate frame'): '');
  return optionRow()+variantPick()+(tool==='tray'?input('guest','Name for the next item',w.guest):tool==='itinerary'?input('time','Start time for the next stop',w.time,'time'):'');
 }
 const pictureCard=(id)=>'<div>'+photo(id)+'<strong>'+esc(items[id]?.name)+'</strong>'+(items[id]?.detail?'<small>'+esc(items[id].detail)+'</small>':'')+'</div>';
 function stage(){
  if(tool==='write')return '<div class="page-preview"><small id="letter-to"></small><strong id="letter-body"></strong><i id="letter-sign"></i></div>';
  if(tool==='week')return '<div class="page-preview">'+dayNames.map((x,i)=>'<div class="savedrow"><b>'+x+'</b><span id="week-'+i+'">'+esc(w.days[i])+'</span></div>').join('')+'</div>';
  if(tool==='compare')return '<div class="twoup">'+w.pair.map(pictureCard).join('')+'</div>';
  if(tool==='loom')return '<div class="weavegrid" aria-label="Eight by eight pattern">'+w.cells.map((b,i)=>'<button type="button" class="'+(b?'filled':'')+'" data-cell="'+i+'" aria-label="Stitch '+(i+1)+'" aria-pressed="'+Boolean(b)+'"></button>').join('')+'</div>'+pictureCard(w.focus);
  if(tool==='paint')return '<div class="colorpad">'+w.patches.map((p,i)=>'<button type="button" data-patch="'+i+'" style="background:'+esc(w.colours[p])+'" aria-label="Change colour of '+(d.slug==='impressons'?'nail ':'swatch ')+(i+1)+'"></button>').join('')+'</div><p class="caption">Tap a '+(d.slug==='impressons'?'nail':'swatch')+' to cycle its colour.</p>'+pictureCard(w.focus);
  if(['light','study','camera'].includes(tool))return '<div class="photo-well"><img id="lens" src="'+esc(photoSrc())+'" alt="'+esc(src(w.focus)?items[w.focus].name:d.name+' studio photograph')+'">'+(tool==='light'?'<i class="light-glow" id="glow"></i>':'')+'</div><p class="caption">'+esc(items[w.focus]?.photos?.length?items[w.focus].name:'From the '+d.name+' studio gallery')+'</p>';
  if(tool==='arrange'||tool==='wall')return '<div class="boardcanvas" id="canvas">'+w.rows.map((r,j)=>'<button type="button" class="movable material '+(w.active===j?'active':'')+'" data-move="'+j+'" style="left:'+r.x+'%;top:'+r.y+'%;rotate:'+r.rotate+'deg" aria-label="'+esc(items[r.id].name)+'">'+(photo(r.id)||esc(items[r.id].name))+'</button>').join('')+'</div><p class="caption">Place a piece, then drag it or use the arrow controls.</p><div class="directionpad">'+['←','↑','↓','→','Rotate'].map((x,i)=>'<button type="button" data-shift="'+i+'" aria-label="'+['Move left','Move up','Move down','Move right','Rotate piece'][i]+'">'+x+'</button>').join('')+'</div>';
  if(tool==='chain')return '<div class="strandboard">'+w.rows.map(r=>'<span class="bead">'+photo(r.id)+esc(items[r.id].name)+'</span>').join('')+'</div>';
  if(tool==='table')return '<div class="plate">'+w.rows.map(r=>'<span>'+photo(r.id)+esc(items[r.id].name)+'</span>').join('')+'</div>';
  if(tool==='rail')return '<div class="rack">'+w.rows.map(r=>'<article>'+photo(r.id)+'<strong>'+esc(items[r.id].name)+'</strong></article>').join('')+'</div>';
  return '';
 }
 const noun={chain:'pieces',table:'places',tray:'servings',pack:'packed items',scent:'strips',flight:'samples',itinerary:'stops',routine:'steps',arrange:'objects',wall:'works',rail:'pieces'}[tool];
 const noteLabel=tool==='flight'?'Tasting note':tool==='scent'?'Dry-down impression':tool==='routine'?'Step note':'Note';
 const scaleLabel=tool==='flight'?'Your rating':'Intensity';
 function rowlist(){
  if(!isRows)return '';
  if(!w.rows.length)return '<p class="caption">Choose the first item from '+esc(d.nav.toLowerCase())+' to start.</p>';
  return '<ol class="work-list">'+w.rows.map((r,j)=>{
   const controls='<button type="button" data-up="'+j+'" aria-label="Move '+esc(items[r.id].name)+' earlier"'+(!j?' disabled':'')+'>↑</button><button type="button" data-remove="'+j+'" aria-label="Remove '+esc(items[r.id].name)+'">×</button>';
   const extra=tool==='tray'?'<small>'+esc(r.guest||'Guest')+' · '+r.qty+' serving'+(r.qty===1?'':'s')+'</small>':tool==='itinerary'?'<small>'+esc(r.time)+'</small>':'';
   const form=['scent','flight','routine'].includes(tool)?'<label class="field">'+noteLabel+'<input data-note="'+j+'" value="'+esc(r.note)+'" maxlength="160"></label>'+(['scent','flight'].includes(tool)?'<label class="field">'+scaleLabel+'<select data-rating="'+j+'">'+[1,2,3,4,5].map(n=>'<option'+(r.rating===n?' selected':'')+'>'+n+'</option>').join('')+'</select></label>':''):'';
   return '<li><span><b>'+esc(items[r.id].name)+'</b>'+(r.options?.length?'<small>'+esc(r.options.join(' · '))+'</small>':'')+extra+form+'</span>'+(tool==='tray'?'<button type="button" data-plus="'+j+'" aria-label="Add one serving">+</button>':'')+controls+'</li>'
  }).join('')+'</ol>';
 }
 function adjustments(){
  if(tool==='write'){status('letter-to',w.recipient?'For '+w.recipient:'');status('letter-body',w.words||'Your message');status('letter-sign',w.sign);return}
  const im=by('lens');if(!im)return;
  if(tool==='light'){im.style.filter='brightness('+(.55+w.level/100)+')';by('glow').style.background='rgba(255,154,58,'+(w.tint*.004)+')'}
  else{im.style.transform='scale('+(1+w.level/90)+') rotate('+w.angle+'deg)';im.style.transformOrigin=w.tint+'% 50%'}
 }
 function describe(){
  const parts=[...selectedText()];
  if(tool==='write')parts.push([w.recipient&&'For '+w.recipient,w.words,w.sign].filter(Boolean).join('\n'));
  else if(tool==='week')parts.push(...w.days.map((x,j)=>x&&dayNames[j]+' · '+x).filter(Boolean));
  else if(tool==='compare')parts.push(w.pair.map(i=>items[i].name).join(' / '));
  else if(tool==='loom')parts.push(items[w.focus].name,...Array.from({length:8},(_,r)=>w.cells.slice(r*8,r*8+8).map(x=>x?'■':'□').join(' ')));
  else if(tool==='paint')parts.push(items[w.focus].name,w.patches.map(i=>w.colours[i]).join(' · '));
  else if(['light','study','camera'].includes(tool))parts.push(items[w.focus].name,'Photograph '+(w.photo+1),tool==='light'?'Brightness '+w.level+' · Warmth '+w.tint:'Magnification '+(1+w.level/90).toFixed(1)+'× · Horizontal framing '+w.tint+'% · Rotation '+w.angle+'°');
  else parts.push(...w.rows.map((r,i)=>(i+1)+'. '+items[r.id].name+(r.options?.length?' · '+r.options.join(' / '):'')+(tool==='tray'?' × '+r.qty+(r.guest?' · '+r.guest:''):'')+(tool==='itinerary'?' · '+r.time:'')+(tool==='scent'||tool==='flight'?' · '+scaleLabel+' '+r.rating+'/5':'')+(r.note?' · '+r.note:'')+(['arrange','wall'].includes(tool)?' · '+Math.round(r.x)+'%, '+Math.round(r.y)+'%, '+r.rotate+'°':'')));
  if(w.caption)parts.push(w.caption);return parts.filter(Boolean).join('\n')
 }
 const freshID=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
 function draw(){
  by('instrument').innerHTML='<div class="work-grid"><div class="stage"><h2>'+esc(info[0])+'</h2>'+stage()+rowlist()+'</div><div class="controls">'+workSettings()+prefs()+field('caption','Personal notes',w.caption)+control('keep','Save '+d.resultLabel,'button')+'<p class="private-note">Saved on this device. '+(d.mode==='menu'?'This demo does not place an order.':d.mode==='platform'?'This demo does not send a booking.':'')+'</p><p id="work-status" role="status"></p><a href="saved.html">View saved work</a><a id="review-work" hidden>Review this draft</a></div></div>';
  adjustments();
  const reviewWork=()=>{if(w.id){by("review-work").hidden=false;by("review-work").href="review.html?draft="+encodeURIComponent(w.id)}};reviewWork();
  const bind=(id,evt,fn)=>{const el=by(id);if(el)el.addEventListener(evt,fn)};
  const rerender=()=>{sync();draw()};
  ['words','recipient','sign','caption','guest','time'].forEach(id=>bind(id,'input',()=>{w[id]=val(id);sync();adjustments()}));
  bind('day-entry','input',()=>{w.days[w.day]=val('day-entry');sync();status('week-'+w.day,w.days[w.day])});
  document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{w.day=Number(b.dataset.day);rerender()});
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.choice.split('-').map(Number);w.decisions[i]=j;sync();b.closest('fieldset').querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===j)))});
  bind('piece','change',()=>{w.focus=Number(val('piece'));w.photo=0;rerender()});
  ['left','right'].forEach((id,j)=>bind(id,'change',()=>{w.pair[j]=Number(val(id));rerender()}));
  bind('insert','click',()=>{const id=Number(val('piece')),options=[...document.querySelectorAll('.work-option')].map(e=>e.value);const p=items[id];if(options.length&&p.variants?.length&&!p.variants.some(v=>JSON.stringify(v.values)===JSON.stringify(options))){status('work-status','Choose a listed combination first.');return}w.rows.push({id,options,x:25+(w.rows.length*17)%55,y:30+(w.rows.length*13)%45,rotate:0,qty:1,rating:3,note:'',guest:w.guest,time:w.time});w.active=w.rows.length-1;rerender()});
  for(const [attr,operation] of [['up',j=>{if(j>0)[w.rows[j-1],w.rows[j]]=[w.rows[j],w.rows[j-1]]}],['remove',j=>{w.rows.splice(j,1);w.active=Math.max(0,Math.min(w.active,w.rows.length-1))}],['plus',j=>{w.rows[j].qty=Math.min(w.rows[j].qty+1,99)}]])document.querySelectorAll('[data-'+attr+']').forEach(b=>b.onclick=()=>{operation(Number(b.dataset[attr]));rerender()});
  for(const [attr,ev] of [['note','input'],['rating','change']])document.querySelectorAll('[data-'+attr+']').forEach(el=>el.addEventListener(ev,()=>{w.rows[Number(el.dataset[attr])][attr]=attr==='rating'?Number(el.value):el.value;sync()}));
  document.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.cell);w.cells[i]=1-w.cells[i];b.classList.toggle('filled',Boolean(w.cells[i]));b.setAttribute('aria-pressed',String(Boolean(w.cells[i])));sync()});
  bind('invert','click',()=>{w.cells=w.cells.map(v=>1-v);rerender()});bind('clear-swatch','click',()=>{w.cells.fill(0);rerender()});
  document.querySelectorAll('[data-patch]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.patch);w.patches[i]=(w.patches[i]+1)%3;rerender()});
  w.colours.forEach((v,i)=>bind('colour-'+i,'input',()=>{w.colours[i]=val('colour-'+i);document.querySelectorAll('[data-patch]').forEach((p,j)=>p.style.background=w.colours[w.patches[j]]);sync()}));
  ['level','tint'].forEach(id=>bind(id,'input',()=>{w[id]=Number(val(id));status(id+'-out',w[id]);adjustments();sync()}));
  bind('next-photo','click',()=>{w.photo=(w.photo+1)%(items[w.focus]?.photos?.length||d.gallery.length);rerender()});bind('turn','click',()=>{w.angle=(w.angle+90)%360;rerender()});
  document.querySelectorAll('[data-move]').forEach(b=>{
   const index=Number(b.dataset.move);b.onpointerdown=ev=>{ev.preventDefault();w.active=index;document.querySelectorAll('.movable').forEach(x=>x.classList.toggle('active',x===b));b.setPointerCapture(ev.pointerId)};
   b.onpointermove=ev=>{if(!b.hasPointerCapture(ev.pointerId))return;const rect=by('canvas').getBoundingClientRect(),r=w.rows[index];r.x=clamp(100*(ev.clientX-rect.left)/rect.width);r.y=clamp(100*(ev.clientY-rect.top)/rect.height);b.style.left=r.x+'%';b.style.top=r.y+'%'};
   b.onpointerup=ev=>{b.releasePointerCapture(ev.pointerId);sync()};b.onclick=()=>{w.active=index;sync()};
  });
  document.querySelectorAll('[data-shift]').forEach(b=>b.onclick=()=>{const r=w.rows[w.active];if(!r)return;const k=Number(b.dataset.shift);r.x=clamp(r.x+[-5,0,0,5,0][k]);r.y=clamp(r.y+[0,-5,5,0,0][k]);if(k===4)r.rotate=(r.rotate+15)%360;rerender()});
  bind('keep','click',()=>{if(isRows&&!w.rows.length){status('work-status','Add an item before saving.');return}if(tool==='write'&&!w.words.trim()){status('work-status','Write a message before saving.');return}if(tool==='week'&&!w.days.some(x=>x.trim())){status('work-status','Add a plan to at least one day.');return}if(!w.id)w.id=freshID();const draft={id:w.id,label:d.resultLabel,text:describe(),snapshot:JSON.parse(JSON.stringify(w))};const pos=data.drafts.findIndex(x=>x.id===w.id);if(pos===-1)data.drafts.push(draft);else data.drafts[pos]=draft;const ok=sync();reviewWork();counts();status('work-status',ok?'Saved on this device. You can reopen this work.':'Saved for this visit. Browser storage is unavailable.')});
 }
 function clamp(x){return Math.max(10,Math.min(90,x))}
 if(page==='work')draw();
 function saved(){
  const area=by('saved');let rows=data.rows.map((r,j)=>'<div class="savedrow"><div><a href="'+esc(items[r.id].url)+'">'+esc(items[r.id].name)+'</a><small>'+esc(r.options.join(' · '))+'</small></div><span>× '+r.quantity+'</span><button data-delta="-1" data-i="'+j+'" aria-label="Reduce quantity">−</button><button data-delta="1" data-i="'+j+'" aria-label="Increase quantity">+</button></div>').join('');
  let drafts=data.drafts.map((r,j)=>'<article class="journal-box"><h2>'+esc(r.label)+'</h2><p class="note-copy">'+esc(r.text)+'</p><div class="actions"><button class="minor" data-edit="'+j+'">Reopen</button><a class="button" href="review.html?draft='+encodeURIComponent(r.id)+'">Review this draft</a><button class="minor" data-export="'+j+'">Download notes</button><button class="minor" data-drop="'+j+'">Remove</button></div></article>').join('');
  const original=d.mode==='platform'?'<div class="journal-box"><h2>'+esc(d.roles.join(' / '))+'</h2><div class="actions"><a class="button" href="review.html">'+esc(d.roles[0])+'</a><a class="minor" href="desk.html">'+esc(d.roles[1])+'</a></div></div>':'';
  area.innerHTML='<div class="journal-box"><h2>'+esc(d.nav)+'</h2>'+(rows||'<p>Your selection is empty.</p>')+'<div class="actions"><a href="'+esc(d.catalog)+'">'+esc(d.nav)+'</a>'+(rows?control('export-items',d.mode==='menu'?'Download order draft':'Download selection'):'')+'</div>'+localActions()+'</div>'+drafts+'<div class="actions">'+control('new',d.title,'button')+'</div>'+original+'<p class="private-note">Private to this browser and device.</p>';
  area.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{const j=Number(b.dataset.i);data.rows[j].quantity=Math.min(999,data.rows[j].quantity+Number(b.dataset.delta));if(data.rows[j].quantity<=0)data.rows.splice(j,1);persist();counts();saved()});
  area.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{data.current=data.drafts[Number(b.dataset.edit)].snapshot;persist();location.assign(d.work)});
  area.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{const removed=data.drafts.splice(Number(b.dataset.drop),1)[0];if(data.current?.id===removed.id)data.current=null;persist();counts();saved()});
  area.querySelectorAll('[data-export]').forEach(b=>b.onclick=()=>{const r=data.drafts[Number(b.dataset.export)];download(r.label+'\n\n'+r.text)});
  if(by('export-items'))by('export-items').onclick=()=>download(data.rows.map(r=>r.quantity+' × '+items[r.id].name+(r.options.length?' · '+r.options.join(', '):'')).join('\n'));
  by('new').onclick=()=>{if(data.current&&!data.current.id){location.assign(d.work);return}data.current=null;persist();location.assign(d.work)};
 }
 function download(text){const u=URL.createObjectURL(new Blob([d.name+'\n'+text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=d.slug+'-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1500)}
 const mode=d.mode;
 const reviewTitle=mode==='menu'?'Review order draft':mode==='platform'?'Prepare '+d.roles[0].toLowerCase()+' brief':'Review selection';
 const totalMarkup=rows=>{
  let priced=0;const totals=new Map();
  for(const r of rows){const p=items[r.id],v=(p.variants||[]).find(x=>!r.options.length||JSON.stringify(x.values)===JSON.stringify(r.options)),number=v?.price??p.price;
   if(p.currency&&number!=null&&Number.isFinite(Number(number))){totals.set(p.currency,(totals.get(p.currency)||0)+Number(number)*r.quantity);priced++}}
  if(!priced)return '';return '<p class="subtotal">'+(priced===rows.length?'Selection subtotal':'Subtotal for priced items')+' <b>'+[...totals].map(([c,v])=>esc(money(c,v))).join(' + ')+'</b></p>'
 };
 const rowsMarkup=rows=>rows.map(r=>'<div class="savedrow"><div><b>'+esc(items[r.id].name)+'</b><small>'+esc(r.options.join(' · '))+'</small></div><b>× '+r.quantity+'</b></div>').join('')+totalMarkup(rows);
 const recordList=()=>data.records||[];
 const formatDate=t=>new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(new Date(t));
 const localActions=()=>'<div class="actions"><a class="button" href="review.html">'+esc(reviewTitle)+'</a><a href="history.html">Saved records</a>'+(mode==='platform'?'<a href="desk.html">'+esc(d.roles[1])+'</a>':'')+'</div>';
 if(page==='review'){
  const zone=by('review'),choices=d.choices||[],requested=new URLSearchParams(location.search).get('draft');
  const draft=requested?data.drafts.find(x=>x.id===requested):(!data.rows.length?data.drafts.at(-1):null);
  const mark=draft?.snapshot;
  let chosen=mark?.rows?.map(r=>({id:r.id,options:r.options||[],quantity:r.qty||1}))||[];
  if(mark&&!chosen.length){const indices=tool==='compare'?mark.pair:(['camera','light','study','paint','loom'].includes(tool)?[mark.focus]:[]);chosen=indices.map(id=>({id,options:[],quantity:1}))}
  const selected=draft?chosen:data.rows;
  const attached=draft?'<article class="journal-box"><h2>'+esc(draft.label)+'</h2><p class="note-copy">'+esc(draft.text)+'</p></article>':'';
  zone.innerHTML=attached+'<div class="journal-box">'+(selected.length?rowsMarkup(selected):'<p>Your selection is empty.</p>')+'<div class="actions"><a href="'+esc(d.catalog)+'">Choose from '+esc(d.nav)+'</a></div></div>'+
  '<form class="controls" id="checkout"><h2>'+esc(mode==='platform'?d.roles[0]:mode==='menu'?'Group details':'Selection details')+'</h2>'+input('request-name',d.brief?.[0]||'Name this selection')+input('request-info',d.brief?.[2]||'Occasion or notes')+
  (choices.length?'<label>'+esc(d.prompt||'Preference')+'<select id="request-pref"><option value="">Choose if relevant</option>'+choices.map(s=>'<option>'+esc(s)+'</option>').join('')+'</select></label>':'')+
  (mode==='platform'?input('request-date','Preferred date','','date'):mode==='menu'?input('request-time','Time reminder','','time'):'')+field('request-notes','Additional notes','')+
  '<p class="private-note">This demo keeps a private copy on this device. Orders, bookings and payments are simulated.</p><button class="button" type="submit">'+esc(mode==='platform'?'Create local request':mode==='menu'?'Save order draft':'Save selection record')+'</button><p id="checkout-status" role="status"></p></form>';
  by('checkout').onsubmit=evt=>{evt.preventDefault();if(!selected.length&&!draft&&mode!=='platform'){status('checkout-status','Choose at least one item first.');return}if(!selected.length&&!draft&&!val('request-name').trim()&&!val('request-notes').trim()){status('checkout-status','Add a brief or an item to create a request.');return}
   const r={ref:freshID().slice(0,8).toUpperCase(),date:Date.now(),state:mode==='platform'?'Awaiting review':'Saved privately',rows:JSON.parse(JSON.stringify(selected)),name:val('request-name'),info:val('request-info'),pref:val('request-pref'),day:val('request-date')||val('request-time'),notes:val('request-notes'),draft:draft?{label:draft.label,text:draft.text}:null};data.records=[r,...recordList()];if(!draft)data.rows=[];if(persist())location.assign('history.html#'+r.ref);else status('checkout-status','This browser could not save the record. Check browser storage and try again.')};
 }
 function renderRecords(desk=false){
  const area=by(desk?'requests':'records');const list=recordList();
  area.innerHTML='<div class="actions"><a href="review.html">'+esc(reviewTitle)+'</a>'+(!desk&&mode==='platform'?'<a href="desk.html">'+esc(d.roles[1])+'</a>':'')+(desk?'<a href="history.html">Customer view</a>':'')+'</div>'+(!list.length?'<div class="journal-box"><p>No saved records yet.</p></div>':'')+
  list.map((r,j)=>'<article class="journal-box" id="'+esc(r.ref)+'"><small>'+esc(formatDate(r.date))+' · '+esc(r.ref)+'</small><h2>'+esc(r.name||d.name)+'</h2><p><strong>'+esc(r.state)+'</strong></p><p class="note-copy">'+esc([r.info,r.pref,r.day,r.notes].filter(Boolean).join('\n'))+'</p>'+(r.draft?'<h3>'+esc(r.draft.label)+'</h3><p class="note-copy">'+esc(r.draft.text)+'</p>':'')+rowsMarkup(r.rows)+
   (desk?'<div class="actions">'+['In review','Ready','Closed'].filter(x=>x!==r.state).map(s=>'<button class="minor" data-record="'+j+'" data-state="'+s+'">'+s+'</button>').join('')+'</div>':'')+'</article>').join('');
  area.querySelectorAll('[data-state]').forEach(b=>b.onclick=()=>{list[Number(b.dataset.record)].state=b.dataset.state;persist();renderRecords(true)});
 }
 if(page==='history'||page==='desk')renderRecords(page==='desk');

 if(page==='saved')saved();
})();
