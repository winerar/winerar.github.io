export type Profile = {
	firstName: string
	lastName: string
	fullName: string
	specialization: string
	/** Seniority, shown before the role: "middle+". */
	grade: string
	location: string
	country: string
	summary: string
	/** What I know, as search engines read it (schema.org knowsAbout). */
	topics: Array<string>
}
