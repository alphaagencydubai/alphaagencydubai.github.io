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
        assert not re.search(r'<script|onload=|javascript:|<foreignObject|<image\b',f.read_text(),re.I),f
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
