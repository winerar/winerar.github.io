# Build and deploy

← [README](../README.md)

## Pipeline

`npm run build` runs four steps:

1. `tsc`: type check (no emit).
2. `vite build`: the client bundle (`src/main.tsx`) and `dist/index.html`. The plugins in
   `vite.config.ts` add the GoatCounter script and the JSON-LD.
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`: a Node build that exports
   `render()`, `renderNotFound()` and `llms()`.
4. `node scripts/prerender.mjs` finishes `dist/`:
   1. renders the six faces into `<div id="root">`;
   2. inlines the stylesheet into `<style>` and deletes the CSS file (one request fewer
      before first paint);
   3. **subsets the latin font** to the characters the pages use (printable ASCII minus
      capitals, since all text is lowercase, plus arrows, dashes and dots found in the
      HTML) and to the 400–700 weight range, then preloads it. About 40 → 21 KB.
      The cyrillic font is left whole: it loads only if a page uses cyrillic
      (`unicode-range`);
   4. squeezes the whitespace and comments out of `<head>` and trims `<title>`;
   5. writes `llms.txt` and sets every `<lastmod>` in `sitemap.xml` to the build date;
   6. builds `404.html` (below) and deletes `dist-ssr/`.

Build settings worth knowing (`vite.config.ts`):

- `base: "./"`: relative URLs, so the site works from any folder.
- CSS goes through Lightning CSS with a modern `cssTarget` (Chrome/Edge 111,
  Firefox 128, Safari 16.4), so `@property` and `:is()` are kept without prefixes.
- `assetsInlineLimit: 0` (fonts stay files and can be preloaded); no modulepreload polyfill.

Budget: about 40 KB on first load, gzipped, 9 KB of it JS. The numbers are quoted on the
site from `src/constants/site.ts`. Update them when a build changes them noticeably.

## Head and SEO

- `index.html`: title and description, canonical, `theme-color`, icons (svg + ico +
  apple-touch), Open Graph (`profile` type, 1200×630 `og.png` with alt), Twitter card,
  search-engine verification meta, and the inline theme script.
- The title is in normal case (search results and tabs do not get the CSS lowercase).
  `useFaceTitle` changes it per face: "Experience | Alexander Karachevtsev".
- JSON-LD `Person` is built from the data in `vite.config.ts`: `jobTitle`, `worksFor`
  (the current job), `alumniOf`, `knowsAbout` (`profile.topics`), `knowsLanguage`, `sameAs`.
- `public/robots.txt`: allow all, the sitemap, and a comment pointing to `llms.txt`.
- `public/sitemap.xml`: `/` and `/llms.txt`. The faces are hash URLs, so they are one page
  for search engines.
- Link preview and icons are rendered by `npm run assets` from `public/favicon.svg` and the
  site font.

## 404 page

GitHub Pages serves `404.html` for any address it does not have, at any depth.
`prerender.mjs` builds it from the finished `index.html`, so it has the same styles and font:

- the faces are replaced with `NotFound` (one still face, no cube app, no module script);
- `<base href="/">` so relative URLs work from `/a/b/c`; `robots: noindex`;
- canonical, description, OG/Twitter meta and JSON-LD are removed; it gets its own title;
- `src/notFound.js` is inlined as its only script. It turns the prism lines on, makes the
  invert button work, and fills the "counter of the lost" from GoatCounter's public
  counter (only shown if the request succeeds);
- in the analytics, every 404 counts as the single path `/404`.

## Analytics

GoatCounter, cookie-free, without a consent banner. Set `VITE_GOATCOUNTER_CODE` in `.env`
(the code is public, so `.env` is committed). Without it, no script is added.

- A head script sets `window.goatcounter.path` to `path + hash`, so the first view counts
  as `/#face`. `count.js` loads `async` at the end of `<body>` and does not block rendering.
- Every later turn calls `countView(face)` (`src/lib/analytics.ts`). Faces passed through
  on the way to another face are not counted.
- The 404 counter needs "allow public access to the counter" in GoatCounter's settings.

## Deploy

```sh
npm run deploy   # = npm run build && gh-pages -d dist
```

`gh-pages` pushes `dist/` to the `gh-pages` branch, and GitHub Pages serves it at
`https://winerar.github.io/`. `main` holds the source. Merge the work into `main`, then
deploy from it, so the source and the published build match.
After a deploy, phones may show the old version until the page is reloaded.
