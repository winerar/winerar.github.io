import { experience, profile, skills } from "../constants"
import { FACE_IDS } from "../cube/nav"
import Label from "../ui/atoms/Label"
import Link from "../ui/atoms/Link"
import Spec from "../ui/molecules/Spec"
import Display from "../ui/organisms/Display"
import IndexNav from "../ui/organisms/IndexNav"
import Page from "../ui/templates/Page"
import type { FaceProps } from "."

const now = experience[0]

const Home = ({ go }: FaceProps) => (
	<Page centred>
		<Label>{profile.specialization}</Label>
		<Display lines={[profile.firstName, profile.lastName]} />
		<Spec
			rows={[
				[
					"now",
					<>
						{now.position} @ <Link href={now.website!}>{now.organization}</Link>
					</>,
				],
				["based", `${profile.location}, ${profile.country}`],
				["stack", `${skills[0].items.slice(0, 3).join(" / ")} / MUI`],
			]}
		/>
		<IndexNav
			label="Pages"
			items={FACE_IDS.filter((f) => f !== "home")}
			start={2}
			onSelect={go}
		/>
	</Page>
)

export default Home
