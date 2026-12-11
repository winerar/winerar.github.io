import { contact } from "../constants"
import { bareUrl } from "./format"

export interface ContactLink {
	/** What kind of contact it is: "email", "github". */
	kind: string
	/** How it reads on the site. */
	label: string
	href: string
}

/** Every way to reach me, in the order the site and the cv list them. */
export const contactLinks: ReadonlyArray<ContactLink> = [
	{ kind: "email", label: contact.email, href: `mailto:${contact.email}` },
	{
		kind: "telegram",
		label: "@" + contact.telegram.split("/").pop(),
		href: contact.telegram,
	},
	{ kind: "linkedin", label: "alexander-karachevtsev", href: contact.linkedIn },
	{ kind: "github", label: "winerar", href: contact.github },
	{ kind: "site", label: bareUrl(contact.site), href: contact.site },
]
