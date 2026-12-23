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

pages={"xc90":"volvo/xc90/silver","xc60":"volvo/xc60/blue","s90":"volvo/s90/gray","e300":"mercedes-benz/e300/gray","jetta":"volkswagen/jetta/red","corolla":"toyota/corolla/white"}
def inventory(item):
 key,p=item
 try:
  resp=fetch('https://www.carmax.com/cars/'+p)
  listings=json.JSONDecoder().raw_decode(resp.text.split('const cars = ')[1])[0]
  if key=='xc90':print(list(listings[0].keys()))
  ks=['year','model','exteriorColor','interiorColor','trim','stockNumber','imageCount']
  return key,[[v.get(k) for k in ks] for v in listings if v.get('year',0)>=2017]
 except Exception as e:print(key,str(e));return key,[]
result=dict(pool(inventory,pages.items()))
(qa/'index.json').write_text(json.dumps(result))
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 tab=b.new_page(viewport={'width':1440,'height':960})
 seen=[]
 def pics(r):
  url=r.url.split('?')[0]
  if r.request.resource_type=='image' and '29090987' in url and r.url not in seen:seen.append(r.url)
 tab.on("response",pics)
 tab.goto('https://www.carmax.com/car/29090987',wait_until="domcontentloaded",timeout=35000)
 tab.wait_for_timeout(3400)
 print(tab.locator("body").inner_text()[:750])
 print(tab.locator("button").evaluate_all("els=>els.map(e=>e.getAttribute('aria-label')||e.innerText).filter(x=>x).slice(0,25)"))
 tab.screenshot(path=str(qa/'listing.jpg'),quality=65)
 for i in range(2):
  for el in tab.locator("button,[role=tab],a").all():
   if el.is_visible() and re.search(('interior|look inside|see inside' if i else 'photos|gallery|360|view all media'),(el.get_attribute('aria-label') or el.inner_text()) or '',re.I):
    print('Display:',el.inner_text()[:60]);el.click(timeout=5000);tab.wait_for_timeout(2100);break
  print(tab.locator("button").evaluate_all("els=>els.map(e=>e.getAttribute('aria-label')||e.innerText).filter(x=>x).slice(0,20)"))
  tab.screenshot(path=str(qa/('listing%d.jpg'%i)),quality=65)
 print(seen[:9],seen[-7:])
 (qa/'shots.json').write_text(json.dumps(seen))
 b.close()
