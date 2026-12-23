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
  if ('29180554' in url or '360' in url) and 'image' in r.headers.get('content-type','') and r.url not in seen:seen.append(r.url)
 tab.on("response",pics)
 tab.goto('https://www.carmax.com/car/29180554',wait_until="domcontentloaded",timeout=35000)
 tab.wait_for_timeout(3400)
 print(tab.locator("body").inner_text()[:750])
 print(tab.locator("button").evaluate_all("els=>els.map(e=>e.getAttribute('aria-label')||e.innerText).filter(x=>x).slice(0,25)"))
 tab.screenshot(path=str(qa/'listing.jpg'),quality=65)


 def chosen():
  print(tab.locator("img").evaluate_all("els=>els.filter(e=>e.alt&&e.src.includes('29180554')).map(e=>[e.alt,e.src.split('?')[0]]).slice(-26)"))
 try:
  tab.mouse.click(421,425)
  tab.wait_for_timeout(2100)
  chosen()
  tab.mouse.click(938,650)
  tab.wait_for_timeout(3500)
  print(tab.locator('body').inner_text()[-300:])
  print(tab.locator('canvas').count())
  print([x for x in seen if '360' in x or 'inter' in x.lower()][:3],seen[:4],seen[-6:])
  tab.screenshot(path=str(qa/'cockpit.jpg'),quality=60)
 finally:
  (qa/'shots.json').write_text(json.dumps(seen))
 b.close()
def sheet(name,rows,labels,w=215,h=136):
 n=len(rows);m=max(len(row) for row in rows)
 out=Image.new("RGB",(m*w,n*(h+17)),'#09243c')
 draw=ImageDraw.Draw(out)
 for i,(row,label) in enumerate(zip(rows,labels)):
  y=(h+17)*i
  draw.text((3,y+2),str(label),fill='#fff')
  for j,im in enumerate(row):
   if im is None:continue
   tmp=im.copy()
   tmp.thumbnail((w-1,h),Image.Resampling.LANCZOS)
   out.paste(tmp,(w*j+(w-tmp.width)//2,y+17+(h-tmp.height)//2))
 out.save(qa/(name+'.jpg'),quality=84,optimize=True)

cand={"xc90":[29090987,29364215,29134993,28987652],"xc60":[29289621,28897659,29180554,28578246],"s90":[70350239,70344734,70406041,70295991,28514532,28335007],"e300":[29072024,70346222,70321484,70251023,28619656],"corolla":[29169040,28911051,28990099,29105854],"jetta":[29015740,29195285,28970343,29391301]}
for k,ids in cand.items():
 def frames(n):
  try:
   return photo('https://img2.carmax.com/assets/%s/hero.jpg?width=400&height=300'%n)
  except Exception as e:print(str(e)[:120])
 sheet(k,[pool(frames,ids)],['   '.join(str(x) for x in ids)],220,150)