# DELLA pizzeria website

A standalone HTML/CSS/JavaScript website for DELLA, built as an editable restaurant landing page.

## Run locally

```powershell
cd "E:\FOLDER_SAIF\My Project\della-pizza"
npm run dev
```

Open `http://localhost:4173`.

## Main files

- `index.html` — DELLA page structure and copy
- `styles.css` — responsive layout, colour system, and animation
- `script.js` — menu, panels, sliders, modal, postcode demo, and reveal effects
- `assets/della-logo.png` — generated transparent DELLA wordmark
- `assets/della-favicon.png` — favicon derived from the generated wordmark
- `ASSET_SOURCES.md` — source and license record for stock media

## Navigation state

Navbar, drawer menu, CTA, footer, article, and social links are intentionally disabled. Their hover states remain for visual editing, while JavaScript prevents navigation and adds `aria-disabled="true"`.

## Notes

- The heading font is loaded through Adobe Typekit while online.
- The postcode finder is a local UI demo and does not call an external location service.
- Replace disabled links with real DELLA routes when the destinations are ready.
