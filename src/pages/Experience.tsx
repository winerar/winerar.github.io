import { experience } from "../constants"
import Timeline from "../ui/molecules/Timeline"
import Job from "../ui/organisms/Job"
import Page from "../ui/templates/Page"

const Experience = () => (
	<Page title="experience">
		<Timeline
			items={experience.map((e) => ({
				key: e.organization + e.yearFrom,
				content: <Job job={e} />,
			}))}
		/>
	</Page>
)

export default Experience
