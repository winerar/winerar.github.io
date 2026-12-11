import { ICard } from "../types"
import { site } from "./site"

/** How I work: six principles, each with an example from real work. */
export const principles: Array<ICard> = [
	{
		name: "one fix, everywhere",
		description:
			"If three dialogs look alike, they are one dialog. At Graebert I build complex dialogs on one shared frame, so a fix lands in all of them at once. Copy-paste is a bug that has not happened yet.",
	},
	{
		name: "small and plain",
		description:
			"A component does one thing and reads top to bottom. A file that grows past a screen is asking to be split. This site is built from atoms of a few dozen lines each.",
	},
	{
		name: "no magic numbers",
		description:
			"Every size comes from a short set of tokens: seven spacing steps, seven type sizes, one breakpoint. 13px here and 17px there is how a layout starts to drift.",
	},
	{
		name: "fast and usable by everyone",
		description: `Kilobytes and frames are part of the design. This cube loads in about ${site.weight}, works from the keyboard, respects reduced motion and scores 100 for accessibility.`,
	},
	{
		name: "edges before release",
		description:
			"I build the states nobody drew: empty, loading, error, very long text. That is where I usually find the hole in a task, and it is cheaper to argue about it before release than after.",
	},
	{
		name: "machines check, people talk",
		description:
			"Routine belongs to machines: I made our E2E tests isolated, parallel and reliable, and set up Claude Code hooks for the team. That leaves review for the part that matters: explaining why, not just asking to redo it.",
	},
]
