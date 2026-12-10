# Juniper & Stone Restaurant Website

A responsive two-page restaurant website built with vanilla HTML, CSS, and JavaScript for the SODV1251 assignment.

## Files
- `index.html` — landing page, 10-photo carousel, pause/resume, CTA.
- `order.html` — menu, quantity form, live totals, validation, itemized receipt.
- `styles.css` — responsive layouts and print styling.
- `main.js` — landing-page carousel and Calgary weather/time.
- `order.js` — generated menu, validation, cents-based pricing, receipt, weather/time.
- `assets/favicon.svg` — custom browser-tab icon.

## Run locally
Open `index.html` in a browser. For best results, use VS Code Live Server. Weather and remote images require an internet connection.

## Publish with GitHub Pages
1. Create a GitHub repository (for example `juniper-stone-restaurant`).
2. Upload all files and the `assets` folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for deployment and submit the live Pages URL and repository URL.

## Before submission
- Replace the GitHub and LinkedIn/learning footer URLs with your own profile URLs if you have them.
- The gallery uses externally hosted Unsplash photos. The page includes a general Unsplash source/license note, but the assignment explicitly asks for each creator's name and each individual image source link. Before submitting, replace the gallery image credits with the exact photographer names and individual Unsplash photo links for the selected photos.
- Website author credit currently says Drew. Change it if your instructor expects a different name or alias.
- Check the site at 480px, 1080px, and 1920px and confirm all remote photos load.

## Assignment features implemented
- Two pages with semantic header, nav, main, footer and one h1 per page.
- Custom favicon and browser titles.
- Flexbox/Grid layout and responsive media queries.
- 10-image carousel with manual controls and 4-second auto-advance, pause/resume.
- CTA to ordering page.
- JavaScript-generated menu items.
- One form for all quantities; whole-number quantities from 0 to 20.
- Live subtotal/tax/total, 5% GST, cents-based arithmetic.
- Prevented default submit, requires at least one item, itemized receipt.
- Print dialog can save receipt as PDF.
- Calgary weather from Open-Meteo (no API key), local time and location in footer.
- Current year and author attribution.
