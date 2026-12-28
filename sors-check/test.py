from pathlib import Path
import threading, http.server, io, base64, json, re, sys
from playwright.sync_api import sync_playwright
from PIL import Image
from urllib.parse import urlsplit, unquote, quote
from bs4 import BeautifulSoup
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:%d/sors-cafe/' % server.server_port
def photo(page, tag):
    image=Image.open(io.BytesIO(page.screenshot(animations="allow"))).convert("RGB")
    image.thumbnail((680,850))
    buf=io.BytesIO()
    image.save(buf,'JPEG',quality=77,optimize=True)
    data=base64.b64encode(buf.getvalue()).decode()
    for i in range(0,len(data),5000):
        print('SNAP-'+tag+'='+data[i:i+5000])
root=Path('sors-cafe').resolve()
data=json.loads((root/'catalog.json').read_text())
assert len(data)==len(set(x['name'] for x in data))==len(set(x['page'] for x in data))==106
assert [sum(x['group']==g for x in data) for g in ['food','drinks','breakfast']]==[27,68,11]
amounts=[900,1180,1290,1350,1140,1370,1200,1480,1190,1150,1370,1340,
1400,1040,1420,1100,940,1030,990,890,
550,780,890,855,940,910,990,
210,210,280,290,280,375,390,420,480,480,495,520,480,480,480,480,
450,460,470,470,480,520,510,570,520,390,410,360,380,460,400,420,
330,350,290,335,360,445,445,450,400,440,400,460,460,490,490,480,170,360,360,360,220,430,
460,440,520,500,440,400,450,420,460,300,450,490,380,440,
720,1150,640,730,745,710,820,760,680,790,610]
assert [x['prices_toman'] for x in data]==[[n*1000] for n in amounts]
assert sum(bool(x['description']) for x in data)==26
assert not list(root.glob('event*')) and not list((root/'media').glob('event*'))
def cost(el):
    return int(''.join(c for c in el.get_text() if c.isdigit()))
by_path={(root/unquote(x['page'])).resolve():x for x in data}
pages=[]
for file in sorted(root.rglob('index.html')):
    html=file.read_text()
    assert 'رویداد' not in html and '/event' not in html, file
    doc=BeautifulSoup(html,'html.parser')
    for el in doc.select('[src],[href]'):
        u=urlsplit(el.get('src') or el['href'])
        if u.scheme or u.netloc or not u.path:continue
        target=(file.parent/unquote(u.path)).resolve()
        if target.is_dir():target=target/'index.html'
        assert target.is_relative_to(root) and target.is_file(),(file,target)
        if 'card' in el.get('class',[]):
            item=by_path[target]
            assert item['name']==el.bdi.text and cost(el.select_one('.price'))==item['prices_toman'][0],file
            assert el.select_one('.meta>small').text==item['cat']
    if doc.find('meta',attrs={'http-equiv':'refresh'}):
        assert doc.a['href']==doc.find('meta',attrs={'http-equiv':'refresh'})['content'][6:]
        continue
    pages.append(quote(str(file.relative_to(root))[:-10]))
    assert len(doc.select('h1'))==1 and len(doc.select('#drawer'))==1 and len(doc.select('.dock'))==1,file
    if file in by_path:
        item=by_path[file]
        assert doc.h1.get_text()==item['name'] and cost(doc.select_one('.detail .price'))==item['prices_toman'][0]
        assert (doc.select_one('.detail p').get_text() if doc.select_one('.detail p') else None)==item['description']
        assert bool(doc.select_one('#zoom'))!=bool(item.get('no_photo'))
    if doc.select_one('#total'):assert len(doc.select('.card'))==106
assert len(pages)==127,len(pages)
for img in (root/'media').glob('*'):
    if img.suffix in ['.webp','.png']:Image.open(img).verify()
for src in re.findall(r'url\(([^)]*)\)',(root/'media/site.css').read_text()):
    assert (root/'media'/src).is_file(),src
print('Verified all 106 products, descriptions, price arrays, internal links, assets, 127 pages and old link destinations')
live=len(sys.argv)>1
if live:
    import urllib.request, urllib.error, time
    base='https://alphaagencydubai.github.io/sors-cafe/'
    for path in ['index.html','media/site.css','media/app.js','catalog.json','menu/index.html','about/index.html',data[11]['page'],data[-1]['page']]:
        for attempt in range(16):
            try:
                if urllib.request.urlopen(base+path,timeout=12).read()==(root/unquote(path)).read_bytes():break
            except OSError:pass
            time.sleep(4)
        else:raise Exception('Release mismatch '+path)
        print('Public match',path)
    for path in ['event/','events/'+quote('دورهمی-جوانان')+'/','events/'+quote('دورهمی-دهه-60')+'/']:
        try:urllib.request.urlopen(base+path,timeout=15)
        except urllib.error.HTTPError as e:assert e.code==404,e
        else:raise Exception('Still serving event '+path)
    print('All three old event pages return 404')
with sync_playwright() as pw:
    for engine in ['chromium','webkit']:
        browser=pw.webkit.launch() if engine=='webkit' else pw.chromium.launch(channel='chrome')
        errors=[]
        for w,h in ([(390,844),(320,568),(744,1024),(1440,900)] if engine=='chromium' else [(390,844),(360,640)]):
            mobile=w<741
            page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='no-preference' if w==390 else 'reduce',has_touch=mobile,is_mobile=mobile,locale='fa-IR')
            page.set_default_timeout(7500)
            page.on('pageerror',lambda e:errors.append(str(e)))
            page.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
            page.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
            def until(condition):
                import time
                end=time.monotonic()+7.5
                while time.monotonic()<end:
                    if page.evaluate(condition): return
                    time.sleep(.04)
                raise AssertionError((condition,page.url,errors))
            def fit():
                page.evaluate('document.fonts.ready')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (page.url,w)
                assert not page.evaluate("""[...document.querySelectorAll('.meta .line,.find-name,.controls,.dock,.drawer-footer,.meal-links,.find-filters')].some(el=>el.offsetWidth>0&&el.scrollWidth>el.clientWidth+2)"""),(page.url,w,'overflow')
            def wait_close():
                page.locator('#drawer').wait_for(state='hidden')
                assert page.locator('[data-open=drawer]').get_attribute('aria-expanded')=='false'
            page.goto(base,wait_until='domcontentloaded')
            if w==390:
                page.locator('#intro.playing').wait_for()
                assert page.evaluate("getComputedStyle(document.querySelector('.hero')).backgroundImage===getComputedStyle(document.querySelector('#intro .pool')).backgroundImage")
                assert page.locator('#intro .alpha').count()==1
                until("document.querySelector('#intro')?.getAnimations().some(a=>a.currentTime>2300)")
                if engine=='chromium' and not live: photo(page,'opening')
                page.locator('#intro').wait_for(state='hidden')
                page.reload(wait_until='domcontentloaded')
                page.locator('#intro.playing').wait_for()
                page.keyboard.press('Escape')
                page.locator('#intro').wait_for(state='hidden')
                page.emulate_media(reduced_motion='reduce')
            fit()
            if not live and engine=='chromium' and w in [390,1440]:photo(page,'home'+str(w))
            if mobile:
                page.emulate_media(reduced_motion='no-preference')
                page.locator('[data-open=drawer]').click()
                page.locator('#drawer[open]').wait_for()
                page.evaluate("Promise.all(document.querySelector('#drawer').getAnimations({subtree:true}).map(a=>a.finished))")
                fit()
                if engine=='chromium' and not live and w==390:photo(page,'drawer')
                page.keyboard.press('Escape')
                wait_close()
                page.locator('[data-open=drawer]').click()
                page.mouse.click(4,h-4)
                wait_close()
                page.locator('[data-open=drawer]').click()
                page.locator('#drawer [data-close]').click()
                wait_close()
                page.locator('[data-open=drawer]').click()
                page.locator('.meal-links [href$="#breakfast"]').click()
                page.wait_for_url('**/menu/#breakfast')
                page.emulate_media(reduced_motion='reduce')
                until("document.querySelectorAll('.card:not([hidden])').length===11")
                fit()
                if engine=='chromium' and not live and w==390:photo(page,'breakfast')
                page.evaluate("window.scrollTo(0,document.body.scrollHeight)")
                page.locator('.dock [href$="#food"]').click()
                until("document.querySelectorAll('.card:not([hidden])').length===27 && scrollY<4")
                assert page.locator('.dock [aria-current=page]').get_attribute('href').endswith('#food')
                page.locator('.dock [href$="#drinks"]').click()
                until("document.querySelectorAll('.card:not([hidden])').length===68")
                page.locator('.dock [href$="menu/"]').click()
                until("document.querySelectorAll('.card:not([hidden])').length===106")
                page.locator('.dock button').click()
            else:
                page.locator('.tagline .search').click()
            until("document.querySelectorAll('#results a').length===106")
            fit()
            for g,count in [('breakfast',11),('food',27),('drinks',68),('all',106)]:
                page.locator('[data-kind='+g+']').click()
                assert page.locator('#results a').count()==count
            for term,answer in [('ice latte','آیس لاته'),('لاته زعفران','آیس لاته زعفران'),('v۶۰','V60'),('سیر ناشناخته',''),('سس پنیر اسفناج','چیکن استیک با سس اسفناج'),('bbc','BBC برگر')]:
                page.locator('#query').fill(term)
                names=page.locator('.find-name bdi').all_text_contents()
                assert (names[0] if names else '')==answer,(term,names)
            if engine=='chromium' and w==390 and not live:photo(page,'search')
            page.locator('#results a').first.click()
            page.locator('.detail').wait_for()
            assert page.locator('h1').inner_text()=='BBC برگر'
            assert page.locator('#zoom').count()==0
            fit()
            page.locator('.cta').click()
            page.locator('#total').wait_for()
            fit()
            page.locator('.card').first.click()
            page.locator('.zoom').click()
            page.locator('#zoom[open]').wait_for()
            page.keyboard.press('Escape')
            page.locator('#zoom').wait_for(state='hidden')
            page.locator('.back').click()
            page.locator('.categories [aria-current=page]').wait_for()
            assert page.locator('.card').count()==6
            fit()
            print('PASS',engine,w,h,'filters, modal dismissal, ingredient and name search, product, photo, category')
            if w==320 and not live:
                for path in pages:
                    page.goto(base+path,wait_until='domcontentloaded')
                    fit()
                print('PASS',len(pages),'routes at 320px')
            page.close()
        browser.close()
        assert not errors,errors[:8]
        print('PASS',engine,'no console, resource or script errors')
