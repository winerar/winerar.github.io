import { education, languages, profile, services, skills } from "../constants"
import { dotted, years } from "../lib/format"
import Label from "../ui/atoms/Label"
import Lead from "../ui/atoms/Lead"
import Subtitle from "../ui/atoms/Subtitle"
import CardGrid from "../ui/molecules/CardGrid"
import InlineList from "../ui/molecules/InlineList"
import Rows from "../ui/molecules/Rows"
import Spec from "../ui/molecules/Spec"
import ServiceCard from "../ui/organisms/ServiceCard"
import Page from "../ui/templates/Page"

const About = () => (
	<Page title="about">
		<Lead>{profile.summary}</Lead>
		<Label>
			based in {profile.location}, {profile.country} · remote, UTC−3
			<br />
			{dotted(languages.map(([l, lvl]) => `${l} ${lvl}`))}
		</Label>
		<Subtitle>what i do</Subtitle>
		<CardGrid>
			{services.map((s) => (
				<ServiceCard key={s.name} service={s} />
			))}
		</CardGrid>
		<Subtitle>stack</Subtitle>
		<Spec
			wide
			rows={skills.map((g) => [g.name, <InlineList items={g.items} />])}
		/>
		<Subtitle>education</Subtitle>
		<Rows
			items={education.map((e) => ({
				key: e.degree,
				aside: years(e),
				content: (
					<>
						{e.position}
						<br />
						<small>
							{e.organization}, {e.city}
						</small>
					</>
				),
			}))}
		/>
	</Page>
)

export default About
