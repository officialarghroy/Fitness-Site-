# ApexRepClub — landing page (simple version)

A plain, fast site that sells three 12-week programs (IGNITE, FORGE, ENGINE) at $89 each.
No animation libraries, no images: a home page plus policy pages, one stylesheet, ~1 KB of JavaScript.

The earlier animated version is kept in `archive/v1/` for reference. It is not part of the build.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/ (CSS is inlined into every page)
npm run preview   # serves dist/ on http://localhost:4173
```

Deploy on Netlify: `netlify.toml` sets the build command, the `dist/` folder and the clean URLs
(`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/contact`, the public sample pages under `/preview/`, and the private program pages), so each page opens directly and after a refresh.

## Pages

- `/` home page (below)
- `/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/contact`
- `/preview/ignite`, `/preview/forge`, `/preview/engine`: public sample pages (one sample day, what is included, price, access, refund terms)
- Private program pages, one per program, at secret addresses of the form `/m/<long random string>`. They are linked from nowhere and are not in any public file. The random strings are NOT in this project: they are the environment variables `PROGRAM_PATH_IGNITE`, `PROGRAM_PATH_FORGE` and `PROGRAM_PATH_ENGINE` (32+ letters and digits). Set them in Netlify (Site configuration > Environment variables) and, to run locally, in `.env.local` (git ignores it). The build stops if one is missing. Their content lives in `src/program/` and their page templates in `private/`. The old `/p/...` addresses no longer exist and show "Page not found".

All site facts come from `BUSINESS.md`. The footer is shared by every page: edit it once in `src/partials/footer.html`.

## Home page order

1. Hero: headline, one button, price + guarantee
2. Programs: three cards, each with its own buy button
3. What's included
4. How it works (3 steps)
5. 30-day guarantee
6. FAQ
7. Final call to action

On phones a small "Choose program" bar appears at the bottom once you scroll past the hero.

## Before launch

- **Checkout is not open.** The home page shows "See a sample" and "Online checkout opening soon". The "By buying, you agree..." lines (`hidden` in `index.html`) and the "Secure checkout by Stripe" text (an HTML comment in `index.html`) are switched off until checkout opens.
- **Checkout links, later:** `src/config.js` has an empty Payment Link setting for each program. Nothing reads them yet. Never put a Stripe secret key in this project: the build stops if it finds one.
- **After payment, later:** in each Payment Link's "After payment" settings, choose "Don't show confirmation page" and redirect buyers to that program's private page: `https://apexrepclub.com/m/<the value of PROGRAM_PATH_...>`.
- **Program review:** the programs were drafted with AI. Have a qualified person review them before selling.
- **Domain:** once you have one, add a canonical link and `og:url` to each page, make every `og:image` a full address (`https://<domain>/og.png`), and add a `sitemap.xml` (listed in `public/robots.txt`).
- **Commit before deploying:** Netlify builds from git, so uncommitted changes are not published.
- **Policies:** have a lawyer review the Terms, Privacy, Refund and Delivery pages, and update each page's "Last updated" date when you change it.

## Files

```
index.html        home page content
terms.html, privacy.html, refund-policy.html, delivery-policy.html, contact.html, 404.html
preview/          public sample pages
private/          templates of the full program pages (served at secret addresses)
src/program/      program content, exercise guide, tracker and nutrition guide
src/partials/     shared header (policy pages) and footer (every page)
src/styles.css    all styles
netlify.toml      Netlify build settings, clean URLs, security and cache headers
BUSINESS.md       the only source for site facts
src/main.js       mobile buy bar, FAQ
src/config.js     Stripe Payment Links
public/           fonts, icons (favicon.ico, icon-192/512.png, logo-mark.png, apple-touch-icon.png), social image (og.png, made from og.svg), robots.txt
```
