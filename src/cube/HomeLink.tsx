import Mark from "../ui/atoms/Mark"
import "./HomeLink.css"

/** The site mark, a link home: on the cube it turns back to the home face (the
 * face handles the click); on the 404 page it is a plain link to the site. */
const HomeLink = ({ href = "#home" }: { href?: string }) => (
	<a className="home-link framed" href={href} aria-label="home">
		<Mark className="home-mark" />
	</a>
)

export default HomeLink
