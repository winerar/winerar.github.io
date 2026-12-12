// The 404 page has no cube app, only this (scripts/prerender.mjs inlines it):
// the lines light up, the theme switch works, and the counter of the lost
// reads the 404 visits from GoatCounter's public counter, if it is enabled.
;(() => {
	const root = document.documentElement
	root.classList.add("prism")
	document.getElementById("invert").onclick = () => {
		const on = root.classList.toggle("inverted")
		try {
			localStorage.setItem("theme", on ? "inverted" : "default")
		} catch {
			// storage can be blocked; the theme then lasts for this visit only
		}
	}
	const code = root.dataset.goatcounter
	if (!code) return
	fetch(
		`https://${code}.goatcounter.com/counter/${encodeURIComponent("/404")}.json`,
	)
		.then((r) => (r.ok ? r.json() : Promise.reject()))
		.then((d) => {
			const n = parseInt(String(d.count).replace(/\D/g, ""), 10)
			if (!n) return
			document.getElementById("lost-n").textContent =
				`#${String(n).padStart(4, "0")}`
			document.getElementById("lost-k").textContent = String(n)
			document.getElementById("lost").hidden = false
		})
		.catch(() => {})
})()
