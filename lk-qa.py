import sys,os,traceback
from pathlib import Path
from playwright.sync_api import sync_playwright
base="https://alphaagencydubai.github.io/lachin-khodro/"
out=Path('lk-check')
out.mkdir(exist_ok=True)
failed=[]
def check(browser,width,engine):
    mobile=width<700
    ctx=browser.new_context(viewport={'width':width,'height':844 if mobile else 980},device_scale_factor=1,has_touch=mobile,is_mobile=mobile,locale="fa-IR")
    tab=ctx.new_page()
    errors=[]
    tab.on("pageerror",lambda e: errors.append(str(e)))
    tab.on('response',lambda r: errors.append(str(r.status)+' '+r.url) if r.status>=400 and r.url.startswith(base) else None)
    tab.set_default_timeout(10000)
    def snap(label):
        if label!='launch':
            tab.evaluate("Promise.race([Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations<Infinity).map(a=>a.finished.catch(()=>{}))),new Promise(r=>setTimeout(r,1400))])")
        tab.wait_for_timeout(480)
        tab.screenshot(path=str(out/f'{engine}-{width}-{label}.jpg'),type='jpeg',quality=78)
    def widthOK():
        assert tab.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),tab.url
    def click(css):
        tab.locator(css).first.click()
        tab.wait_for_timeout(390)
    try:
        rsp=tab.goto(base,wait_until='load')
        assert rsp.status==200, rsp.status
        if width==390: snap('launch')
        tab.wait_for_selector('#boot',state='detached')
        assert tab.locator('.scene img').first.get_attribute('src')=='hero.webp'
        assert tab.evaluate('document.querySelector(".scene img").naturalWidth===1881')
        tab.evaluate("document.fonts.ready")
        snap('home')
        widthOK()
        print(engine,width,'loaded',tab.title(),tab.locator('h1').inner_text(),errors,flush=True)
        assert not errors,errors
        assert tab.locator('h1').inner_text()=='Volvo XC90'
        assert tab.evaluate('document.images[0].naturalWidth>0')
        assert tab.evaluate('document.fonts.check("16px Vazirmatn")')
        click('[data-act=next]')
        assert 'E300' in tab.locator('h1').inner_text()
        snap('slide')
        click('[data-act=prev]')
        click('.headline .like')
        click('.headline a')
        tab.wait_for_url('**/xc90.html')
        widthOK()
        snap('detail')
        bounds=tab.locator('.vehicle .like').bounding_box()
        share=tab.locator('.vehicle .share').bounding_box()
        assert share['x']>=bounds['x']+bounds['width'],(bounds,share)
        if width==390:
            buy=tab.locator('.summary a.primary').bounding_box()
            nav=tab.locator('.dock').bounding_box()
            assert buy['y']+buy['height']<nav['y'],(buy,nav)
        click('.vehicle .like')
        click('.vehicle .like')
        click('.summary a[href^="compare"]')
        tab.wait_for_selector('.versus')
        tab.select_option('select[name=car1]','corolla')
        tab.locator('input[type=range]').focus()
        tab.keyboard.press('ArrowRight')
        assert '۲۶' in tab.locator('.clearance').inner_text(), tab.locator('.clearance').inner_text()
        widthOK()
        snap('compare')
        click('a[href^="review.html?car="]')
        tab.wait_for_selector('#enquiry')
        assert tab.locator('select[name=car]').input_value()=='xc90'
        tab.select_option('select[name=branch]','3')
        tab.fill('textarea','هماهنگی بازدید برای پنجشنبه')
        click('button[type=submit]')
        tab.wait_for_selector('.draft-body')
        assert tab.locator('a[href^="sms:"]').first.get_attribute('href').startswith('sms:+989145979000')
        widthOK()
        tab.reload()
        tab.wait_for_selector('.draft-body')
        assert 'پنجشنبه' in tab.locator('.draft-body').inner_text()
        snap('draft')
        click('nav a[href="saved.html"]')
        tab.wait_for_selector('.card')
        assert tab.locator('.card').count()==1
        snap('saved')
        click('.card .like')
        assert tab.locator('.card').count()==0
        click('nav a[href="cars.html"]')
        click('.tabs a[href="suv.html"]')
        tab.wait_for_url('**/suv.html')
        tab.wait_for_function('document.querySelectorAll(".card").length===2')
        assert tab.locator('.card').count()==2
        tab.fill('input[type=search]','xc ۹۰')
        assert tab.locator('.card').count()==1
        tab.fill('input[type=search]','wrong')
        assert tab.locator('.empty').count()==1
        click('button[data-act=search]')
        tab.fill('dialog input','کرولا')
        click('dialog a[href="corolla.html"]')
        tab.wait_for_url('**/corolla.html')
        tab.go_back()
        tab.wait_for_selector('.tabs')
        click('button[data-act=call]')
        assert tab.locator('dialog a[href^="tel:"]').count()==3
        tab.keyboard.press('Escape')
        tab.wait_for_selector('dialog',state='hidden')
        click('nav a[href="studio.html"]')
        tab.wait_for_selector('.branches article',timeout=5000)
        widthOK()
        assert tab.locator('.branches article').count()==5
        snap("branches")
        tab.locator('footer').scroll_into_view_if_needed()
        tab.evaluate("window.scrollTo(0,document.body.scrollHeight)")
        snap('footer')
        click('[data-act=install]')
        assert 'Add to Home Screen' in tab.locator('dialog').inner_text()
        assert not errors,errors
        if engine=='chrome' and width==390:
            m=ctx.request.get(base+'app.webmanifest').json()
            assert m['name']=='Lachin Khodro' and m['scope']=='./' and m['start_url']=='./'
            for i in m['icons']:
                assert ctx.request.get(base+i['src']).ok
            for name in ['index','cars','suv','sedan','saved','studio','history','compare','review','xc90','xc60','s90','e300','jetta','corolla']:
                resp=ctx.request.get(base+name+'.html')
                assert resp.ok and 'apple-touch-icon' in resp.text(),name
            tab.wait_for_function('!!navigator.serviceWorker.controller',timeout=20000)
            ctx.set_offline(True)
            tab.goto(base+'e300.html')
            tab.wait_for_selector('.summary')
            assert 'E300' in tab.locator('h1').inner_text()
            print('15 live pages, service worker, offline detail and manifest passed',flush=True)
        print(engine,width,'PASS',flush=True)
    except Exception as e:
        print(engine,width,'FAIL',str(e),errors,flush=True)
        traceback.print_exc()
        failed.append((engine,width,str(e)[:250],errors))
        try:snap('fail')
        except:pass
    finally:ctx.close()
with sync_playwright() as pw:
    mode=sys.argv[1]
    browser=pw.webkit.launch() if mode=='webkit' else pw.chromium.launch(channel='chrome')
    for w in ([390] if mode=='webkit' else [390]):
        check(browser,w,mode)
    browser.close()
print(failed,flush=True)
if failed:sys.exit(1)
