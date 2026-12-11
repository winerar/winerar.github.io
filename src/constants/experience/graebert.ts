import { IExperience, Months } from "../../types"

const graebert: IExperience = {
	position: "Frontend Developer",
	organization: "Graebert GmbH",
	description:
		"A CAD software company. Frontend for its ARES products: the cloud CAD platform ARES Kudo and the ARES CAD editor.",
	city: "Berlin",
	country: "Germany",
	yearFrom: 2024,
	monthFrom: Months.Aug,
	website: "https://www.graebert.com/",
	highlights: [
		"Moved the main screens of ARES Kudo to a new design system: light and dark themes, mobile layouts, MUI 7 and Emotion.",
		"Built key components of the ARES CAD editor ribbon in React and MUI.",
		"Built AI features: connected ARES Kudo to AI clients over MCP.",
		"Made the E2E tests reliable and fast: isolated sanity tests with API-seeded data, parallel runs and a UI built for automation.",
		"Set up Claude Code hooks that take routine steps off the team.",
	],
	stack: [
		"React 19",
		"TypeScript",
		"MUI 7",
		"Emotion",
		"TanStack Query",
		"MobX",
		"Flux",
		"react-intl",
		"Vite",
		"Java / Selenium",
		"Node.js",
		"MCP",
		"Jenkins",
	],
}

export default graebert
