import { hydrate, render } from "preact"
import App from "./App"
import fontLatin from "./assets/fonts/jetbrains-mono-latin-wght-normal.woff2?url"

if (typeof window !== "undefined") {
	const root = document.getElementById("root")!
	// the page is prerendered at build time; in dev it starts empty
	if (root.firstElementChild) hydrate(<App />, root)
	else render(<App />, root)
}

/** Build-time prerender: static HTML, so the first face shows before any JS runs. */
export async function prerender() {
	const { renderToString } = await import("preact-render-to-string")
	return {
		html: renderToString(<App />),
		head: {
			elements: new Set([
				{
					type: "link",
					props: {
						rel: "preload",
						href: `./assets/${fontLatin.split("/").pop()}`,
						as: "font",
						type: "font/woff2",
						crossorigin: "",
					},
				},
			]),
		},
	}
}
