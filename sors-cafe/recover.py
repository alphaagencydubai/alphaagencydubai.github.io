"""Archive the public Sors Café front end. Run on a network that can open the café."""
import hashlib
import json
import os
import posixpath
import re
import time
from collections import deque
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote, unquote, urljoin, urlsplit, urlunsplit

import requests
from bs4 import BeautifulSoup

BASE = "https://sorscafee.ir/"
ROOT = Path(__file__).resolve().parent
SITE = ROOT / "site"
HOSTS = {"sorscafee.ir", "www.sorscafee.ir", "sorscafe.ir", "www.sorscafe.ir"}
CSS_URL = re.compile(r"url\(\s*(['\"]?)([^)'\"\s]+)\1\s*\)", re.I)
PAGE = re.compile(r"^/(?:$|(?:product|product-category|shop|menu|about|location|event|events|blog|page)(?:/|$))", re.I)
BLOCK = re.compile(r"(?:^|/)(?:wp-admin|wp-json|wp-login\.php|xmlrpc\.php|cart|checkout|my-account|feed)(?:/|$)", re.I)
HEADERS = {"User-Agent": "SorsCafe-AlphaAgency/1.0 (public website recovery)"}


def canonical(value, page):
    if not value or value.startswith(("#", "data:", "javascript:", "mailto:", "tel:", "blob:")):
        return None
    target = urlsplit(urljoin(page, value))
    if target.scheme not in {"https", "http"} or target.hostname not in HOSTS or target.username:
        return None
    path = unquote(target.path or "/")
    if BLOCK.search(path) or ".." in path.split("/") or "\\" in path or "\0" in path:
        return None
    if target.query and not all(re.fullmatch(r"(ver|v|w|h|width|height|resize|quality)=[\w.,%-]*", p) for p in target.query.split("&")):
        return None
    return urlunsplit(("https", "sorscafee.ir", quote(path, safe="/-._~()"), "", ""))


def local_name(url):
    path = unquote(urlsplit(url).path).strip("/")
    if not path:
        return "index.html"
    parts = path.split("/")
    parts = [s if len(s.encode()) < 180 else hashlib.sha256(s.encode()).hexdigest()[:20]+Path(s).suffix for s in parts]
    result = "/".join(parts)
    return result if Path(parts[-1]).suffix else result+"/index.html"


def fetch(url):
    message = ""
    for attempt in range(2):
        try:
            response = requests.get(url, headers=HEADERS, timeout=(9, 20), stream=True, allow_redirects=False)
            with response:
                if response.is_redirect:
                    dest = canonical(response.headers.get("Location", ""), url)
                    return url, "redirect", dest
                response.raise_for_status()
                chunks, size = [], 0
                for chunk in response.iter_content(65536):
                    chunks.append(chunk)
                    size += len(chunk)
                    if size > 35_000_000:
                        raise ValueError("file exceeds archive size limit")
                return url, response.headers.get("Content-Type","").lower(), b"".join(chunks)
        except (requests.RequestException, ValueError) as err:
            message = str(err).split("?")[0][:160]
            if attempt == 0:
                time.sleep(1)
    return url, "error", message


def html_references(soup, url):
    for tag in soup.find_all(True):
        if tag.name == "a":
            raw = tag.get("href", "")
            ref = canonical(raw, url)
            if ref and PAGE.match(unquote(urlsplit(ref).path)):
                yield ref
        for key in ("src", "data-src", "data-lazy-src", "poster", "data-background"):
            if tag.name != "iframe" and (ref := canonical(tag.get(key, ""), url)):
                yield ref
        if tag.name == "link" and set(tag.get("rel", [])) & {"stylesheet","icon","preload","apple-touch-icon"}:
            if ref := canonical(tag.get("href", ""), url):
                yield ref
        for key in ("srcset","data-srcset","data-lazy-srcset"):
            for part in tag.get(key,"").split(","):
                words = part.strip().split()
                if words and (ref := canonical(words[0],url)):
                    yield ref
        for _,raw in CSS_URL.findall(tag.get("style","")):
            if ref := canonical(raw,url):
                yield ref
    for t in soup.find_all("style"):
        for _,raw in CSS_URL.findall(t.get_text()):
            if ref := canonical(raw,url):
                yield ref


def capture():
    SITE.mkdir(parents=True, exist_ok=True)
    seed = json.loads((ROOT/"cafe-and-menu.json").read_text())
    first, kind, body = fetch(BASE)
    if kind == "error" or not isinstance(body,bytes):
        raise SystemExit("The original homepage could not be retrieved: "+str(body)[:200])
    if "Have a Good Time" not in body.decode("utf-8","replace"):
        raise SystemExit("The original café homepage identity check failed")
    queue = deque([BASE]+[canonical(i["url"],BASE) for i in seed["items"]])
    seen, files, missing, redirects, page_urls = set(), {}, {}, {}, set()
    with ThreadPoolExecutor(max_workers=5) as pool:
        while queue:
            batch = []
            while queue and len(batch)<15:
                item = queue.popleft()
                if item and item not in seen:
                    seen.add(item)
                    batch.append(item)
            if len(seen)>6500:
                raise RuntimeError("Review archive scope before fetching more than 6500 public resources")
            for url,kind,body in pool.map(fetch,batch):
                if kind == "error":
                    missing[url] = body
                    continue
                if kind == "redirect":
                    if body and body != url:
                        redirects[url]=body
                        queue.append(body)
                    elif body == url:
                        try:
                            r=requests.get(url.rstrip("/")+"/",headers=HEADERS,timeout=12,allow_redirects=False)
                            if r.ok and not r.is_redirect:
                                kind,body=r.headers.get("Content-Type",""),r.content
                            else:
                                missing[url]="canonical redirect"
                                continue
                        except requests.RequestException:
                            missing[url]="canonical redirect"
                            continue
                    else:
                        missing[url]="external redirect"
                        continue
                    if kind=="redirect":
                        continue
                name = local_name(url)
                dest = SITE/name
                if "html" in kind:
                    if not PAGE.match(unquote(urlsplit(url).path)) or not name.endswith(".html"):
                        missing[url]="unexpected HTML response"
                        continue
                    page_urls.add(url)
                    soup=BeautifulSoup(body, "html.parser",from_encoding="utf-8")
                    queue.extend(html_references(soup,url))
                elif name.endswith(".css"):
                    for _,raw in CSS_URL.findall(body.decode("utf-8","replace")):
                        queue.append(canonical(raw,url))
                dest.parent.mkdir(parents=True,exist_ok=True)
                dest.write_bytes(body)
                files[url]=name
    def resolve(value,url):
        target=canonical(value,url)
        for _ in range(5):
            if target not in redirects:
                break
            target=redirects[target]
        if target not in files:
            return value
        rel=posixpath.relpath(files[target],posixpath.dirname(files[url]) or ".")
        fragment=urlsplit(value).fragment
        return quote(rel,safe="/-._~()")+("#"+fragment if fragment else "")
    def css(value,url):
        return CSS_URL.sub(lambda m:"url('"+resolve(m[2],url)+"')",value)
    for url,name in files.items():
        dest=SITE/name
        if url in page_urls:
            soup=BeautifulSoup(dest.read_bytes(),"html.parser",from_encoding="utf-8")
            for tag in soup.find_all(True):
                if tag.name=="base":
                    tag.decompose()
                    continue
                for key in ("href","src","data-src","data-lazy-src","poster","data-background"):
                    if tag.has_attr(key):
                        tag[key]=resolve(tag[key],url)
                for key in ("srcset","data-srcset","data-lazy-srcset"):
                    if tag.has_attr(key):
                        clean=[]
                        for part in tag[key].split(","):
                            words=part.strip().split()
                            if words:
                                clean.append(" ".join([resolve(words[0],url)]+words[1:]))
                        tag[key]=", ".join(clean)
                if tag.has_attr("style"):
                    tag["style"]=css(tag["style"],url)
                if tag.name=="style" and tag.string:
                    tag.string=css(str(tag.string),url)
                if tag.name=="script" and tag.string:
                    tag.string=re.sub(r'("(?:[\w-]*nonce|_wpnonce)"\s*:\s*")[^"]*',r'\1',str(tag.string),flags=re.I)
                if tag.name=="input" and "nonce" in tag.get("name","").lower():
                    tag["value"]=""
            dest.write_text(str(soup),encoding="utf-8")
        elif name.endswith(".css"):
            dest.write_text(css(dest.read_text(errors="replace"),url),encoding="utf-8")
    if len(page_urls)<2:
        raise SystemExit("Only the homepage was reachable. Refusing to report a website capture")
    report={"origin":BASE,"pages":sorted(page_urls),"saved_files":len(files),"missing":missing}
    (ROOT/"capture.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n")
    print(f"Archived {len(page_urls)} public pages and {len(files)} files. See capture.json for gaps.",flush=True)


if __name__=="__main__":
    capture()
