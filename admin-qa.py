import time,requests,json,concurrent.futures
from playwright.sync_api import sync_playwright
root="https://alphaagencydubai.github.io/lachin-admin/"
show="https://alphaagencydubai.github.io/lachin-khodro/"
for i in range(25):
 try:
  if "static-02" in requests.get(root+"sw.js",timeout=7).text and "Lachin Admin" in requests.get(root,timeout=8).text and 'uploadPhoto' in requests.get(root+'desk.js',timeout=8).text:break
 except Exception:pass
 time.sleep(6)
else:raise SystemExit('Not live yet')
def check(url):
 r=requests.get(url,timeout=15)
 assert r.ok,(url,r.status_code)
 return r
manifest=check(root+"app.webmanifest").json()
assert manifest["name"]=="Lachin Admin" and manifest["scope"]=="./"
urls=['desk.css','data.js','desk.js','icon-180.png','icon-192.png','icon-512.png','logo.svg','cars.webp','hero.webp','alpha.png','sw.js','Vazirmatn.woff2']
with concurrent.futures.ThreadPoolExecutor(6) as pool:
 list(pool.map(check,[root+f for f in urls]))
assert "cabin.js" in check(show).text and 'lachin-admin' not in check(show).text
assert "lachin-khodro-showroom" in check(show+"sw.js").text
print("Live Pages resources OK, showroom still independent")
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome")
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,locale='fa-IR',timezone_id='Asia/Tehran')
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.set_default_timeout(16000)
 p.goto(root)
 p.wait_for_selector(".tile")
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