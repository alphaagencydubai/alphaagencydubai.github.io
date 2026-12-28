// Build the Sors static pages with Node 22+ from the last unchanged shell.
// Run from the repository root on this review branch, with the base revision available.
const {execFileSync}=require('node:child_process');
const {readFileSync,mkdirSync,writeFileSync}=require('node:fs');
const {dirname}=require('node:path');
const original=p=>execFileSync('git',['show','21fa92ff033d8ab745f2e9d857c39558c0ee84e9:sors-cafe/'+p],{encoding:'utf8'});
const makeMenu=(raw,old)=>{
const cats=['همه','نوشیدنی سرد','ماکتل','کافی گرم','قهوه سرد','فراپه','غذاهای اصلی','صبحانه','شیک','ساندویچ و برگر','سالاد','دمنوش','چاکلت','تی','پیش‌غذا','پیتزا','اسموتی','آبمیوه'];
const key=i=>encodeURIComponent(({6:'غذا های اصلی',14:'پیش غذا'}[i]||cats[i]).replaceAll(' ','-'));
const slug=i=>'product-category/'+key(i)+'/';
const info=[],seen=new Set();let n;
for(const line of raw.trim().split('\n')){
 if(line.startsWith('#')){n=+line.slice(1); continue}
 const [a,description=null]=line.split('|'),[c,id,amt,...words]=a.split(' '),i=+c;
 const name=words.join(' '),cat=cats[i],group=n<=3?'food':n<=7?'drinks':'breakfast';
 const original=old[id];
 if(original&&cats.indexOf(original.cat.replace('غذا های','غذاهای').replace('پیش غذا','پیش‌غذا'))!==i)throw Error(name);
 if(!original&&id!=='-')throw Error('Unmatched '+name);
 const page=original?.page||('product/'+encodeURIComponent(name.toLowerCase().replaceAll(' ','-'))+'/index.html');
 if(seen.has(page))throw Error(name);
 seen.add(page);
 let p={name,price_as_shown:Number(amt*1000).toLocaleString('en-US').replaceAll(',','.')+' تومان',prices_toman:[amt*1000],description,listed_categories:[cat,'همه'],page,featured:['سالاد آووکادو','بری پنکیک','ترافل برگر','آیس لاته','املت بیکن','پیتزا چیکن پستو'].includes(name),cat,group,image:original?.image||'media/symbol.webp'};
 if(!original||original.no_photo)p.no_photo=true;
 info.push(p);
}
const redirects={};
for(const p of old.filter(x=>!seen.has(x.page))){
 const i=cats.indexOf(p.cat.replace('غذا های','غذاهای').replace('پیش غذا','پیش‌غذا'));
 if(i===-1)throw Error('category');
 redirects[decodeURIComponent(p.page)]=p.name==='آیس لاته'?info.find(x=>x.name===p.name).page.replace('index.html',''):slug(i)
}
return {cats,paths:cats.map((_,i)=>slug(i)),info,redirects}
};
const render=({cats,paths,info,redirects},home,about,menu)=>{
const files={},digits=n=>String(n).replace(/\d/g,x=>'۰۱۲۳۴۵۶۷۸۹'[x]),esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const icon=(i)=>`<i aria-hidden="true" class="i i-${i}"></i>`;
const close=`<button type="button" class="round" data-close aria-label="بستن">${icon('x')}</button>`;
const social=home.match(/<div class="social">(.+?)<\/div>/)[1];
const source=s=>s.slice(s.indexOf('<main id="content">')+19,s.indexOf('</main>'));
const mainShell=(s,level)=>s.replaceAll((level?'../':'./')+'media/','@/media/').replaceAll((level?'../':'./')+'menu/','@/menu/').replaceAll((level?'../':'./')+'about/','@/about/').replaceAll(`href="${level?'../':'./'}"`,`href="@/"`);
const page=(path,title,body,section='menu',extra='',description='')=>{
 let root='../'.repeat(path.split('/').length-1)||'./';
 let src=section==='home'?home:section==='about'?about:menu;
 let result=mainShell(src.slice(0,src.indexOf('<main'))+`<main id="content"></main>`+src.slice(src.indexOf('<footer>')),section!=='home')
 .replace(/<title>.*?<\/title>/,`<title>${esc(title)} | کافه سورس تبریز</title>`)
 .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(description||title+'، کافه رستوران سورس تبریز. قیمت‌ها، منوی صبحانه، ناهار و شام و نوشیدنی‌های کافه.')}">`)
 .replaceAll('v=find1','v=sors2812')
 .replace(/<a href="(?:\.\.\/|\.\/)event\/">[^]*?<\/a>/,social.split('</a>')[0]+'</a>')
 .replace(/<a href="(?:\.\.\/|\.\/)event\/">[^]*?<\/a>/g,'')
 .replace('data-open="drawer"','data-open="drawer" aria-haspopup="dialog" aria-expanded="false" aria-controls="drawer"')
 .replace('<main id="content"></main>',`<main id="content">${body}</main>`)
 .replace(/<dialog id="drawer"[^]*?<\/dialog>/,`<dialog id="drawer" class="glass" aria-label="فهرست">
<div class="drawer-head">${close}<a href="@/" aria-label="خانه سورس"><img src="@/media/logo.webp" alt="سورس" width="44" height="54"></a></div>
<nav aria-label="فهرست اصلی">
<a class="menu-link" href="@/menu/">${icon('book-open')}منوی کامل${icon('chevron-left')}</a>
<div class="meal-links"><a href="@/menu/#breakfast">${icon('c7')}صبحانه</a><a href="@/menu/#food">${icon('utensils')}ناهار و شام</a><a href="@/menu/#drinks">${icon('coffee')}کافه</a></div>
<a class="drawer-link" href="@/" ${section==='home'?'aria-current="page"':''}>${icon('house')}خانه${icon('chevron-left')}</a>
<a class="drawer-link" href="@/about/" ${section==='about'?'aria-current="page"':''}>${icon('info')}درباره سورس${icon('chevron-left')}</a>
</nav><div class="drawer-footer">${social}</div></dialog>`)
 .replace(/<button type="button" data-kind="drinks"[^]*?<\/button>\s*<button type="button" data-kind="food"[^]*?<\/button>/,`<button type="button" data-kind="breakfast" aria-pressed="false">صبحانه</button>
<button type="button" data-kind="food" aria-pressed="false">ناهار و شام</button>
<button type="button" data-kind="drinks" aria-pressed="false">کافه</button>`)
 .replace('aria-pressed="true"><i aria-hidden="true" class="i i-layout-grid"></i>همه','aria-pressed="true">همه')
 .replace('جستجوی قهوه، غذا، دسر…','جستجوی غذا، نوشیدنی و مواد اولیه…')
 .replace('</body>',extra+'</body>').replaceAll('@/ ',root+' ').replaceAll('@/',root);
 if(result.includes('/event')||result.includes('رویداد')||result.includes('find1')||!result.includes('class="drawer-head"'))throw Error(path);
 files[path]=result;
};
const href=x=>'@/'+x.page.slice(0,-10);
const photo=p=>p.no_photo?`<span class="missing" aria-label="${esc(p.cat)}">${icon('c'+cats.indexOf(p.cat))}</span>`:`<img src="@/${p.image}" loading="lazy" alt="${esc(p.name)}">`;
const price=p=>`<span class="price">${digits(p.price_as_shown.split(' ')[0].replaceAll('.','٬'))} <small>تومان</small></span>`;
const rail=(current=-1)=>`<div class="rail"><button class="prev glass" aria-label="دسته‌های قبلی" data-slide="1">${icon('chevron-right')}</button><nav class="categories" aria-label="دسته‌بندی منو">${[0,7,14,6,10,15,9,3,4,1,2,8,5,12,13,11,16,17].map(i=>`<a href="@/${paths[i]}"${i===current?' aria-current="page"':''}><span class="glass">${icon('c'+i)}</span>${cats[i]}</a>`).join('')}</nav><button class="next glass" aria-label="دسته‌های بعدی" data-slide="-1">${icon('chevron-left')}</button></div>`;
const grid=(items,filter=false)=>`<div class="grid">${items.map(p=>`<a class="card glass" href="${href(p)}"${filter?` data-group="${p.group}"`:''}><span class="photo">${photo(p)}</span><span class="meta"><small>${p.cat}</small><bdi>${esc(p.name)}</bdi><span class="line">${price(p)}${icon('arrow-up-left')}</span></span></a>`).join('\n')}</div>`;
const heading=(name,link,label='مشاهده همه')=>`<div class="title"><h2>${name}</h2><a href="@/${link}">${label} ${icon('arrow-left')}</a></div>`;
const picks=['سالاد آووکادو','بری پنکیک','ترافل برگر','آیس لاته','املت بیکن','پیتزا چیکن پستو'].map(n=>info.find(x=>x.name===n));
const hero=picks[0],search=`<button class="search glass" data-open="search">${icon('search')} جستجوی غذا، نوشیدنی و مواد اولیه… </button>`;
page('index.html','خانه',`<section class="hero"><div class="wrap"><div class="tagline"><h1 dir="ltr">Have a Good Time<br>With Sors</h1>${search}</div>
<a href="${href(hero)}" class="dish"><img src="@/${hero.image}" alt="${hero.name}" fetchpriority="high"><span class="glass">${hero.name} ${icon('arrow-up-left')}</span></a></div></section>
<div class="wrap start">${rail()}${heading('از منوی سورس','menu/')}${grid(picks)}</div>`,'home');
page('about/index.html','درباره ما',mainShell(source(about),1),'about');
const groups=`<div class="line controls"><div class="switch glass"><a href="#all" data-mode="all">همه</a><a href="#breakfast" data-mode="breakfast">صبحانه</a><a href="#food" data-mode="food">ناهار و شام</a><a href="#drinks" data-mode="drinks">کافه</a></div><small id="total" aria-live="polite">${digits(info.length)} آیتم</small></div>`;
for(let i=0;i<cats.length;i++){
 const name=i?cats[i]:'منوی سورس',catItems=i?info.filter(x=>x.cat===cats[i]):info;
 if(!catItems.length)throw Error(name);
 const body=`<div class="mast"><div class="wrap"><h1>${name}</h1>${search}</div></div><div class="wrap start">${rail(i)}${i?heading(name,'menu/','منوی کامل'):groups}${grid(catItems,!i)}</div>`;
 page(decodeURIComponent(paths[i])+'index.html',name,body);
 if(i===0)page('menu/index.html',name,body);
}
for(const p of info){
 const cat=p.cat,path=paths[cats.indexOf(cat)],group=info.filter(x=>x.cat===cat),j=group.indexOf(p),related=[...group.slice(j+1),...group.slice(0,j)].slice(0,3);
 const big=p.no_photo?'':`<dialog id="zoom" aria-label="تصویر بزرگ">${close}${photo(p)}</dialog>`;
 const pic=p.no_photo?photo(p):`<button class="zoom" data-open="zoom" aria-label="بزرگ‌نمایی">${photo(p)}${icon('expand')}</button>`;
 page(decodeURIComponent(p.page),p.name,`<div class="wrap inner"><a class="back" href="@/${path}">${icon('arrow-right')} ${cat}</a>
<article class="detail glass">${pic}<div><a class="type" href="@/${path}">${cat}</a><h1><bdi>${esc(p.name)}</bdi></h1>
${p.description?`<p>${esc(p.description)}</p>`:''}${price(p)}<a class="cta" href="@/menu/">${icon('book-open')} منوی کامل</a></div></article>
${heading('از همین دسته',path)}${grid(related)}</div>`,'menu',big,p.description||p.name+'، '+cat+'، کافه سورس تبریز');
}
for(let [path,url] of Object.entries(redirects)) files[path]=`<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>منوی سورس</title><meta http-equiv="refresh" content="0;url=../../${url}"></head><body><a href="../../${url}">مشاهده منوی جدید سورس</a></body></html>`;
files['catalog.json']=JSON.stringify(info,null,1)+'\n';
return files;
};
const data=makeMenu(readFileSync('sors-check/menu.txt','utf8'),JSON.parse(original('catalog.json')));
const pages=render(data,...['index.html','about/index.html','menu/index.html'].map(original));
for (const [name,body] of Object.entries(pages)){
 const path='sors-cafe/'+name;
 mkdirSync(dirname(path),{recursive:true});
 writeFileSync(path,body);
}
