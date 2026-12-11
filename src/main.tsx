import { hydrate, render } from "preact"
import App from "./App"
import { FACE_IDS } from "./cube/nav"

// The pages arrive as prerendered HTML, so their components stay out of this
// bundle; their styles still have to ship with it.
import.meta.glob("./ui/**/*.css", { eager: true })

const root = document.getElementById("root")!

if (root.firstElementChild) {
	// built site: keep each face's markup as it is and bring the cube to life around it
	const html = Object.fromEntries(
		FACE_IDS.map((id) => [
			id,
			root.querySelector(`#${id} > .face-body`)?.innerHTML ?? "",
		]),
	) as Record<(typeof FACE_IDS)[number], string>
	hydrate(<App html={html} />, root)
} else if (import.meta.env.DEV) {
	// dev server: nothing is prerendered, so render the pages themselves
	import("./pages").then(({ PAGES }) => render(<App pages={PAGES} />, root))
}
