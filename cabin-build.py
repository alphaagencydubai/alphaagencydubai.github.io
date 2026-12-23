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

def sample(u):
 try:
  r=fetch(u)
  if 'image' in r.headers.get("content-type",""):
   a=Image.open(BytesIO(r.content));print(u,a.size);return
  t=html.unescape(r.text.replace('\\/','/'))
  print(u,len(t),BeautifulSoup(t,"html.parser").title, list(dict.fromkeys(re.findall('https://img[0-9]?.carmax.com/[^" <]+',t)))[:5])
  if "/car/" in u:
   for w in ['interior360','360interior','panorama','interiorSpin','interior\\W','sphere','360\\W','spin\\W','photoUrl']:
    print(w, [m.group()[:300] for m in re.finditer('.{0,60}'+w+'.{0,100}',t,flags=re.I)][:4])
   print([p.get('src') for p in BeautifulSoup(t,'html.parser').select("script[src]") if p.get('src') and 'carmax' in p.get('src')][:15])
  elif "/cars/" in u:
   print(re.findall('.{0,40}stockNumber.{0,100}',t)[:2])
 except Exception as e:print(u,str(e)[:180])
pool(sample,['https://www.carmax.com/car/29090987','https://www.carmax.com/cars/volvo/xc90/silver','https://img2.carmax.com/assets/29090987/hero.jpg?width=1600&height=1200','https://img2.carmax.com/img/vehicles/29090987/9.jpg'])