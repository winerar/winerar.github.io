import "./Lead.css"

/** The opening paragraph of a page, a step larger than body text. */
const Lead = ({ children }: { children: string }) => (
	<p className="lead">{children}</p>
)

export default Lead
