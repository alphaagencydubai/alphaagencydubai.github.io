from pathlib import Path
from io import BytesIO
from PIL import Image,ImageDraw
from bs4 import BeautifulSoup
import requests, json, re, html, sys
from concurrent.futures import ThreadPoolExecutor
qa=Path("cabin-qa")
site=Path("lachin-khodro")
def fetch(url):
 r=requests.get(url,timeout=16)
 r.raise_for_status()
 return r
def photo(url):
 return Image.open(BytesIO(fetch(url).content)).convert('RGB')
def pool(f,items,n=4):
 with ThreadPoolExecutor(n) as worker:return list(worker.map(f,items))
import subprocess
def snapshots():
 manifest=json.loads((site/'app.webmanifest').read_text())
 assert manifest['short_name']==manifest['name']=='Lachin Khodro'
 for icon in manifest['icons']:
  im=Image.open(site/icon['src'])
  assert 'x'.join(map(str,im.size))==icon['sizes']
 assert Image.open(site/'icon-180.png').size==(180,180)
 for script in ['views.js','app.js','cabin.js','sw.js']:
  subprocess.run(['node','--check',str(site/script)],check=True)
 code=(site/'views.js').read_text()+"""
console.log(JSON.stringify(Object.fromEntries(Object.keys(titles).map(id=>[id,renderPage(id)]))))"""
 pages=json.loads(subprocess.check_output(['node'],input=code.encode()))
 assert len(pages)==15
 for name,body in pages.items():
  f=site/(name+'.html')
  doc=f.read_text()
  doc=doc.split('<div id="app">')[0]+'<div id="app">'+body+'</div><dialog'+doc.split('</div><dialog',1)[1]
  doc=doc.replace('hero.png','hero.webp').replace('<script defer src="cabin.js"></script>','').replace('<script defer src="app.js"></script>','<script defer src="cabin.js"></script><script defer src="app.js"></script>')
  assert 'name="apple-mobile-web-app-title" content="Lachin Khodro"' in doc and 'icon-180.png' in doc
  for tag in BeautifulSoup(doc,"html.parser").select('[src]'):
   assert (site/tag['src']).is_file(), tag['src']
  f.write_text(doc)
 print('PWA metadata, icons and all 15 HTML pages verified')
import sys
if 'webkit' not in sys.argv:snapshots()
from playwright.sync_api import sync_playwright
import http.server,threading,os,time,traceback
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
root=f'http://127.0.0.1:{server.server_port}/lachin-khodro/'
def checks(browser,engine,width,live=False):
 isMobile=width<=430
 p=browser.new_page(viewport={'width':width,'height':844 if isMobile else 913},has_touch=isMobile,is_mobile=isMobile,locale='fa-IR',reduced_motion='no-preference',device_scale_factor=1)
 name=engine+str(width)+('-live' if live else '')
 def snap(t):
  p.wait_for_timeout(340)
  p.screenshot(path=str(qa/(name+'-'+t+'.jpg')),quality=82)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r: errors.append(str(r.status)+r.url) if r.status>=400 and r.url.startswith(root) else None)
 p.set_default_timeout(11500)
 def ready(kind="canvas"):
  p.wait_for_selector("#tour .lens[aria-busy=false] "+kind,timeout=18000)
  p.wait_for_timeout(360)
 def checkFit():
  assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
 try:
  p.goto(root,timeout=15000)
  p.wait_for_selector('#boot',state='detached')
  p.wait_for_selector('.headline .enter-cabin')
  checkFit()
  snap('home')
  p.click('.headline a')
  p.wait_for_selector('.vehicle .enter-cabin')
  p.wait_for_timeout(550)
  checkFit()
  snap('detail')
  if isMobile:
   print(name,'action offset',p.evaluate("document.querySelector('.dock').getBoundingClientRect().top-document.querySelector('.summary .primary').getBoundingClientRect().bottom"))
  p.click('.vehicle .enter-cabin')
  ready()
  print(name,'tour',p.evaluate("document.querySelector('.stage canvas').width"),p.url)
  snap('driver')
  assert p.locator('[data-cmd=share]').is_visible()
  p.mouse.click(170,280)
  p.wait_for_selector('#tour.bare')
  p.mouse.click(170,280)
  p.wait_for_selector('#tour:not(.bare)')
  p.mouse.move(width*.57,320)
  p.mouse.down()
  p.mouse.move(width*.28,270,steps=8)
  p.mouse.up()
  p.wait_for_timeout(600)
  snap('pan')
  p.click('[data-cmd=plus]')
  p.wait_for_selector("[data-cmd=minus]:enabled")
  p.click('[data-cmd=reset]')
  p.click('[data-idx="1"]')
  ready()
  snap('seat')
  p.click('[data-idx="2"]')
  ready('img')
  snap('photo')
  p.click('[data-cmd=close]')
  p.wait_for_selector('#tour',state='detached')
  assert not '#' in p.url
  p.click('.previews button:nth-child(3)')
  ready('img')
  p.evaluate("history.back()")
  p.wait_for_selector('#tour',state='detached')
  p.wait_for_timeout(500)
  p.click('[data-act=install]')
  p.wait_for_selector('.launcher')
  assert 'Lachin Khodro' in p.locator('.launcher').inner_text()
  p.keyboard.press('Escape')
  p.wait_for_selector('dialog',state='hidden')
  if width==390 and engine=='chrome':
   for slug in ['xc90','s90','e300','xc60','jetta','corolla']:
    p.goto(root+slug+'.html#cabin-'+slug)
    ready()
    print(slug,'visible',flush=True)
    assert p.locator('.filmstrip button').count()==12
    snap(slug)
    p.click('[data-idx="1"]')
    ready()
    p.keyboard.press('Escape')
    p.wait_for_selector('#tour',state='detached')
   p.wait_for_timeout(350)
   assert p.evaluate("!!navigator.serviceWorker.controller")
   p.context.set_offline(True)
   p.goto(root+'xc90.html#cabin-xc90')
   ready()
   print('Offline cabin passed')
  assert not errors,errors
  print(name,'PASS')
  return True
 except Exception as e:
  print('FAIL',name,errors,str(e)[:750])
  traceback.print_exc(limit=2)
  try:snap('fail')
  except:pass
  return False
 finally:p.context.close()
import sys
if __name__=='__main__':
 with sync_playwright() as pw:
  if 'webkit' in sys.argv:
   b=pw.webkit.launch()
   result=[checks(b,'webkit',390)]
  else:
   b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
   result=[checks(b,'chrome',w) for w in [390,1440]]
  b.close()
  assert all(result)
