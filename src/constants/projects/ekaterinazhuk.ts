import { IProject } from "../../types"

const ekaterinazhuk: IProject = {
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
}

export default ekaterinazhuk
