import { prefersReducedMotion } from "./motion"

/** localStorage key; the head script in index.html reads it before first paint. */
const THEME_KEY = "theme"
const CLASS = "inverted"

const save = (inverted: boolean) => {
	try {
		localStorage.setItem(THEME_KEY, inverted ? "inverted" : "default")
	} catch {
		// storage can be blocked; the theme then lasts for this visit only
	}
}

/** Swaps the theme and remembers it; where the browser can, the new one wipes down over the old. */
export function toggleTheme() {
	const root = document.documentElement
	const next = !root.classList.contains(CLASS)
	const apply = () => {
		root.classList.toggle(CLASS, next)
		save(next)
	}
	const doc = document as Document & {
		startViewTransition?: (cb: () => void) => unknown
	}
	if (doc.startViewTransition && !prefersReducedMotion())
		doc.startViewTransition(apply)
	else apply()
}
