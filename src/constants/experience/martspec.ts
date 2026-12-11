import { IExperience, Months } from "../../types"

const martspec: IExperience = {
	position: "React Web Engineer",
	organization: "Martspec LLC",
	description:
		"Built and maintained the website of a product company that makes Apple Watch apps.",
	city: "Austin",
	country: "USA",
	yearFrom: 2023,
	monthFrom: Months.Jun,
	yearTo: 2024,
	monthTo: Months.Jun,
	website: "https://martspec.com",
	employment: "part-time",
	highlights: [
		"Responsive React + TypeScript pages for the company's apps.",
		"Support and new sections for a year, Webpack build.",
	],
	stack: ["React", "TypeScript", "Webpack", "SCSS", "Bootstrap", "Git"],
}

export default martspec
