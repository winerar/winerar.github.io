import type { ComponentChildren } from "preact"
import { lightUp } from "../lib/prism"
import { toggleTheme } from "../lib/theme"
import Arrow from "../ui/atoms/Arrow"
import TextButton from "../ui/atoms/TextButton"
import Corner from "./Corner"
import Edge from "./Edge"
import HomeLink from "./HomeLink"
import {
	DIRECTIONS,
	Direction,
	FACE_IDS,
	FaceId,
	Position,
	isFace,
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
	/** Turns to a face by the shortest way. */
	onGo: (face: FaceId) => void
	/** The page as components (prerender, dev) … */
	children?: ComponentChildren
	/** … or as the HTML already in the document (the built site). */
	html?: string
}

/** One face of the cube: its page, four edges that turn the cube, and the corner captions. */
const Face = ({
	id,
	at,
	shown,
	passive,
	transform,
	onTurn,
	onGo,
	children,
	html,
}: Props) => {
	/** Links are plain anchors, on the page and in the corners: #face links turn
	 * the cube, the cv download lights the lines. */
	const onClick = (e: MouseEvent) => {
		const a = (e.target as Element).closest("a")
		if (!a) return
		if (a.hasAttribute("download")) lightUp()
		const face = a.getAttribute("href")?.replace(/^#/, "") ?? ""
		if (a.getAttribute("href")?.startsWith("#") && isFace(face)) {
			e.preventDefault()
			onGo(face)
		}
	}
	return (
		<section
			id={id}
			aria-label={id}
			className={shown ? "face is-shown" : "face"}
			aria-hidden={passive}
			inert={passive || undefined}
			style={transform ? { transform } : undefined}
			onClick={onClick}
		>
			{html === undefined ? (
				<div className="face-body">{children}</div>
			) : (
				<div className="face-body" dangerouslySetInnerHTML={{ __html: html }} />
			)}
			{DIRECTIONS.map((dir) => (
				<Edge key={dir} dir={dir} to={neighbour(at, dir)} onTurn={onTurn} />
			))}
			<Corner at="tl">
				<HomeLink />
			</Corner>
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
}

export default Face
