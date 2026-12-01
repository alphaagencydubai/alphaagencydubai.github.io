(() => {
'use strict';
const d=JSON.parse(document.getElementById('studio-data').textContent), [catalog,bag,browseCall,addCall,saveCall]=d.copy;
const main=document.getElementById('main'), mobile=document.getElementById('mobile'), key='alpha.concept.2.'+d.slug;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=s=>e(s); let disk=true;
function load(){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
let state=load(); if(!Array.isArray(state.rows))state.rows=[];
state.rows=state.rows.filter(r=>Number.isInteger(r.id)&&d.items[r.id]&&Number.isInteger(r.qty)&&r.qty>0&&r.qty<=99);
if(!Array.isArray(state.saved))state.saved=[];if(typeof state.notes!=='string')state.notes='';
let group='All',search='',sheet='half',openIsland=false,seenRoute='';
const price=(v,c='AED')=>c+' '+Number(v).toLocaleString('en-GB',{maximumFractionDigits:2});
const count=()=>state.rows.reduce((n,x)=>n+x.qty,0);
const notice=msg=>{document.getElementById('announce').textContent=msg};
function write(){try{localStorage.setItem(key,JSON.stringify(state))}catch{disk=false}document.querySelectorAll('[data-count]').forEach(x=>x.textContent=count())}
const title=s=>'<h1>'+e(s)+'</h1>';
function image(src,alt,cls='',lead=false){
 return '<img class="'+cls+'" src="'+url(src)+'" alt="'+e(alt)+'" loading="'+(lead?'eager':'lazy')+'" decoding="async" referrerpolicy="no-referrer"'+(lead?' fetchpriority="high"':'')+'>';
}
const link=(href,label,klass='text-link',suffix='↗')=>'<a class="'+klass+'" href="#'+href+'">'+e(label)+(suffix?' <span aria-hidden="true">'+suffix+'</span>':'')+'</a>';
const back=(href='home',label=d.name)=>'<a class="back" href="#'+href+'"><span aria-hidden="true">←</span> '+e(label)+'</a>';
const motitle={menu:'Tasting tray',routine:'Your shelf',maker:'Project notes',studio:'Enquiry draft',platform:'Request brief',collection:'Your shortlist'};
const noteLabel=d.slug==='3sh3sh'?'Write your letter':d.slug==='boho-east'?'Describe your charm arrangement':d.mode==='menu'?'Tasting notes':d.mode==='routine'?'Notes for your routine':d.mode==='platform'?'Project details':'Personal notes';
const editNote=()=>'<label class="field">'+e(noteLabel)+'<textarea maxlength="650" data-field="notes" rows="3" placeholder="'+e(d.mode==='menu'?'What would you like to remember?':'Add something you want to remember…')+'">'+e(state.notes)+'</textarea></label>';
function category(it){if(it.group)return it.group;const n=it.name.toLowerCase();
 if(d.mode==='menu'){if(/coffee|americano|latte|smoothie|chocolate$|hibiscus|matcha|macchiato|frappe|lemonade/.test(n))return 'Drinks'; if(/cookie|croissant|croffle|ice cream|booza|barrad/.test(n))return 'Sweets & bakes';return 'Kitchen'}
 if(d.mode==='routine')return /perfume|fragrance|oud|scent|parfum/.test(n)?'Fragrance':'Care';
 if(d.mode==='studio'||d.mode==='platform'){if(/event|brief|session|workshop|fitting|gathering|wedding|portrait|collaboration|kiosk|printing|handbuilding|throwing|painting/.test(n))return 'Experiences';return 'Studio work'}
 if(/shirt|dress|garment|apparel|pants|jacket|clothing|socks|abaya|blazer|outerwear/.test(n))return 'Wear';
 if(/bracelet|earring|ring\b|necklace|chain|charm|watch|jewell|pearl/.test(n))return 'Accessories';
 if(/tea\b|honey|syrup|sauce|coffee|granola|kombucha|oil\b|dates|chocolate|olive|zaatar/.test(n))return 'Pantry';
 if(/book|paper|print|card|sticker|calendar|letter|journal|planner/.test(n))return 'Paper';
 if(/bag|tote|pouch|case|wallet|briefcase|strap|clutch|sling|backpack/.test(n))return 'Carry';
 if(/balm|sunscreen|cream|cleanser|patch|spf|mist|serum|shampoo|aftershave/.test(n))return 'Care';
 if(/vase|bowl|plate|mug|cup|candle|clay|ceramic|vessel|tableware|furniture|cushion|lamp/.test(n))return 'Home';
 return 'Studio selection';
}
const groups=[...new Set(d.items.map(category))];
const designs={
 'boho-east':{title:'Charm arrangement',line:'Chain sketch',pieces:['Round','Heart','Star'],signs:['●','♥','✦']},
 'pnch-studio':{title:'Ceramic bead arrangement',line:'Bead sketch',pieces:['Round','Oval','Flower'],signs:['●','⬮','✿']},
 'sassi-dxb':{title:'Jewellery arrangement',line:'Layer sketch',pieces:['Pearl','Crystal','Spacer'],signs:['●','◆','▪']},
 'bonbon-theory':{title:'Accessory arrangement',line:'Strap sketch',pieces:['Circle','Flower','Heart'],signs:['●','✿','♥']}
};
const design=designs[d.slug];
function sketchPanel(){
 if(!design)return '';
 const marks=Array.isArray(state.marks)?state.marks:[];
 return '<fieldset class="sketch"><legend>'+e(design.title)+'</legend><p>Sketch the order you would like to discuss. Shapes are design notes.</p><div class="sketch-line" aria-label="'+e(design.line)+'">'+(marks.length?marks.map((id,i)=>'<button type="button" data-act="drop-mark" data-id="'+i+'" aria-label="Remove '+e(design.pieces[id])+' at position '+(i+1)+'">'+design.signs[id]+'</button>').join(''):'<span>Choose a shape below</span>')+'</div><div class="sketch-tools">'+design.pieces.map((name,i)=>'<button type="button" data-act="append-mark" data-id="'+i+'"'+(marks.length>=10?' disabled':'')+'>'+design.signs[i]+' '+e(name)+'</button>').join('')+'</div></fieldset>';
}
function briefFields(){
 if(!d.brief)return '';
 const [a,ap,b,bp]=d.brief;
 return '<div class="field-grid bespoke-fields">'+[[a,ap,'briefA'],[b,bp,'briefB']].map(([label,hint,key])=>'<label class="field">'+e(label)+'<input type="text" maxlength="100" data-field="'+key+'" placeholder="'+e(hint)+'" value="'+e(state[key]||'')+'"></label>').join('')+'</div>';
}
function savedBrief(x){
 const pairs=d.brief?[[d.brief[0],x.briefA],[d.brief[2],x.briefB]]:[];
 if(design&&Array.isArray(x.marks)&&x.marks.length)pairs.push([design.line,x.marks.map(n=>design.pieces[n]).join(' / ')]);
 return '<dl class="brief-summary">'+pairs.filter(q=>q[1]).map(([label,v])=>'<div><dt>'+e(label)+'</dt><dd>'+e(v)+'</dd></div>').join('')+'</dl>';
}
function itemrow(it,n){return '<a class="item-row'+(it.image?' with-art':'')+'" href="#item/'+n+'"><span class="row-mark" aria-hidden="true">'+(it.image?image(it.image,'','row-photo'):'✧')+'</span><span><strong>'+e(it.name)+'</strong><small>'+e(it.detail)+'</small></span><span class="row-end">'+(it.price?(it.from?'from ':'')+price(it.price,it.currency):'')+' <b aria-hidden="true">↗</b></span></a>'}
function rowList(){const term=search.trim().toLocaleLowerCase();const rows=d.items.map((it,n)=>({it,n})).filter(({it})=>(group==='All'||category(it)===group)&&(!term||(it.name+' '+it.detail).toLocaleLowerCase().includes(term)));return rows.length?rows.map(({it,n})=>itemrow(it,n)).join(''):'<div class="empty"><h3>No matches</h3><p>Try another search or clear the filters.</p><button class="lite" data-act="clear">Clear filters</button></div>'}
function filmstrip(){return '<div class="filmstrip">'+d.gallery.slice(0,Math.min(d.gallery.length,4)).map((s,i)=>'<a href="#photo/'+i+'" aria-label="View '+e(d.name)+' studio photograph '+(i+1)+'">'+image(s,d.name+' studio, photograph '+(i+1))+'</a>').join('')+'</div>'}
function home(){
 const heroImg='<figure class="hero-photo">'+image(d.gallery[0],d.name+' studio photograph','',true)+'<a href="#gallery" class="photo-link">Studio gallery <span>↗</span></a></figure>';
 const copy='<div class="hero-copy"><div class="eyeline"><span class="dot"></span> '+e(d.mode==='menu'?d.context:d.name)+'</div><h1>'+e(d.headline)+'</h1><p>'+e(d.dek)+'</p>'+link('browse',browseCall,'primary')+'</div>';
 const detent=d.system==='Sheet'?'<div class="detents" aria-label="Gallery panel size">'+['peek','half','full'].map(s=>'<button data-act="sheet" data-v="'+s+'" aria-pressed="'+(s===sheet)+'">'+(s==='peek'?'Photo':s==='half'?'Overview':'Details')+'</button>').join('')+'</div>':'';
 const floor=d.mode==='platform'?'<a class="staff-entry" href="#desk">'+e(d.roles[1])+' <span>↗</span></a>':'';
 return '<section class="hero" data-detent="'+sheet+'">'+heroImg+copy+detent+'</section><section class="section first-edit"><div class="section-head"><div class="eyeline"><span class="rule"></span>'+e(d.context)+'</div><h2>'+e(catalog)+'</h2>'+link('browse','View all','text-link','→')+'</div><div class="item-list">'+d.items.slice(0,3).map(itemrow).join('')+'</div></section><section class="section gallery-block"><div class="section-head"><h2>Studio gallery</h2>'+link('gallery','Open gallery','text-link','→')+'</div>'+filmstrip()+'</section>'+floor;
}
function browse(){return '<section class="section inner">'+back()+'<header class="page-head"><div class="eyeline"><span class="rule"></span>'+e(d.context)+'</div>'+title(catalog)+'<p>'+e(d.dek)+'</p></header><div class="browse-tools"><label class="search"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search '+e(catalog)+'" placeholder="Search '+e(catalog.toLowerCase())+'…" id="search" value="'+e(search)+'"></label>'+(groups.length>1?'<div aria-label="Categories" class="filters">'+['All',...groups].map(g=>'<button data-act="filter" data-v="'+e(g)+'" aria-pressed="'+(g===group)+'">'+e(g)+'</button>').join('')+'</div>':'')+'</div><div id="results" class="item-list" aria-live="polite">'+rowList()+'</div>'+link('plan',bag,'secondary','→')+'</section>'}
function item(n){const it=d.items[n];if(!it)return missing();const selected=state.rows.find(x=>x.id===n);
 return '<section class="section inner detail">'+back('browse',catalog)+'<div class="detail-grid"><div><div class="eyeline"><span class="rule"></span>'+e(category(it))+'</div>'+title(it.name)+'<p class="lede">'+e(it.detail)+'</p>'+(it.price?'<p class="price">'+(it.from?'From ':'')+price(it.price,it.currency)+'</p>':'')+'<button class="primary" data-act="add" data-id="'+n+'">'+e(selected&&d.mode!=='menu'?'View in '+bag.toLowerCase():addCall)+' <span aria-hidden="true">＋</span></button>'+link('plan',bag,'text-link','→')+'<p class="muted">'+e(d.context)+'</p>'+(it.source?'<a class="source" href="'+url(it.source)+'" target="_blank" rel="noopener noreferrer">View published product details ↗</a>':'')+'</div><figure class="detail-art">'+image(it.image||d.gallery[(n+1)%d.gallery.length],it.image?it.name:d.name+' · studio gallery','',true)+'<figcaption>'+e(it.image?it.name:'Studio gallery · '+d.name)+'</figcaption></figure></div></section>'}
function gallery(){return '<section class="section inner">'+back()+'<header class="page-head"><div class="eyeline"><span class="rule"></span>'+e(d.name)+'</div>'+title('Studio gallery')+'</header><div class="photo-grid">'+d.gallery.map((src,i)=>'<a href="#photo/'+i+'">'+image(src,d.name+' studio photograph '+(i+1))+'<span>View photograph '+(i+1)+' ↗</span></a>').join('')+'</div></section>'}
function photo(n){if(!d.gallery[n])return missing();return '<section class="section inner">'+back('gallery','Studio gallery')+'<figure class="viewer">'+image(d.gallery[n],d.name+' studio photograph '+(n+1),'',true)+'<figcaption>'+e(d.name)+' <span>'+(n+1)+' / '+d.gallery.length+'</span></figcaption></figure><div class="viewer-nav">'+link('photo/'+((n+d.gallery.length-1)%d.gallery.length),'Previous','secondary','←')+link('photo/'+((n+1)%d.gallery.length),'Next','secondary','→')+'</div></section>'}
function chooseIntent(){if(!d.choices)return '';return '<fieldset class="intent"><legend>'+e(d.prompt)+'</legend><div>'+d.choices.map(x=>'<label><input type="radio" name="intent" data-field="intent" value="'+e(x)+'" '+(state.intent===x?'checked':'')+'><span>'+e(x)+'</span></label>').join('')+'</div></fieldset>'}
function letter(){return d.slug==='3sh3sh'?'<figure class="letter-card"><span>عش عش</span><p id="letter-proof">'+e(state.notes||'Your letter will appear here.')+'</p><figcaption>Heart Lettering Kit · letter draft</figcaption></figure>':''}
function compare(){if(d.mode==='menu'||d.mode==='platform')return missing();const picked=state.rows.slice(0,4);return '<section class="section inner">'+back('plan',bag)+'<div class="page-head">'+title('Compare selections')+'<p>See the first four selections together.</p></div><div class="compare-grid">'+picked.map(r=>{const it=d.items[r.id];return '<article><div class="eyeline">'+e(category(it))+'</div><h2>'+e(it.name)+'</h2><p>'+e(it.detail)+'</p>'+(it.price?'<strong>'+(it.from?'From ':'')+price(it.price,it.currency)+'</strong>':'')+link('item/'+r.id,'Open detail','text-link')+'</article>'}).join('')+'</div></section>'}
function extras(){
 const role=d.mode==='platform'?(d.roles||['Guest','Studio'])[0]:'';
 if(d.mode==='platform'||d.mode==='studio')return '<div class="field-grid"><label class="field">Preferred date <input type="date" data-field="day" value="'+e(state.day||'')+'"></label><label class="field">'+(role==='Vendor'||role==='Artist'?'Stand or project name':'Project or occasion')+'<input maxlength="90" data-field="occasion" value="'+e(state.occasion||'')+'" placeholder="Optional"></label></div>';
 if(d.mode==='maker')return '<label class="field">Make this for<select data-field="purpose">'+['Myself','A gift','A project'].map(x=>'<option'+(state.purpose===x?' selected':'')+'>'+x+'</option>').join('')+'</select></label>';
 return '';
}
function plan(){
 const rows=state.rows.map((r,index)=>{const it=d.items[r.id];const change=(action,arg,txt,aria,disabled=false)=>'<button class="tiny" data-act="'+action+'" data-id="'+arg+'" aria-label="'+e(aria)+'"'+(disabled?' disabled':'')+'>'+txt+'</button>';
 const controls=d.mode==='menu'?change('minus',r.id,'−','Decrease '+it.name)+'<span>'+r.qty+'</span>'+change('plus',r.id,'+','Increase '+it.name,r.qty>=99):d.mode==='routine'?change('up',index,'↑','Move earlier',index===0)+change('down',index,'↓','Move later',index===state.rows.length-1):'';
 return '<li class="chosen"><div><a href="#item/'+r.id+'">'+e(it.name)+'</a>'+(it.price?'<small>'+(it.from?'from ':'')+price(it.price*r.qty,it.currency)+'</small>':'')+'</div><div class="qty">'+controls+change('remove',r.id,'×','Remove '+it.name)+'</div></li>'}).join('');
 const total=state.rows.reduce((n,r)=>n+(d.items[r.id].price||0)*r.qty,0);const totalKnown=state.rows.every(r=>d.items[r.id].price&&!d.items[r.id].from);
 const hist=state.saved.length?'<section class="saved"><h2>Saved on this device</h2>'+state.saved.map(x=>'<a class="recent" href="#saved/'+e(x.ref)+'"><span>'+e(x.label||motitle[d.mode])+'</span><small>'+e(x.status)+' →</small></a>').join('')+'</section>':'';
 return '<section class="section inner narrow">'+back('browse',catalog)+'<div class="page-head">'+title(bag)+'</div>'+(rows?'<ul class="chosen-list">'+rows+'</ul>'+(state.rows.length>1&&!['menu','platform'].includes(d.mode)?link('compare','Compare selections','text-link','→'):'')+((d.mode==='menu'&&total>0)?'<div class="subtotal"><span>'+(!totalKnown?'Priced items subtotal':'Preview subtotal')+'</span><strong>'+price(total)+'</strong></div>':'')+chooseIntent()+sketchPanel()+extras()+briefFields()+editNote()+letter()+'<p class="muted">This preview saves to this device. Nothing is sent or booked.</p><button class="primary" data-act="save">'+e(saveCall)+' <span>→</span></button>':'<div class="empty"><h2>A place for your selections.</h2><p>Open '+e(catalog.toLowerCase())+' and choose a starting point.</p>'+link('browse',browseCall,'primary')+'</div>')+hist+(d.mode==='platform'?link('desk',d.roles[1],'secondary','→'):'')+'</section>';
}
function saved(ref){let x=state.saved.find(y=>y.ref===ref);if(!x)return missing();return '<section class="section inner narrow">'+back('plan',bag)+'<div class="receipt"><div class="stamp" aria-hidden="true">✓</div><div class="eyeline">'+e(x.status)+'</div>'+title(x.label)+'<p>'+e(d.mode==='platform'?'Both roles see this same demo request on this device.':'Your selection is stored in this browser on this device.')+'</p><dl class="receipt-list">'+x.rows.map(r=>'<div><dt>'+e(d.items[r.id].name)+'</dt><dd>'+(d.mode==='menu'?'× '+r.qty:'✓')+'</dd></div>').join('')+'</dl>'+savedBrief(x)+[x.intent,x.day,x.occasion,x.purpose,x.notes].filter(Boolean).map(n=>'<p class="saved-note">'+e(n)+'</p>').join('')+(d.mode==='platform'?link('desk','Open '+d.roles[1].toLowerCase(),'primary'):'')+'</div>'+link('browse','Back to '+catalog.toLowerCase(),'secondary','→')+'</section>'}
function desk(){if(d.mode!=='platform')return missing();return '<section class="section inner narrow">'+back('plan',d.roles[0]+' view')+'<header class="page-head"><div class="eyeline">Local demonstration</div>'+title(d.roles[1])+'<p>Review the requests created on this device. A status change is visible in the '+e(d.roles[0].toLowerCase())+' view.</p></header>'+(state.saved.length?state.saved.map(x=>'<article class="request"><div class="eyeline">'+e(x.status)+'</div><h2>'+e(x.label)+'</h2><p>'+e(x.rows.map(r=>d.items[r.id].name).join(' · '))+'</p>'+link('saved/'+x.ref,'View request','text-link')+(x.status==='Awaiting review'?'<button class="secondary" data-act="review" data-v="'+x.ref+'">Mark reviewed</button>':'')+'</article>').join(''):'<div class="empty"><h2>No requests yet.</h2><p>Start as '+e(d.roles[0].toLowerCase())+' and create a sample request.</p>'+link('browse','Start a request','primary')+'</div>')+'</section>'}
function credits(){return '<section class="section inner narrow">'+back()+'<div class="page-head">'+title('Preview notes')+'<p>This independent Alpha Agency concept uses a selection of publicly documented work. All selections, dates and requests remain on this device.</p></div><h2>Sources and photographs</h2><p>'+e(d.credit)+'</p><a class="source" href="'+url(d.source)+'" target="_blank" rel="noopener noreferrer">Dubai Design Week · '+e(d.year)+' ↗</a>'+d.sources.filter((x,i,a)=>a.indexOf(x)===i).map(x=>'<a class="source" href="'+url(x)+'" target="_blank" rel="noopener noreferrer">'+e(new URL(x).hostname)+' ↗</a>').join('')+'<h2>Add to Home Screen</h2><p>On iPhone, open this preview in Safari, choose Share, then Add to Home Screen. The shortcut opens this brand’s own preview.</p></section>'}
function missing(){return '<section class="section inner">'+title('Page unavailable')+link('home','Return to '+d.name,'primary')+'</section>'}
function chrome(route){
 const navs=[['home','Home'],['browse',catalog],['plan',bag],['gallery','Gallery']];const navhtml=navs.map(([dest,txt])=>'<a href="#'+dest+'" '+(route===dest?'aria-current="page"':'')+'>'+e(txt)+(dest==='plan'?' <span data-count>'+count()+'</span>':'')+'</a>').join('');
 mobile.innerHTML=d.system==='Island'?'<div class="island '+(openIsland?'expanded':'')+'"><button data-act="island" aria-expanded="'+openIsland+'">'+e(d.name)+' <b>'+(openIsland?'−':'+')+'</b></button>'+(openIsland?'<nav aria-label="Quick navigation">'+navhtml+'</nav>':'')+'</div>':'<nav class="mobile-nav" aria-label="Quick navigation">'+navhtml+'</nav>';
}
function render(scroll=true){
 const hash=location.hash.slice(1)||'home';const [route,v]=hash.split('/');const n=/^\d+$/.test(v||'')?Number(v):-1;
 main.innerHTML=({home,browse,plan,gallery,credits,desk,compare,item:()=>item(n),photo:()=>photo(n),saved:()=>saved(v)})[route]?.()||missing();
 document.body.dataset.route=route;chrome(route);write();document.title=(main.querySelector('h1')?.textContent||d.name)+' · '+d.name;
 if(scroll){window.scrollTo(0,0);if(seenRoute&&seenRoute!==hash)main.focus({preventScroll:true})}seenRoute=hash;
}
function moveTo(to){if(location.hash==='#'+to)render(false);else location.hash=to}
document.addEventListener('click',ev=>{
 if(ev.target.closest('.skip')){ev.preventDefault();main.focus();return}
 const b=ev.target.closest('[data-act]');if(!b)return;const action=b.dataset.act,id=Number(b.dataset.id),v=b.dataset.v;
 if(action==='island'){openIsland=!openIsland;chrome(location.hash.slice(1).split('/')[0]||'home');return}
 if(action==='sheet'){sheet=v;render(false);return}
 if(action==='filter'||action==='clear'){group=action==='clear'?'All':v;if(action==='clear')search='';render(false);return}
 if(design&&(action==='append-mark'||action==='drop-mark')){
  if(!Array.isArray(state.marks))state.marks=[];
  if(action==='append-mark'&&design.pieces[id]&&state.marks.length<10)state.marks.push(id);
  if(action==='drop-mark'&&Number.isInteger(id)&&id>=0&&id<state.marks.length)state.marks.splice(id,1);
  write();render(false);return
 }
 if(action==='review'){const req=state.saved.find(x=>x.ref===v);if(req){req.status='Reviewed';write();render(false);notice('Updated in both views')}return}
 if(action==='save'&&state.rows.length){const ref=typeof crypto.randomUUID==='function'?crypto.randomUUID():String(Date.now());const label=(state.occasion||motitle[d.mode]).trim()||motitle[d.mode];state.saved.unshift({ref,label,rows:state.rows.map(x=>({...x})),notes:state.notes,briefA:state.briefA||'',briefB:state.briefB||'',marks:Array.isArray(state.marks)?[...state.marks]:[],intent:state.intent||'',day:state.day||'',occasion:state.occasion||'',purpose:d.mode==='maker'?(state.purpose||'Myself'):'',status:d.mode==='platform'?'Awaiting review':'Saved'});state.rows=[];state.notes='';state.briefA='';state.briefB='';state.marks=[];state.intent='';state.day='';state.occasion='';write();moveTo('saved/'+ref);return}
 if(action==='up'||action==='down'){const other=id+(action==='up'?-1:1);if(other>=0&&other<state.rows.length)[state.rows[id],state.rows[other]]=[state.rows[other],state.rows[id]];write();render(false);return}
 const row=state.rows.find(x=>x.id===id);
 if(action==='add'&&d.items[id]){if(row&&d.mode!=='menu'){moveTo('plan');return}if(row)row.qty=Math.min(row.qty+1,99);else state.rows.push({id,qty:1});write();notice(d.items[id].name+' added');moveTo('plan');return}
 if(row&&['plus','minus','remove'].includes(action)){if(action==='plus')row.qty=Math.min(99,row.qty+1);else if(action==='minus')row.qty--;if(action==='remove'||row.qty<=0)state.rows=state.rows.filter(r=>r.id!==id);write();render(false)}
});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='search'){search=t.value;document.getElementById('results').innerHTML=rowList()}if(t.dataset.field==='notes'&&d.slug==='3sh3sh'){const proof=document.getElementById('letter-proof');if(proof)proof.textContent=t.value||'Your letter will appear here.'}if(t.dataset.field){state[t.dataset.field]=t.value;write()}});
document.addEventListener('change',ev=>{if(ev.target.dataset.field){state[ev.target.dataset.field]=ev.target.value;write()}});
document.addEventListener('error',ev=>{if(ev.target.tagName==='IMG'){ev.target.classList.add('failed');ev.target.parentElement.classList.add('no-photo')}},true);
window.addEventListener('hashchange',()=>{openIsland=false;render()});render(false);if(d.system==='Kairo'){
 let previous=0;window.addEventListener('scroll',()=>{const y=window.scrollY||0;document.body.classList.toggle('scroll-away',y>180&&y>previous+4);previous=y},{passive:true});
}
if(!disk)notice('Browser storage is unavailable. Changes will last for this visit.');
})();
