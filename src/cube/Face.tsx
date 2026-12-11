import type { ComponentChildren } from "preact"
import { toggleTheme } from "../lib/theme"
import Arrow from "../ui/atoms/Arrow"
import TextButton from "../ui/atoms/TextButton"
import Corner from "./Corner"
import Edge from "./Edge"
import {
	DIRECTIONS,
	Direction,
	FACE_IDS,
	FaceId,
	Position,
	neighbour,
} from "./nav"
import "./Face.css"

interface Props {
	id: FaceId
	/** How the cube is held while this face shows, so the edges name the right neighbours. */
	at: Position
	shown: boolean
	/** Visible but not the one you are on: mid-turn, or the incoming face. */
	passive: boolean
	transform?: string
	onTurn: (dir: Direction) => void
	children: ComponentChildren
}

/** One face of the cube: its page, four edges that turn the cube, and the corner captions. */
const Face = ({
	id,
	at,
	shown,
	passive,
	transform,
	onTurn,
	children,
}: Props) => (
	<section
		id={id}
		aria-label={id}
		className={shown ? "face is-shown" : "face"}
		aria-hidden={passive}
		inert={passive || undefined}
		style={transform ? { transform } : undefined}
	>
		<div className="face-body">{children}</div>
		{DIRECTIONS.map((dir) => (
			<Edge key={dir} dir={dir} to={neighbour(at, dir)} onTurn={onTurn} />
		))}
		<Corner at="tl">a.karachevtsev</Corner>
		<Corner at="tr">
			[{FACE_IDS.indexOf(id) + 1}/{FACE_IDS.length}] {id}
		</Corner>
		<Corner at="bl">
			<TextButton onClick={toggleTheme}>invert</TextButton>
		</Corner>
		<Corner at="br" decorative>
			<Arrow dir="left" /> <Arrow dir="up" /> <Arrow dir="right" />{" "}
			<Arrow dir="down" />
		</Corner>
	</section>
)

export default Face
