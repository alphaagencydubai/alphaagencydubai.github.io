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

try:
 r=fetch("https://360viewer.carmax.com/")
 t=r.text
 print(BeautifulSoup(t,"html.parser").title)
 print([s.get('src') for s in BeautifulSoup(t,"html.parser").select("script[src]")])
 print('\n'.join(l.strip()[:250] for l in t.split('\n') if re.search(r'img2|stockNumber|\.jpg|\.webp|equirectangular|panorama|\.png',l))[:2200])
except Exception as e: print(str(e))
picks={"xc90":29134993,"xc60":29289621,"e300":29072024,"s90":70350239,"corolla":29169040,"jetta":28970343}
def test(n):
 imgs=[]
 for path in ['360-images/S-I-360Driver.jpg','360-images/S-I-360BackSeat.jpg']:
  try:
   a=photo('https://img2.carmax.com/assets/%s/'%n+path)
   print(n,path,a.size)
   a.thumbnail((450,230))
   imgs.append(a)
  except Exception as e:print(n,str(e)[:110]);imgs.append(None)
 return imgs
sheet("test",pool(test,picks.values()),list(picks),405,176)
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 tab=b.new_page(viewport={'width':1440,'height':960})
 seen=[]
 def pics(r):
  url=r.url.split('?')[0]
  if ('29134993' in url or '360' in url) and 'image' in r.headers.get('content-type','') and r.url not in seen:seen.append(r.url)
 tab.on("response",pics)
 tab.goto('https://www.carmax.com/car/29134993',wait_until="domcontentloaded",timeout=35000)
 tab.wait_for_timeout(3400)
 print(tab.locator("body").inner_text()[:750])
 print(tab.locator("button").evaluate_all("els=>els.map(e=>e.getAttribute('aria-label')||e.innerText).filter(x=>x).slice(0,25)"))
 tab.screenshot(path=str(qa/'listing.jpg'),quality=65)


 def chosen():
  print(tab.locator("img").evaluate_all("els=>els.filter(e=>e.alt&&e.src.includes('29134993')).map(e=>[e.alt,e.src.split('?')[0]]).slice(-26)"))
 try:
  tab.mouse.click(450,415)
  tab.wait_for_timeout(2100)
  chosen()
  print('buttons: ',tab.locator('button,[role=tab]').evaluate_all("els=>els.map(e=>[e.getAttribute('aria-label'),e.innerText,e.getBoundingClientRect().x,e.getBoundingClientRect().y]).filter(e=>/inside|interior|driver 360|360 interior/i.test(e.join(''))).slice(-10)"))
  els=tab.get_by_text(re.compile('^Inside$|^Interior$|360. Interior|Interior 360|360. Inside',re.I)).all()
  for el in els[::-1]:
   if el.is_visible():
    try:
     el.click(timeout=1500);break
    except:pass
  tab.wait_for_timeout(1100)
  for el in tab.locator('img[alt*="360" i],img[src*="360Driver"]').all()[::-1]:
   if el.is_visible() and 'Driver' in str(el.get_attribute('src')):
    try:
     el.click(timeout=1300);break
    except:pass
  tab.wait_for_timeout(3500)
  print(tab.locator('body').inner_text()[-300:])
  print(tab.locator('canvas').count())
  print([x for x in seen if 'inter' in x.lower() or '360-images' in x.lower()][-8:],seen[-2:])
  tab.screenshot(path=str(qa/'cockpit.jpg'),quality=60)
 finally:
  (qa/'shots.json').write_text(json.dumps(seen))
 b.close()
