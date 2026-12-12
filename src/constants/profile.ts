import { Profile } from "../types"

export const profile: Profile = {
	firstName: "Alexander",
	lastName: "Karachevtsev",
	get fullName() {
		return `${this.firstName} ${this.lastName}`
	},
	specialization: "Frontend Developer",
	grade: "Middle+",
	location: "Buenos Aires",
	country: "Argentina",
	topics: [
		"TypeScript",
		"JavaScript",
		"React",
		"Preact",
		"Design systems",
		"Web accessibility",
		"Web performance",
		"E2E testing",
		"Selenium",
	],
	summary:
		"Frontend developer with 4 years of commercial experience in React and TypeScript. I build product UI for the cloud CAD platform ARES Kudo and the ARES CAD editor: design systems, themes, complex dialogs, component libraries. I also write UI autotests in Java/Selenium and developer tools for teams and AI agents. In my own time I build an offline-first Android app in Kotlin and websites on React and Next.js.",
}
