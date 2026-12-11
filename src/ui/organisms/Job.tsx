import type { IExperience } from "../../types"
import { period } from "../../lib/format"
import Label from "../atoms/Label"
import Link from "../atoms/Link"
import DashList from "../molecules/DashList"
import TagList from "../molecules/TagList"
import "./Job.css"

/** One job: when, role @ company, where, what was done, with what. */
const Job = ({ job }: { job: IExperience }) => (
	<>
		<Label>
			{period(job)}
			{job.employment && ` · ${job.employment}`}
		</Label>
		<h3 className="job-title">
			{job.position} @{" "}
			{job.website ? (
				<Link href={job.website}>{job.organization}</Link>
			) : (
				job.organization
			)}
		</h3>
		<Label>
			{job.city}, {job.country}
		</Label>
		<p>{job.description}</p>
		<DashList items={job.highlights} />
		{job.stack && <TagList items={job.stack} />}
	</>
)

export default Job
