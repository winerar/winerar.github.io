import { IProject } from "../types"

export const projects: Array<IProject> = [
	{
		name: "Monisto",
		kind: "android app",
		years: "2026 — now",
		description:
			"Family budget for Android: many currencies, fully offline, synced between phones, zero server cost.",
		highlights: [
			"Offline-first sync: Room as source of truth, pending queue, last-write-wins, tombstones, hybrid logical clock.",
			"Firestore and Firebase Auth over REST from Kotlin Multiplatform code, without the Firebase SDK.",
			"Exact money: minor units in the original currency, converted at the transaction date rate, 3 rate sources.",
			"Own PDF receipt parser and QR receipt scanning with CameraX and ZXing.",
			"28 Gradle modules, ~166k lines of Kotlin, ~3,500 tests: screenshot, accessibility, Firestore rules.",
			"17 GitHub Actions workflows: weekly releases, R8 build checked on an emulator, signed APKs, self-update. Built with Claude Code agents.",
		],
		stack: [
			"Kotlin",
			"Jetpack Compose",
			"Material 3",
			"Kotlin Multiplatform",
			"Room",
			"Hilt",
			"Coroutines / Flow",
			"WorkManager",
			"Firebase REST",
			"Robolectric",
			"Roborazzi",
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
		kind: "product site",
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
		name: "this cube",
		kind: "portfolio",
		years: "2026",
		description:
			"This site: every page is a face of a cube that turns with clicks, arrow keys or swipes. Two colors, 1px lines, one font.",
		highlights: [
			"Faces are sized to the screen, so every page is full-screen on any device. Turns are rendered with CSS 3D.",
			"Prerendered HTML, ~13 KB of gzipped JS, 5 requests, cookie-free analytics.",
			"The CV is built from the same data and printed to a one-page PDF.",
		],
		stack: ["Preact", "TypeScript", "Vite", "CSS 3D", "Lightning CSS"],
		links: [
			{ label: "repo", href: "https://github.com/winerar/winerar.github.io" },
		],
	},
]
