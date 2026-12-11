import "./Title.css"

/** The page heading: "/about". */
const Title = ({ children }: { children: string }) => (
	<h2 className="title">{children}</h2>
)

export default Title
