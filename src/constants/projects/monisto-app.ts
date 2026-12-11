import { IProject } from "../../types"

const monistoApp: IProject = {
	name: "monisto.app",
	kind: "Product site",
	years: "2026",
	description:
		"Site for the Monisto app: features, screens, install guide, FAQ and legal pages in 3 languages.",
	highlights: [
		"React 19 in the source, Preact in the browser; static prerendered pages, legal pages without JS.",
		"SEO: hreflang, Open Graph, JSON-LD, sitemap, llms.txt; APK link and version pulled from the latest release.",
		"Asset pipeline: app screenshots to WebP in both themes, og image via Playwright, fonts subset to the letters in use.",
		"Atomic design checked by tests: each layer imports only from the layer below.",
	],
	stack: [
		"React 19",
		"Preact",
		"TypeScript",
		"Vite",
		"Tailwind 4",
		"Vitest",
		"sharp",
		"Playwright",
		"GitHub Pages",
	],
	links: [
		{ label: "monisto.app", href: "https://monisto.app" },
		{ label: "repo", href: "https://github.com/winerar/monisto-site" },
	],
}

export default monistoApp
