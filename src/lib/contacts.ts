import { contact } from "../constants"
import { bareUrl } from "./format"

export interface ContactLink {
	/** What kind of contact it is: "email", "github". */
	kind: string
	/** How it reads on the site. */
	label: string
	href: string
	/** A profile of mine elsewhere: marked rel="me", so services and search
	 * engines can tie it to this site. */
	profile?: boolean
}

/** Every way to reach me, in the order the site and the cv list them. */
export const contactLinks: ReadonlyArray<ContactLink> = [
	{ kind: "email", label: contact.email, href: `mailto:${contact.email}` },
	{
		kind: "telegram",
		label: "@" + contact.telegram.split("/").pop(),
		href: contact.telegram,
		profile: true,
	},
	{
		kind: "linkedin",
		label: "alexander-karachevtsev",
		href: contact.linkedIn,
		profile: true,
	},
	{ kind: "github", label: "winerar", href: contact.github, profile: true },
	{ kind: "site", label: bareUrl(contact.site), href: contact.site },
]
