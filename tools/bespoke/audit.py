"""Audit all branded static routes, local media references, manifests and design records."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit,unquote
from collections import Counter
import json
root=Path(__file__).resolve().parents[2]/'concepts'
class Page(HTMLParser):
 def __init__(self):
  super().__init__();self.urls=[];self.h1=0;self.manifest=False;self.touch=False;self.tit=False
 def handle_starttag(self,tag,attributes):
  a=dict(attributes)
  if tag=='h1':self.h1+=1
  if tag=='meta' and a.get('name')=='apple-mobile-web-app-title':self.tit=bool(a.get('content'))
  if tag=='link':self.manifest|=a.get('rel')=='manifest';self.touch|=a.get('rel')=='apple-touch-icon'
  for k in ('src','href'):
   if a.get(k):self.urls.append(a[k])
def audit():
 names=set();palettes=set();counts=Counter();errors=[]
 for f in sorted(root.glob('*/brand.js')):
  d=json.loads(f.read_text()[13:-2]);folder=f.parent
  def check(condition,description):
   if not condition:errors.append(str(folder.name)+': '+description)
  check(d['title'] not in names,'repeated signature');names.add(d['title'])
  check(tuple(d['palette']) not in palettes,'repeated palette');palettes.add(tuple(d['palette']))
  check(len(d['sections'])>=2 and len(d['decisions'])>=2 and len(d['gallery'])>=2,'incomplete direction')
  check(bool(d.get('identitySource') and d.get('researchSource') and d.get('artDirection')),'incomplete sourcing')
  for u in [d['identity'],*d['gallery']]+[u for it in d['items'] for u in it.get('photos',[])]:
   check((folder/urlsplit(u).path).is_file(),'missing '+u)
  for s in d['sections']:
   check(all(0<=idx<len(d['items']) for idx in s['items']),'invalid collection')
  m=json.loads((folder/'app.webmanifest').read_text());check(m['start_url']=='./' and m['scope']=='./' and m['id']=='./' and m['name'] and m['short_name'],'manifest')
  paths=['index.html','studio.html','review.html','history.html','saved.html',d['catalog'],d['work']]+[s['url'] for s in d['sections']]+[p['url'] for p in d['items']]
  if d['mode']=='platform':paths+=['desk.html']
  check(len(paths)==len(set(paths)),'duplicate route')
  for url in paths:
   path=folder/url
   if not path.is_file():check(False,'missing '+url);continue
   page=Page();page.feed(path.read_text())
   check(page.h1==1 and page.manifest and page.touch and page.tit,url+' page heading or identity')
   for ref in page.urls:
    uri=urlsplit(ref)
    if uri.scheme or uri.netloc or not uri.path:continue
    check((folder/unquote(uri.path)).is_file(),url+' missing '+ref)
  counts.update(brands=1,pages=len(paths),items=len(d['items']),photos=sum(bool(p.get('photos')) for p in d['items']))
 print(dict(counts));print('\n'.join(errors[:40]))
 if errors:raise SystemExit(f'{len(errors)} issues')
if __name__=='__main__':audit()
