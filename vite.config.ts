import { defineConfig, loadEnv, Plugin } from "vite"
import preact from "@preact/preset-vite"
import {
	contact,
	education,
	experience,
	languages,
	profile,
	skills,
} from "./src/constants"

/** Adds the GoatCounter script when VITE_GOATCOUNTER_CODE is set (see .env). */
function goatcounter(code: string): Plugin {
	return {
		name: "goatcounter",
		transformIndexHtml: () =>
			code
				? [
						{
							tag: "script",
							// count the face in the hash too, so each page shows up separately
							children:
								"window.goatcounter={path:function(p){return p+location.hash}}",
							injectTo: "head",
						},
						{
							tag: "script",
							attrs: {
								async: true,
								src: "https://gc.zgo.at/count.js",
								"data-goatcounter": `https://${code}.goatcounter.com/count`,
							},
							injectTo: "body",
						},
					]
				: [],
	}
}

/** schema.org Person in the head, built from the same data as the page. */
function jsonLd(): Plugin {
	const now = experience.find((e) => !e.yearTo)
	const person = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: profile.fullName,
		jobTitle: "Frontend Developer",
		description: profile.summary,
		url: contact.site + "/",
		image: contact.site + "/og.png",
		address: {
			"@type": "PostalAddress",
			addressLocality: profile.location,
			addressCountry: profile.country,
		},
		worksFor: now && {
			"@type": "Organization",
			name: now.organization,
			url: now.website,
		},
		alumniOf: {
			"@type": "CollegeOrUniversity",
			name: education[0].organization,
			url: education[0].website,
		},
		knowsAbout: skills[0].items.concat(skills[1].items.slice(0, 2)),
		knowsLanguage: languages.map(([l]) => l[0].toUpperCase() + l.slice(1)),
		sameAs: [contact.github, contact.linkedIn, contact.telegram],
	}
	return {
		name: "json-ld",
		transformIndexHtml: () => [
			{
				tag: "script",
				attrs: { type: "application/ld+json" },
				children: JSON.stringify(person),
				injectTo: "head",
			},
		],
	}
}

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd())
	return {
		plugins: [
			// pages are prerendered by scripts/prerender.mjs from an ssr build
			preact(),
			goatcounter(env.VITE_GOATCOUNTER_CODE ?? ""),
			jsonLd(),
		],
		base: "./",
		css: { transformer: "lightningcss" },
		build: {
			cssMinify: "lightningcss",
			// the site relies on @property and :is(); no need for prefixed fallbacks
			cssTarget: ["chrome111", "edge111", "firefox128", "safari16.4"],
			assetsInlineLimit: 0,
			// every browser that runs this site supports modulepreload
			modulePreload: { polyfill: false },
		},
	}
})
