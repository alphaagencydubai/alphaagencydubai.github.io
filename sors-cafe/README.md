# Sors Café · کافه سورس تبریز

[Download the standalone website for Mac](https://github.com/alphaagencydubai/alphaagencydubai.github.io/archive/refs/heads/sors-cafe-website.zip). Extract the ZIP and open **Open-Sors-Cafe.command**. The launcher serves the files on your own Mac using Python 3. You can also run `python3 -m http.server --bind 127.0.0.1` from the extracted directory.

[Original site](https://sorscafee.ir/) · [Design reference](DESIGN.md) · [Verification and screenshots](design-check/) · [Website files](site/)

## What was recovered

The December 10, 2026 capture saved 158 public pages and 1,663 files from the original site, including 134 product detail pages, 18 category pages, the homepage, café menu, About page, events index and two event pages. The original host returned 404 for the blog and location links. The footer still contains the address and map coordinates. [Capture inventory](capture.json)

The `site/` folder contains the editable HTML, stylesheets, scripts, fonts and product photography. [Catalog](site/catalog.json) records the products and prices read from the recovered pages. The homepage search uses this local catalog. The original WordPress administration, database, and ordering backend require a hosting backup.

## Original design files

[Original homepage assets](original-homepage-assets.zip) preserves the 83 browser-captured assets, with source URLs and SHA-256 checksums. [Initial menu record](cafe-and-menu.json) records the first 22 observed menu entries. The standalone branch contains just the website for a clean download.
