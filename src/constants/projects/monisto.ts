import { IProject } from "../../types"

const monisto: IProject = {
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
}

export default monisto
