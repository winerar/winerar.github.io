import { IProject } from "../types"
import { site } from "./site"

export const projects: Array<IProject> = [
	{
		name: "Monisto",
		kind: "Android app",
		years: "2026 — present",
		description:
			"Family budget for Android: many currencies, works offline, syncs the family. No own servers, no store.",
		highlights: [
			"Offline-first with one-way data flow: the UI reads only Room, sync writes into it. Clean Architecture.",
			"Family sync: last-write-wins, hybrid clocks, tombstones; Firestore over REST, without the SDK.",
			"Exact money: integer minor units in the original currency, converted at the rate of the transaction date.",
			"Own design system guarded by screenshot, accessibility and rule tests; no hardcoded text, every string localized.",
			"Self-updating APK and full CI/CD on GitHub Actions; built with Claude Code agents working under written rules.",
		],
		stack: [
			"Kotlin",
			"Jetpack Compose",
			"Kotlin Multiplatform",
			"Room",
			"Hilt",
			"Coroutines / Flow",
			"Firebase",
			"GitHub Actions",
		],
		links: [
			{ label: "monisto.app", href: "https://monisto.app" },
			{
				label: "releases",
				href: "https://github.com/winerar/co-shell-releases/releases/latest",
			},
		],
	},
	{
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
	},
	{
		name: "ekaterinazhuk.ru",
		kind: "Website",
		years: "2026",
		description:
			"Website for a clinical psychologist: services and prices, a blog, psychological tests and an admin panel.",
		highlights: [
			"Mobile-first admin panel for texts, prices, blog and tests, with passkey login (Face ID, fingerprint).",
			"Psychological tests on SurveyJS, built and edited in the admin panel.",
			"MySQL storage, images resized to WebP on upload, deploys to the hosting from GitHub Actions.",
		],
		stack: [
			"Next.js 16",
			"React 19",
			"TypeScript",
			"Tailwind 4",
			"SurveyJS",
			"WebAuthn",
			"MySQL",
			"GitHub Actions",
		],
		links: [{ label: "ekaterinazhuk.ru", href: "https://ekaterinazhuk.ru" }],
	},
	{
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
	},
]
