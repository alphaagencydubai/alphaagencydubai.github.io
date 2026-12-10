"""Verify the archive against the public homepage on desktop and a mobile viewport."""
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
output = root / "design-check"
output.mkdir(exist_ok=True)
handler = functools.partial(SimpleHTTPRequestHandler, directory=str(root/"site"))
server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
local = f"http://127.0.0.1:{server.server_port}/"
results = {}
with sync_playwright() as pw:
    chrome = pw.chromium.launch()
    for device, width, height in [("desktop", 1440, 900), ("mobile", 390, 844)]:
        results[device] = {}
        for label, url in [("original","https://sorscafee.ir/"), ("archive",local)]:
            context = chrome.new_context(viewport={"width":width,"height":height}, locale="fa-IR",
                reduced_motion="reduce", is_mobile=(device=="mobile"), has_touch=(device=="mobile"),device_scale_factor=1)
            page = context.new_page()
            if label == "archive":
                def offline(route):
                    if route.request.url.startswith((local,"data:","blob:","about:")):
                        route.continue_()
                    else:
                        route.abort()
                context.route("**/*", offline)
            try:
                response=page.goto(url, wait_until="domcontentloaded",timeout=60000)
                heading=page.get_by_role("heading",name="Have a Good Time").first
                heading.wait_for(state="visible",timeout=20000)
                page.evaluate("() => Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,6000))])")
                page.wait_for_timeout(1000)
                region=page.evaluate("""() => {
                  const nodes=[...document.querySelectorAll('h2,h4')].filter(e=>e.getBoundingClientRect().height>0);
                  return nodes.slice(0,3).map(e=>{ const r=e.getBoundingClientRect(),s=getComputedStyle(e);
                    return {text:e.textContent.trim(),x:Math.round(r.x),y:Math.round(r.y),height:Math.round(r.height),font:s.fontFamily,size:s.fontSize,color:s.color};});
                }""")
                image=output/f"{device}-{label}.png"
                page.screenshot(path=str(image),timeout=20000,animations="disabled")
                results[device][label]={"status":response.status,"title":page.title(),"headings":region,
                    "category_links":page.locator('a[href*="product-category"]').count(),
                    "featured_items":page.locator('a[href*="product/"]').count(),
                    "images_loaded":page.locator('img').evaluate_all("(xs)=>xs.filter(x=>x.naturalWidth>0).length"),
                    "page_width":page.evaluate("document.documentElement.scrollWidth")}
                if label == "archive":
                    search = page.locator("form.e-search-form input[type=search]").first
                    page.locator(".liquid-search").first.click(timeout=7000)
                    if not search.is_visible():
                        raise AssertionError("Search input did not open")
                    if search.is_visible():
                        search.fill("cozy")
                        result = page.locator("form.e-search-form output a").first
                        result.wait_for(state="visible",timeout=5000)
                        results[device][label]["search_result"] = result.inner_text()
                        result.click(timeout=5000)
                        page.wait_for_url("**/product/cozy/index.html",timeout=7000)
                        results[device][label]["search_product"] = page.locator("h1").first.inner_text(timeout=5000)
            except Exception as error:
                results[device].setdefault(label,{})["error"]=str(error).splitlines()[0][:240]
            finally:
                context.close()
        first,second=[output/f"{device}-{label}.png" for label in ('original','archive')]
        if first.exists() and second.exists():
            diff=ImageChops.difference(Image.open(first).convert("RGB"),Image.open(second).convert("RGB"))
            results[device]["mean_channel_difference_out_of_255"]=round(sum(ImageStat.Stat(diff).mean)/3,2)
    chrome.close()
server.shutdown()
(output/"results.json").write_text(json.dumps(results,indent=2,ensure_ascii=False)+"\n")
