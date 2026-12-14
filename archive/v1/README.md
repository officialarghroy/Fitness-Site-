# TEMPER — landing page

Static, dependency-light sales page for the TEMPER training programs. Strategy, copy and design rationale live in [PLAN.md](PLAN.md).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/ (deploy this folder to any static host / CDN)
npm run preview    # serve the production build on :4173
```

## Before launch

1. **Checkout + email:** fill in `src/config.js` (Stripe Payment Links, email endpoint). Until then, pricing buttons show "Checkout link not set" and forms show a success state without sending.
2. **Placeholders:** open `/?placeholders` to outline every placeholder stat in yellow (a table is also logged to the console). Testimonials carry a yellow **SAMPLE** tag; the before/after slider and coach portrait are labelled photo slots. Replace all of them with real, consented data (FTC endorsement rules).
3. **Domain:** replace `temper.example` in `index.html`, `public/robots.txt`, `public/sitemap.xml`.
4. **Analytics:** events are pushed to `window.dataLayer` and `window.posthog`; load those scripts after cookie consent.

## Structure

| File | What it does |
|---|---|
| `index.html` | All 16 sections, copy, JSON-LD |
| `src/styles.css` | Design tokens + every section's styles, tiers, reduced motion |
| `src/main.js` | Core (works without the motion layer): nav, quiz + recommendation logic, pricing toggle, checkout, sheet, slider, forms, tracking |
| `src/motion.js` | Lazy motion layer: GSAP ScrollTrigger sequences, Lenis, cursor, magnetic buttons |
| `src/shader.js` | Molten-steel WebGL shader (raw WebGL1, one shader reused 3×), FPS watchdog |
| `src/programs.js` | Program content for detail sheets and quiz results |
| `src/config.js` | Launch settings |

## Device tiers

Decided in an inline script before first paint (`html.tier-a|b|c`):
- **A** desktop: everything (smooth scroll, pinned Method, shader at 60fps, cursor, tilt, magnetic).
- **B** touch / modest hardware: shader at low resolution and 30fps, started on first interaction; no pinning, cursor or tilt.
- **C** reduced motion, Save-Data or ≤2 GB memory (or footer "Reduce motion" toggle): static, no shader, no motion layer.

Software WebGL (e.g. SwiftShader) is detected and skipped; a slow GPU triggers the watchdog to lower resolution, then fall back to the CSS poster.

## Lighthouse (production build, local)

Mobile: Performance 98 · Accessibility 100 · Best Practices 100 · SEO 100 (LCP 2.3 s, TBT 30 ms, CLS 0)
Desktop: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100
