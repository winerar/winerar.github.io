import Mark from "../ui/atoms/Mark"
import "./HomeLink.css"

/** The site mark; turns the cube back to the home face (the face handles the click). */
const HomeLink = () => (
	<a className="home-link framed" href="#home" aria-label="home">
		<Mark className="home-mark" />
	</a>
)

export default HomeLink
