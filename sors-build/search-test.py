from pathlib import Path
import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
live=len(sys.argv)>1
if live:
    base=sys.argv[1]
else:
    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*a):pass
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory="out"))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    base='http://127.0.0.1:%s/sors-cafe/'%server.server_port
def tap(el):
    el.evaluate("e=>e.scrollIntoView({block:'nearest',behavior:'instant'})")
    b=el.bounding_box()
    assert b and b['width'] and b['height'],el
    page.touchscreen.tap(b['x']+b['width']/2,b['y']+b['height']/2)
    page.wait_for_timeout(120)
def sample(name,top=0,height=None):
    if capture:
        page.wait_for_timeout(240)
        print("Before screenshot",name,len(errors),flush=True)
        page.screenshot(path='qa/find-'+name+'-'+str(w)+'.jpg',type='jpeg',quality=90,caret='initial',clip=dict(x=0,y=top,width=w,height=height or h))
        print("After screenshot",name,len(errors),flush=True)
def keyboard(top,height):
    # Simulate the visual viewport above iOS's keyboard, with a shifted layout viewport.
    page.evaluate("""([y,h])=>{
     const v=window.visualViewport;
     Object.defineProperties(v,{height:{configurable:true,value:h},offsetTop:{configurable:true,value:y}});
     v.dispatchEvent(new Event('resize'));v.dispatchEvent(new Event('scroll'))
    }""",[top,height])
    page.wait_for_timeout(270)
    for css in ['.find-panel','#query','#results']:
        rect=page.locator(css).bounding_box()
        assert rect and rect['y']>=top-1 and rect['y']+rect['height']<=top+height+1,(css,rect,top,height)
    assert page.locator('#results').bounding_box()['height']>=min(120,height*.32)
def counts(n):
    for _ in range(75):
        if page.locator('#results a').count()==n:return
        page.wait_for_timeout(100)
    raise AssertionError((w,n,page.locator('#results a').count(),page.locator('#query').input_value(),errors[:3]))
def check():
    if errors:print('Browser messages',w,errors[:4],flush=True)
    assert page.evaluate("document.querySelector('.find-panel').scrollWidth<=document.querySelector('.find-panel').clientWidth+1")
    assert page.evaluate("document.querySelector('#results').scrollWidth<=document.querySelector('#results').clientWidth+1")
with sync_playwright() as pw:
    browser=pw.webkit.launch()
    sizes=[(390,844)] if live else [(390,844),(320,680),(844,390)]
    for w,h,capture in [(w,h,c) for c in ([False] if live else [True,False]) for w,h in sizes]:
        page=browser.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,reduced_motion="reduce")
        page.set_default_timeout(16000)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        page.add_init_script("""document.addEventListener('securitypolicyviolation',e=>console.info(e.violatedDirective,e.lineNumber,e.sourceFile))""")
        page.on('console',lambda msg:print(msg.text,flush=True) if msg.type=='info' else None)
        assert page.goto(base+'?v=find1').status==200
        assert page.locator('main .stories').count()==0 and 'رویدادهای اخیر' not in page.locator('main').inner_text()
        assert page.locator('main .card').count()>0
        if w<741:
            page.evaluate('window.scrollTo(0,document.documentElement.scrollHeight)')
            sample('footer')
            tap(page.locator('.dock [data-open=search]'))
        else:
            tap(page.locator('.tagline button'))
        print("Open search",w,capture,len(errors),flush=True)
        q=page.locator('#query')
        counts(134)
        page.evaluate('document.fonts.ready')
        assert q.evaluate("q=>q.matches(':focus')&&parseFloat(getComputedStyle(q).fontSize)>=16")
        page.locator('#results a').first.locator('img').evaluate("e=>e.decode()")
        sample('full')
        check()
        top,vh=(24,330) if w==390 else (5,275) if w==320 else (0,190)
        keyboard(top,vh)
        sample('keyboard',top,vh)
        q.fill('iced latte')
        counts(5)
        sample('latte',top,vh)
        assert page.locator('#results .find-name bdi').first.inner_text()=='آیس لاته'
        check()
        q.fill('اسپرسو ١٠٠')
        counts(1)
        q.fill('چری آووکادو')
        assert page.locator('#results').get_by_text('سورس بول',exact=True).count()>0
        q.fill('لاته')
        assert page.locator('#results .find-name bdi').first.inner_text()=='لاته'
        q.fill('پیتزا')
        counts(6)
        keyboard(0,h)
        tap(page.locator('[data-kind=drinks]'))
        counts(0)
        sample('empty')
        tap(page.locator('.find-message button'))
        counts(6)
        tap(page.locator('#clear-query'))
        counts(134)
        tap(page.locator('[data-kind=food]'))
        counts(46)
        tap(page.locator('[data-kind=drinks]'))
        counts(88)
        page.locator('#results').evaluate('e=>e.scrollTop=e.scrollHeight')
        assert page.locator('#results').evaluate('e=>e.scrollTop>0')
        check()
        tap(page.locator('#search [data-close]'))
        assert page.locator('#search').is_hidden()
        tap(page.locator('.tagline button'))
        counts(134)
        q.fill('كاپرزه')
        counts(1)
        tap(page.locator('#results a').first)
        page.wait_for_url('**/product/*/')
        assert 'کاپرزه' in page.locator('h1').inner_text()
        if not capture:assert not errors,errors[:4]
        print('WebKit search passed',w,h,vh,flush=True)
        page.close()
    browser.close()
if not live:server.shutdown()
