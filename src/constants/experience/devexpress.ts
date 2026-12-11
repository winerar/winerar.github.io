import { IExperience, Months } from "../../types"

const devexpress: IExperience = {
	position: ".NET Support Developer",
	organization: "Developer Express Inc.",
	description: "Technical support in English for DevExpress .NET components.",
	city: "Yerevan",
	country: "Armenia",
	yearFrom: 2022,
	monthFrom: Months.Aug,
	yearTo: 2022,
	monthTo: Months.Dec,
	website: "https://www.devexpress.com",
	highlights: [
		"Helped customers solve their tasks with the products and showed solutions in my own demo projects.",
		"Reproduced issues and wrote bug reports for the product teams.",
	],
	stack: ["C#", ".NET", "OOP", "DevExpress"],
}

export default devexpress
