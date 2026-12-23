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
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 tab=b.new_page(viewport={'width':1440,'height':960})
 seen=[]
 def pics(r):
  url=r.url.split('?')[0]
  if 'img2.carmax.com/' in url and '29090987' in url and r.url not in seen:seen.append(r.url)
 tab.on("response",pics)
 tab.goto('https://www.carmax.com/car/29090987',wait_until="domcontentloaded",timeout=35000)
 tab.wait_for_timeout(3400)
 print(tab.locator("body").inner_text()[:750])
 print(tab.locator("button").evaluate_all("els=>els.map(e=>e.getAttribute('aria-label')||e.innerText).filter(x=>x).slice(0,25)"))
 tab.screenshot(path=str(qa/'listing.jpg'),quality=65)

 tab.locator('button[data-id="btn-int-gallery"]').first.click(timeout=12000)
 tab.wait_for_timeout(4400)
 print(tab.locator('body').inner_text()[-550:])
 print(tab.locator('canvas').count())
 print([x for x in seen if '360' in x or 'inter' in x.lower()][:4],seen[:6],seen[-6:])
 tab.screenshot(path=str(qa/'cockpit.jpg'),quality=60)
 (qa/'shots.json').write_text(json.dumps(seen))
 b.close()