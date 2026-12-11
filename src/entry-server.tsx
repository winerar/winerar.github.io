// Build-time entry: renders every face to HTML (scripts/prerender.mjs puts it in index.html).
import { renderToString } from "preact-render-to-string"
import App from "./App"
import { PAGES } from "./pages"

export const render = () => renderToString(<App pages={PAGES} />)
