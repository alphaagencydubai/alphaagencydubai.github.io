from pathlib import Path
import threading, http.server, io, base64, json, re, sys
from playwright.sync_api import sync_playwright
from PIL import Image
from urllib.parse import urlsplit, unquote, quote
from bs4 import BeautifulSoup
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
base='http://127.0.0.1:%d/sors-cafe/' % server.server_port
def photo(page, tag):
    image=Image.open(io.BytesIO(page.screenshot(animations="disabled"))).convert("RGB")
    image.thumbnail((680,850))
    buf=io.BytesIO()
    image.save(buf,'JPEG',quality=77,optimize=True)
    data=base64.b64encode(buf.getvalue()).decode()
    for i in range(0,len(data),5000):
        print('SNAP-'+tag+'='+data[i:i+5000])
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    p=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    p.goto(base)
    p.evaluate('document.fonts.ready')
    photo(p,'home')
    p.locator('[data-open=drawer]').click()
    photo(p,'drawer')
    print('Original products', len(json.loads(Path('sors-cafe/catalog.json').read_text())))
    browser.close()
