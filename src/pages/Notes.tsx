import { reviews } from "../constants"
import Subtitle from "../ui/atoms/Subtitle"
import CardGrid from "../ui/molecules/CardGrid"
import ReviewCard from "../ui/organisms/ReviewCard"
import Page from "../ui/templates/Page"

const Notes = () => (
	<Page title="notes">
		<Subtitle>reviews</Subtitle>
		<CardGrid>
			{reviews.map((r) => (
				<ReviewCard key={r.author + r.authorInfo} review={r} />
			))}
		</CardGrid>
	</Page>
)

export default Notes
