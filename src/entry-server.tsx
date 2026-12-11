// Build-time entry: renders every face to HTML (scripts/prerender.mjs puts it
// in index.html) and the llms.txt beside it.
import { renderToString } from "preact-render-to-string"
import App from "./App"
import { PAGES } from "./pages"

export const render = () => renderToString(<App pages={PAGES} />)
export { llms } from "./llms"
