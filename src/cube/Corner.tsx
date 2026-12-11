import type { ComponentChildren } from "preact"
import "./Corner.css"

interface Props {
	at: "tl" | "tr" | "bl" | "br"
	/** Decoration only: hidden from screen readers. */
	decorative?: boolean
	children: ComponentChildren
}

/** A caption pinned to a corner of the face. Only bottom-left stays on phones. */
const Corner = ({ at, decorative, children }: Props) => (
	<span
		className={`corner corner-${at}`}
		aria-hidden={decorative ? "true" : undefined}
	>
		{children}
	</span>
)

export default Corner
