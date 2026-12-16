from pathlib import Path
from urllib.parse import urlparse,unquote
from bs4 import BeautifulSoup
import http.server, threading, functools, os,json,sys
from playwright.sync_api import sync_playwright
from PIL import Image
live=len(sys.argv)>1
if live:
    base=sys.argv[1]
else:
    root=Path('out/sors-cafe').resolve()
    pages=list(root.rglob('index.html'))
    assert len(pages)==158
    for f in pages:
        s=f.read_text()
        assert not any(t in s.lower() for t in ['رزرو','reservation','wp-content','wp-admin','javascript:','unsafe-inline','unsafe-eval','nonce=','http:']),f
        bs=BeautifulSoup(s,'html.parser')
        ids=[t['id'] for t in bs.select('[id]')]
        assert len(set(ids))==len(ids) and len(bs.select('h1'))==1
        assert bs.select_one('footer .alpha') and bs.select_one('#intro .alpha') and len(bs.select('script'))==1
        for t in bs.select('[src],[href]'):
            url=urlparse(t.get('src') or t.get('href'))
            if url.scheme:
                assert url.scheme=='https' and 'noopener' in t['rel']
            elif url.path:
                file=(f.parent/unquote(url.path)).resolve()
                if file.is_dir():file=file/'index.html'
                assert file.is_relative_to(root) and file.is_file(),(f,file)
    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory="out"))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:%s/sors-cafe/'%server.server_port
def shot(label):
    if live:return
    page.evaluate('document.fonts.ready')
    name='qa/'+label+str(w)+'.jpg'
    page.screenshot(path=name,type='jpeg',quality=88)
    im=Image.open(name)
    im.thumbnail((1000,890))
    im.save(name,quality=84)
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    for w,h in ([(390,844),(1440,900)] if live else [(390,844),(1440,900),(320,680),(768,1024)]):
        ctx=browser.new_context(viewport=dict(width=w,height=h),is_mobile=w<740,has_touch=w<740,reduced_motion='reduce' if w in (320,768) else 'no-preference')
        ctx.route('**/*',lambda route:route.continue_() if route.request.url.startswith(base) else route.abort())
        page=ctx.new_page()
        page.set_default_timeout(12000)
        page.set_default_navigation_timeout(16000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('response',lambda r:errors.append([r.status,r.url]) if r.status>=400 else None)
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        def clean():
            assert not errors,errors[:5]
            assert page.evaluate('document.documentElement.scrollWidth')<=w+1,(w,page.url,page.evaluate('document.documentElement.scrollWidth'))
        def go(path):
            assert page.goto(base+path,wait_until='load').status==200
            clean()
        go('')
        if w in (390,1440):
            page.locator('#intro.playing').wait_for(timeout=4000)
            import time
            start=time.monotonic()
            assert page.locator('#intro .sign img').count()==3
            assert page.locator('#intro .emblem mask path').count()==2
            assert page.locator('#intro .letters mask path').count()==12
            assert page.locator('#intro').evaluate("e => e.getAnimations().some(a=>a.effect.getTiming().duration===4400)")
            if live:
                page.wait_for_timeout(1750)
                assert page.locator('#intro .alpha .byline').evaluate("e=>parseFloat(getComputedStyle(e).opacity) > .95")
            page.locator('#intro').wait_for(state='hidden',timeout=6200)
            elapsed=time.monotonic()-start
            print('Observed opening',w,round(elapsed,2),flush=True)
            assert 3.2<elapsed<5.4
            assert page.locator('header .brand img').evaluate("e=>getComputedStyle(e).opacity")=='1'
        else:
            assert page.locator('#intro').is_hidden()
        page.locator('#intro').wait_for(state='hidden',timeout=6400)
        clean()
        assert page.locator('.categories a').count()==18
        shot('home')
        if w<740:
            page.locator('[data-open=drawer]').click()
            page.locator('#drawer [data-close]').click()
        else:
            page.locator('.rail .next').click()
            page.locator('.rail .prev:enabled').wait_for()
        page.locator('.tagline button').click()
        q=page.locator('#query')
        page.locator('#results a').first.wait_for()
        assert page.locator('#results a').count()==134
        shot('finder')
        assert page.locator('main .stories').count()==0
        q.fill('pizza')
        assert page.locator('#results a').count()==6
        q.press('ArrowDown')
        assert page.locator('#results a').first.evaluate("e=>e===document.activeElement")
        page.keyboard.press('ArrowUp')
        assert q.evaluate("e=>e===document.activeElement")
        q.press('Escape')
        assert q.input_value()=='' and page.locator('#results a').count()==134
        q.fill('no-such-item')
        page.get_by_text('موردی پیدا نشد',exact=False).wait_for()
        q.fill('كاپرزه')
        page.locator('#results a').first.wait_for()
        q.fill('cozy')
        page.locator('#results a').filter(has_text='cozy').first.click()
        page.wait_for_url('**/product/cozy/')
        assert page.locator('h1').inner_text().strip().lower()=='cozy'
        assert page.locator('#intro').is_hidden()
        page.wait_for_timeout(400)
        shot('product')
        page.locator('.zoom').click()
        page.locator('#zoom [data-close]').click()
        page.locator('.cta').evaluate("e=>e.scrollIntoView({block:'center'})")
        page.locator('.cta').click()
        page.wait_for_url('**/menu/')
        assert page.locator('.card').count()==134
        page.wait_for_timeout(420)
        shot('menu')
        counts=[]
        for key in ['food','drinks','all']:
            page.locator('[data-mode='+key+']').click()
            page.wait_for_selector('[data-mode='+key+'][aria-current=true]')
            counts.append(page.locator('.card:not([hidden])').count())
        assert sum(counts[:2])==counts[2]==134 and min(counts)>0
        page.locator('.categories a').nth(1).click()
        page.wait_for_url('**/product-category/*/')
        assert page.locator('.card').count()==5
        clean()
        go('event/')
        if w in (390,1440):
            page.keyboard.press('Escape')
            page.locator('#intro').wait_for(state='hidden',timeout=950)
        assert page.locator('.stories a').count()==2
        page.locator('.stories a').first.click()
        page.wait_for_url('**/events/*/')
        assert page.locator('.detail p').inner_text()
        go('about/')
        assert page.locator('aside a').count()==4
        if w in (390,1440):
            page.locator('#intro.playing').click(position={'x':90,'y':210})
        page.locator('#intro').wait_for(state='hidden',timeout=900)
        shot('about')
        page.locator('footer').scroll_into_view_if_needed()
        shot('footer')
        clean()
        print('Passed',w,h,counts,flush=True)
        if not live and w==320:
            from urllib.parse import quote
            ctx.unroute('**/*')
            for file in sorted(pages):
                path=quote(str(file.parent.relative_to(root)))
                go(path+'/')
                assert page.locator('h1').inner_text().strip(),path
                assert page.evaluate("Array.from(document.images).filter(i=>i.complete).every(i=>i.naturalWidth>0)"),path
                if path.startswith('product/'):
                    assert page.locator('.detail .price').inner_text().strip().endswith('تومان'),path
            print('Rendered all 158 pages at 320px with no console, resource or overflow errors')
        ctx.close()
    browser.close()
if not live:server.shutdown()
