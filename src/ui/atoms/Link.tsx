import type { ComponentChildren } from "preact"
import { isExternal } from "../../lib/format"

interface Props {
	href: string
	children: ComponentChildren
}

/** A text link. Links off the site open in a new tab. Style: styles/underline.css. */
const Link = ({ href, children }: Props) =>
	isExternal(href) ? (
		<a href={href} target="_blank" rel="noreferrer">
			{children}
		</a>
	) : (
		<a href={href}>{children}</a>
	)

export default Link
