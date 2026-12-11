import { useEffect } from "preact/hooks"
import type { FaceId } from "../nav"

const BASE_TITLE = "alexander karachevtsev | frontend developer"

/** The tab title follows the face, so history and bookmarks say where they lead. */
export function useFaceTitle(face: FaceId) {
	useEffect(() => {
		document.title = face === "home" ? BASE_TITLE : `${face} | ${BASE_TITLE}`
	}, [face])
}
