# Laleh Park Hotel

An independent bilingual hospitality concept by Alpha Agency. The public demo is served from [GitHub Pages](https://alphaagencydubai.github.io/lalehpark/). No booking data or messages are stored on a server. Selecting Continue to WhatsApp opens a draft for the guest to review. Pricing and availability require hotel confirmation.

## Reference material

The hotel supplied the public [room](https://www.hotellalehpark.com/fa/rooms), [restaurant](https://www.hotellalehpark.com/fa/pages/home/cofe), [property](https://www.hotellalehpark.com/fa/about) and [contact](https://www.hotellalehpark.com/fa/contact) information and photography on its own website. The LP artwork follows the supplied Instagram reference. Confirm publication rights with the hotel before commercial use.

## Photo tours

[Deluxe](https://alphaagencydubai.github.io/lalehpark/#tour:0), Junior, Executive, [Royal](https://alphaagencydubai.github.io/lalehpark/#tour:3) and Connecting offer 27 photographic viewpoints. Drag, double tap, pinch or use the arrows, hotspots and thumbnail strip. The full-photo control fits the original framing. The original room photography comes from the hotel’s public gallery. Wellness details and imagery are from the [spa](https://www.hotellalehpark.com/fa/pages/home/spa).

The WebGL viewer projects each image onto a surface with approximate depth based on walls and visible furnishings. It supports limited parallax within a photograph. Movement between viewpoints switches photographs. A continuous 360° tour would require additional spherical captures. Reduced motion and devices without WebGL use the planar viewer with the same views, pan and zoom.

## Guest services

[My stay](https://alphaagencydubai.github.io/lalehpark/#stay) uses sample codes LP1208 and LP1301. These are public demo fixtures stored for the tab session. The demo has no connection to the hotel’s guest records. Requests open as editable WhatsApp drafts only when a visitor chooses to continue. Guests must arrange availability, identity checks, prices and final confirmation with the hotel. Verify hours and all contact channels with hotel staff before a commercial launch.

## Build and checks

The static PWA uses HTML, CSS and native ES modules served over HTTPS. No installation or bundler is required. The shell and primary photos are cached at installation. Additional photographs are cached on demand. Change the asset query strings and the scoped cache revision in sw.js when releasing updates. Hanken Grotesk and Vazirmatn license notices are in assets.

Test phone and desktop layouts in both languages. Check #rooms, #tour:0 through #tour:4, #stay, #reserve, #install, back and close behavior. For guest requests test past versus future times, edit the request and stop before sending. iPhone installation uses Safari → Share → Add to Home Screen.
