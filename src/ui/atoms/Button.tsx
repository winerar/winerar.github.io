import type { ComponentChildren } from "preact"
import "./Button.css"

interface Props {
	href: string
	download?: string
	onClick?: () => void
	children: ComponentChildren
}

/** A boxed link for the main action on a page. */
const Button = ({ href, download, onClick, children }: Props) => (
	<a
		className="button framed"
		href={href}
		download={download}
		onClick={onClick}
	>
		{children}
	</a>
)

export default Button
