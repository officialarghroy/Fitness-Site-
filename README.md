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
(`/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/contact`, and the private program pages under `/p/`), so each page opens directly and after a refresh.

## Pages

- `/` home page (below)
- `/terms`, `/privacy`, `/refund-policy`, `/delivery-policy`, `/contact`
- Private program pages, one per program. Stripe sends each buyer to theirs right after payment. Keep these addresses private:
  - IGNITE: `/p/ignite-bcb65547b1`
  - FORGE: `/p/forge-13bf64e678`
  - ENGINE: `/p/engine-bc6f9b85d4`

  Their content lives in `src/program/` (one file per program, plus the exercise guide and the page builder).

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

- **Checkout links:** paste a Stripe Payment Link for each program in `src/config.js`.
  For now, until a link is pasted, that program's button opens the program for free (the `preview` block in `src/config.js`). **When you start selling, delete the `preview` block**: while those `/p/...` addresses are in the public code, anyone can open the programs without paying. Never put a Stripe secret key in this project: the build stops if it finds one.
- **After payment:** in each Payment Link's "After payment" settings, choose "Don't show confirmation page" and redirect buyers to that program's private page, for example `https://<your site>/p/forge-13bf64e678`.
- **Program review:** the programs were drafted with AI. Have a qualified person review them before selling.
- **Domain:** once you have one, add a canonical link and `og:url` to each page, make every `og:image` a full address (`https://<domain>/og.png`), and add a `sitemap.xml` (listed in `public/robots.txt`).
- **Commit before deploying:** Netlify builds from git, so uncommitted changes are not published.
- **Policies:** have a lawyer review the Terms, Privacy, Refund and Delivery pages, and update each page's "Last updated" date when you change it.

## Files

```
index.html        home page content
terms.html, privacy.html, refund-policy.html, delivery-policy.html, contact.html, 404.html
p/                private program pages
src/program/      program content, exercise guide, tracker and nutrition guide
src/partials/     shared header (policy pages) and footer (every page)
src/styles.css    all styles
netlify.toml      Netlify build settings, clean URLs, security and cache headers
BUSINESS.md       the only source for site facts
src/main.js       buy buttons, mobile buy bar, FAQ
src/config.js     Stripe Payment Links
public/           fonts, icons (favicon.ico, icon-192/512.png, logo-mark.png, apple-touch-icon.png), social image (og.png, made from og.svg), robots.txt
```
