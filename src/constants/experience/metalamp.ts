import { IExperience, Months } from "../../types"

const metalamp: IExperience = {
	position: "Frontend React Developer",
	organization: "MetaLamp",
	description:
		"Built a hotel booking website in a Scrum team, from layout to data.",
	city: "Yerevan",
	country: "Armenia",
	yearFrom: 2024,
	monthFrom: Months.Mar,
	yearTo: 2024,
	monthTo: Months.Aug,
	website: "https://metalamp.ru/",
	highlights: [
		"Pages and components in React and Next.js with TypeScript and Redux.",
		"Data and auth on Firebase. Reviews in GitLab, Scrum process.",
	],
	stack: [
		"React",
		"Next.js",
		"TypeScript",
		"Redux",
		"Webpack",
		"SCSS",
		"Pug",
		"Firebase",
		"GitLab",
	],
}

export default metalamp
