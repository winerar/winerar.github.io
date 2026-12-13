import type { ComponentChildren } from "preact"
import { isExternal } from "../../lib/format"

interface Props {
	href: string
	/** Links to a profile of mine elsewhere (rel="me"). */
	me?: boolean
	children: ComponentChildren
}

/** A text link. Links off the site open in a new tab. Style: styles/underline.css. */
const Link = ({ href, me, children }: Props) =>
	isExternal(href) ? (
		<a href={href} target="_blank" rel={me ? "me noreferrer" : "noreferrer"}>
			{children}
		</a>
	) : (
		<a href={href}>{children}</a>
	)

export default Link
