// GoatCounter is added to the page at build time when VITE_GOATCOUNTER_CODE is set.
// The first view is counted by its script; each turn to another face is counted here.
declare global {
	interface Window {
		goatcounter?: { count?: (vars: { path: string; title?: string }) => void }
	}
}

export function countView(face: string) {
	window.goatcounter?.count?.({
		path: `${window.location.pathname}#${face}`,
		title: face,
	})
}
