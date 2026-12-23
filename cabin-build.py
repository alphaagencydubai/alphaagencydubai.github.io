from pathlib import Path
from playwright.sync_api import sync_playwright
import time,requests,json,re,concurrent.futures
root="https://alphaagencydubai.github.io/lachin-khodro/"
for attempt in range(22):
 try:
  if "cabin.js" in requests.get(root,timeout=7).text and 'showroom-v4' in requests.get(root+"sw.js",timeout=7).text:break
 except Exception:pass
 time.sleep(6)
else:raise SystemExit('Live version not yet visible')
def validate(key):
 r=requests.get(root+key+'.html',timeout=13)
 assert r.ok and 'apple-mobile-web-app-title" content="Lachin Khodro"' in r.text and 'cabin.js' in r.text,key
with concurrent.futures.ThreadPoolExecutor(4) as worker:
 list(worker.map(validate,'index xc90 xc60 s90 e300 jetta corolla compare studio cars sedan suv saved review history'.split()))
m=requests.get(root+'app.webmanifest',timeout=10).json()
assert m['display']=='standalone' and m['name']==m['short_name']=='Lachin Khodro'
for f in ['icon-180.png','icon-192.png','icon-512.png']:
 assert requests.get(root+f,timeout=10).content[1:4]==b'PNG'
print('15 HTML pages, app name, icons, manifest and worker confirmed.')
with sync_playwright() as pw:
 import sys
 b=pw.webkit.launch() if 'webkit' in sys.argv else pw.chromium.launch(channel="chrome",args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='fa-IR')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('response',lambda r:errors.append(r.url) if r.status>=400 and r.url.startswith(root) else None)
 p.set_default_timeout(15000)
 p.goto(root)
 p.wait_for_selector('#boot',state='detached')
 p.wait_for_selector('.headline .enter-cabin')
 if 'webkit' not in sys.argv:p.wait_for_function("!!navigator.serviceWorker.controller")
 p.tap('.headline .enter-cabin')
 p.wait_for_selector('#tour canvas')
 p.tap('[data-cmd=close]')
 p.wait_for_selector('#tour',state='detached')
 for i,key in enumerate(['xc90','e300','s90','corolla','jetta','xc60']):
  if 'webkit' in sys.argv and i>=2:break
  p.goto(root+key+'.html#cabin-'+key)
  p.wait_for_selector('#tour .lens[aria-busy=false] canvas')
  assert p.locator('.filmstrip button').count()==12
  p.tap('[data-cmd=plus]')
  p.wait_for_selector('[data-cmd=minus]:enabled')
  p.tap('[data-cmd=reset]')
  p.tap('[data-idx="1"]')
  p.wait_for_selector('#tour .lens[aria-busy=false] canvas')
  p.tap('[data-idx="2"]')
  p.wait_for_selector('#tour .lens[aria-busy=false] img')
  p.tap('[data-cmd=close]')
  p.wait_for_selector('#tour',state='detached')
  print(key,'both panoramic views and dashboard OK')
 if 'webkit' not in sys.argv:
  p.wait_for_function("!!navigator.serviceWorker.controller")
  p.context.set_offline(True)
  p.goto(root+'xc90.html#cabin-xc90')
  p.wait_for_selector('#tour .lens[aria-busy=false] canvas')
  print('Offline previously viewed XC90 passed')
 assert not errors,errors
 b.close()
