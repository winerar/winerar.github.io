import type { IService } from "../../types"
import Frame from "../molecules/Frame"

/** One thing I do, in a sentence. */
const ServiceCard = ({ service: s }: { service: IService }) => (
	<Frame>
		<h4>{s.name}</h4>
		<p>{s.description}</p>
	</Frame>
)

export default ServiceCard
