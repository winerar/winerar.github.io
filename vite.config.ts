import { defineConfig, loadEnv, Plugin } from "vite"
import preact from "@preact/preset-vite"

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

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd())
	return {
		plugins: [
			preact({ prerender: { enabled: true, renderTarget: "#root" } }),
			goatcounter(env.VITE_GOATCOUNTER_CODE ?? ""),
		],
		base: "./",
		css: { transformer: "lightningcss" },
		build: {
			cssMinify: "lightningcss",
			assetsInlineLimit: 0,
		},
	}
})
