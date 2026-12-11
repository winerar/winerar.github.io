import { IProject } from "../../types"
import { site } from "../site"

const cube: IProject = {
	name: "this cube",
	kind: "Portfolio",
	years: "2026",
	description:
		"This site: every page is a face of a cube that turns with clicks, arrow keys or swipes. Two colors, 1px lines, one font.",
	highlights: [
		"Faces are sized to the screen, so every page is full-screen on any device. Turns are rendered with CSS 3D.",
		`Prerendered HTML with inlined CSS: about ${site.weight} on first load with the font, ${site.js} of gzipped JS, cookie-free analytics.`,
		"The CV is built from the same data and printed to a one-page PDF.",
	],
	stack: ["Preact", "TypeScript", "Vite", "CSS 3D", "Lightning CSS"],
	links: [
		{ label: "repo", href: "https://github.com/winerar/winerar.github.io" },
	],
}

export default cube
