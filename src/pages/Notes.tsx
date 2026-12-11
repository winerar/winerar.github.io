import { principles, reviews } from "../constants"
import Subtitle from "../ui/atoms/Subtitle"
import CardGrid from "../ui/molecules/CardGrid"
import ReviewCard from "../ui/organisms/ReviewCard"
import Card from "../ui/organisms/Card"
import Page from "../ui/templates/Page"

const Notes = () => (
	<Page title="notes">
		<Subtitle>how i work</Subtitle>
		<CardGrid>
			{principles.map((p) => (
				<Card key={p.name} {...p} />
			))}
		</CardGrid>
		<Subtitle>reviews</Subtitle>
		<CardGrid>
			{reviews.map((r) => (
				<ReviewCard key={r.author + r.authorInfo} review={r} />
			))}
		</CardGrid>
	</Page>
)

export default Notes
