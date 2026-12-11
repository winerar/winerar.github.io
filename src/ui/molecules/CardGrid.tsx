import type { ComponentChildren } from "preact"
import "./CardGrid.css"

/** Lays cards out in as many columns as fit. */
const CardGrid = ({ children }: { children: ComponentChildren }) => (
	<div className="grid">{children}</div>
)

export default CardGrid
