import os, json, shutil, re
from bs4 import BeautifulSoup
from PIL import Image,ImageOps
from urllib.parse import unquote,quote
from pathlib import Path
src=Path(os.environ['RUNNER_TEMP'])/'sors-cafe'
home=BeautifulSoup((src/'index.html').read_text(),'html.parser')
def photo(node):
    return node.get('data-lazy-src') or node.get('src')
def detail(doc):
    return BeautifulSoup(doc.read_text(),'html.parser').select_one('.woocommerce-product-gallery__image a')
report=[str([str(x.relative_to(src)) for x in src.glob('**/*.json')][:12]),str([x.name for x in src.glob('**/*.woff2')]),str([x.name for x in src.glob('**/*MAP*')])]
imgs=[src/photo(i) for i in home.select('img') if photo(i).endswith(('png','jpg'))]
thumb=Image.new('RGB',(640,((len(imgs)+3)//4)*160),'#9aaab0')
for i,path in enumerate(imgs):
    report.append(path.name)
    if path.exists():
        im=Image.open(path).convert('RGBA')
        im.thumbnail((154,154))
        thumb.paste(im,(i%4*160,i//4*160),im)
thumb.save('qa/source.jpg',quality=84)
for d in src.glob('product/*/index.html'):
    a=detail(d)
    if not a or not (d.parent/unquote(a['href'])).exists(): report.append(str(d.name)+' '+str(d.parent.name)+' '+str(a)[:110])
Path('qa/report.txt').write_text('\n'.join(report))
Path('out/sors-cafe/probe.txt').write_text('inventory')
