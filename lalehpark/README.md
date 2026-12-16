# Laleh Park Hotel

An independent bilingual hospitality concept by Alpha Agency. The public demo is served from [GitHub Pages](https://alphaagencydubai.github.io/lalehpark/). No booking data or messages are stored on a server. Selecting Continue to WhatsApp opens a draft for the guest to review. Pricing and availability require hotel confirmation.

## Reference material

The hotel supplied the public [room](https://www.hotellalehpark.com/fa/rooms), [restaurant](https://www.hotellalehpark.com/fa/pages/home/cofe), [property](https://www.hotellalehpark.com/fa/about) and [contact](https://www.hotellalehpark.com/fa/contact) information and photography on its own website. The LP artwork follows the supplied Instagram reference. Confirm publication rights with the hotel before commercial use.

## Screens

| Entry | Purpose | Interaction |
| --- | --- | --- |
| ./ | Introduce the property | Swipe through hotel photos or open the gallery |
| #rooms | Find a room | Filter, save locally, inspect photos and open 3D |
| #tour:0 to #tour:4 | Preview five room types | Drag, pinch, select views and switch lights. The photograph gallery remains available without WebGL |
| #dining, #wellness, #events | Plan dining and events | Open the published menu or contact the hotel |
| #reserve | Prepare an inquiry | Choose dates, party size and room preference |

The illustrative interiors approximate furnishings and room relationships from published photographs. They do not reproduce measured floor plans. A production survey would improve the positions and materials. The first screen renders independently of Three.js.

## Build

Static HTML, CSS and JavaScript. Serve over HTTPS. To rebuild the bundled viewer after editing interior.js, use three 0.187.0 and esbuild 0.25.12.

```sh
npm install --no-save three@0.187.0 esbuild@0.25.12
npx esbuild interior.js --bundle --minify --format=esm --outfile=tour.js
```

Bump the cache version in sw.js when changing bundled assets. Cache cleanup is scoped to the hotel. License notices for Three.js, Vazirmatn and Cormorant Garamond are kept in assets.
