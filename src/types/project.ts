export interface ILink {
	label: string
	href: string
}

export interface IProject {
	name: string
	kind: string
	years: string
	description: string
	highlights: Array<string>
	stack: Array<string>
	links: Array<ILink>
}
