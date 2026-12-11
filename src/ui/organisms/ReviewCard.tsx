import type { IReview } from "../../types"
import Label from "../atoms/Label"
import Frame from "../molecules/Frame"

/** A client review: the quote, who said it, the rating. */
const ReviewCard = ({ review: r }: { review: IReview }) => (
	<Frame as="figure">
		<blockquote>{r.text}</blockquote>
		<figcaption>
			— {r.author}, {r.authorInfo} <Label as="span">[{r.rating}/5]</Label>
		</figcaption>
	</Frame>
)

export default ReviewCard
