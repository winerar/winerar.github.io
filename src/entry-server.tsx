// Build-time entry: renders every face to HTML (scripts/prerender.mjs puts it
// in index.html), the 404 page and the llms.txt beside them.
import { renderToString } from "preact-render-to-string"
import App from "./App"
import { PAGES } from "./pages"
import NotFound from "./pages/NotFound"

export const render = () => renderToString(<App pages={PAGES} />)
export const renderNotFound = () => renderToString(<NotFound />)
export { llms } from "./llms"
