import { Profile } from "../types"

export const profile: Profile = {
	firstName: "Alexander",
	lastName: "Karachevtsev",
	get fullName() {
		return `${this.firstName} ${this.lastName}`
	},
	specialization: "frontend developer",
	location: "Yerevan",
}
