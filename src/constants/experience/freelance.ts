import { IExperience, Months } from "../../types"

const freelance: IExperience = {
	position: "Frontend Developer",
	organization: "Freelance",
	employment: "part-time",
	description:
		"Sites and landing pages for clients, from React + Redux + TypeScript apps to plain HTML and CSS.",
	city: "Yerevan",
	country: "Armenia",
	yearFrom: 2022,
	monthFrom: Months.Dec,
	yearTo: 2024,
	monthTo: Months.Mar,
	stack: ["React", "Redux", "TypeScript", "Next.js", "SCSS", "Bootstrap"],
}

export default freelance
