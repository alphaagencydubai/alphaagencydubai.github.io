import requests, sys,os,threading,http.server,functools,re,time,pathlib
from playwright.sync_api import sync_playwright
from pathlib import Path
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0), Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
root='http://127.0.0.1:%d/lachin-admin/'%server.server_port
Path("admin-proof").mkdir(exist_ok=True)
def snap(p,name):
 p.evaluate('document.fonts.ready')
 p.wait_for_timeout(400)
 p.screenshot(path="admin-proof/"+name+".jpg",quality=78)
def size(p):
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),p.evaluate("[innerWidth,document.documentElement.scrollWidth,location.hash]")
def visit(p,r):
 p.goto(root+'#'+r)
 p.wait_for_function("location.hash==='#"+r+"'")
 p.wait_for_timeout(130)
 size(p)
def journey(b,w,prefix):
 p=b.new_page(viewport={'width':w,'height':852},has_touch=w<900,is_mobile=w<900,locale='fa-IR',timezone_id='Asia/Tehran')
 errors=[]
 p.on('pageerror',lambda e:print('Error',e) or errors.append(str(e)))
 p.on('console',lambda c: print(c.text[:250]) if c.type=='error' else None)
 p.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 p.set_default_timeout(10000)
 p.goto(root,wait_until='networkidle')
 def click(s):
  p.locator(s).first.click()
 def submit():
  click('#dialog form [type=submit]')
 def close():
  click('#dialog [data-a=close]')
  p.wait_for_selector("dialog",state="hidden")
 def setv(k,v):p.locator('dialog [name='+k+']').fill(v)
 def a(x):click('[data-a="'+x+'"]')
 def pick(k,v):p.locator('[name='+k+']').first.select_option(str(v))
 p.wait_for_selector('h1')
 size(p)
 print(prefix,w,'home rendered')
 pick('branchTop',3)
 assert p.locator(".place").first.text_content().startswith('تبریز')
 pick('branchTop',-1)
 pick('period',30)
 assert p.locator('.point').count()==30
 visit(p,'site')
 p.fill('[name=headline]','نمایشگاه نمونه')
 pick('feature','v1')
 click('main [type=submit]')
 click('main [href="#preview"]')
 p.wait_for_selector('.preview')
 assert p.text_content('h1')=='نمایشگاه نمونه'
 assert 'E300' in p.text_content('.showhero')
 a('request:v1')
 setv('name','مشتری آزمایشی')
 setv('phone','۰۹۰۰۰۰۰۰۰۰۰')
 pick('goal',1)
 submit()
 click('a[href^="#customers/"]')
 p.wait_for_selector('.leadhead')
 print('new customer request added')
 assert 'مشتری آزمایشی' in p.inner_text('.leadhead')
 pick('stageQuick',2)
 p.fill('input[name=body]','هماهنگ شد')
 click('.addnote button')
 assert 'هماهنگ شد' in p.inner_text('.timeline')
 click('button[data-a^="newtask:"]')
 pick('type',1)
 setv('time','18:45')
 setv('note','بازدید آزمایشی')
 submit()
 p.wait_for_selector('#leadid',state='attached')
 print('saved appointment')
 p.reload(wait_until='networkidle')
 assert 'هماهنگ شد' in p.inner_text('.timeline')
 assert 'بازدید آزمایشی' in p.inner_text('dialog .task')
 print('reopened persisted customer, notes and appointment')
 click('dialog .check')
 close()
 visit(p,'tasks')
 a('tab:done')
 assert 'مشتری آزمایشی' in p.inner_text('main')
 visit(p,'customers')
 p.fill('[name=filterText]','مشتری آزمایشی')
 assert p.locator('button.tr').count()==1
 with p.expect_download() as download:
  a("export")
 assert "مشتری آزمایشی" in download.value.path().read_text()
 click("button.tr")
 click(".leadhead .link")
 pick('agent',2)
 submit()
 assert 'آرش بهرامی' in p.inner_text('dialog .info')
 close()
 visit(p,'cars')
 a('editcar:v1')
 setv('price','۱۲۰۰۰۰۰۰۰۰')
 p.locator('#uploadPhoto').set_input_files("lachin-admin/hero.webp")
 p.wait_for_timeout(600)
 print('Thumbnail',p.locator('.imageStatus').inner_text())
 p.wait_for_selector('.imageStatus img')
 pick('status',1)
 submit()
 p.wait_for_selector("dialog",state="hidden")
 visit(p,'preview')
 p.wait_for_selector('.vehicles img.custom')
 assert '۱٬۲۰۰٬۰۰۰٬۰۰۰' in p.inner_text('.vehicles'),p.inner_text('.vehicles')[:440]
 visit(p,'cars')
 p.reload()
 p.wait_for_selector('.vehicleImg img.custom')
 a('visible:v1')
 visit(p,'preview')
 assert p.locator('[data-a="request:v1"]').count()==0
 p.reload()
 assert p.locator('[data-a="request:v1"]').count()==0
 visit(p,'settings')
 a('reset')
 a('confirm:reset')
 visit(p,'home')
 a('search')
 setv('lookup','Volvo')
 click('#searchlist .row')
 p.keyboard.press('Escape')
 p.wait_for_selector("dialog",state="hidden")
 for r in ['customers','tasks','cars','reports','site','settings','preview','home']:visit(p,r)
 print(prefix,w,'new lead from preview, stage, note, appointment, reload, completion, export, edit, inventory, search, keyboard and page sizes OK')
 assert not errors,errors
 p.close()
failed=[]
with sync_playwright() as pw:
 for engine,width in [(pw.chromium,1440),(pw.webkit,390)]:
  b=engine.launch()
  try:journey(b,width,engine.name)
  except Exception as e:
   snap(b.contexts[-1].pages[-1],engine.name+'fail');print(e); failed.append(engine.name)
  finally:b.close()
assert not failed,failed
