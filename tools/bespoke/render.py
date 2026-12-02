"""Rebuild the individual static customer journeys from concepts/*/brand.js."""
import json,re,html
from pathlib import Path
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[2]/'concepts'
def e(t):return html.escape(str(t),quote=True)
def link(url, label, cls=''):return f'<a class="{cls}" href="{e(url)}">{e(label)}</a>'
def img(src,alt='',cls='',eager=False):return f'<img class="{cls}" src="{e(src)}" alt="{e(alt)}" loading="{("eager" if eager else "lazy")}" decoding="async">'
def button(url,label):return link(url,label,'button')
def refurl(s):return bool(s and urlparse(s).scheme in ('https','http'))
def on(bg):
 rgb=[int(bg[i:i+2],16)/255 for i in [1,3,5]]; y=sum(w*((x/12.92) if x<=.04045 else ((x+.055)/1.055)**2.4) for x,w in zip(rgb,[.2126,.7152,.0722]));return '#171716' if y>.22 else '#ffffff'
def render(folder,d):
 name=d['name'];sections=d['sections'];items=d['items']; gallery=d['gallery']; cover=d['cover'];headline=d['headline'];layout=d['layout'];tool=d['tool'];catalog=d['catalog'];work=d['work'];nav=d['nav'];mode=d['mode']; paper,ink,brand,accent=d['palette']; typeface=d['font']
 board={'tray':'My tray','flight':'Tasting notes','scent':'My notebook','camera':'My contact sheet','rail':'My edit','arrange':'My arrangement','write':'My drafts','chain':'My designs','week':'My week','loom':'My patterns','paint':'My studies','itinerary':'My plans','routine':'My routine','compare':'My comparisons','table':'My table','study':'My studies','wall':'My gallery','pack':'My shortlist','light':'Lighting notes'}[tool]
 add='Add to my tray' if mode=='menu' else ('Save to my selection' if mode=='collection' else 'Keep this piece')
 def shot(i,caption=False,priority=False):
  i=i%len(gallery);desc=d.get('galleryCaptions',{}).get(str(i),'');alt=desc or f'{name} studio photograph {i+1}'
  return '<figure class="shot">'+img(gallery[i],alt,eager=priority)+(f'<figcaption>{e(desc)}</figcaption>' if caption and desc else '')+'</figure>'
 def detailpic(p):
  return img(p['photos'][0],p['name']) if p.get('photos') else ''
 def cost(p):
  vals=p.get('variants') or []
  c=p.get('currency'); price=p.get('price',vals[0].get('price') if vals else None)
  if not c or price is None:return ''
  try:return '<small class="cost">'+e(('From ' if p.get('from') or len(set(str(v.get('price')) for v in vals))>1 else '')+c+' '+f'{float(price):,.2f}'.rstrip('0').rstrip('.'))+'</small>'
  except (TypeError,ValueError):return ''
 def card(i,ordinal=False):
  p=items[i];pic=detailpic(p)
  return f'<a class="piece {"photo" if pic else "typecard"}" href="{e(p["url"])}">{pic}<span>{e(p["name"])}</span>{cost(p)}</a>'
 def cards(ids,limit=0):return '<div class="cards">'+''.join(card(i) for i in (ids[:limit] if limit else ids))+'</div>'
 def chapter(i):
  s=sections[i]; pick=next((items[j]['photos'][0] for j in s['items'] if items[j].get('photos')),gallery[(cover+i+1)%len(gallery)])
  return f'<a class="chapter" href="{s["url"]}">{img(pick,s["name"])}<div><h3>{e(s["name"])}</h3><p>{e(s["body"])}</p></div></a>'
 def byline():return '<div class="hero-copy"><h1>'+e(headline)+'</h1><p>'+e(d['intro'])+'</p>'+button(work,d['title'])+'</div>'
 def itemrows(ids):return '<div class="index-rows">'+''.join(f'<a href="{items[i]["url"]}"><span>{e(items[i]["name"])}</span><b aria-hidden="true">↗</b></a>' for i in ids)+'</div>'
 def chaplinks():return '<div class="index-rows">'+''.join(link(s['url'],s['name']) for s in sections)+'</div>'
 def lead():
  a=shot(cover,False,True);b=shot(cover+1,False,True);c=shot(cover+2);copy=byline();rows=itemrows(sections[0]['items'][:3]); ch=chaplinks(); portrait=img(d['identity'],name,'stamp',True)
  if layout=='ticket': body=f'<div class="order-slip">{portrait}<h1>{e(nav)}</h1>{rows}{button(work,d["title"])}</div><div class="ticket-photo">{a}<h2>{e(headline)}</h2></div>'
  elif layout=='counter':body=f'<div class="counter-sign">{portrait}<h1>{e(headline)}</h1>{button(work,d["title"])}</div><div class="counter-window">{a}</div><aside class="counter-menu"><h2>{e(nav)}</h2>{rows}</aside>'
  elif layout=='ledger':body=f'<div class="ledger-top"><h1>{e(d["title"])}</h1>{button(work,"Open "+d["title"] if d["title"].lower().startswith("the ") else d["title"])}</div><div class="ledger-lines"><h2>{e(nav)}</h2>{rows}</div>{a}'
  elif layout=='stitch':body=f'<div class="stitch-card">{a}</div>{copy}<div class="swatches">{b}{c}</div>'
  elif layout=='letter':body=f'<div class="envelope">{a}</div><div class="letterleaf">{portrait}{copy}</div>'
  elif layout=='room':body=f'<div class="room-view">{a}<div class="room-tags">{link(sections[0]["url"],sections[0]["name"])}</div></div><div class="room-spec">{copy}{rows}</div>'
  elif layout=='strand':body=f'<div class="strand-title">{copy}</div><div class="strand-pieces">{a}{b}{c}</div>'
  elif layout=='poster':body=f'<div class="poster-title">{copy}</div><div class="pasted">{a}{b}</div><div class="poster-strip">{ch}</div>'
  elif layout=='specimen':body=f'<div class="specimen-image">{a}</div><div class="specimen-note">{portrait}{copy}{ch}</div>'
  elif layout=='diptych':body=f'<div class="paired">{a}{b}</div><div class="pair-foot">{copy}</div>'
  elif layout=='cabinet':body=f'<div class="cabinet-label">{copy}</div><div class="cases">{a}{b}{c}</div>'
  elif layout=='lightbox':body=f'<div class="lightstage">{a}</div><div class="light-card">{copy}</div>'
  elif layout=='tasting':body=f'<div class="tasting-label">{copy}</div><div class="tasting-photo">{a}</div><div class="tasting-list"><h2>{e(sections[0]["name"])}</h2>{rows}</div>'
  elif layout=='press':body=f'<div class="press-head">{copy}</div><div class="press-spread">{a}<aside>{b}<p>{e(d["caption"])}</p></aside></div>'
  elif layout=='calendar':body=f'<div class="calendar-head">{copy}</div><div class="weekstrip" aria-hidden="true">'+''.join('<span>'+i+'</span>' for i in 'M T W T F S S'.split())+f'</div><div class="calendar-open">{a}{b}</div>'
  elif layout=='runway':body=f'<div class="runway-image">{a}</div><div class="runway-side">{portrait}{copy}{ch}</div>'
  elif layout=='crate':body=f'<div class="crate-sign">{copy}</div><div class="crate-pair">{a}{b}</div><div class="crate-list">{rows}</div>'
  elif layout=='film':body=f'<div class="film-title">{copy}</div><div class="negatives">{a}{b}{c}</div>'
  elif layout=='strip':body=f'<div class="stripe">{a}{b}{c}</div>{copy}'
  elif layout=='herbarium':body=f'<div class="plant-plate">{a}</div><div class="plant-index">{copy}{ch}</div><div class="plant-detail">{b}</div>'
  elif layout=='panorama':body=f'<div class="wide-print">{a}</div><div class="panorama-title">{copy}</div>'
  elif layout=='spine':body=f'<div class="book-cover">{portrait}<h1>{e(headline)}</h1>{button(work,d["title"])}</div><div class="open-book">{a}{ch}</div>'
  elif layout=='bench':body=f'<div class="bench-tools">{b}{c}</div><div class="work-surface">{a}</div><div class="bench-label">{copy}</div>'
  elif layout=='weave':body=f'<div class="woven-images">{a}{b}</div>{copy}'
  elif layout=='folio':body=f'<div class="folio-cover">{copy}</div><div class="folio-prints">{a}{b}</div>'
  elif layout=='shelf':body=f'<div class="shelf-label">{copy}</div><div class="shelf-goods">{a}{b}</div>{rows}'
  else:raise ValueError(layout)
  return f'<section class="lead l-{layout}">{body}</section>'
 def feature():
  return '<section class="feature"><div><h2>'+e(d['title'])+'</h2><p>'+e(d['intro'])+'</p>'+button(work,d['title'])+'</div>'+shot(cover+2)+'</section>'
 def chapters():return '<section class="chapters">'+''.join(chapter(i) for i in range(len(sections)))+'</section>'
 def gallerystrip(): return '<section class="gallerystrip">'+''.join(shot(i,True) for i in range(len(gallery)) if i!=cover)+'</section>'
 def picks():
  ids=sorted(range(len(items)),key=lambda i:(not bool(items[i]['photos']),i))[:5]
  return '<section><div class="heading"><h2>'+e(nav)+'</h2>'+link(catalog,'View all')+'</div>'+cards(ids)+'</section>'
 target=[('index.html',name),(catalog,nav),(work,d['title']),('saved.html',board),('studio.html','About')]
 def page(url,title,contents,kind,att=''):
  logo=img(d['identity'],name,'logo',True)
  def navs(t):return ''.join(f'<a href="{e(u)}"'+(' aria-current="page"' if u==url else '')+(' data-board-count' if u=='saved.html' else '')+'>'+e(v)+'</a>' for u,v in t)
  original=folder/'experience.html'; iconv='4' if '?v=4' in d['identity'] else '3'
  redir='<script>if(/^#(?:item|group|photo|saved|plan|desk|browse|gallery|compare|home)(?:[/]|$)/.test(location.hash))location.replace("./experience.html"+location.hash)</script>' if kind=='home' else ''
  top=f'<header class="mast"><a class="house" href="index.html">{logo}<strong>{e(name)}</strong></a><nav aria-label="Primary">{navs(target[1:])}</nav></header>'
  compact=f'<nav aria-label="Mobile" class="pocket">{navs([(catalog,nav),(work,d["title"]),("saved.html",board)])}</nav>'
  foot=f'<footer>{link("studio.html",name)}<span>Independent demo by Alpha Agency</span></footer>'
  style=f'--paper:{paper};--ink:{ink};--brand:{brand};--accent:{accent};--onbrand:{on(brand)};--onaccent:{on(accent)};--display:{typeface}'
  doc=f'<!doctype html><html lang="en" data-family="{e(d["system"].lower())}" style="{style}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow,noarchive"><title>{e(title)} · {e(name)}</title><meta name="description" content="{e(d["intro"])}"><meta name="theme-color" content="{paper}"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="{e(d["short"])}"><link rel="manifest" href="./app.webmanifest?v=5"><link rel="apple-touch-icon" sizes="180x180" href="./icon-180.png?v={iconv}"><link rel="icon" href="./icon-192.png?v={iconv}"><link rel="stylesheet" href="../assets/atelier.css?v=1">{redir}<script defer src="./brand.js?v=1"></script><script defer src="../assets/atelier.js?v=1"></script></head><body data-page="{kind}" {att}><a class="skip" href="#content">Skip to content</a>{top}<main id="content">{contents}</main>{foot}{compact}</body></html>'
  (folder/url).write_text(doc)
 first={'menu':picks,'studio':chapters,'routine':feature,'collection':chapters,'platform':feature,'maker':picks}[mode]
 others=[x for x in [chapters,picks,gallerystrip] if x!=first]
 if layout in ('strand','strip','panorama','calendar','film','lightbox','cabinet'):others=others[::-1]
 page('index.html',name,lead()+'<div class="segments">'+''.join(fn() for fn in [first]+others)+'</div>','home')
 filterbar='<label class="search">Search '+e(nav)+'<input type="search" id="search" autocomplete="off"></label>'
 groups=sorted({p.get('group','') for p in items if p.get('group')},key=str.casefold)
 opts='<select id="group-filter" aria-label="Collection"><option value="">All collections</option>'+''.join(f'<option value="{i}">{e(s["name"])}</option>' for i,s in enumerate(sections))+''.join(f'<option value="g{j}">{e(n)}</option>' for j,n in enumerate(groups))+'</select>'
 def groupids(i,p):
  ids=[str(j) for j,s in enumerate(sections) if i in s['items']]
  if p.get('group') in groups:ids.append('g'+str(groups.index(p['group'])))
  return ','.join(ids)
 cats=''.join(f'<div class="listing" data-name="{e(p["name"].casefold())}" data-groups="{groupids(i,p)}">{card(i)}</div>' for i,p in enumerate(items))
 page(catalog,nav,'<section class="inner"><h1>'+e(nav)+'</h1><div class="filters">'+filterbar+opts+'</div><p id="matches" role="status"></p><div class="cards listings">'+cats+'</div></section>','catalog')
 for s in sections:
  page(s['url'],s['name'],'<section class="inner">'+link(catalog,nav,'back')+'<h1>'+e(s['name'])+'</h1><p class="deck">'+e(s['body'])+'</p>'+cards(s['items'])+button(work,d['title'])+'</section>','chapter')
 for i,p in enumerate(items):
  pics=p['photos']; visual='<div class="product-gallery">' +img(pics[0],p['name'],'main-image',True)+(('<div class="thumbs">'+''.join(f'<button type="button" class="thumb" data-photo="{e(src)}" aria-label="View product photograph {j+1}">{img(src,"")}</button>' for j,src in enumerate(pics))+'</div>') if len(pics)>1 else '')+'</div>' if pics else '<figure class="context-shot">'+img(gallery[cover],name+' studio photograph',eager=True)+'<figcaption>From the '+e(name)+' studio gallery</figcaption></figure>'
  opts=''
  for j,o in enumerate(p.get('options',[])):
   opts+=f'<label>{e(o["label"])}<select class="variant" data-option="{j}">'+''.join(f'<option>{e(v)}</option>' for v in o['values'])+'</select></label>'
  refs=[s for s in sections if i in s['items']]
  detail=p.get('detail') or p.get('group') or ''
  related=refs[0]['items'] if refs else [j for j in range(len(items)) if j!=i][:4]
  desc=(f'<p class="deck">{e(detail)}</p>' if detail else '')
  price=(e(p['currency'])+' '+e(p['price']) if p.get('currency') and p.get('price') is not None else '')
  ctx=(link(refs[0]['url'],refs[0]['name'],'back') if refs else link(catalog,nav,'back'))
  meta=('<p>'+link(p['source'],'Product source ↗','source')+'</p>') if refurl(p.get('source')) else ''
  page(p['url'],p['name'],f'<section class="inner product">{visual}<div>{ctx}<h1>{e(p["name"])}</h1>{desc}<p id="price">{price}</p><div class="options">{opts}</div><label class="qty">Quantity<input id="quantity" type="number" value="1" min="1" max="99"></label><button class="button" id="add">{e(add)}</button><p id="status" role="status"></p>{link("saved.html",board)}{meta}</div></section><section class="inner related">'+cards([j for j in related if j!=i][:4])+'</section>','detail',f'data-item="{i}"')
 page(work,d['title'],f'<section class="inner workspace"><div class="work-title">{link("index.html",name,"back")}<h1>{e(d["title"])}</h1><p>{e(d["intro"])}</p></div><div id="instrument"></div></section>','work')
 page('saved.html',board,f'<section class="inner journal"><h1>{e(board)}</h1><div id="saved"></div></section>','saved')
 review_title='Review your order' if mode=='menu' else (d['roles'][0]+' brief' if mode=='platform' else 'Review your selection')
 page('review.html',review_title,f'<section class="inner journal"><h1>{e(review_title)}</h1><div id="review"></div></section>','review')
 page('history.html','Saved records','<section class="inner journal"><h1>Saved records</h1><div id="records"></div></section>','history')
 if mode=='platform':
  page('desk.html',d['roles'][1],f'<section class="inner journal"><h1>{e(d["roles"][1])}</h1><div id="requests"></div></section>','desk')
 about='<section class="inner about"><div>'+shot(cover,True,True)+'</div><article>'+img(d['identity'],name,'stamp')+'<h1>'+e(name)+'</h1><p class="deck">'+e(d['fact'])+'</p>'
 if mode=='platform':
  about+='<div class="rolelinks"><h2>'+e(' / '.join(d['roles']))+'</h2>'+button('review.html',d['roles'][0])+button('desk.html',d['roles'][1])+'</div>'
 for src in dict.fromkeys(d.get('sources',[])+[d.get('factSource',''),d['researchSource']]):
  if refurl(src):about+='<p>'+link(src,urlparse(src).netloc.removeprefix('www.')+' ↗','source')+'</p>'
 about+='</article></section>'
 page('studio.html',name,about,'about')
for f in root.glob('*/brand.js'):render(f.parent,json.loads(f.read_text()[13:-2]))
