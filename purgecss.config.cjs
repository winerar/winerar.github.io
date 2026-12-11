/* eslint-disable no-undef */
module.exports = {
	content: ["./dist/*.html", "./dist/assets/*.js", "./dist/assets/js/*.js"],
	css: ["./dist/assets/css/*.css"],
	output: "./dist/assets/css/",
	safelist: {
		standard: [/active/, "navbar-collapse", /collapse/, "collapsing", /show/, /^edge-/, /^corner-/, /^shell/, /^is-/],
		deep: [/^dropdown/, /^modal/, /^carousel/, /collapse/, /navbar/],
	},
}
