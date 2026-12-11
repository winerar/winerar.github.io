import { ISkillGroup } from "../types"

export const skills: Array<ISkillGroup> = [
	{
		name: "Core",
		items: [
			"TypeScript",
			"JavaScript (ES2022+)",
			"React 19",
			"Preact",
			"HTML",
			"CSS / SCSS",
		],
	},
	{
		name: "UI",
		items: [
			"MUI 7 (X Date Pickers, X Tree View)",
			"Emotion (styled, sx)",
			"light and dark themes",
			"design systems",
			"Tailwind 4",
			"responsive and touch UI",
			"accessibility",
			"Figma",
		],
	},
	{
		name: "State & data",
		items: [
			"TanStack Query",
			"MobX",
			"Flux",
			"Redux",
			"Immutable.js",
			"React Hook Form",
			"React Router",
			"react-intl",
			"Material React Table",
			"react-virtuoso",
			"react-spring",
		],
	},
	{
		name: "Build & quality",
		items: [
			"Vite",
			"Webpack",
			"ESLint",
			"Prettier",
			"jsx-a11y",
			"Vitest",
			"prerendering",
		],
	},
	{
		name: "QA automation",
		items: [
			"Java",
			"Selenium 4",
			"TestNG",
			"Page Object",
			"Gradle",
			"Allure",
			"Xray (Jira)",
			"parallel runs",
		],
	},
	{
		name: "Tools & AI",
		items: [
			"Node.js",
			"Claude Code (hooks, agents)",
			"MCP",
			"Ollama embeddings",
			"Python",
		],
	},
	{
		name: "Mobile",
		items: [
			"Kotlin",
			"Jetpack Compose",
			"Kotlin Multiplatform",
			"Room",
			"Hilt",
			"Coroutines / Flow",
			"Firebase",
		],
	},
	{
		name: "Process",
		items: [
			"Git",
			"GitHub Enterprise",
			"GitHub Actions",
			"Bitbucket",
			"Jenkins",
			"Jira",
			"code review",
			"release backports",
		],
	},
]
