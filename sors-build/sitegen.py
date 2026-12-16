import os, json, shutil, re
from bs4 import BeautifulSoup
from PIL import Image,ImageOps
from urllib.parse import unquote,quote
from pathlib import Path
src=Path(os.environ['RUNNER_TEMP'])/'sors-cafe'
home=BeautifulSoup((src/'index.html').read_text(),'html.parser')
def photo(node):
    return node.get('data-lazy-src') or node.get('src')
def detail(doc):
    return BeautifulSoup(doc.read_text(),'html.parser').select_one('.woocommerce-product-gallery__image a')
from html import escape as esc
from PIL import ImageChops,ImageStat
from collections import Counter
import hashlib
build=Path('sors-build')
out=Path('out/sors-cafe')
if out.exists():shutil.rmtree(out)
media=out/'media'
media.mkdir(parents=True)
icons=media/'icons'
icons.mkdir()
for name in ['site.css','app.js','alpha.png']:
    shutil.copyfile(build/name,media/name)
for name in ['IRANSansWeb','IRANSansWeb_Bold']:
    shutil.copy(next(src.rglob(name+'.woff2')),media)
lucide=src.parent/'node_modules/lucide-static'
for name in ['menu','house','coffee','utensils','search','x','map-pin','arrow-up-left','arrow-left','arrow-right','chevron-left','chevron-right','instagram','expand','book-open','info','move-up','navigation','images','clock','layout-grid','chevron-down']:
    shutil.copy(lucide/'icons'/(name+'.svg'),icons)
shutil.copy(next(lucide.glob('LICENSE*')),icons)
def web(img,name,w=860):
    im=ImageOps.exif_transpose(img)
    im.thumbnail((w,w),Image.Resampling.LANCZOS)
    im.save(media/(name+'.webp'),quality=88,method=4)
    return 'media/'+name+'.webp'
logo=Image.open(next(src.rglob('Logo2-884x1024.png'))).convert('RGBA')
logo=logo.crop(logo.getbbox())
web(logo,'logo',360)
symbol=logo.crop((0,0,logo.width,int(.465*logo.height)))
symbol=symbol.crop(symbol.getbbox())
word=logo.crop((0,int(.465*logo.height),logo.width,logo.height))
web(symbol,'symbol',330)
web(word.crop(word.getbbox()),'word',520)
tile=Image.new('RGB',(256,256),'#65bebb')
symbol.thumbnail((178,178))
tile.paste(symbol,((256-symbol.width)//2,(256-symbol.height)//2),symbol)
tile.save(media/'icon.png')
for filename,name in [('SORSMAP-1320x705.jpg','map'),('s-1024x1024.jpg','event1'),('ss-1024x1024.jpg','event2')]:
    web(Image.open(next(src.rglob(filename))),name,1320)
def fa(s):
    return str(s).translate(str.maketrans('0123456789','۰۱۲۳۴۵۶۷۸۹'))
items=json.loads((src/'catalog.json').read_text())
featured=list(dict.fromkeys(unquote(a['href']) for a in home.select('a[href^="product/"]')))
assert len(featured)==6
cats={}
food={'غذا های اصلی','صبحانه','ساندویچ و برگر','سالاد','پیش غذا','پیتزا'}
for i,a in enumerate(home.select('li.product-category a[href]')):
    label=a.img['alt'].strip()
    if label in cats:continue
    f=src/unquote(photo(a.img))
    if f.suffix=='.svg':
        if re.search(r'<script|onload=|javascript:|<foreignObject|<image\b',f.read_text(),re.I):f=lucide/'icons/cup-soda.svg'
    dest=icons/('c'+str(i)+f.suffix)
    shutil.copy(f,dest)
    cats[label]=(unquote(a['href']),dest.name)
print('categories',cats,flush=True)
assert len(cats)==18
missing=[]
for i,p in enumerate(items):
    path=unquote(p['page'])
    p['featured']=path in featured
    cat=next(x for x in p['listed_categories'] if x!='همه')
    p['cat']=cat
    p['group']='food' if cat in food else 'drinks'
    doc=src/path
    pathpic=doc.parent/unquote(detail(doc)['href'])
    im=Image.open(pathpic).convert('RGB')
    # Identify the legacy IMAGE UNAVAILABLE card by comparing a small sample.
    if not i:
        placeholder=Image.open(next(src.rglob('IMG_0995-1024x1024.jpg'))).convert('RGB').resize((64,64))
    if max(ImageStat.Stat(ImageChops.difference(im.resize((64,64)),placeholder)).mean)<2:
        missing.append(p['name'])
        p['image']='media/symbol.webp'
        p['no_photo']=True
    else:
        p['image']=web(im,'p'+str(i),800)
by_path={unquote(p['page']):p for p in items}
popular=[by_path[k] for k in featured]
items=popular+[p for p in items if not p['featured']]
(out/'catalog.json').write_text(json.dumps(items,ensure_ascii=False,indent=1))
Path('qa/inventory.json').write_text(json.dumps(dict(placeholders=missing,photos=len(items)-len(missing)),ensure_ascii=False))
about=BeautifulSoup((src/'about/index.html').read_text(),'html.parser')
paras=[p.get_text(' ',strip=True) for p in about.select('p') if len(p.get_text(strip=True))>80 and not p.get_text(strip=True).startswith("آدرس")]
print('narrative paragraphs',len(paras),flush=True)
assert len(paras)>=2
address='تبریز، ولیعصر، فروغی، خیابان قطران، جنب کوچه‌ی گلشهر'
maps='https://maps.app.goo.gl/i3oCsSmy7yoibPbG8'
insta='https://www.instagram.com/sorscafe'
balad='https://balad.ir/p/5SkLWcBR3ud9OX'
events=[('events/دورهمی-جوانان/index.html','دورهمی جوانان','دورهمی جوانان در کافه سورس','event1'),('events/دورهمی-دهه-60/index.html','دورهمی دهه ۶۰','در این دورهمی همه دهه شصتی جمع شده بود.','event2')]
def link(path):
    return '@/'+quote(unquote(path.removesuffix('index.html')))
def ico(name):
    return f'<i aria-hidden="true" class="i i-{name}"></i>'
with (media/'site.css').open('a') as css:
    for f in icons.iterdir():
        if f.suffix in ('.svg','.png'):
            css.write(f'.i-{f.stem}{{--src:url(icons/{f.name})}}\n')
def external(href,body):
    return f'<a href="{href}" target="_blank" rel="noopener noreferrer">{body}</a>'
def signature():
    return '<span class="alpha" dir="ltr"><img width="35" height="35" src="@/media/alpha.png" alt=""><span><small>POWERED BY</small>Alpha Agency</span></span>'
def search():
    return f'<button class="search glass" data-open="search">{ico("search")} جستجوی قهوه، غذا، دسر… </button>'
def categories(active=None):
    s=f'<div class="rail"><button class="prev glass" aria-label="دسته‌های قبلی" data-slide="1">{ico("chevron-right")}</button><nav class="categories" aria-label="دسته‌بندی منو">'
    for c,(path,file) in cats.items():
        attr=' aria-current="page"' if active==c else ''
        s+=f'<a href="{link(path)}"{attr}><span class="glass">{ico(Path(file).stem)}</span>{esc(c)}</a>'
    return s+f'</nav><button class="next glass" aria-label="دسته‌های بعدی" data-slide="-1">{ico("chevron-left")}</button></div>'
def price(p):
    return '<span class="price">'+fa(f"{p['prices_toman'][0]:,}".replace(',','٬'))+' <small>تومان</small></span>'
def picture(p):
    return f'<span class="missing">{ico(Path(cats[p["cat"]][1]).stem)}<small>بدون تصویر</small></span>' if p.get('no_photo') else f'<img src="@/{p["image"]}" loading="lazy" alt="{esc(p["name"])}">'
def grid(group,filterable=False):
    arr=[]
    for p in group:
        attr=f' data-group="{p["group"]}"' if filterable else ''
        arr.append(f'<a class="card glass" href="{link(p["page"])}"{attr}><span class="photo">{picture(p)}</span><span class="meta"><small>{esc(p["cat"])}</small><bdi>{esc(p["name"])}</bdi><span class="line">{price(p)}{ico("arrow-up-left")}</span></span></a>')
    return '<div class="grid">'+''.join(arr)+'</div>'
def heading(title,dest='',text='مشاهده همه'):
    return '<div class="title"><h2>'+title+'</h2>'+(f'<a href="@/{dest}">{text} {ico("arrow-left")}</a>' if dest else '')+'</div>'
def stories():
    return '<div class="stories">'+''.join(f'<a href="{link(url)}"><img loading="lazy" src="@/media/{file}.webp" alt=""><span><b>{title}</b>{desc}</span>{ico("arrow-up-left")}</a>' for url,title,desc,file in events)+'</div>'
def back(path,label):
    return f'<a class="back" href="{link(path)}">{ico("arrow-right")} {esc(label)}</a>'
def close():
    return f'<button class="round" data-close aria-label="بستن">{ico("x")}</button>'
from PIL import ImageDraw, ImageFilter
im=Image.open(out/popular[0]['image']).convert('RGB')
mask=ImageChops.difference(im,Image.new('RGB',im.size,'white')).convert('L').point(lambda v:255 if v>12 else 0)
ImageDraw.floodfill(mask,(0,0),128)
im.putalpha(mask.point(lambda v:0 if v==128 else 255).filter(ImageFilter.GaussianBlur(1.5)))
web(im.crop(im.getbbox()),'hero',740)
def page(path,title,body,section='menu',extra='',desc=''):
    root='../'*(len(Path(path).parts)-1) or './'
    def navitem(dest,text,name,key):
        attr=' aria-current="page"' if key==section else ''
        return f'<a href="@/{dest}"{attr}>{ico(name)}{text}</a>'
    links=[navitem('','خانه','house','home'),navitem('menu/','منو','book-open','menu'),navitem('event/','رویدادها','images','event'),navitem('about/','درباره ما','info','about')]
    logohtml='<a href="@/" class="brand" aria-label="خانه سورس"><img alt="سورس" src="@/media/logo.webp"></a>'
    find=f'<button aria-label="جستجو" data-open="search">{ico("search")}</button>'
    badge=signature()
    headingtitle=esc(title)+' | کافه سورس تبریز'
    descr=esc(desc or title+'، کافه رستوران سورس در ولیعصر تبریز. منوی غذا، صبحانه و نوشیدنی، قیمت‌ها و راهنمای دسترسی.')
    html=f'''<!doctype html>
<html lang="fa" dir="rtl"><head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; object-src 'none'; form-action 'none'">
<meta name="referrer" content="same-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#74c4c2"><title>{headingtitle}</title><meta name="description" content="{descr}">
<link rel="icon" href="@/media/icon.png"><link rel="apple-touch-icon" href="@/media/icon.png">
<link rel="preload" href="@/media/IRANSansWeb_Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="@/media/site.css?v=find1">
<script src="@/media/app.js?v=find1"></script></head>
<body class="{section}" id="top">
<div id="intro" aria-hidden="true"><div class="lockup"><img src="@/media/symbol.webp" alt="" fetchpriority="high"><img src="@/media/word.webp" alt="" fetchpriority="high"></div>{badge}</div>
<a class="skip" href="#content">رفتن به محتوا</a>
<header><div class="wrap bar">
<button class="round glass" data-open="drawer" aria-label="فهرست">{ico("menu")}</button>
<nav>{''.join(links[:2])}</nav>{logohtml}<nav>{''.join(links[2:])}</nav>
<div class="mobilefind glass">{find}</div></div></header>
<main id="content">{body}</main>
<footer><div class="wrap"><div class="foot">
{logohtml}<div><h2>کافه سورس تبریز</h2><p>{address}</p><div class="social">{external(maps,ico("map-pin")+" مسیریابی")}{external(insta,ico("instagram")+" اینستاگرام")}</div></div>
<nav>{''.join(links[1:])}</nav><a href="#top" class="round glass" aria-label="بالای صفحه">{ico("move-up")}</a></div>
<div class="credit">{external('https://alphaa.agency/',badge)}</div></div></footer>
<nav class="dock glass" aria-label="میانبرها">{links[0]}{links[1]}<button data-open="search">{ico("search")}جستجو</button><a href="@/menu/#drinks">{ico("coffee")}نوشیدنی</a><a href="@/menu/#food">{ico("utensils")}غذا</a></nav>
<dialog id="drawer" class="glass" aria-label="فهرست"><div class="line"><strong>کافه سورس</strong>{close()}</div><nav>{''.join(links)}{external(maps,ico("map-pin")+" مسیریابی")}</nav></dialog>
<dialog id="search" aria-label="جستجو در منو" class="finder">
<div class="find-panel">
<div class="find-bar">
<div class="find-field"><i aria-hidden="true" class="i i-search"></i>
<input type="text" inputmode="search" role="searchbox" id="query" autofocus dir="auto" aria-label="جستجو در منو" aria-controls="results" placeholder="نام غذا، نوشیدنی یا مواد اولیه" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" maxlength="96">
<button type="button" id="clear-query" aria-label="پاک کردن جستجو" hidden><i aria-hidden="true" class="i i-x"></i></button></div>
<button type="button" data-close>بستن</button>
</div>
<div class="find-filters" role="group" aria-label="نوع منو">
<button type="button" data-kind="all" aria-pressed="true"><i aria-hidden="true" class="i i-layout-grid"></i>همه</button>
<button type="button" data-kind="drinks" aria-pressed="false"><i aria-hidden="true" class="i i-coffee"></i>نوشیدنی</button>
<button type="button" data-kind="food" aria-pressed="false"><i aria-hidden="true" class="i i-utensils"></i>غذا</button>
</div>
<div class="find-summary"><strong id="find-heading">منوی سورس</strong><span role="status" aria-atomic="true" id="count"></span></div>
<div id="results" aria-labelledby="find-heading" role="region"></div>
<div class="find-message" hidden><b></b><button type="button"></button></div>
</div>
</dialog>{extra}</body></html>'''
    target=out/path
    target.parent.mkdir(exist_ok=True,parents=True)
    target.write_text(html.replace('@/',root))
page('index.html','خانه',f'''<section class="hero"><div class="wrap">
<div class="tagline"><h1 dir="ltr">Have a Good Time<br>With Sors</h1>{search()}</div>
<a href="{link(popular[0]['page'])}" class="dish"><img src="@/media/hero.webp" alt="آبدوغ خیار" fetchpriority="high"><span class="glass">آبدوغ خیار {ico('arrow-up-left')}</span></a>
</div></section><div class="wrap start">{categories()}{heading("محبوب‌ترین‌ها","menu/")}{grid(sorted(popular,key=lambda p:bool(p.get("no_photo"))))}</div>''','home')
def top(title,has_search=False):
    return '<div class="mast"><div class="wrap"><h1>'+esc(title)+'</h1>'+(search() if has_search else '')+'</div></div>'
def menu(path,cat):
    group=items if cat=='همه' else [p for p in items if cat in p['listed_categories']]
    assert group
    filters='''<div class="line controls"><div class="switch glass"><a href="#all" data-mode="all">همه</a><a href="#drinks" data-mode="drinks">نوشیدنی</a><a href="#food" data-mode="food">غذا</a></div><small id="total">۱۳۴ آیتم</small></div>''' if cat=='همه' else heading(cat,'menu/','منوی کامل')
    title='منوی سورس' if cat=='همه' else cat
    page(path,title,top(title,True)+f'<div class="wrap start">{categories(cat)}{filters}{grid(group,cat=="همه")}</div>')
menu('menu/index.html','همه')
for c,(path,file) in cats.items():menu(path,c)
for p in items:
    related=[v for v in items if v!=p and p['cat'] in v['listed_categories']][:3]
    zoom='' if p.get('no_photo') else f'<dialog id="zoom" aria-label="تصویر بزرگ">{close()}{picture(p)}</dialog>'
    pic=f'<button class="zoom" data-open="zoom" aria-label="بزرگ‌نمایی">{picture(p)}{ico("expand")}</button>' if zoom else picture(p)
    cat=p['cat']
    url=cats[cat][0]
    page(unquote(p['page']),p['name'],f'''<div class="wrap inner">{back(url,cat)}
    <article class="detail glass">{pic}<div><a class="type" href="{link(url)}">{esc(cat)}</a><h1><bdi>{esc(p['name'])}</bdi></h1>
    <p>{esc(p['description'] or '')}</p>{price(p)}<a class="cta" href="@/menu/">{ico("book-open")} منوی کامل</a></div></article>
    {heading("از همین دسته",url.removesuffix('index.html'))}{grid(related)}</div>''',extra=zoom,desc=p['description'])
page('event/index.html','رویدادها',top('رویدادهای سورس')+'<div class="wrap reading">'+stories()+'</div>','event')
for url,title,desc,file in events:
    page(url,title,f'''<div class="wrap inner">{back("event/","رویدادها")}<article class="detail glass"><img src="@/media/{file}.webp" alt="{title}"><div><h1>{title}</h1><p>{desc}</p><a class="cta" href="@/about/">{ico("map-pin")} آدرس کافه</a></div></article></div>''','event',desc=desc)
page('about/index.html','درباره ما',top('درباره سورس')+f'''<div class="wrap reading about-grid"><article>{''.join('<p>'+esc(p)+'</p>' for p in paras)}</article>
<aside class="glass">{external(maps,'<img alt="نقشه کافه سورس" src="@/media/map.webp">')}<h2>آدرس ما</h2><p>{address}</p>
<div class="social">{external(maps,ico('navigation')+' گوگل مپ')}{external(balad,ico('map-pin')+' بلد')}{external(insta,ico('instagram')+' اینستاگرام')}</div></aside></div>''','about')
assert {f.relative_to(out) for f in out.rglob('index.html')}=={f.relative_to(src) for f in src.rglob('index.html')}
