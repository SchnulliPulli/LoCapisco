import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { courseOf, fillTokens, type Course } from './scripts/tokens';

const src = fileURLToPath(new URL('./src', import.meta.url));

/** Setzt Name, Sprache und Figur des Kurses in den gemeinsamen Code ein (siehe scripts/tokens.ts) */
const tokens = (c: Course, dev: boolean): Plugin => ({
  name: 'lolanguage-tokens',
  enforce: 'pre',
  transform: (code, id) => (!id.includes('/node_modules/') && !id.endsWith('scripts/tokens.ts') && /@\w+@/.test(code) ? { code: fillTokens(code, c), map: null } : undefined),
  transformIndexHtml: {
    order: 'post',
    handler: (html) => ({
      html: fillTokens(html, c),
      // Symbole und Manifest liegen für beide Kurse gemeinsam im Hauptordner
      tags: [
        ['manifest', 'manifest.webmanifest'], ['apple-touch-icon', 'icons/apple-touch-icon.png'], ['icon', 'favicon.svg'],
      ].map(([rel, file]) => ({ tag: 'link', attrs: { rel, href: (dev ? '/' : '../') + file }, injectTo: 'head' as const })),
    }),
  },
});

/** Startseite samt Lernstoff schon beim Laden der Seite anfordern (nachrangig): das Grundgerüst erscheint sofort, der Inhalt ohne Umweg */
const preloadStart = (): Plugin => ({
  name: 'lolanguage-preload',
  transformIndexHtml: {
    order: 'post',
    handler: (_html, { bundle }) => {
      const files = new Set<string>();
      const add = (f: string) => { const c = bundle?.[f]; if (c?.type !== 'chunk' || c.isEntry || files.has(f)) return; files.add(f); c.imports.forEach(add); };
      for (const c of Object.values(bundle ?? {})) if (c.type === 'chunk' && c.facadeModuleId?.endsWith('/pages/Dashboard.tsx')) add(c.fileName);
      return [...files].filter((f) => !f.includes('vendor')).map((f) => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, fetchpriority: 'low', href: `./${f}` }, injectTo: 'head' as const }));
    },
  },
});

// Zwei Kurse aus einem Quellcode: `--mode es` und `--mode it`, gebaut nach dist/es und dist/it.
// base './' => funktioniert auf GitHub Pages, eigener Domain und lokal (HashRouter)
export default defineConfig(({ mode, command }) => {
  const c = courseOf(mode);
  return {
    base: './',
    plugins: [tokens(c, command === 'serve'), preloadStart(), react()],
    json: { stringify: true }, // große Wortlisten als JSON.parse: startet schneller
    resolve: { alias: [{ find: /^@lang\//, replacement: `${src}/lang/${c}/` }, { find: /^@\//, replacement: `${src}/` }] },
    publicDir: command === 'serve' ? 'public' : false,
    build: {
      outDir: `dist/${c}`,
      emptyOutDir: true,
      rollupOptions: {
        // React & Router ändern sich selten → eigener Block bleibt bei App-Updates im Cache
        output: { manualChunks: (id: string) => (/node_modules\/(react|react-dom|react-router|react-router-dom|@remix-run|scheduler)\//.test(id) ? 'vendor' : undefined) },
      },
    },
    test: { environment: 'node', include: ['src/**/*.test.ts'], exclude: [`src/lang/${c === 'es' ? 'it' : 'es'}/**`, 'node_modules/**'] },
  };
});
