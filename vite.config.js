import { defineConfig, loadEnv } from 'vite';
import { readFileSync, readdirSync, mkdirSync, renameSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/* Every page of the site. Each one is built to <name>.html and served at /<name> (see netlify.toml).
   Netlify shows 404.html for any address that doesn't exist. */
const pages = ['index', 'terms', 'privacy', 'refund-policy', 'delivery-policy', 'contact', '404',
  /* Public sample pages (one sample day each). */
  'preview/ignite', 'preview/forge', 'preview/engine',
  /* Full program pages. Their public address is secret and is NOT in this project: see privatePages() below. */
  'private/ignite', 'private/forge', 'private/engine'];
const at = (path) => fileURLToPath(new URL(path, import.meta.url));

/* Full program pages live at a secret address, one per program, set outside the code so it never appears in git:
   PROGRAM_PATH_IGNITE, PROGRAM_PATH_FORGE, PROGRAM_PATH_ENGINE = a long random string of letters and digits (32+ characters).
   On Netlify: Site configuration > Environment variables. On your computer: a file named .env.local (git ignores it).
   The page is then served at /m/<that string>, with a "noindex" header, no Referer, and no entry in any public file.
   The build stops if a value is missing, so the pages can never be published at a guessable address. */
const PROGRAMS = ['ignite', 'forge', 'engine'];
function privatePages() {
  let secrets, outDir;
  const read = (mode, root) => {
    const env = loadEnv(mode, root, 'PROGRAM_PATH_');
    return Object.fromEntries(PROGRAMS.map((p) => [p, env[`PROGRAM_PATH_${p.toUpperCase()}`]]));
  };
  const check = (s) => {
    for (const p of PROGRAMS) {
      if (!/^[A-Za-z0-9]{32,}$/.test(s[p] || '')) {
        throw new Error(`PROGRAM_PATH_${p.toUpperCase()} is missing or too short. Set it to a random string of 32+ letters and digits (see vite.config.js).`);
      }
    }
  };
  return {
    name: 'private-pages',
    configResolved(config) {
      secrets = read(config.mode, config.root);
      outDir = resolve(config.root, config.build.outDir);
      if (config.command === 'build') check(secrets);
    },
    /* Dev server: open /m/<secret> to see the page. */
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const hit = PROGRAMS.find((p) => secrets[p] && req.url?.split('?')[0] === `/m/${secrets[p]}`);
        if (hit) req.url = `/private/${hit}.html`;
        next();
      });
    },
    /* Build: move each page to its secret address, and write the headers and redirect for it
       (generated here, not in netlify.toml, so the address is never in the project files). */
    closeBundle() {
      if (!secrets) return;
      let headers = '', redirects = '';
      for (const p of PROGRAMS) {
        const to = `m/${secrets[p]}.html`;
        mkdirSync(dirname(join(outDir, to)), { recursive: true });
        renameSync(join(outDir, 'private', `${p}.html`), join(outDir, to));
        redirects += `/m/${secrets[p]}  /${to}  200\n`;
        headers += `/m/${secrets[p]}\n  X-Robots-Tag: noindex, nofollow\n  Referrer-Policy: no-referrer\n`;
      }
      rmSync(join(outDir, 'private'), { recursive: true, force: true });
      writeFileSync(join(outDir, '_redirects'), redirects);
      writeFileSync(join(outDir, '_headers'), headers);
    },
  };
}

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
        if (!/(\.(html|js|css|txt|xml|svg|json)|_headers|_redirects)$/.test(file)) continue;
        if (/\b[sr]k_(live|test)_[0-9a-zA-Z]{8,}/.test(readFileSync(join(outDir, file), 'utf8'))) {
          throw new Error(`A Stripe secret key was found in ${file}. Remove it: secret keys must never be in this project.`);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [partials(), inlineCss(), privatePages(), noStripeSecrets()],
  build: {
    target: 'es2022',
    cssMinify: true,
    modulePreload: { polyfill: false },
    rolldownOptions: { input: Object.fromEntries(pages.map((p) => [p, at(`./${p}.html`)])) },
  },
});
