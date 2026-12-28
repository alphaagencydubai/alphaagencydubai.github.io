# Sors Café · 28 December 2026

The nine photographs supplied by the café team in the project conversation are the menu reference. Sections 1–3 cover lunch and dinner, 4–7 café and 8–9 breakfast. Each line gives the existing category icon number, record index in the pinned original catalog (a dash for new entries), amount in thousands of tomans, name and optional ingredients after a vertical bar. Names appearing twice in different categories are intentionally distinct. Only existing item photos are used.

Run `node sors-check/rebuild.cjs` with the base commit available in Git. The JS and CSS live under `sors-cafe/media`. Run `python3 sors-check/test.py` with dependencies from the review workflow. The optional argument `live` compares a published release with this checkout.

The landing page retains the Sors hero gradient and the original IRANSans and Trebuchet typography. A guest can open breakfast from the right-hand menu, find the berry pancakes, view ingredients, zoom the photograph and revisit the product URL. Menu tabs isolate each service. Retired product URLs lead to their category, except for the second iced latte URL which leads to the single current item. All three event URLs are removed.
