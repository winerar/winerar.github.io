# winerar.github.io

Portfolio of Alexander Karachevtsev, built as a cube: every page is a face, and the
whole screen turns to the next one.

- Turn with the arrow keys, by clicking an edge of the screen, or by swiping on a phone.
- Two colours, 1px lines, no fills, square corners, JetBrains Mono, all lowercase.

## Stack

- Vite + TypeScript, components in React-style JSX running on **Preact** (~4 KB runtime).
- Prerendered to static HTML at build time (`@preact/preset-vite`), so the first face
  shows before any JS runs.
- Plain CSS, minified with Lightning CSS. One variable JetBrains Mono font, latin and
  cyrillic subsets only.
- No animation library: the cube turns with `requestAnimationFrame` and CSS 3D transforms.
- Analytics: GoatCounter, only when `VITE_GOATCOUNTER_CODE` is set in `.env`.

## Scripts

```sh
npm install
npm run dev      # dev server
npm run build    # type-check, build and prerender to dist/
npm run deploy   # build and publish dist/ to GitHub Pages
```

Content lives in `src/constants`; the cube is in `src/cube`.
