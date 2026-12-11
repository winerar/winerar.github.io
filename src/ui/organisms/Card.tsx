import type { ICard } from "../../types"
import Frame from "../molecules/Frame"

/** A framed card: a heading and a sentence or two. */
const Card = ({ name, description }: ICard) => (
	<Frame>
		<h4>{name}</h4>
		<p>{description}</p>
	</Frame>
)

export default Card
