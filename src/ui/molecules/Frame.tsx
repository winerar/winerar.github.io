import type { ComponentChildren } from "preact"
import "./Frame.css"

interface Props {
	as?: "article" | "figure"
	children: ComponentChildren
}

/** A boxed card; its content stacks with even gaps. */
const Frame = ({ as: Tag = "article", children }: Props) => (
	<Tag className="frame">{children}</Tag>
)

export default Frame
