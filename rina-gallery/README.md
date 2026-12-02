# Rina Gold Gallery

A Persian, right-to-left PWA concept by Alpha Agency. The floating Island menu links the catalog, a device-local shortlist, consultations and profile. A visitor can rotate the RG-101 solitaire, save it, choose an appointment for that ring, revisit it in Profile and cancel the request on the same device.

## Brand and catalog

The December 2, 2026 snapshot contains 114 distinct SKUs and their listed weights. Fourteen listings had individual photographs. The remaining pieces use a text directory. The photo source for every pictured piece is recorded in `catalog.json`. Prices and available appointments require confirmation with the gallery. The demo offers sample times and stores preferences and requests in the visitor’s browser.

The header and launcher icons use Rina’s official signature. Its burgundy mark, cream backgrounds and gold details carry through the interface. Persian text uses the self-hosted Vazirmatn font. The landscape earring still life on the home page is an AI-generated editorial image created for the demo. The catalog pairs actual product photographs with weights and codes. Close studies of the RG-101 solitaire setting, RG-204 pendant and RG-317 twisted cuff use approximate procedural geometry based on their individual photographs.

[Original gallery](https://rinagallery.ir/) · [Catalog](https://rinagallery.ir/products.html) · [Original signature](https://rinagallery.ir/products/rina-logo-clear-42407fc7.png)

## Running the demo

Serve the directory over localhost or HTTPS. Open `./`, `./#/products`, `./#/consultation`, or `./#/profile`. Product URLs use `./#/product/SKU`. The service worker caches the application, catalog, product photographs, typeface and 3D renderer for offline use after the first successful load. All assets use relative paths within the Rina Pages directory.
