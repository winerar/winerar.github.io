import type { ComponentChildren } from "preact"
import "./ButtonRow.css"

/** Buttons side by side, wrapping on a narrow screen. */
const ButtonRow = ({ children }: { children: ComponentChildren }) => (
	<div className="button-row">{children}</div>
)

export default ButtonRow
