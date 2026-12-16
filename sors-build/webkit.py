from pathlib import Path
import os, threading, functools,http.server,time,io
from playwright.sync_api import sync_playwright
from PIL import Image
old=Path(os.environ['RUNNER_TEMP'])/'sors-cafe'
new=Path('out/sors-cafe')
def files(root):
    return {f.relative_to(root) for f in root.rglob('*') if f.is_file()}
assert files(old)==files(new)
for path in files(old):
    if path.as_posix() in ['media/app.js','media/site.css']: continue
    content=(new/path).read_bytes()
    if path.name=='index.html':
        assert content.count(b'?v=ink44')==2
        content=content.replace(b'?v=ink44',b'')
    assert content==(old/path).read_bytes(),path
print('Site scope verified. Only motion assets and cache version references changed.')
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory='out'))
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:%s/sors-cafe/'%server.server_port
with sync_playwright() as pw:
    browser=pw.webkit.launch()
    checks=[]
    for w,h in [(390,844),(844,390),(375,812)]:
        page=browser.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True)
        page.set_default_timeout(10000)
        problems=[]
        page.on('pageerror',lambda e:problems.append(str(e)))
        page.add_init_script("""window.testFrames=0;requestAnimationFrame(function tick(){window.testFrames++;requestAnimationFrame(tick)})""")
        page.goto(base)
        page.locator('#intro.playing').wait_for()
        start=time.monotonic()
        strip=Image.new('RGB',(3*w,2*h))
        visible=[]
        for i,t in enumerate([.33,.81,1.49,2.13,3,3.8]):
            page.wait_for_timeout(max(0,(t-time.monotonic()+start)*1000))
            raw=page.screenshot(type='jpeg',quality=90)
            frame=Image.open(io.BytesIO(raw))
            strip.paste(frame,((i%3)*w,(i//3)*h))
            def white(rect):
                return sum(1 for r,g,b in frame.crop(rect).getdata() if r>214 and g>225 and b>224)
            dots=white((w//2-120,int(h*.16),w//2+120,int(h*.76)))
            signature=white((w//2-110,int(h*.79),w//2+110,h))
            stamp=page.evaluate("[performance.now(),window.testFrames,document.timeline.currentTime,document.querySelector('#intro')?.getAnimations()[0]?.currentTime,getComputedStyle(document.querySelector('#intro .alpha')||document.body).opacity]")
            print(w,t,stamp,dots,signature,flush=True)
            visible.append((dots,signature))
        strip.thumbnail((1280,1280))
        strip.save('qa/ink-webkit-%d.jpg'%w,quality=88)
        checks.append(max(x[0] for x in visible[0:2])>200)
        checks.append(any(dots>800 and signature>120 for dots,signature in visible[1:5]))
        page.locator('#intro').wait_for(state='hidden',timeout=2000)
        assert not problems, problems
        assert page.locator('header .brand img').evaluate("e=>getComputedStyle(e).opacity")=='1'
        page.reload()
        page.locator('#intro.playing').tap(position={'x':90,'y':210})
        page.locator('#intro').wait_for(state='hidden',timeout=1200)
        page.locator('.tagline button').tap()
        assert page.locator('#query').is_visible()
        page.close()
        print('Passed mobile WebKit',w,h)
    browser.close()
    assert all(checks),checks
server.shutdown()
