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

import numpy as np
assets=site/'cabin'
def projection(src,yaw,pitch,hFov=102,width=440,height=285):
 y,x=np.mgrid[:height,:width]
 r=2*np.tan(np.deg2rad(hFov)/2)/width
 u=(x-width/2)*r
 v=(height/2-y)*r
 sn,cs=np.sin(np.deg2rad(pitch)),np.cos(np.deg2rad(pitch))
 z=cs-v*sn
 a=np.arctan2(u,z)+np.deg2rad(yaw)
 b=np.arctan2(sn+v*cs,np.hypot(u,z))
 i=np.int32((a/(2*np.pi)+.5)*src.width)%src.width
 j=np.int32((.5-b/np.pi)*src.height).clip(0,src.height-1)
 return Image.fromarray(np.asarray(src)[j,i])
def collect(job):
 k,index=job
 v=selections[k]
 filename=v['files'][index]
 number=v['stock']
 directory=assets/k
 directory.mkdir(parents=True,exist_ok=True)
 path='360-images/S-I-360'+('Driver' if index==0 else 'BackSeat')+'.jpg' if index<2 else 'image/'+str(filename)+'.jpg'
 url='https://img2.carmax.com/assets/%s/%s'%(number,path)
 name=('open' if index==0 else 'rear') if index<2 else 'p'+str(filename)
 orig=directory/(name+'.webp');thumb=directory/(name+'-t.webp')
 if orig.exists() and thumb.exists():return Image.open(thumb).convert('RGB')
 try:
  im=photo(url)
  assert im.width>=1000,(url,im.size)
  if index<2:
   assert im.width==2*im.height
   small=projection(im,*v['aim'][index],width=670,height=440)
  else:
   im.thumbnail((1760,1320),Image.Resampling.LANCZOS)
   small=im.copy()
  im.save(orig,quality=89 if index<2 else 87,method=4)
  small.thumbnail((320,210),Image.Resampling.LANCZOS)
  small.save(thumb,quality=84,method=4)
  return small
 except Exception as e:print('photo unavailable',k,name,str(e));return None

selections={"xc90":{"stock":29134993,"year":2024,"trim":"B5 Plus Bright Theme","paint":"نقره‌ای","aim":[[9,-29],[0,-11]],"files":["open","rear",10,11,12,15,18,21,13,22,1,2]},"xc60":{"stock":29289621,"year":2021,"trim":"T6 Inscription","paint":"آبی تیره","aim":[[10,-24],[0,-11]],"files":["open","rear",10,11,12,15,19,22,13,23,1,2]},"e300":{"stock":70346222,"year":2019,"trim":"E 300","paint":"خاکستری","aim":[[10,-24],[0,-11]],"files":["open","rear",10,11,12,15,18,21,13,22,1,2]},"s90":{"stock":28514532,"year":2023,"trim":"B6 Ultimate","paint":"خاکستری تیره","aim":[[9,-22],[0,-11]],"files":["open","rear",10,11,12,16,18,21,13,22,1,2]},"corolla":{"stock":29169040,"year":2023,"trim":"LE","paint":"سفید","aim":[[8,-26],[0,-11]],"files":["open","rear",10,11,12,16,18,20,13,21,1,2]},"jetta":{"stock":29374594,"year":2024,"trim":"SE","paint":"قرمز","aim":[[6,-28],[0,-11]],"files":["open","rear",10,11,12,15,17,20,13,21,1,2]}}
for k,v in selections.items():
 for _ in range(2):
  thumbs=pool(collect,[(k,j) for j in range(len(v['files']))],3)
  if all(thumbs):break
 assert all(thumbs)
 sheet(k+'-all',[thumbs[:6],thumbs[6:]],[k+' '+str(v['stock']),str(v['files'][6:])],180,110)
 for j,name in enumerate(['open','rear']):
  im=Image.open(assets/k/(name+'.webp'))
  assert im.size==(5000,2500)
  print(k,name,im.size)
for f in (assets/'jetta').glob("p1[68]*.webp"):f.unlink()
print("webps",len(list(assets.rglob("*.webp"))))
