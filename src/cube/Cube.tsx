import { TURN } from "./motion"
import type { FunctionComponent } from "preact"
import Face from "./Face"
import { useArrowKeys } from "./hooks/useArrowKeys"
import { useFaceTitle } from "./hooks/useFaceTitle"
import { useSwipe } from "./hooks/useSwipe"
import { useTurns } from "./hooks/useTurns"
import { useViewport } from "./hooks/useViewport"
import { FACE_IDS, FaceId, Position, at } from "./nav"
import { frontTransform, sideTransform } from "./pose"
import "./Cube.css"

export interface CubeProps {
	/** Page components, for prerendering and the dev server … */
	pages?: Record<FaceId, FunctionComponent>
	/** … or each face's prerendered HTML, which the built site reuses as is. */
	html?: Record<FaceId, string>
}

/** The site: six pages on the faces of a cube that turns by edges, arrow keys and swipes. */
const Cube = ({ pages, html }: CubeProps) => {
	const [box, boxRef] = useViewport()
	const { pos, turn, cubeRef, turnTo, goTo, drag } = useTurns(boxRef)
	useArrowKeys(turnTo)
	useSwipe(boxRef, drag)
	useFaceTitle(pos.face)

	/** The face you are leaving (or on), the one coming in, or neither. */
	const roleOf = (id: FaceId): "front" | "side" | null => {
		if (!turn) return id === pos.face ? "front" : null
		if (id === turn.from.face) return "front"
		if (id === turn.to.face) return "side"
		return null
	}

	return (
		<main
			className={turn ? "stage is-turning" : "stage"}
			style={
				box
					? { perspective: `${Math.max(box.w, box.h) * TURN.perspective}px` }
					: undefined
			}
		>
			<div className="cube" ref={cubeRef}>
				{FACE_IDS.map((id) => {
					const role = roleOf(id)
					const held: Position =
						role === "side"
							? turn!.to
							: role
								? turn
									? turn.from
									: pos
								: at(id)
					const transform =
						role && turn && box
							? role === "side"
								? sideTransform(turn.dir, box)
								: frontTransform(turn.dir, box)
							: undefined
					const Page = pages?.[id]
					return (
						<Face
							key={id}
							id={id}
							at={held}
							shown={!!role}
							passive={role !== "front" || !!turn}
							transform={transform}
							onTurn={turnTo}
							onGo={goTo}
							html={Page ? undefined : html?.[id]}
						>
							{Page && <Page />}
						</Face>
					)
				})}
			</div>
		</main>
	)
}

export default Cube
