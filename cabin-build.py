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


choices=[70307377,70294130,70326861,29242505,70271259,70307977,28697955,29374594,28661351,70351801,29177953,28997252,70345407]
def get360(n):
 imgs=[]
 for param in ['Driver','BackSeat']:
  try:
   a=photo(f'https://img2.carmax.com/assets/{n}/360-images/S-I-360{param}.jpg')
   if a.width!=2*a.height:imgs.append(None);continue
   a.thumbnail((265,132))
   imgs.append(a)
  except:imgs.append(None)
 return imgs
rows=pool(get360,choices,4)
def hero(n):
 try:return photo(f'https://img2.carmax.com/assets/{n}/hero.jpg?width=400&height=300')
 except:return None
sheet("jets",[row+[im] for row,im in zip(rows,pool(hero,choices))],[str(n) for n in choices],250,114)
picks={"xc90":29134993,"xc60":29289621,"e300":70346222,"s90":28514532,"corolla":29169040,"jetta":70294130}
def picUrl(n,path):return f'https://img2.carmax.com/assets/{n}/'+path
def gridPhoto(job):
 k,j=job
 try:return photo(picUrl(picks[k],'image/%d.jpg?width=400&height=300'%j))
 except:return None
nos=list(range(1,21))
for k,n in picks.items():
 if k not in ['s90','e300','jetta']:continue
 imgs=pool(gridPhoto,[(k,j) for j in nos])
 sheet(k+"-list",[imgs[i:i+5] for i in range(0,20,5)],[k+' : '+str(i+1)+' to '+str(i+5) for i in range(0,20,5)],174,114)
