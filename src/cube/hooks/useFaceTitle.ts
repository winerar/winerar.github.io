import { useEffect } from "preact/hooks"
import type { FaceId } from "../nav"

/** In proper case: titles show in search results, tabs and shared links,
 * where css cannot set them lowercase like the rest of the site. */
const NAME = "Alexander Karachevtsev"
const BASE_TITLE =
	"Alexander Karachevtsev — Frontend Developer (React, TypeScript)"

/** The tab title follows the face, so history and bookmarks say where they lead. */
export function useFaceTitle(face: FaceId) {
	useEffect(() => {
		document.title =
			face === "home"
				? BASE_TITLE
				: `${face[0].toUpperCase() + face.slice(1)} | ${NAME}`
	}, [face])
}
