# TEMPER — landing page (simple version)

A plain, fast, single-page site that sells three 12-week programs (IGNITE, FORGE, ENGINE) at $89 each.
No animation libraries, no images: one HTML file, one stylesheet, ~1 KB of JavaScript.

The earlier animated version is kept in `archive/v1/` for reference. It is not part of the build.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/ (CSS is inlined into index.html)
npm run preview   # serves dist/ on http://localhost:4173
```

Deploy by uploading `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3).

## Page order

1. Hero: headline, one button, price + guarantee
2. Programs: three cards, each with its own buy button
3. What's included
4. How it works (3 steps)
5. Reviews
6. 30-day guarantee
7. FAQ
8. Final call to action

On phones a small "Choose program" bar appears at the bottom once you scroll past the hero.

## Before launch

- **Checkout links:** paste a Stripe Payment Link for each program in `src/config.js`.
  Until then the buy buttons show "Checkout link not set yet".
- **Reviews:** the three reviews are samples (marked "Sample"). Replace them with real, consented reviews or remove the section.
- **Domain and contact:** replace `temper.example` in `index.html`, `public/robots.txt` and `public/sitemap.xml`, and the `hello@temper.example` email in the footer.
- **Terms / Privacy:** the footer links to `/terms` and `/privacy`; add those pages.

## Files

```
index.html        all page content
src/styles.css    all styles
src/main.js       buy buttons, mobile buy bar, FAQ
src/config.js     checkout links
public/           fonts, favicon, social image, robots.txt, sitemap.xml
```
