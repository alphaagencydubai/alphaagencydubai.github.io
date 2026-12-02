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
function rowList(){const term=search.trim().toLocaleLowerCase();const rows=d.items.map((it,n)=>({it,n})).filter(({it})=>(group==='All'||category(it)===group)&&(!term||(it.name+' '+it.detail).toLocaleLowerCase().includes(term)));return rows.length?rows.map(({it,n})=>entry(it,n)).join(''):'<div class="empty"><h3>No matches</h3><p>Try another search or clear the filters.</p><button class="lite" data-act="clear">Clear filters</button></div>'}
const system = d.system.toLowerCase();
let spread=0, sheetTab='browse', dockOpen=false, dragOrigin=null;
const smallLink=(to,txt)=>link(to,txt,'line-link','→');
const coverIndex=()=>Number(d.cover)||0;
const logo=(cls='')=>image(d.identity,d.name+' — '+d.identityType,'brand-art '+cls,true);
const buttons=()=>link('browse',browseCall,'go','→');
const workLink=()=>d.roles?smallLink('desk',d.roles[1]):smallLink('gallery','Photographs');
const head=(tag,label)=>'<header class="subhead"><h2>'+e(label)+'</h2>'+smallLink(tag,tag==='browse'?'View all':'Explore')+'</header>';
const frame=(idx,cls='',caption=false,priority=false)=>'<figure class="frame '+cls+'"><a href="#photo/'+idx+'" aria-label="View '+e(idx===coverIndex()?d.caption:d.name+' photograph '+(idx+1))+'">'+image(d.gallery[idx],idx===coverIndex()?d.caption:d.name+' photograph '+(idx+1),'',priority)+'</a>'+(caption?'<figcaption>'+e(idx===coverIndex()?d.caption:d.name+' · photograph '+(idx+1))+'</figcaption>':'')+'</figure>';
const second=()=>(coverIndex()+1)%d.gallery.length;
const groupLinks=(cls='')=>'<div class="group-links '+cls+'">'+groups.map((g,i)=>'<a href="#group/'+i+'">'+e(g)+'</a>').join('')+'</div>';
const quickList=(n=3)=>d.items.slice(0,n).map((it,i)=>entry(it,i)).join('');
const feature=(n=0)=>d.items[n];
function amount(it){return it.price?(it.from?'from ':'')+price(it.price,it.currency):''}
function entry(it,n){
 const title=e(it.name), detail=e(it.detail), cost=e(amount(it)), cod=String(n+1).padStart(2,'0');
 const art=it.image?image(it.image,it.name,'object-image'):'';
 const className='entry '+(art?'pictured':'typeset');
 const href='<a class="'+className+'" href="#item/'+n+'">',desc='<small>'+detail+'</small>',amt=cost?'<em>'+cost+'</em>':'';
 if(system==='editorial')return href+'<i>'+cod+'</i><div><h3>'+title+'</h3>'+desc+'</div><span class="leaders"></span><b>'+ (cost||'↗')+'</b></a>';
 if(system==='clay')return href+(art?'<div class="object-well">'+art+'</div>':'')+'<div><h3>'+title+'</h3>'+desc+'</div><span class="soft-plus">'+(cost||'↗')+'</span></a>';
 if(system==='papiyon')return href+art+'<div><i>'+e(category(it))+'</i><h3>'+title+'</h3>'+desc+amt+'</div><b>↗</b></a>';
 if(system==='basil')return href+art+'<span><h3>'+title+'</h3>'+desc+'</span><b>'+(cost||'↗')+'</b></a>';
 if(system==='tiffany')return href+art+'<div><i>'+e(category(it))+'</i><h3>'+title+'</h3>'+amt+'</div><span class="entry-arrow">↗</span></a>';
 if(system==='kairo')return href+art+'<div><h3>'+title+'</h3>'+desc+'</div><b>'+(cost||'→')+'</b></a>';
 if(system==='dock')return href+art+'<div><i>'+e(category(it))+'</i><h3>'+title+'</h3>'+desc+'</div><b>'+(cost||'↗')+'</b></a>';
 if(system==='island')return href+art+'<div><h3>'+title+'</h3>'+amt+desc+'</div><b>↗</b></a>';
 return href+art+'<div><h3>'+title+'</h3>'+desc+'</div><b>'+(cost||'→')+'</b></a>';
}
function editorial(){
 return '<article class="edition"><div class="edition-title">'+logo()+'<div><span>'+e(d.name)+'</span><p>'+e(d.context)+'</p></div></div><nav class="sections">'+smallLink('browse',catalog)+smallLink('gallery','Photographs')+smallLink('plan',bag)+'</nav><div class="lead-story"><div class="story-copy"><h1>'+e(d.headline)+'</h1><p>'+e(d.fact)+'</p>'+buttons()+'</div>'+frame(coverIndex(),'editorial-photo',true,true)+'</div><div class="edition-bottom">'+head('browse',catalog)+quickList(4)+'</div></article>';
}
function tiffany(){
 const ids=[coverIndex(),...d.gallery.map((_,i)=>i).filter(i=>i!==coverIndex())],n=ids[spread%ids.length];
 return '<article class="campaign"><div class="look">'+frame(n,'campaign-photo',false,true)+'<div class="look-copy"><span>'+e(d.name)+'</span><h1>'+e(d.headline)+'</h1>'+buttons()+'</div><div class="pager"><button data-act="spread" data-v="-1" aria-label="Previous look">←</button><span>'+String(spread+1).padStart(2,'0')+' / '+String(ids.length).padStart(2,'0')+'</span><button data-act="spread" data-v="1" aria-label="Next look">→</button></div></div><div class="collection-note"><p>'+e(d.fact)+'</p>'+smallLink('gallery','Open the lookbook')+'</div><section class="fashion-edit">'+head('browse',catalog)+'<div class="entry-grid">'+quickList(4)+'</div></section></article>';
}
function clay(){
 const cards=d.gallery.map((_,i)=>frame((coverIndex()+i)%d.gallery.length,'clay-object',false,i===0)).join('');
 return '<article class="clay-shelf"><div class="clay-greeting">'+logo()+'<div>'+e(d.name)+'</div></div><section class="clay-feature"><div class="clay-intro"><h1>'+e(d.headline)+'</h1><p>'+e(d.fact)+'</p>'+buttons()+'</div><div class="clay-reel" tabindex="0" aria-label="Scroll through the studio photographs">'+cards+'</div></section><section class="clay-drawer">'+head('browse',catalog)+groupLinks('soft-chips')+'<div class="clay-rows">'+quickList(3)+'</div></section></article>';
}
function dock(){
 const tiles=[[ 'browse',catalog ],['gallery','Gallery'],[d.roles?'desk':'plan',d.roles?d.roles[1]:bag]];
 return '<article class="dock-board"><div class="dock-poster"><div class="poster-type">'+logo()+'<h1>'+e(d.headline)+'</h1>'+buttons()+'</div>'+frame(coverIndex(),'pinned',false,true)+'</div><div class="dock-tiles">'+tiles.map(([to,txt],i)=>'<a class="tile tile-'+i+'" href="#'+to+'"><span>'+e(txt)+'</span><b>↗</b></a>').join('')+'</div><div class="dock-feature"><div><h2>'+e(feature().name)+'</h2><p>'+e(d.fact)+'</p>'+smallLink('item/0','Explore')+'</div>'+frame(second(),'small-poster')+'</div></article>';
}
function islandHome(){
 return '<article class="object-index"><div class="object-head"><h1>'+e(d.headline)+'</h1><div>'+e(d.name)+'</div></div><div class="object-stage">'+frame(coverIndex(),'object-plate',false,true)+'<div class="object-label"><p>'+e(d.caption)+'</p>'+buttons()+'</div></div><section class="index-collection">'+head('browse',catalog)+'<div class="entry-grid">'+quickList(4)+'</div><p class="maker-note">'+e(d.fact)+'</p></section></article>';
}
function papiyon(){
 const select=groups.length>1?groups.map((g,i)=>['group/'+i,g]):d.items.slice(0,4).map((it,i)=>['item/'+i,it.name]);
 return '<article class="beauty-shop"><div class="beauty-intro"><div class="beauty-letter">'+logo()+'<h1>'+e(d.headline)+'</h1>'+buttons()+'</div>'+frame(coverIndex(),'beauty-campaign',false,true)+'</div><nav class="beauty-highlights" aria-label="Shop the edit">'+select.slice(0,6).map(([to,t],i)=>'<a href="#'+to+'"><span>'+image(d.gallery[(coverIndex()+i)%d.gallery.length],d.name+' collection detail')+'</span>'+e(t)+'</a>').join('')+'</nav><section class="vitrine">'+head('browse',catalog)+'<div class="entry-grid">'+quickList(4)+'</div></section><div class="beauty-note">'+frame(second())+'<div><h2>'+e(d.name)+'</h2><p>'+e(d.fact)+'</p>'+smallLink('plan',bag)+'</div></div></article>';
}
function kairo(){
 return '<article class="cafe"><div class="cafe-film">'+frame(coverIndex(),'film-image',false,true)+'<div class="cafe-lockup">'+logo()+'<h1>'+e(d.headline)+'</h1><p>'+e(d.fact)+'</p>'+buttons()+'</div></div><nav class="cafe-categories" aria-label="Menu categories">'+groupLinks()+'</nav><section class="cafe-menu">'+head('browse',catalog)+'<div class="entry-grid">'+quickList(4)+'</div></section></article>';
}
function basil(){
 return '<article class="basil-counter"><div class="counter-hero"><div class="counter-board">'+logo()+'<h1>'+e(d.headline)+'</h1><p>'+e(d.fact)+'</p>'+buttons()+'</div><div class="counter-photos">'+frame(coverIndex(),'basil-lead',false,true)+frame(second(),'basil-inset')+'</div></div><div class="basil-ribbon">'+groupLinks()+'</div><section class="basil-specials">'+head('browse',catalog)+'<div class="entry-grid">'+quickList(4)+'</div></section></article>';
}
function sheetHome(){
 const stops=['peek','half','full']; const tabs=[['browse',catalog],['gallery','Gallery'],['plan',bag]];
 const inside=sheetTab==='gallery'?'<div class="sheet-photos">'+d.gallery.map((_,i)=>frame(i)).join('')+'</div>':sheetTab==='plan'?'<p>'+e(d.brief?.[0]||bag)+'</p>'+smallLink('plan',bag):'<div class="sheet-entries">'+quickList(d.items.length)+'</div>';
 return '<article class="scene" data-stop="'+sheet+'">'+frame(coverIndex(),'scene-image',false,true)+'<div class="scene-id">'+logo()+'<span>'+e(d.name)+'</span></div><section class="glass-drawer"><button class="grab" data-act="sheet" data-v="'+stops[(stops.indexOf(sheet)+1)%3]+'" aria-label="Change panel height"><span></span></button><div class="drawer-head"><h1>'+e(d.headline)+'</h1><div class="detent-controls">'+stops.map((s,i)=>'<button data-act="sheet" data-v="'+s+'" aria-label="'+['Show photograph','Half-height panel','Full-height panel'][i]+'" aria-pressed="'+(s===sheet)+'">'+['▁','▃','▆'][i]+'</button>').join('')+'</div></div><div class="sheet-body"><p>'+e(d.fact)+'</p><div class="glass-actions">'+buttons()+workLink()+'</div><div class="segmented">'+tabs.map(([v,t])=>'<button data-act="sheet-tab" data-v="'+v+'" aria-pressed="'+(sheetTab===v)+'">'+e(t)+'</button>').join('')+'</div>'+inside+'</div></section></article>';
}
const homes={editorial,tiffany,clay,dock,island:islandHome,papiyon,kairo,basil,sheet:sheetHome};
function home(){return homes[system]()+((d.roles&&system!=='sheet'&&system!=='dock')?'<div class="role-foot">'+smallLink('desk',d.roles[1])+'</div>':'')}
function browse(){
 const tools='<div class="browse-tools"><label class="search"><span aria-hidden="true">⌕</span><input id="search" type="search" value="'+e(search)+'" aria-label="Search '+e(catalog)+'" placeholder="Search '+e(catalog.toLowerCase())+'"></label>'+(groups.length>1?'<div class="filters">'+['All',...groups].map(g=>'<button data-act="filter" data-v="'+e(g)+'" aria-pressed="'+(group===g)+'">'+e(g)+'</button>').join('')+'</div>':'')+'</div>';
 const names={editorial:'contents',tiffany:'runway',clay:'cabinet',dock:'market-grid',island:'object-catalogue',papiyon:'beauty-counter',kairo:'menu-board',basil:'kitchen-board',sheet:'drawer-list'};
 return '<section class="collection-view '+names[system]+'">'+back()+'<header class="catalog-title">'+(system==='basil'||system==='clay'?logo():'')+'<h1>'+e(catalog)+'</h1><p>'+e(d.name)+'</p></header>'+tools+'<div id="results" class="entries" aria-live="polite">'+rowList()+'</div>'+smallLink('plan',bag)+'</section>';
}
const navigation=[['home','Home','⌂'],['browse',catalog,'≡'],['plan',bag,'◯'],['gallery','Gallery','▧']];
function navLinks(route,items=navigation){return items.map(([to,label,sym])=>'<a href="#'+to+'" '+(route===to?'aria-current="page"':'')+'><i aria-hidden="true">'+sym+'</i><span>'+e(label)+'</span>'+(to==='plan'&&count()?'<b data-count>'+count()+'</b>':'')+'</a>').join('')}
function chrome(route){
 const wrap=(cls,items=navigation)=>'<nav class="family-nav '+cls+'" aria-label="Quick navigation">'+navLinks(route,items)+'</nav>';
 if(system==='sheet'){mobile.innerHTML=route==='home'?'':wrap('sheet-mini');return}
 if(system==='editorial'){mobile.innerHTML=count()?'<div class="edition-tally">'+link('plan',bag+' · '+count(),'','→')+'</div>':'';return}
 if(system==='island'){mobile.innerHTML='<div class="object-island"><button data-act="island" aria-expanded="'+openIsland+'"><span>'+e(d.name)+'</span><b>'+(openIsland?'×':count()?'● '+count():'＋')+'</b></button>'+(openIsland?wrap('island-grid'):'')+'</div>';return}
 if(system==='dock'){mobile.innerHTML=(dockOpen?'<div class="dock-pop">'+smallLink('gallery','Gallery')+smallLink('plan',bag)+smallLink('credits','Preview notes')+'</div>':'')+'<nav class="family-nav navy-dock" aria-label="Quick navigation">'+navLinks(route,[navigation[0],navigation[1]])+'<a class="dock-bag" href="#plan" aria-label="'+e(bag)+'">'+(count()||'＋')+'</a>'+navLinks(route,[navigation[3]])+'<button data-act="dock-more" aria-expanded="'+dockOpen+'">•••</button></nav>';return}
 if(system==='tiffany'&&route==='item'){mobile.innerHTML='<div class="fashion-buy"><button data-act="add" data-id="'+Number(location.hash.split('/')[1])+'">'+e(addCall)+' <span>＋</span></button></div>';return}
 const navStyle={tiffany:'fashion-tabs',clay:'embossed-tray',kairo:'cafe-dock',papiyon:'beauty-tabs',basil:'counter-tabs'};
 const extra=system==='tiffany'||system==='papiyon'?[...navigation,['credits','About','ⓘ']]:navigation;
 mobile.innerHTML=wrap(navStyle[system],extra);
}
function gestures(){
 document.addEventListener('pointerdown',ev=>{if(ev.target.closest('.grab'))dragOrigin=ev.clientY});
 document.addEventListener('pointerup',ev=>{if(dragOrigin===null)return;const delta=ev.clientY-dragOrigin;dragOrigin=null;if(Math.abs(delta)>25){sheet=delta<0?'full':'peek';render(false)}});
 document.addEventListener('contextmenu',ev=>{if(system==='dock'&&ev.target.closest('.navy-dock')){ev.preventDefault();dockOpen=true;chrome(document.body.dataset.route)}});
}
gestures();

function item(n){const it=d.items[n];if(!it)return missing();const selected=state.rows.find(x=>x.id===n);
 return '<section class="section inner detail">'+back('browse',catalog)+'<div class="detail-grid"><div><div class="eyeline"><span class="rule"></span>'+e(category(it))+'</div>'+title(it.name)+'<p class="lede">'+e(it.detail)+'</p>'+(it.price?'<p class="price">'+(it.from?'From ':'')+price(it.price,it.currency)+'</p>':'')+'<button class="primary" data-act="add" data-id="'+n+'">'+e(selected&&d.mode!=='menu'?'View in '+bag.toLowerCase():addCall)+' <span aria-hidden="true">＋</span></button>'+link('plan',bag,'text-link','→')+'<p class="muted">'+e(d.context)+'</p>'+(it.source?'<a class="source" href="'+url(it.source)+'" target="_blank" rel="noopener noreferrer">View published product details ↗</a>':'')+'</div><figure class="detail-art">'+image(it.image||d.gallery[(n+1)%d.gallery.length],it.image?it.name:d.name+' · studio gallery','',true)+'<figcaption>'+e(it.image?it.name:'Studio gallery · '+d.name)+'</figcaption></figure></div></section>'}
function gallery(){return '<section class="section inner">'+back()+'<header class="page-head"><div class="eyeline"><span class="rule"></span>'+e(d.name)+'</div>'+title('Studio gallery')+'</header><div class="photo-grid">'+d.gallery.map((src,i)=>'<a href="#photo/'+i+'">'+image(src,d.galleryCaptions?.[i]||d.name+' studio photograph '+(i+1))+'<span>'+e(d.galleryCaptions?.[i]||('View photograph '+(i+1)))+' ↗</span></a>').join('')+'</div></section>'}
function photo(n){if(!d.gallery[n])return missing();return '<section class="section inner">'+back('gallery','Studio gallery')+'<figure class="viewer">'+image(d.gallery[n],d.galleryCaptions?.[n]||d.name+' studio photograph '+(n+1),'',true)+'<figcaption>'+e(d.galleryCaptions?.[n]||d.name)+' <span>'+(n+1)+' / '+d.gallery.length+'</span></figcaption></figure><div class="viewer-nav">'+link('photo/'+((n+d.gallery.length-1)%d.gallery.length),'Previous','secondary','←')+link('photo/'+((n+1)%d.gallery.length),'Next','secondary','→')+'</div></section>'}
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
function credits(){return '<section class="section inner narrow">'+back()+'<div class="page-head">'+title('Preview notes')+'<p>This independent Alpha Agency concept uses a selection of publicly documented work. All selections, dates and requests remain on this device.</p></div><h2>Sources and photographs</h2><p>'+e(d.name)+' · '+e(d.identityType)+'. <a class="source" href="'+url(d.identitySource)+'" target="_blank" rel="noopener noreferrer">Identity source ↗</a></p><p>'+e(d.credit)+'</p><a class="source" href="'+url(d.source)+'" target="_blank" rel="noopener noreferrer">Dubai Design Week · '+e(d.year)+' ↗</a>'+d.sources.filter((x,i,a)=>a.indexOf(x)===i).map(x=>'<a class="source" href="'+url(x)+'" target="_blank" rel="noopener noreferrer">'+e(new URL(x).hostname)+' ↗</a>').join('')+'<h2>Add to Home Screen</h2><p>On iPhone, open this preview in Safari, choose Share, then Add to Home Screen. The shortcut opens this brand’s own preview.</p></section>'}
function missing(){return '<section class="section inner">'+title('Page unavailable')+link('home','Return to '+d.name,'primary')+'</section>'}
function render(scroll=true){
 const hash=location.hash.slice(1)||'home';let [route,v]=hash.split('/');if(route==='group'){group=groups[Number(v)]||'All';search='';route='browse'}const n=/^\d+$/.test(v||'')?Number(v):-1;
 main.innerHTML=({home,browse,plan,gallery,credits,desk,compare,item:()=>item(n),photo:()=>photo(n),saved:()=>saved(v)})[route]?.()||missing();
 document.body.dataset.route=route;chrome(route);write();document.title=(main.querySelector('h1')?.textContent||d.name)+' · '+d.name;
 if(scroll){window.scrollTo(0,0);if(seenRoute&&seenRoute!==hash)main.focus({preventScroll:true})}seenRoute=hash;
}
function moveTo(to){if(location.hash==='#'+to)render(false);else location.hash=to}
document.addEventListener('click',ev=>{
 if(ev.target.closest('.skip')){ev.preventDefault();main.focus();return}
 const b=ev.target.closest('[data-act]');if(!b)return;const action=b.dataset.act,id=Number(b.dataset.id),v=b.dataset.v;
 if(action==='spread'){spread=(spread+Number(v)+d.gallery.length)%d.gallery.length;render(false);return}
 if(action==='dock-more'){dockOpen=!dockOpen;chrome(document.body.dataset.route);return}
 if(action==='sheet-tab'){sheetTab=v;sheet='full';render(false);return}
 if(action==='island'){openIsland=!openIsland;chrome(location.hash.slice(1).split('/')[0]||'home');return}
 if(action==='sheet'){sheet=v;render(false);return}
 if(action==='filter'||action==='clear'){group=action==='clear'?'All':v;if(action==='clear')search='';if(location.hash.startsWith('#group/')){moveTo('browse')}else render(false);return}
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
window.addEventListener('hashchange',()=>{openIsland=false;dockOpen=false;render()});render(false);if(d.system==='Kairo'){
 let previous=0;window.addEventListener('scroll',()=>{const y=window.scrollY||0;document.body.classList.toggle('scroll-away',y>180&&y>previous+4);previous=y},{passive:true});
}
if(!disk)notice('Browser storage is unavailable. Changes will last for this visit.');
})();
