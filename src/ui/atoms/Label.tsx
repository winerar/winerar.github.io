import type { ComponentChildren } from "preact"
import "./Label.css"

interface Props {
	as?: "p" | "span"
	children: ComponentChildren
}

/** Secondary text: dates, places, captions. */
const Label = ({ as: Tag = "p", children }: Props) => (
	<Tag className="label">{children}</Tag>
)

export default Label
