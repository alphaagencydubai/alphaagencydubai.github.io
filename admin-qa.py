import requests, sys,os,threading,http.server,functools,re,time,pathlib
from playwright.sync_api import sync_playwright
from pathlib import Path
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
os.chdir(".")
server=http.server.ThreadingHTTPServer(('127.0.0.1',0), Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
root='http://127.0.0.1:%d/lachin-admin/'%server.server_port
Path("admin-proof").mkdir(exist_ok=True)
def snap(p,name):
 p.evaluate('document.fonts.ready')
 p.wait_for_timeout(400)
 p.screenshot(path="admin-proof/"+name+".jpg",quality=78)
def size(p):
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth,location.hash]")
def visit(p,r):
 p.goto(root+'#'+r)
 p.wait_for_function("location.hash==='#"+r+"'")
 p.wait_for_timeout(130)
 size(p)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome")
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,locale='fa-IR',timezone_id='Asia/Tehran')
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.set_default_timeout(16000)
 p.goto(root)
 p.wait_for_selector(".tile")
 p.evaluate("navigator.serviceWorker.register('./sw.js', {scope:'./'}).then(r=>r.scope)")
 for tick in range(60):
  if p.evaluate("!!navigator.serviceWorker.controller"):break
  p.wait_for_timeout(250)
 else:raise AssertionError("service worker did not activate")
 assert p.evaluate("navigator.serviceWorker.controller.scriptURL") == root+'sw.js'
 assert p.locator('[name=branchTop] option').count()==6
 p.tap('.dock [href="#customers"]')
 p.wait_for_selector('button.tr')
 p.locator('button.tr').first.tap()
 p.wait_for_selector(".leadhead")
 p.tap('[data-a=close]')
 p.wait_for_selector('dialog',state='hidden')
 p.tap('.dock [href="#cars"]')
 p.wait_for_selector('.vehicles')
 assert p.locator('article.vcard').count()==6
 p.tap('.dock [data-a="more"]')
 p.tap('dialog [href="#site"]')
 p.tap('main [href="#preview"]')
 p.wait_for_selector('.preview')
 p.tap('.showhero [data-a^="request:"]')
 p.wait_for_selector('dialog [name=phone]')
 p.tap('dialog [data-a="close"]')
 p.wait_for_selector('dialog',state='hidden')
 print('before',p.url,p.evaluate("caches.keys()"))
 p.on("requestfailed", lambda r: print('failed',r.url,r.failure))
 p.context.set_offline(True)
 p.reload()
 p.wait_for_selector('.preview')
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
 p.goto(root+'index.html#home')
 p.wait_for_selector('h1')
 assert p.locator('.tile').count()==4
 print("Mobile touch navigation, admin scope, 5 branches, 6 vehicles, preview, offline restart and actions passed")
 assert not errors,errors
 b.close()