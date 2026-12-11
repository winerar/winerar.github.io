import Arrow from "../ui/atoms/Arrow"
import type { Direction } from "./nav"
import "./Edge.css"

interface Props {
	dir: Direction
	/** The face beyond this edge. */
	to: string
	onTurn: (dir: Direction) => void
}

/** A strip along one side of the face that turns the cube towards it. */
const Edge = ({ dir, to, onTurn }: Props) => (
	<button
		type="button"
		className={`edge edge-${dir}`}
		onClick={() => onTurn(dir)}
		aria-label={`turn to ${to}`}
	>
		<span className="edge-label framed">
			{dir === "right" && <>{to} </>}
			<Arrow dir={dir} />
			{dir !== "right" && <> {to}</>}
		</span>
	</button>
)

export default Edge
