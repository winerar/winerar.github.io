import "./Subtitle.css"

/** A section heading inside a page. */
const Subtitle = ({ children }: { children: string }) => (
	<h3 className="sub">{children}</h3>
)

export default Subtitle
