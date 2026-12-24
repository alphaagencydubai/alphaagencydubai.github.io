import requests, sys,os,threading,http.server,functools,re,time,pathlib
from playwright.sync_api import sync_playwright
from pathlib import Path
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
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
 b=pw.chromium.launch()
 for width in (1440,390,320,768,1070):
  p=b.new_page(viewport={'width':width,'height':900 if width>450 else 844},locale='fa-IR',has_touch=width<800,is_mobile=width<800)
  p.on('pageerror',lambda e:print("ERROR",e))
  p.goto(root)
  p.set_default_timeout(5000)
  p.wait_for_selector("h1")
  for r in ['home','customers','tasks','cars','site','reports','settings','preview']:
   p.goto(root+'#'+r)
   p.wait_for_timeout(130)
   if width in [1440,390] and r in ['home','cars','site','customers']:
    snap(p,r+str(width))
   print(width,r,p.locator("h1").first.text_content(),p.evaluate("document.documentElement.scrollWidth"))
  visit(p,'customers')
  p.locator('.records button').first.click()
  if width in (1440,390):snap(p,'lead'+str(width))
  p.close()
 b.close()
