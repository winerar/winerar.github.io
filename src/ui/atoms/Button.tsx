import type { ComponentChildren } from "preact"
import "./Button.css"

interface Props {
	href: string
	/** Save the file instead of opening it; it keeps its own name. */
	download?: boolean
	children: ComponentChildren
}

/** A boxed link for the main action on a page. */
const Button = ({ href, download, children }: Props) => (
	<a className="button framed" href={href} download={download}>
		{children}
	</a>
)

export default Button
