'use strict';
const $=s=>document.querySelector(s);
const bar=$('#bar'),dock=$('#dock'),stage=$('#stage'),foot=$('#foot'),sheet=$('#sheet');
const symbols={
 pastry:'<path d="M8 5q4-2 8 0l-2 9a5 5 0 0 1-4 0ZM8 6q-4 1-5 5l6 4m7-9q4 1 5 5l-6 4M3 11q-3 6 1 9l4-6m13-3q3 6-1 9l-4-6"/>',
 home:'<path d="M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2Z"/>',
 menu:'<path d="M3 6h14v8a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1.7a3.3 3.3 0 0 1 0 6.6H17M6 2v1m4-1v1m4-1v1"/>',
 saved:'<path d="M20.5 5.7a5.6 5.6 0 0 0-8.5.7 5.6 5.6 0 0 0-8.5-.7c-5.3 5.6 2.4 11.6 8.5 15 6.1-3.4 13.8-9.4 8.5-15Z"/>',
 visit:'<path d="M20 10c0 5-6 10-8 12-2-2-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 bag:'<path d="M5 7h14l1.3 12c.1 1.4-.7 2-2 2H5.7c-1.3 0-2.1-.6-2-2L5 7Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
 globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.3" ry="9.4"/><path d="M3 12h18"/>',
 spark:'<path d="M10 4c1.2 6.7 2.3 7.8 9 9-6.7 1.2-7.8 2.3-9 9-1.2-6.7-2.3-7.8-9-9 6.7-1.2 7.8-2.3 9-9Z"/><path d="M19 1v6m-3-3h6"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
 arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',out:'<path d="M5 19 19 5M6 5h13v13"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 ok:'<path d="m4 13 5 5L20 6"/>',down:'<path d="m5 9 7 7 7-7"/>',
 share:'<path d="M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.8" r=".55" fill="currentColor"/>',
 edit:'<path d="M4 20l5-1L21 7l-4-4L5 15l-1 5Zm10-14 4 4"/>'
};
function ic(k){return '<svg class="icon '+k+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[k]+'</svg>'}
const logo='<img class="logo" src="img/blur.png" alt="Blur">';
const social='https://www.instagram.com/blurstation.ir/';
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('کافه بلار، رودکی، ولیعصر، تبریز');
const external='target="_blank" rel="noopener noreferrer"';
const key='blur.station.v1';
let data={lang:'en',saved:[],bag:[],usual:[],take:true};
try{Object.assign(data,JSON.parse(localStorage.getItem(key))||{})}catch{}
for (const k of ['bag','usual']) data[k]=(Array.isArray(data[k])?data[k]:[]).filter(r=>r&&items.has(r.id)&&Number.isInteger(r.q)&&r.q>0&&r.q<=99&&Number.isInteger(r.v)&&r.v>=0&&r.v<Math.max(1,items.get(r.id).variants.length));
data.saved=Array.isArray(data.saved)?data.saved.filter(id=>items.has(id)):[];
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{notice(t('Storage unavailable. Changes last for this visit.','ذخیره‌سازی در دسترس نیست.'))}}
const fa=()=>data.lang==='fa', t=(en,ir)=>fa()?ir:en, number=n=>n.toLocaleString(fa()?'fa-IR':'en-US'), label=p=>t(p.name,p.local);
const price=x=>'<bdi class="amount">'+number(x*1000)+' '+t('T','تومان')+'</bdi>';
const unit=r=>items.get(r.id).variants[r.v]?.[2]||items.get(r.id).price;
const total=rows=>rows.reduce((n,r)=>n+unit(r)*r.q,0);
const amount=()=>data.bag.reduce((n,r)=>n+r.q,0);
function alternate(r){const p=items.get(r.id),v=p.variants[r.v];return t(p.local,p.name)+(v?' · '+t(v[1],v[0]):'')}
const entry=(r)=>{let p=items.get(r.id),v=p.variants[r.v];return label(p)+(v?' · '+t(v[0],v[1]):'')};
const action=(a,txt,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+a+'" '+attrs+'>'+txt+'</button>';
const iconBtn=(a,k,title,cls='')=>action(a,ic(k),'circle '+cls,'aria-label="'+title+'"');
const link=(a,txt,cls='')=>'<a href="#/'+a+'" class="'+cls+'">'+txt+'</a>';
const heart=id=>action('heart:'+id,ic('saved'),'circle heart','aria-label="'+t('Save ','ذخیره ')+label(items.get(id))+'" aria-pressed="'+data.saved.includes(id)+'"');
const photo=id=>'<img alt="" loading="lazy" src="img/'+id+'.webp">';
let timer;
function notice(message){
 const box=$('#toast');box.textContent=message;box.classList.add('on');
 clearTimeout(timer);timer=setTimeout(()=>box.classList.remove('on'),2200)
}
let section='',category='',slide=0,search='',focusBefore,draft,step=0,drinkType=0,taste=0,installEvent=null;
const navs=[['home','Home','خانه'],['menu','Menu','منو'],['saved','Saved','ذخیره‌ها'],['visit','Visit','نشانی']];
// The compact bar remains available on every screen. An overlay holds less frequent actions.
Object.assign(symbols,{
 grid:'<rect x="3.5" y="3.5" rx="1.8" width="6.3" height="6.3"/><rect x="14.2" y="3.5" rx="1.8" width="6.3" height="6.3"/><rect x="3.5" y="14.2" rx="1.8" width="6.3" height="6.3"/><rect x="14.2" y="14.2" rx="1.8" width="6.3" height="6.3"/>',
 orders:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-3.5-2-3.5 2-3.5-2L5 21V4a1 1 0 0 1 1-1ZM9 8h6m-6 4h4"/>',
 pickup:'<path d="M5 6h14l-2 15H7L5 6Zm-1 0h16M6 6l1-3h10l1 3M6 11h12M7 16h10"/>'
});
navs.push(['orders','Orders','سفارش‌ها']);
let lastY=0,travel=0;
const navIsOpen=()=>dock.classList.contains('unfolded');
function setNav(open,focus=false){
 const menu=$('#places'),primary=$('#routeKey');
 if(!menu||!primary)return;
 if(open)dock.classList.remove('fold');
 dock.classList.toggle('unfolded',open);
 primary.setAttribute('aria-expanded',String(open));
 document.body.classList.toggle('choosing',open);
 menu.inert=!open;
 $('#compact').inert=open;
 for(const node of [stage,foot,bar])node.inert=open;
 if(open)menu.querySelector('a[aria-current="page"],a')?.focus({preventScroll:true});
 else if(focus)primary.focus({preventScroll:true});
}
function activeTicket(){
 return data.orders.filter(o=>!o.cancelled&&!o.done&&o.when+3600000>Date.now()).sort((a,b)=>a.when-b.when)[0];
}
function liveLabel(o){
 const mins=Math.ceil((o.when-Date.now())/60000);
 if(mins>180)return whenText(o.when);
 return (mins>0?t(number(mins)+' min left',number(mins)+' دقیقه مانده'):t('Pickup time','زمان دریافت'))+' · '+clock(o.when);
}
function header(){
 if(navIsOpen())setNav(false);
 const a=amount(),live=activeTicket(),page=navs.find(k=>k[0]===section)||navs[0];
 const posted=live&&!a;
 const checkout=a?t('View order','مشاهده سبد'):t('Order ahead','سفارش آنلاین');
 bar.innerHTML=link('home',logo,'brand')+'<div class="tools">'+action('lang',ic('globe')+'<span>'+t('فا','EN')+'</span>','glass language','aria-label="'+t('فارسی','English')+'"')+action('ahead',ic(a?'bag':'pickup')+checkout,'ahead')+'</div>';
 dock.lang=data.lang;
 dock.setAttribute('aria-label',t('Navigation','بخش‌ها'));
 const name=t(page[1],page[2]);
 const choices=navs.map(([id,en,ir])=>'<a href="#/'+id+'" aria-current="'+(id===section?'page':'false')+'">'+ic(id)+'<span>'+t(en,ir)+'</span></a>').join('');
 const brief=posted?'<span class="navcopy active"><strong>'+t('Pickup','تحویل')+' #'+live.code+'</strong><small data-left>'+liveLabel(live)+'</small></span>':'<span class="navcopy">'+name+'</span>';
 dock.innerHTML='<div class="shade" data-do="navclose"></div>'+
 '<div id="compact" class="'+(posted?'pending':'')+'">'+
 action('nav','<i class="signal"></i>'+brief+ic('grid'),'routeKey','id="routeKey" aria-expanded="false" aria-controls="places" aria-label="'+name+t(', open navigation','، نمایش بخش‌ها')+'"')+
 '<span class="navrule"></span>'+action(posted?'history':'bag',ic(posted?'orders':'bag')+(a?'<b>'+number(a)+'</b>':''),'bagKey '+(a?'full':''),'aria-label="'+(posted?t('View pickup','مشاهده زمان تحویل'):t('My order','سفارش من')+' · '+a)+'"')+'</div>'+
 '<div id="places" inert><div class="navtop">'+logo+iconBtn('navclose','close',t('Close navigation','بستن فهرست'))+'</div><div class="tiles">'+choices+action('lang',ic('globe')+'<span>'+t('فارسی','English')+'</span>')+'</div>'+
 action(posted?'history':'ahead',(a?ic('bag')+t('Review order','بررسی سفارش')+' · '+price(total(data.bag)):posted?ic('clock')+liveLabel(live):checkout+ic('arrow')),'primary wide')+'</div>';
}
function scrolled(){
 const y=Math.max(0,Math.min(scrollY,Math.max(0,document.documentElement.scrollHeight-innerHeight)));
 bar.classList.toggle('solid',section!=='home'||y>40);
 const dy=y-lastY;
 lastY=y;
 if(navIsOpen()||sheet.open)return;
 if(Math.abs(dy)>.6)travel=dy*travel>0?travel+dy:dy;
 if(y<45||travel < -18)dock.classList.remove('fold');
 else if(travel>34)dock.classList.add('fold');
}
document.addEventListener('keydown',e=>{
 if(navIsOpen()&&e.key==='Escape'){e.preventDefault();setNav(false,true)}
 if(e.key==='Tab'&&!navIsOpen()&&dock.classList.contains('fold'))dock.classList.remove('fold');
});

// Fixed atlas mapping lets the café rearrange menu categories independently.
const photoIDs='boba gelato berry panna espresso americano black v60 turkish dairy plant cortado salted bisconut irish coconut lavender cocomatcha lotusmatcha mango berrymatcha dirty lotus roll suisse coldbrew cbtonic kinder snickers nesquik kitkat oreo double nutmocha masala salep tealatte bisco sohan pistachio taro milky dblchoco coco cherry mangochoc berrychoc nutchoc blacktea peach dream sunset apple mint jasmine queen rose margarita cocoberry cherryberry cocochano velvet strawberry lemon mangopunch mintpunch cocopunch crunch nutshake lotusshake oreoshake cocoshake whey gainer lemontonic ginger mangotonic tamarind jam banana straw cheese turkey bacon tiramisu cheesecake fraisier caramel hazelnut dubai tres walnut raisin cookie'.split(' ');
function food(id){
 const n=photoIDs.indexOf(id);
 const css=n<0?'background-image:url(img/'+id+'.webp)':'background-image:url(img/selection-'+(1+Math.floor(n/16))+'.jpg);background-position:'+((n%4)*100/3)+'% '+((Math.floor(n/4)%4)*100/3)+'%';
 return '<span aria-hidden="true" class="food'+(n<0?'':' tilePhoto')+'" style="'+css+'"></span>'
}
function footer(){
 foot.innerHTML='<div class="wrap footbar"><div>'+link('home',logo)+'<span>'+t('Valiasr, Tabriz','تبریز، ولیعصر')+'</span></div><div class="social">'+action('install',ic('share')+t('Add to Home Screen','افزودن به صفحه اصلی'),'inline install')+'<a href="'+social+'" '+external+' aria-label="Instagram">'+ic('insta')+'</a></div><a class="agency" dir="ltr" href="https://alphaa.agency/" '+external+'><img src="img/alpha.png" alt=""><span><small>Powered by</small>Alpha Agency</span></a></div><div class="wrap fine">'+t('Independent concept · Illustrative product photos · Confirm prices at the café.','نسخه نمایشی · تصاویر محصولات نمونه‌اند. قیمت نهایی را از کافه بپرسید.')+'</div>'
}
function hours(){
 const h=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',hourCycle:'h23'}).format(new Date()))%24;
 return '<span class="status '+(h<8?'closed':'')+'">'+(h>=8?t('Open now','اکنون باز است'):t('Opens at 8 AM','بازگشایی ساعت ۸'))+'</span>'
}
function cards(ids){
 return '<div class="cards">'+ids.map(id=>{const p=items.get(id);return '<article class="card">'+link('item/'+id,'<div class="photo">'+photo(id)+'</div><h3>'+label(p)+'</h3>'+price(p.price)) + heart(id)+iconBtn('quick:'+id,'plus',t('Add ','افزودن ')+label(p),'quick')+'</article>'}).join('')+'</div>'
}
function heroText(){
 const titles=['Pace smells<br>like <em>coffee.</em>','A taste of<br><em>summer.</em>','Inside<br><em>Blur Station.</em>'];
 return '<div class="eyebrow">'+link('visit',ic('visit')+t('Valiasr, Tabriz','تبریز، ولیعصر'))+'<i></i><div id="hours">'+hours()+'</div></div><h1 lang="en" dir="ltr">'+titles[slide]+'</h1><div class="heroactions">'+link(['menu','menu/tonic','visit'][slide],[t('Explore menu','مشاهده منو'),t('Explore tonics','مشاهده تونیک‌ها'),t('Visit Blur','نشانی بلار')][slide]+ic('arrow'),'primary')+action('match',ic('spark')+t('Find my drink','انتخاب نوشیدنی'),'glass secondary')+'</div>';
}
function homepage(){
 return '<section id="hero" data-slide="'+slide+'"><div class="backdrop">'+['pour','summer','station'].map((src,i)=>'<img src="img/'+src+'.webp" alt="" class="shot s'+i+(i===slide?' current':'')+'" '+(i?'loading="lazy"':'fetchpriority="high"')+'>').join('')+'</div><div class="wrap lead"><div id="copy">'+heroText()+'</div><div class="pager" dir="ltr"><button type="button" class="count" data-do="next" aria-label="'+t('Advance photo','عکس بعدی')+'"><span id="counter">0'+(slide+1)+'</span><span class="line"><i></i></span>03</button>'+iconBtn('prev','prev',t('Previous photo','تصویر قبلی'),'glass')+iconBtn('next','next',t('Next photo','تصویر بعدی'),'glass')+'</div></div></section><section class="wrap featured"><div class="row heading"><h2>'+t('House picks','انتخاب بلار')+'</h2>'+link('menu',t('Full menu','منوی کامل')+ic('arrow'),'inline')+'</div>'+cards(picks)+'</section><section class="wrap homevisit">'+photo('station')+'<div><h2>'+t('Visit Blur','کافه بلار')+'</h2><p>'+address()+'</p>'+link('visit',t('Hours & location','ساعت کاری و نشانی')+ic('out'),'inline')+'</div></section>'
}
function changeSlide(by){
 slide=(slide+by+3)%3;$('#hero').dataset.slide=slide; document.querySelectorAll('.shot').forEach((v,i)=>v.classList.toggle('current',i===slide)); $('#copy').innerHTML=heroText();$('#counter').textContent='0'+(slide+1);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#copy h1').animate([{opacity:0,filter:'blur(8px)',transform:'translateY(8px)'},{opacity:1,filter:'blur(0px)',transform:'none'}],{duration:480})
}
function menuPage(){
 return '<div class="wrap sub"><div class="row heading"><h1>'+t('Menu','منو')+'</h1>'+action('match',ic('spark')+t('Find my drink','انتخاب نوشیدنی'),'inline')+'</div><div class="filters"><label class="search">'+ic('search')+'<input type="search" placeholder="'+t('Search','جستجو')+'" aria-label="'+t('Search the menu','جستجو در منو')+'"></label><label class="select"><select aria-label="'+t('Category','دسته‌بندی')+'"><option value="">'+t('All','همه')+'</option>'+sections.map(([key,en,ir])=>'<option value="'+key+'" '+(category===key?'selected':'')+'>'+t(en,ir)+'</option>').join('')+'</select>'+ic('down')+'</label></div><div class="chips">'+[['','All','همه'],...sections].map(([id,en,ir])=>link('menu'+(id?'/'+id:''),t(en,ir),category===id?'selected':'')).join('')+'</div><div id="results"></div><p class="fine">'+t('T = tomans. This demo treats 199 on the café menu as 199,000 tomans.','در این نسخه نمایشی، عدد ۱۹۹ در منوی کافه معادل ۱۹۹٬۰۰۰ تومان در نظر گرفته شده است.')+' <a href="https://blurstation.ir/" '+external+'>'+t('Original menu ↗','منوی اصلی ↗')+'</a></p></div>'
}
function menuRow(p){
 const small=photoFor(p.id);
 return '<article class="menurow">'+link('item/'+p.id,small+'<span class="names"><strong>'+label(p)+'</strong><small dir="'+t('rtl','ltr')+'">'+t(p.local,p.name)+'</small><span class="menuprice">'+(p.variants.some(v=>v[2]>p.price)?'<small>'+t('From','از')+'</small>':'')+price(p.price)+'</span></span>')+'<div class="rowtools">'+heart(p.id)+iconBtn('quick:'+p.id,'plus',t('Add ','افزودن ')+label(p),'fastadd')+'</div></article>'
}
const norm=v=>v.toLowerCase().replace(/ك/g,'ک').replace(/[يى]/g,'ی').replace(/آ/g,'ا').replace(/[\s\u200c\u064b-\u065f]/g,'');
function results(){
 const q=norm(search);
 $('#results').innerHTML=sections.map(([id,en,ir,rows])=>{
  if(category&&category!==id)return '';
  const shown=rows.map(r=>items.get(r[0])).filter(p=>norm([p.name,p.local,en,ir,p.details,p.desc,...p.variants.flat()].join(' ')).includes(q));
  if(!shown.length)return '';
  return '<section class="group"><h2>'+t(en,ir)+'</h2><div class="list">'+shown.map(menuRow).join('')+'</div></section>'
 }).join('')||'<div class="empty"><h2>'+t('No matches','چیزی پیدا نشد')+'</h2>'+action('reset',t('Clear filters','حذف فیلترها'),'primary')+'</div>'
}
function savedPage(){
 let a=data.usual;
 return '<div class="wrap sub"><h1>'+t('Saved','ذخیره‌ها')+'</h1>'+(a.length?'<section class="usual"><h2>'+t('My usual','سفارش همیشگی من')+'</h2>'+recap(a)+'<div class="row">'+action('repeat',t('Add to order','افزودن به سفارش')+' · '+price(total(a)),'primary')+action('forget',t('Remove','حذف'),'inline')+'</div></section>':'')+(data.saved.length?'<div class="list">'+data.saved.map(id=>menuRow(items.get(id))).join('')+'</div>':'<div class="empty">'+ic('saved')+'<h2>'+t('Save your favorites','علاقه‌مندی‌ها')+'</h2><p>'+t('Tap the heart on a menu item to keep it here.','قلب کنار هر آیتم را بزن تا اینجا ذخیره شود.')+'</p>'+link('menu',t('Explore menu','مشاهده منو')+ic('arrow'),'primary')+'</div>')+'</div>'
}
function address(){return t('Roudaki St, towards Moallem · Valiasr, Tabriz','تبریز، ولیعصر، رودکی، به سمت معلم')}
function visitPage(){
 return '<section class="wrap sub visitpage"><div>'+photo('station')+'</div><div><h1>'+t('Visit Blur','نشانی بلار')+'</h1>'+hours()+'<p>'+ic('clock')+'<bdi dir="ltr">08:00 – 00:00</bdi></p><p>'+ic('visit')+address()+'</p><a class="primary" href="'+maps+'" '+external+'>'+t('Find on Maps','جستجو روی نقشه')+ic('out')+'</a><a href="'+social+'" class="inline" dir="ltr" '+external+'>'+ic('insta')+'@blurstation.ir</a><a href="mailto:info@blurstation.ir" class="inline" dir="ltr">info@blurstation.ir</a></div></section>'
}

// In-app links keep the screen and sheet addressable, including on an offline launch.
const paths=['item','order','match','counter','install','edit','pickup','review','cancel'];
function navigate(path,replace=false){
 const hash='#/'+path;
 if(location.hash===hash){if(!sheet.open)scrollTo({top:0,behavior:'smooth'});return}
 const modal=paths.includes(path.split('/')[0]);
 const parent=modal?(history.state?.parent||location.hash||'#/home'):null;
 history[replace?'replaceState':'pushState']({parent,back:modal&&(history.state?.back||!replace)},'',hash);
 render()
}
function dismiss(){
 if(!paths.includes(location.hash.slice(2).split('/')[0]))return;
 if(history.state?.back)history.back();
 else navigate((history.state?.parent||'#/home').slice(2),true)
}
function render(force=false){
 const [route,arg]=location.hash.slice(2).split('/');
 const modal=paths.includes(route);
 const [base,cat]=(modal?(history.state?.parent||'#/home').slice(2):location.hash.slice(2)).split('/');
 const page=navs.some(n=>n[0]===base)?base:'home';
 const filter=page==='menu'&&sections.some(x=>x[0]===cat)?cat:'';
 const first=!section, changed=page!==section||category!==filter;
 const was=section;
 if(changed){dock.classList.remove('fold');travel=0}
 if(!modal){editTicket=null;selectedTime=0}
 if(page!==section)search='';
 section=page;category=filter;
 document.documentElement.lang=data.lang;
 document.documentElement.dir=t('ltr','rtl');
 header();
 if(changed||force||!modal){
  const y=scrollY;
  stage.innerHTML=({home:homepage,menu:menuPage,saved:savedPage,visit:visitPage,orders:ordersPage})[page]();
  footer();
  if(page==='menu'){
    $('.search input').value=search;results();
    const chip=$('.chips .selected'),pos=chip.getBoundingClientRect();
    $('.chips').scrollLeft+=(pos.left+pos.right-innerWidth)/2;
  }
  if(changed&&!first&&was!==page){
   stage.getAnimations().forEach(x=>x.cancel());
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)stage.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.22,.8,.2,1)'});
  }
  scrollTo(0,changed?0:y);
 }
 document.title=page==='home'?'Blur Coffee · Tabriz':t(...navs.find(n=>n[0]===page).slice(1))+' · Blur';
 scrolled();
 if(!modal){closePanel();return}
 if(route==='item'||route==='edit'){
  const index=route==='edit'&&/^\d+$/.test(arg)?Number(arg):-1;
  const line=index>=0?data.bag[index]:null;
  if((route==='edit'&&!line)||(!line&&!items.has(arg))){dismiss();return}
  draft={...(line||{id:arg,v:0,q:1}),index};detail()
 }else if(route==='order')order();
 else if(route==='counter')counter();
 else if(route==='match'){step=0;recommend()}
 else if(route==='install')installHelp();
 else if(route==='pickup')schedule();
 else if(route==='review')review();
 else if(route==='cancel'){
  if(data.orders.some(x=>x.code===arg&&!x.cancelled&&!x.done))ticketAction('confirmCancel',arg);
  else dismiss()
 }
}
let closing;
function panel(body,focus=true){
 $('#toast').classList.remove('on');
 clearTimeout(closing);sheet.classList.remove('closing');
 if(!sheet.open)focusBefore=document.activeElement;
 const scroll=focus?0:sheet.scrollTop;
 const active=!focus?document.activeElement?.dataset.do:null;
 sheet.innerHTML='<div class="sheetin"><div class="handle"></div>'+iconBtn('close','close',t('Close','بستن'),'x glass')+body+'</div>';
 if(!sheet.open){document.body.classList.add('overlay');sheet.showModal()}
 if(active)sheet.querySelector('[data-do="'+active+'"]')?.focus({preventScroll:true});
 else if(focus)sheet.querySelector('.x').focus({preventScroll:true});
 sheet.scrollTop=scroll;
}
function closePanel(){
 if(!sheet.open)return;
 sheet.classList.add('closing');document.body.classList.remove('overlay');
 clearTimeout(closing);
 closing=setTimeout(()=>{sheet.close();sheet.classList.remove('closing');if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})},matchMedia('(prefers-reduced-motion: reduce)').matches?0:255)
}
function stepper(n,key){
 return '<div class="stepper" dir="ltr">'+iconBtn('less:'+key,'minus',t('Decrease','کاهش'),n===1&&key==='draft'?'off':'')+'<b>'+number(n)+'</b>'+iconBtn('more:'+key,'plus',t('Increase','افزایش'),n>=99?'off':'')+'</div>'
}
function detail(refresh=false){
 const p=items.get(draft.id);
 document.title=label(p)+' · Blur';
 const opts=p.variants.map(([en,ir,cost],i)=>action('option:'+i, '<span>'+t(en,ir)+'</span>'+(cost?price(cost):'')+(i===draft.v?ic('ok'):''),'choice','aria-pressed="'+(i===draft.v)+'"')).join('');
 panel('<div class="detailphoto">'+food(p.id)+'</div><div class="inside"><span class="kicker">'+t(p.en,p.fa)+'</span><div class="row"><h2 id="sheetTitle">'+label(p)+'</h2>'+heart(p.id)+'</div><p>'+t(p.details,p.desc)+'</p>'+opts+'<div class="row quantity">'+stepper(draft.q,'draft')+price(unit(draft)*draft.q)+'</div>'+action('add',draft.index===-1?t('Add to order','افزودن به سفارش'):t('Update order','ویرایش سفارش'),'primary wide')+'</div>',!refresh)
}
function put(row){
 dock.classList.remove("fold");travel=0;
 const old=data.bag.find(r=>row.id===r.id&&row.v===r.v);
 if(old)old.q=Math.min(99,old.q+row.q);else data.bag.push({id:row.id,q:row.q,v:row.v});
 save();header()
}
// Local demo checkout. Time slots and labels always use the café's clock.
const clean=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const minute=60000,day=1440*minute;
const clock=at=>new Intl.DateTimeFormat(fa()?'fa-IR':'en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(at);
function midnight(now){
 const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now).split(':').map(Number);
 return (Math.floor(now/minute)-p[0]*60-p[1])*minute
}
function prep(rows){
 const count=rows.reduce((s,r)=>s+r.q,0);
 return Math.min(90,15+(rows.some(r=>['waffle','sandwich'].includes(items.get(r.id).group))?5:0)+5*Math.floor((count-1)/4))
}
function slots(now,rows){
 const start=midnight(now),wait=prep(rows),list=[];
 const append=z=>{if(z>=now+wait*minute&&z<start+day*2&&!list.includes(z))list.push(z)};
 for(let d=0;d<2;d++){
  const base=start+d*day;
  for(let i=480+wait;i<=1425;i+=5){
   const z=base+i*minute;
   if(i%15===0||!list.length||i===480+wait)append(z)
  }
 }
 return list
}
function whenText(at,now=Date.now()){
 const base=midnight(now),diff=at-base;
 const date=diff>=0&&diff<day?t('Today','امروز'):diff>=day&&diff<day*2?t('Tomorrow','فردا'):new Intl.DateTimeFormat(fa()?'fa-IR':'en-GB',{timeZone:'Asia/Tehran',month:'short',day:'numeric'}).format(at);
 return date+' · '+clock(at)
}
const validRow=r=>r&&items.has(r.id)&&Number.isInteger(r.q)&&r.q>0&&r.q<=99&&Number.isInteger(r.v)&&r.v>=0&&r.v<Math.max(1,items.get(r.id).variants.length);
data.orders=(Array.isArray(data.orders)?data.orders:[]).filter(o=>o&&/^\d{4}$/.test(String(o.code))&&Number.isFinite(o.when)&&Math.abs(o.when)<1e14&&Array.isArray(o.rows)&&o.rows.length&&o.rows.every(validRow)).slice(0,15);
let selectedTime=0,editTicket=null,buyer='',notes='';
const sample=()=>t('Demo order only. Nothing is sent to the café. No payment is taken.','سفارش آزمایشی است. چیزی برای کافه ارسال نمی‌شود و پرداختی انجام نمی‌شود.');
const photoFor=id=>'<span class="thumb">'+food(id)+'</span>';
function order(refresh=false){
 const rows=data.bag;
 const content=rows.map((r,i)=>'<div class="orderline">'+photoFor(r.id)+'<div><div class="row">'+action('edit:'+i,entry(r)+ic('edit'),'editline')+price(unit(r)*r.q)+'</div><div class="row">'+stepper(r.q,i)+action('remove:'+i,t('Remove','حذف'),'remove')+'</div></div></div>').join('');
 const suggest=rows.length&&rows.every(r=>!['bakery','dessert','sandwich','waffle'].includes(items.get(r.id).group))?(rows.some(r=>items.get(r.id).group==='matcha')?'lotus':'nutella'):null;
 const pair=suggest?'<div class="addon">'+photoFor(suggest)+'<div><small>'+t('Pair it with','پیشنهاد کنار نوشیدنی')+'</small><strong>'+label(items.get(suggest))+'</strong>'+price(items.get(suggest).price)+'</div>'+iconBtn('extra:'+suggest,'plus',t('Add pastry','افزودن شیرینی'),'glass')+'</div>':'';
 const service='<div class="toggle">'+[t('For here','داخل کافه'),t('Takeaway','بیرون‌بر')].map((s,i)=>action('mode:'+i,ic(i?'pickup':'menu')+s,'','aria-pressed="'+(+data.take===i)+'"')).join('')+'</div>';
 const call=data.take?action('pickup',t('Choose pickup time','انتخاب زمان تحویل')+ic('arrow'),'primary wide'):action('show',t('Show barista','نمایش به باریستا')+ic('arrow'),'primary wide');
 const cut=rows.length?'<div class="bill"><div class="row sum">'+t('Total','مجموع')+price(total(rows))+'</div>'+call+'</div>':'';
 const empty='<div class="empty">'+ic('bag')+'<p>'+t('Your order is empty.','سفارشت خالی است.')+'</p>'+link('menu',t('Explore menu','مشاهده منو'),'primary')+'</div>';
 const estimated=data.take&&rows.length?'<div class="approx">'+ic('clock')+t('Earliest pickup','اولین زمان تحویل')+' <strong>'+whenText(slots(Date.now(),rows)[0])+'</strong></div>':'';
 panel('<div class="inside cart"><h2 id="sheetTitle">'+t('My order','سفارش من')+'</h2>'+service+estimated+(rows.length?content+pair+action('usual',ic('saved')+t('Save as my usual','ذخیره به عنوان سفارش همیشگی'),'inline center')+cut:empty)+'</div>',!refresh)
}
function schedule(refresh=false,message=''){
 const o=editTicket,rows=o?o.rows:data.bag;
 if(!rows.length){navigate('order',true);return}
 const now=Date.now(),list=slots(now,rows),start=midnight(now);
 if(!list.includes(selectedTime))selectedTime=list[0];
 let suggested=[list[0],...list.filter(x=>x>=list[0]+12*minute)].slice(0,4);
 if(!suggested.includes(selectedTime))suggested=[...suggested.slice(0,3),selectedTime].sort((a,b)=>a-b);
 let options=suggested.map((at,i)=>{
  const left=Math.ceil((at-now)/minute);
  const caption=i===0?t('Earliest','زودترین'):left<=120?t('In '+number(left)+' min',number(left)+' دقیقه دیگر'):at>=start+day?t('Tomorrow','فردا'):t('Today','امروز');
  return action('time:'+at,'<bdi>'+clock(at)+'</bdi><small>'+caption+'</small>','time','aria-pressed="'+(at===selectedTime)+'"')
 }).join('');
 const picker='<div class="slots">'+options+'</div><label class="otherTime">'+ic('clock')+'<span>'+t('All pickup times','همه زمان‌ها')+'</span><select aria-label="'+t('All pickup times','همه زمان‌ها')+'">'+list.map(at=>'<option value="'+at+'" '+(selectedTime===at?'selected':'')+'>'+whenText(at,now)+'</option>').join('')+'</select>'+ic('down')+'</label>';
 const form=o?'':'<label class="field">'+t('Name for pickup','نام برای تحویل')+'<input dir="auto" id="buyer" autocomplete="off" maxlength="32" placeholder="'+t('Optional','اختیاری')+'" value="'+clean(buyer)+'"></label><label class="field">'+t('Note for the barista','یادداشت برای باریستا')+'<input dir="auto" id="notes" maxlength="140" placeholder="'+t('Optional, e.g. less ice','اختیاری، مثلاً یخ کمتر')+'" value="'+clean(notes)+'"></label>';
 const title=o?t('Change pickup time','تغییر زمان تحویل'):t('Pickup time','زمان تحویل');
 const delay=Math.ceil((selectedTime-now)/minute);
 const arrival=delay<=180?t('Pickup in '+number(delay)+' min',number(delay)+' دقیقه دیگر'):whenText(selectedTime,now);
 const intro='<p class="advice">'+t('Allow '+number(prep(rows))+' min for preparation. Times are local to Tabriz.',number(prep(rows))+' دقیقه برای آماده‌سازی در نظر بگیر. ساعت‌ها به وقت تبریز است.')+'</p>';
 panel('<div class="inside schedule">'+action(o?'history':'bag',ic('prev')+t('Back','بازگشت'),'inline return')+'<h2 id="sheetTitle">'+title+'</h2>'+intro+picker+form+'<p class="fine">'+sample()+'</p><div class="bill">'+(message?'<p role="alert">'+message+'</p>':'')+'<div class="row summary"><b aria-live="polite">'+arrival+'</b>'+price(total(rows))+'</div>'+action('review',t('Review pickup','مرور سفارش')+ic('arrow'),'primary wide')+'</div></div>',!refresh);
}
function review(){
 const o=editTicket,rows=o?o.rows:data.bag;
 if(!rows.length){navigate('order',true);return}
 if(!selectedTime){navigate('pickup',true);return}
 const where=o?o.buyer:buyer,note=o?o.notes:notes;
 panel('<div class="inside">'+action('backtimes',ic('prev')+t('Edit time','ویرایش زمان'),'inline return')+'<h2 id="sheetTitle">'+t('Review pickup','مرور سفارش')+'</h2><div class="timecard">'+ic('pickup')+'<b>'+whenText(selectedTime)+'</b><small>'+address()+'</small></div>'+recap(rows)+personalNote(where,note)+'<p class="fine">'+sample()+'</p><div class="bill"><div class="row sum">'+t('Pay at pickup','پرداخت هنگام تحویل')+price(total(rows))+'</div>'+action('confirm',o?t('Save new time','ثبت زمان جدید'):t('Place demo order','ثبت سفارش آزمایشی'),'primary wide')+'</div></div>');
}
function personalNote(who,note){
 const line=(label,value)=>value?'<p>'+label+' · <bdi>'+clean(value)+'</bdi></p>':'';
 return line(t('Name','نام'),who)+line(t('Note','یادداشت'),note)
}
function recap(rows){
 return rows.map(r=>'<div class="recap">'+photoFor(r.id)+'<div><span>'+number(r.q)+' × '+entry(r)+'</span><small>'+alternate(r)+'</small></div>'+price(unit(r)*r.q)+'</div>').join('')
}
function confirmOrder(){
 if(location.hash!=='#/review')return;
 const o=editTicket,rows=o?o.rows:data.bag;
 if(!rows.length)return;
 const now=Date.now();
 if(selectedTime<now+prep(rows)*minute-45000||!selectedTime||!Number.isFinite(selectedTime)){
   selectedTime=0;history.replaceState(history.state,'','#/pickup');schedule(false,t('That time has passed. Please review the new time.','مهلت انتخاب این ساعت تمام شد. زمان جدید را بررسی کن.'));return
 }
 if(o){o.when=selectedTime}
 else{
   let code;
   do {code=String(1000+Math.floor(Math.random()*9000))}while(data.orders.some(x=>x.code===code));
   data.orders.unshift({code,when:selectedTime,rows:rows.map(r=>({...r})),buyer:buyer.trim(),notes:notes.trim()});
   data.orders.length=Math.min(15,data.orders.length);
   data.bag=[];buyer='';notes='';
 }
 editTicket=null;selectedTime=0;save();navigate('orders',true);scrollTo(0,0);
}
function ordersPage(){
 let html=data.orders.map(o=>{
  const active=!o.cancelled&&!o.done&&o.when+3600000>Date.now();
  let state=o.cancelled?t('Cancelled','لغو شده'):o.done?t('Collected','دریافت شده'):active?liveLabel(o):t('Time passed','زمان گذشته');
  return '<article class="receipt"><div class="row"><strong>'+t('Demo','آزمایشی')+' <bdi>#'+o.code+'</bdi></strong><span class="eta" '+(active?'data-eta="'+o.code+'"':'')+'>'+state+'</span></div><h2>'+whenText(o.when)+'</h2><p>'+address()+'</p>'+recap(o.rows)+personalNote(o.buyer,o.notes)+'<div class="row sum">'+t('Total','مجموع')+price(total(o.rows))+'</div><div class="receipt-actions">'+(active?action('collected:'+o.code,ic('ok')+t('Collected','دریافت کردم'),'primary')+action('reschedule:'+o.code,t('Change time','تغییر زمان'),'inline')+action('cancel:'+o.code,t('Cancel','لغو سفارش'),'inline'):action('reorder:'+o.code,t('Order again','سفارش دوباره'),'primary'))+'</div></article>'
 }).join('');
 return '<div class="wrap sub history"><h1>'+t('Orders','سفارش‌ها')+'</h1>'+(html?'<p class="fine">'+sample()+'</p>'+html:'<div class="empty">'+ic('pickup')+'<h2>'+t('Plan a pickup','سفارش بیرون‌بر')+'</h2><p>'+t('Choose your items and select a time to collect them at Blur.','از منو انتخاب کن و زمان دریافت سفارشت را مشخص کن.')+'</p>'+action('ahead',t('Order ahead','سفارش آنلاین'),'primary')+'</div>')+'</div>'
}
function ticketAction(cmd,id){
 const row=data.orders.find(x=>x.code===id);
 if(!row)return;
 if(cmd==='reschedule'){editTicket=row;selectedTime=row.when;navigate('pickup');return}
 if(cmd==='cancel'){
  navigate('cancel/'+id);return
 }
 if(cmd==='confirmCancel'){
  panel('<div class="inside"><h2 id="sheetTitle">'+t('Cancel pickup','لغو سفارش')+' <bdi>#'+id+'</bdi>'+t('?','؟')+'</h2>'+action('void:'+id,t('Cancel demo order','تأیید لغو سفارش'),'primary wide')+action('close',t('Keep order','حفظ سفارش'),'inline center')+'</div>');return
 }
 if(cmd==='reorder'){data.take=true;row.rows.forEach(put);navigate('order');return}
 if(cmd==='collected')row.done=true;
 if(cmd==='void')row.cancelled=true;
 save();if(sheet.open)dismiss();else render(true);
}
setInterval(()=>{
 const o=activeTicket();
 const live=$('[data-left]');
 if(live&&o)live.textContent=liveLabel(o);
 if(sheet.open&&location.hash==='#/pickup'&&sheet.querySelector('.summary b')){
  const left=Math.ceil((selectedTime-Date.now())/minute);
  sheet.querySelector('.summary b').textContent=left<=0?t('Select another time','زمان دیگری انتخاب کن'):left<=180?t('Pickup in '+number(left)+' min',number(left)+' دقیقه دیگر'):whenText(selectedTime);
 }
 if(live&&!o&&!sheet.open&&!navIsOpen())header();
 document.querySelectorAll('[data-eta]').forEach(node=>{
  const obj=data.orders.find(r=>r.code===node.dataset.eta);
  if(!obj)return;
  if(obj.when+3600000<=Date.now()&&!sheet.open&&!navIsOpen()){render(true);return}
  node.textContent=liveLabel(obj)
 });
},15000);
function counter(){
 if(!data.bag.length){navigate('order',true);return}
 panel('<div class="inside ticket">'+logo+'<h2 id="sheetTitle">'+(data.take?t('To go','بیرون‌بر'):t('For here','داخل کافه'))+'</h2>'+data.bag.map(r=>'<div class="row"><bdi>'+number(r.q)+' ×</bdi><strong>'+entry(r)+'<small>'+alternate(r)+'</small></strong></div>').join('')+'<div class="sum row">'+t('Total','مجموع')+price(total(data.bag))+'</div><p>'+t('Demo · No order sent or payment taken.','نسخه نمایشی · سفارش ارسال نشده و پرداختی انجام نشده است.')+'</p>'+action('bag',t('Edit order','ویرایش سفارش'),'secondary glass wide')+'</div>')
}
const pairings=[
 [['dent','roll'],['coldbrew','nutella'],['cbtonic','suisse']],
 [['salted','roll'],['espresso','nutella'],['coconut','suisse']],
 [['matcha','lotus'],['dirty','roll'],['berrymatcha','suisse']],
 [['tropica','roll'],['ginger','lotus'],['cherryberry','nutella']]
];
function recommend(){
 const sets=[[t('Iced coffee','قهوه سرد'),t('Hot coffee','قهوه گرم'),t('Matcha','ماچا'),t('Something fruity','میوه‌ای')],[t('Smooth & sweet','ملایم و شیرین'),t('Bold','قوی'),t('Bright & fruity','میوه‌ای و تازه')]];
 let html='<div class="inside quiz"><div class="kicker">'+ic('spark')+t('Find my drink','انتخاب نوشیدنی')+'</div><h2 id="sheetTitle">'+[t('What sounds good?','چی دوست داری؟'),t('Pick a flavor','چه طعمی؟'),t('Your pairing','پیشنهاد برای تو')][step]+'</h2>';
 if(step<2)html+=sets[step].map((s,i)=>action('choose:'+i,s+ic('arrow'),'choice')).join('');
 else {
  const ids=pairings[drinkType][taste];
  html+=ids.map((id,i)=>{const p=items.get(id);return '<div class="pair">'+photoFor(id)+'<div><small>'+t(p.en,p.fa)+'</small><strong>'+label(p)+'</strong>'+price(p.price)+'</div>'+iconBtn('one:'+id,'plus',t('Add ','افزودن ')+label(p),'glass')+'</div>'}).join('');
  html+=action('both',t('Add both','افزودن هر دو')+' · '+price(ids.reduce((s,id)=>s+items.get(id).price,0)),'primary wide')
 }
 if(step)html+=action('retry',t('Start over','شروع دوباره'),'inline center');
 panel(html+'</div>')
}
function installHelp(){
 panel('<div class="inside installhelp"><img src="icon-180.png" alt=""><h2 id="sheetTitle">'+t('Add Blur to Home Screen','افزودن Blur به صفحه اصلی')+'</h2><h3>iPhone · Safari</h3><p>'+t('Open this page in Safari. Tap Share, then Add to Home Screen. Keep the name Blur and tap Add.','این صفحه را در سافاری باز کن. از منوی Share گزینهٔ Add to Home Screen را بزن و با نام Blur گزینهٔ Add را انتخاب کن.')+'</p><h3>Android · Chrome</h3><p>'+t('In Chrome, open the ⋮ menu and choose Install app or Add to Home screen.','در کروم، از منوی ⋮ گزینهٔ Install app یا Add to Home screen را انتخاب کن.')+'</p></div>')
}
function handle(cmd,id){
 const i=Number(id);
 switch(cmd){
 case 'nav':setNav(!navIsOpen(),true);break;
 case 'navclose':setNav(false,true);break;
 case 'ahead':
  if(!data.bag.length){data.take=true;save()}
  if(data.bag.length)navigate('order');
  else{search='';if(section==='menu'&&!category){render(true);scrollTo(0,0)}else navigate('menu');
  notice(t('Choose your items, then tap the bag for pickup times.','از منو انتخاب کن، بعد برای تعیین ساعت تحویل روی سبد بزن.'))}
  break;
 case 'history':editTicket=null;navigate('orders',sheet.open);break;
 case 'pickup':editTicket=null;selectedTime=0;navigate('pickup',true);break;
 case 'time':selectedTime=Number(id);schedule(true);break;
 case 'review':navigate('review',true);break;
 case 'backtimes':navigate('pickup',true);break;
 case 'confirm':confirmOrder();break;
 case 'collected':case 'cancel':case 'void':case 'reorder':case 'reschedule':ticketAction(cmd,id);break;
 case 'lang':data.lang=t('fa','en');save();render(true);break;
 case 'prev':case 'next':changeSlide(cmd==='prev'?-1:1);break;
 case 'close':dismiss();break;
 case 'bag':editTicket=null;selectedTime=0;navigate('order',sheet.open);break;
 case 'match':navigate('match');break;
 case 'install':if(installEvent){installEvent.prompt();installEvent=null}else navigate('install');break;
 case 'reset':search='';if(category)navigate('menu');else{$('.search input').value='';results()}break;
 case 'heart':{
  const adding=!data.saved.includes(id);
  data.saved=adding?[...data.saved,id]:data.saved.filter(k=>k!==id);
  save();
  document.querySelectorAll('[data-do="heart:'+id+'"]').forEach(el=>el.setAttribute('aria-pressed',String(adding)));
  if(section==='saved'&&!sheet.open)render(true);
  if(!sheet.open)notice(adding?t('Saved to favorites','ذخیره شد'):t('Removed from favorites','از ذخیره‌ها حذف شد'));break
 }
 case 'option':draft.v=i;detail(true);break;
 case 'more':case 'less':{
  const r=id==='draft'?draft:data.bag[i];
  r.q=Math.min(99,Math.max(id==='draft'?1:0,r.q+(cmd==='more'?1:-1)));
  if(id==='draft'){detail(true);break}
  if(!r.q)data.bag.splice(i,1);
  save();header();order(true);break
 }
 case 'add':{
  if(draft.index!==-1)data.bag.splice(draft.index,1);
  put(draft);
  if(draft.index!==-1)navigate('order',true);
  else{dismiss();notice(t('Added to order','به سفارش اضافه شد'))}
  break
 }
 case 'quick':case 'extra':case 'one':
  if(items.get(id).variants.length)navigate('item/'+id,sheet.open);
  else{put({id,v:0,q:1});if(cmd==='extra')order(true);else if(cmd==='one')navigate('order',true);else notice(t('Added to order','به سفارش اضافه شد'))}break;
 case 'mode':data.take=!!i;save();order(true);break;
 case 'show':navigate('counter',true);break;
 case 'remove':data.bag.splice(i,1);save();header();order(true);break;
 case 'edit':navigate('edit/'+i,true);break;
 case 'usual':data.usual=data.bag.map(r=>({...r}));data.usualTake=data.take;save();dismiss();notice(t('Your usual is in Saved','سفارش همیشگی در ذخیره‌هاست'));break;
 case 'repeat':if(!data.bag.length)data.take=!!data.usualTake;data.usual.forEach(put);navigate('order');break;
 case 'forget':data.usual=[];save();render(true);break;
 case 'choose':if(!step)drinkType=i;else taste=i;step++;recommend();break;
 case 'retry':step=0;recommend();break;
 case 'both':pairings[drinkType][taste].forEach(k=>put({id:k,v:0,q:1}));navigate('order',true);break;
 }
}
document.addEventListener('click',e=>{
 if(sheet.open&&sheet.classList.contains('closing'))return;
 if(navIsOpen()&&!e.target.closest('[data-do="navclose"],[data-do="nav"]'))setNav(false);
 const anchor=e.target.closest('a[href^="#/"]');
 if(anchor&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
  e.preventDefault();const path=anchor.getAttribute('href').slice(2);
  if(path.startsWith('menu')&&section==='menu'&&search){search='';$('.search input').value='';results()}
  navigate(path,sheet.open);return
 }
 const button=e.target.closest('[data-do]');
 if(button){handle(...button.dataset.do.split(':'));return}
 if(e.target===sheet)dismiss()
});
document.addEventListener('change',e=>{if(e.target.closest('.otherTime')){selectedTime=Number(e.target.value);schedule(true);return}if(e.target.matches('select')){search='';navigate('menu'+(e.target.value?'/'+e.target.value:''))}});
document.addEventListener('input',e=>{if(e.target.id==='buyer')buyer=e.target.value;if(e.target.id==='notes')notes=e.target.value;if(e.target.matches('.search input')){search=e.target.value;results()}});
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
let swipe;
document.addEventListener('touchstart',e=>{const el=e.target.closest('#hero,.handle');swipe=el?[e.touches[0].clientX,e.touches[0].clientY,el.id]:null},{passive:true});
document.addEventListener('touchend',e=>{if(!swipe)return;const x=e.changedTouches[0].clientX-swipe[0],y=e.changedTouches[0].clientY-swipe[1];if(swipe[2]&&Math.abs(x)>60&&Math.abs(y)<45)changeSlide(x<0?1:-1);else if(!swipe[2]&&y>55)dismiss();swipe=null},{passive:true});

addEventListener('scroll',scrolled,{passive:true});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
addEventListener('appinstalled',()=>{installEvent=null;document.body.classList.add('installed')});
addEventListener('popstate',()=>render());
if('scrollRestoration' in history)history.scrollRestoration='manual';
setInterval(()=>{const node=$('.status');if(node)node.outerHTML=hours()},60000);
if(navigator.standalone)document.body.classList.add('installed');
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
const intro=$('#intro');
if((location.hash.length>2&&location.hash!=='#/home')||matchMedia('(prefers-reduced-motion: reduce)').matches)intro.remove();
else{
 const finish=()=>{intro.remove();document.removeEventListener('keydown',skip)};
 const skip=e=>{if(e.key==='Escape'||e.key==='Tab')finish()};
 intro.addEventListener('click',finish);
 document.addEventListener('keydown',skip);
 setTimeout(finish,3450)
}
render();
