import "./Arrow.css"

/** Where an arrow points; "out" means off the site (↗). */
export type ArrowDir = "right" | "down" | "left" | "up" | "out"

/** The site's only arrow: the → glyph, turned. Decorative: the text beside it says where it leads. */
const Arrow = ({ dir }: { dir: ArrowDir }) => (
	<span className={`arrow arrow-${dir}`} aria-hidden="true">
		→
	</span>
)

export default Arrow
