"""Index the recovered product pages and connect the existing search box to the local index."""
from pathlib import Path
from collections import defaultdict
from urllib.parse import unquote, urlsplit, quote
from bs4 import BeautifulSoup
import json
import re

root = Path(__file__).resolve().parent
site = root / "site"
categories = defaultdict(set)
for page in (site/"product-category").glob("*/index.html"):
    cat = BeautifulSoup(page.read_bytes(),"html.parser",from_encoding="utf-8")
    heading = cat.find("h1")
    if not heading:
        continue
    for anchor in cat.select("a[href]"):
        target = (page.parent / unquote(urlsplit(anchor["href"]).path)).resolve()
        if target.is_relative_to((site/"product").resolve()):
            categories[str(target)].add(heading.get_text(" ",strip=True))

items = []
for page in sorted((site/"product").glob("*/index.html")):
    doc = BeautifulSoup(page.read_bytes(),"html.parser",from_encoding="utf-8")
    heading = doc.select_one("h1.product_title") or doc.find("h1")
    if not heading:
        raise ValueError(f"No product name on {page}")
    amount = doc.select_one("p.price") or doc.select_one(".woocommerce-Price-amount")
    details = doc.select_one(".woocommerce-product-details__short-description") or doc.select_one(".woocommerce-Tabs-panel--description")
    prices = []
    if amount:
        for num in re.findall(r"[0-9۰-۹٠-٩][0-9۰-۹٠-٩.,٬]*",amount.get_text(" ",strip=True)):
            prices.append(int(re.sub(r"[.,٬]", "", num)))
    items.append({"name":heading.get_text(" ",strip=True),"price_as_shown":amount.get_text(" ",strip=True) if amount else None,
                  "prices_toman":prices,"description":details.get_text(" ",strip=True) if details else None,
                  "listed_categories":sorted(categories[str(page.resolve())]),"page":quote(page.relative_to(site).as_posix(),safe="/")})
if len(items) != sum("/product/" in url for url in json.loads((root/"capture.json").read_text())["pages"]):
    raise ValueError("The catalog does not match the captured product page count")
(site/"catalog.json").write_text(json.dumps(items,ensure_ascii=False,indent=2)+"\n")
payload=json.dumps([{"name":i["name"],"price":i["price_as_shown"],"page":i["page"]} for i in items],ensure_ascii=False)
(site/"catalog-search.js").write_text((root/"search-template.js").read_text().replace("/* PRODUCTS */ []",payload))
home=site/"index.html"
markup=home.read_text()
if 'src="catalog-search.js"' not in markup:
    marker=markup.lower().rfind("</body>")
    assert marker>0
    home.write_text(markup[:marker]+'<script src="catalog-search.js"></script>\n'+markup[marker:])
print(f"Indexed {len(items)} products")
