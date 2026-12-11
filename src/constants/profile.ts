import { Profile } from "../types"

export const profile: Profile = {
	firstName: "Alexander",
	lastName: "Karachevtsev",
	get fullName() {
		return `${this.firstName} ${this.lastName}`
	},
	specialization: "frontend developer",
	grade: "middle+",
	location: "Buenos Aires",
	country: "Argentina",
	summary:
		"Frontend developer, React and TypeScript. I build product UI for the cloud CAD platform ARES Kudo and the ARES CAD editor: design systems, themes, complex dialogs, component libraries. I also write UI autotests in Java/Selenium and developer tools for teams and AI agents. In my own time I ship a native Android app in Kotlin and very light static sites.",
}
