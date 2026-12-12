import Corner from "../cube/Corner"
import HomeLink from "../cube/HomeLink"
import { site } from "../constants"
import Arrow from "../ui/atoms/Arrow"
import Button from "../ui/atoms/Button"
import Label from "../ui/atoms/Label"
import Lead from "../ui/atoms/Lead"
import TextButton from "../ui/atoms/TextButton"
import ButtonRow from "../ui/molecules/ButtonRow"
import EmptyState from "../ui/molecules/EmptyState"
import LostCounter from "../ui/organisms/LostCounter"
import Page from "../ui/templates/Page"

/** The 404 page: one face, standing still, for an address the cube does not
 * have. Built into 404.html; src/notFound.js wires the theme and the counter. */
const NotFound = () => (
	<div className="stage">
		<div className="cube">
			<section className="face is-shown" aria-label="not found">
				<div className="face-body">
					<Page title="the state nobody drew">
						<Lead>
							I always draw the empty, loading and error states before release.
							This is the one I forgot. So here it is, drawn after release, like
							everyone else does.
						</Lead>
						<EmptyState>404 · nothing here, by design (now)</EmptyState>
						<LostCounter />
						<ButtonRow>
							<Button href="/">
								<Arrow dir="left" /> back home
							</Button>
							<Button href={`/${site.cv}`} download>
								download cv <Arrow dir="down" />
							</Button>
						</ButtonRow>
						<Label>
							while you are here, every line has turned into a prism. it stays
							until you leave.
						</Label>
					</Page>
				</div>
				<Corner at="tl">
					<HomeLink href="/" />
				</Corner>
				<Corner at="tr">[0/0] empty</Corner>
				<Corner at="bl">
					<TextButton id="invert" onClick={() => undefined}>
						invert
					</TextButton>
				</Corner>
				<Corner at="br" decorative>
					<Arrow dir="left" /> <Arrow dir="up" /> <Arrow dir="right" />{" "}
					<Arrow dir="down" />
				</Corner>
			</section>
		</div>
	</div>
)

export default NotFound
