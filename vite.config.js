import { defineConfig } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/* Every page of the site. Each one is built to <name>.html and served at /<name> (see netlify.toml).
   Netlify shows 404.html for any address that doesn't exist. */
const pages = ['index', 'terms', 'privacy', 'refund-policy', 'delivery-policy', 'contact', '404',
  /* Private program pages: Stripe sends each buyer here after payment. Keep these addresses private. */
  'p/ignite-bcb65547b1', 'p/forge-13bf64e678', 'p/engine-bc6f9b85d4'];
const at = (path) => fileURLToPath(new URL(path, import.meta.url));

/* Shared header and footer: <!-- @include footer.html --> pulls in src/partials/footer.html. */
function partials() {
  const dir = at('./src/partials/');
  return {
    name: 'partials',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replace(/<!--\s*@include\s+([\w.-]+)\s*-->/g, (_, file) => readFileSync(dir + file, 'utf8').trim())
          .replaceAll('%YEAR%', String(new Date().getFullYear())), // footer copyright year, set at each build
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(dir)) {
        server.ws.send({ type: 'full-reload' });
        return [];
      }
    },
  };
}

/* Inline the (small) stylesheet into every page so first paint needs one request. */
function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const files = Object.values(bundle);
      const css = files.filter((f) => f.fileName.endsWith('.css'));
      for (const html of files.filter((f) => f.fileName.endsWith('.html'))) {
        for (const c of css) {
          const tag = new RegExp(`<link[^>]+href="[^"]*${c.fileName}"[^>]*>`);
          html.source = html.source.replace(tag, `<style>${c.source}</style>`);
        }
      }
      for (const c of css) delete bundle[c.fileName];
    },
  };
}

/* Safety: stop the build if a Stripe secret or restricted key (sk_… / rk_…) ends up anywhere in the site. */
function noStripeSecrets() {
  let outDir;
  return {
    name: 'no-stripe-secrets',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      for (const file of readdirSync(outDir, { recursive: true })) {
        if (!/\.(html|js|css|txt|xml|svg|json)$/.test(file)) continue;
        if (/\b[sr]k_(live|test)_[0-9a-zA-Z]{8,}/.test(readFileSync(join(outDir, file), 'utf8'))) {
          throw new Error(`A Stripe secret key was found in ${file}. Remove it: secret keys must never be in this project.`);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [partials(), inlineCss(), noStripeSecrets()],
  build: {
    target: 'es2022',
    cssMinify: true,
    modulePreload: { polyfill: false },
    rolldownOptions: { input: Object.fromEntries(pages.map((p) => [p, at(`./${p}.html`)])) },
  },
});
