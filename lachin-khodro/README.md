# Lachin Khodro | لاچین خودرو ارس

Persian showroom demo by Alpha Agency. The public entry point is https://alphaagencydubai.github.io/lachin-khodro/. This is a standalone site with an isolated service worker. It uses no backend. Only the visitor can start a call or send a text. Model, comparison, favourites, garage length and a single draft remain in this browser.

## Design and customer task

The Dock layout keeps car search, saved cars, comparison and branches within reach. The first screen pairs a pearl silver XC90 and the Aras landscape with a direct route to vehicle details. On a phone the model title sits above the vehicle. The desktop layout puts it on the right. From an XC90, compare the XC60 against the length of a parking bay, save the preferred vehicle and revise a message before opening Messages. Two collections group SUVs (XC60, XC90) and sedans (E300, Corolla, S90, Jetta). The palette is #071524 navy, #f5f7fa frost, #101c2c ink, #006989 text blue and #57d2f3 cyan. Persian uses Vazirmatn and Latin model headings use the system sans serif.

## Source and production notes

The dealer supplied profile and contact graphics show @lachinkhodro.co, three Jolfa branches, one Tabriz address and an Anzali mention. General sales handles Riverside and Anzali because their direct numbers were not provided. Map links search the supplied address. The vector wordmark and PNG launcher icons were traced from the supplied lockup. Alpha credit uses the Alpha Agency asset from the Sors project. The mountains and exterior cards are AI-assisted campaign illustrations. Interior tours use real photography from the public CarMax vehicle galleries credited below. These are reference vehicles, and their paint families correspond to the illustrative cards. Neither exact paint codes nor Lachin inventory have been verified. Before commercial use, confirm photography rights or replace the galleries with dealership-owned panoramas and photos. Confirm trim, price, locations and current inventory.

## Cabin tour release · 2026-12-23

Open a model page and tap the cabin control. Each tour includes two 5000 × 2500 equirectangular photographs and ten detail photographs from the same listing. The camera projects the source sphere with WebGL and uses a Canvas projection if WebGL is unavailable. Drag or swipe to look around, use two fingers, double tap or use + and − to zoom. The reset button restores the starting view. The filmstrip provides direct access to each angle. The browser back button dismisses the tour. The service worker caches full-resolution images as viewers open them.

| Car | Exterior family | Photo reference | Direct demo |
|---|---|---|---|
| 2024 Volvo XC90 | نقره‌ای | [CarMax 29134993](https://www.carmax.com/car/29134993) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/xc90.html#cabin-xc90) |
| 2021 Volvo XC60 | آبی تیره | [CarMax 29289621](https://www.carmax.com/car/29289621) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/xc60.html#cabin-xc60) |
| 2019 Mercedes-Benz E300 | خاکستری | [CarMax 70346222](https://www.carmax.com/car/70346222) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/e300.html#cabin-e300) |
| 2023 Volvo S90 | خاکستری تیره | [CarMax 28514532](https://www.carmax.com/car/28514532) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/s90.html#cabin-s90) |
| 2023 Toyota Corolla | سفید | [CarMax 29169040](https://www.carmax.com/car/29169040) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/corolla.html#cabin-corolla) |
| 2024 Volkswagen Jetta | قرمز | [CarMax 29374594](https://www.carmax.com/car/29374594) | [Open tour](https://alphaagencydubai.github.io/lachin-khodro/jetta.html#cabin-jetta) |

The CarMax stock references identify photographic sets only. These are sample galleries from individual used vehicles with no affiliation to the demo. The cabin media filenames open and rear map to the driver and rear-seat spherical views. The number in each pNN file is its original gallery photo number. The -t versions are small thumbnails. The home screen name and Apple title are both Lachin Khodro.

Model references and representative lengths in cm. Values vary by market, trim and model year.

- [Volvo models and Lachin](https://sehatkhabar.ir/503877/), [E300](https://www.charcharkh.com/e8vrmmi/), [Corolla and Jetta](https://imginn.com/p/Df96tJZsPHE/).
- [XC90](https://www.volvocars.com/uk/support/car/xc90/2025/article/0ed816eed33d98cac0a8cc377bc12bc7-e6a7973b2bf222b2c0a8b09757c97ec8-8664b2fa77a7e089c0a8296870d1a409/) 495, [XC60](https://www.volvocars.com/uk/cars/xc60/specifications/) 471, [S90](https://www.volvocars.com/se/support/car/s90/22w22/article/47d2c97fd33effd3c0a8cc3718c999b7-cf578f17ce837790c0a8b04a1abf9aaa-8664b2fa77a7e089c0a8296870d1a409/47d2c97fd33effd3c0a8cc3718c999b7-350655bc554de2a7c0a8b097561c9a50-8664b2fa77a7e089c0a8296870d1a409/0ed816eed33d98cac0a8cc377bc12bc7-e6a7973b2bf222b2c0a8b09757c97ec8-8664b2fa77a7e089c0a8296870d1a409/) 497.
- [E300](https://media.mbusa.com/news/2019-mercedes-benz-e-300-and-e-300-4matic-sedan-specifications) 492, [Corolla](https://www.toyota.com/content/dam/toyota/brochures/pdf/2022/corolla_ebrochure.pdf) 463, [Jetta](https://www.caranddriver.com/volkswagen/jetta-2022) 474.

The static HTML snapshots come from renderPage in views.js. Update snapshots alongside the renderer. Increment the scoped cache name in sw.js with each content change.