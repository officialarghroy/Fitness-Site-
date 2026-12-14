import { defineConfig } from 'vite';

/* Inline the (small) stylesheet into index.html so first paint needs one request. */
function inlineCss() {
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html');
      const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
      if (!html) return;
      for (const c of css) {
        const tag = new RegExp(`<link[^>]+href="[^"]*${c.fileName}"[^>]*>`);
        html.source = html.source.replace(tag, `<style>${c.source}</style>`);
        delete bundle[c.fileName];
      }
    },
  };
}

export default defineConfig({
  plugins: [inlineCss()],
  build: { target: 'es2022', cssMinify: true, modulePreload: { polyfill: false } },
});
