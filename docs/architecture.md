# Architecture

← [README](../README.md)

## From data to screen

```
src/constants (typed data)
      │
      ▼
src/pages/*.tsx ── compose ──► src/ui (atoms → molecules → organisms → templates)
      │
      ▼
src/entry-server.tsx  render() → <App pages={PAGES}/> → HTML of all six faces
      │                renderNotFound(), llms()
      ▼
scripts/prerender.mjs  puts the HTML into dist/index.html, inlines CSS, cuts the font,
                       writes llms.txt and 404.html                → build-and-deploy.md
      │
      ▼
browser: src/main.tsx  reads each face's prerendered innerHTML and hydrates <App html={…}/>
```

There are three ways to render, and the same `Cube` component handles all of them:

| where                                          | what `Cube` gets                              | how a face renders                             |
| ---------------------------------------------- | --------------------------------------------- | ---------------------------------------------- |
| prerender (`entry-server.tsx`)                 | `pages`: the page components                  | components → HTML                              |
| built site (`main.tsx`)                        | `html`: each face's markup taken from the DOM | `dangerouslySetInnerHTML` with the same markup |
| dev server (`main.tsx`, `import.meta.env.DEV`) | `pages`, loaded with a dynamic import         | live components, no prerender                  |

So the client bundle has the cube and the UI CSS, but not the pages or the data.
`main.tsx` imports every `ui/**/*.css` with `import.meta.glob` so the styles still ship.
The pages are **static**: no state, no effects. Interactive bits on a page are plain
`<a href="#face">` links. The face catches clicks on them (event delegation in
`Face.tsx`) and turns the cube. A page that needs behaviour gets it from the cube layer,
not from its own components.

## The cube

Files in `src/cube/`:

| file                         | role                                                                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `nav.ts`                     | the model: six faces placed on a real cube, position = front face + the face on top, `neighbour`, `step`, `route` (BFS, shortest turns to a face), `at(face)` (upright pose when you land from a link) |
| `pose.ts`                    | geometry: where the incoming face sits (`sideTransform`), the front (`frontTransform`), the cube's pose mid-turn (`poseAt`), the easing                                                                |
| `motion.ts`                  | motion tokens: turn duration, shares, pull-back, perspective, swipe thresholds → [design.md](design.md#motion-tokens)                                                                                  |
| `Cube.tsx`                   | the stage; decides which faces are shown and with which transform                                                                                                                                      |
| `Face.tsx`                   | one face: the page body, four `Edge`s, four `Corner`s, link delegation                                                                                                                                 |
| `Edge.tsx`                   | a click strip along a side, labelled with the neighbour (`↑ notes`)                                                                                                                                    |
| `Corner.tsx`, `HomeLink.tsx` | corner captions: home mark, `[n/6] face`, `invert`, decorative arrows                                                                                                                                  |
| `hooks/useTurns.ts`          | the state machine: position, the turn in progress, `turnTo`, `goTo`, drag API, hash and history                                                                                                        |
| `hooks/useSwipe.ts`          | touch: the cube follows the finger, then finishes or springs back                                                                                                                                      |
| `hooks/useArrowKeys.ts`      | arrow keys turn (not while typing or with modifiers)                                                                                                                                                   |
| `hooks/useViewport.ts`       | the screen size, as state and as a ref for animation frames                                                                                                                                            |
| `hooks/useFaceTitle.ts`      | `document.title` follows the face                                                                                                                                                                      |

### The model

Every face has a fixed vector (`home` = +z, `experience` = −z, `about` = +x, `projects` = −x,
`notes` = +y, `contact` = −y). A position is the face in front plus the face on top of
the screen. Turning rolls the cube, so a turn followed by the opposite turn always brings
you back, and four turns in one direction make a full circle. The edge labels are computed
from the position, so they are always true.

### A turn

1. `begin(dir)` works out the target position and puts `turn` in state. `Cube` then shows
   two faces: the current one at `frontTransform`, the incoming one at `sideTransform`
   (rotated 90° around the box's edge). The box is the size of the screen, so every face
   is full-screen and can turn in all four directions.
2. Every animation frame, `paint` writes `poseAt(dir, box, p)` straight into the cube's
   `style.transform`, without re-rendering. The cube rotates by `90°·p` and backs away by
   `sin(πp)·pull` so its edge never hits the screen.
3. `finish` clears the transform, sets the new position, pushes `#face` to history and
   counts a view in the analytics.

`goTo(face)` plays a whole `route` (one or two turns) as **one** eased move. It passes
through the face in between without slowing down, and the pull-back runs once over the
whole move. The face in between does not get a history entry or a view.

Swipes call the same pieces (`begin`, `paint`, `play`): the finger sets `p`, and on release
the turn arrives or springs back depending on distance and speed (`SWIPE` tokens).
Vertical swipes only turn the cube once the page under the finger has scrolled to its end.

### Routing

The address is `/#face`. On load the cube starts on the hash's face. Back and forward
(`popstate`) turn the cube with `goTo`. There is no router library. Page links are plain
hash links, so they also work in the prerendered HTML and in `llms.txt`.

## Accessibility

- Every face is a `<section aria-label>`. Faces that are hidden or still turning are
  `aria-hidden` and `inert`, so focus and screen readers only see the face you are on.
- Edges are `<button>`s labelled "turn to …". The tab order on a face is the page, then
  the edges (up, left, right, down), then the corners.
- Focus is visible: links grow their underline, framed controls draw their corners
  (the same states as hover) → [design.md](design.md#line-effects).
- `prefers-reduced-motion`: turns take 1 ms, and CSS transitions are switched off
  (`styles/reduced-motion.css`). Every state still changes.
- Without JS you see the prerendered home face (the other faces are hidden by CSS).
  `llms.txt` has all of the content as plain Markdown.

## Global behaviours

- **Theme**: `lib/theme.ts` toggles `.inverted` on `<html>`, saves it to localStorage, and
  uses a view transition where the browser has one. A small inline script in
  `index.html` applies the saved theme before first paint, so there is no flash.
- **Prism**: downloading the CV adds `.prism` to `<html>`. After that every line is
  drawn with a rainbow gradient (`styles/prism.css`) until the page reloads.
- **Analytics**: `lib/analytics.ts` counts each face as `/#face` → [build-and-deploy.md](build-and-deploy.md#analytics).
