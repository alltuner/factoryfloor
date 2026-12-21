// ABOUTME: Deployment config for factory-floor.com, an assets-only Worker (factory-floor-com) serving ./public.
// ABOUTME: Workers Builds runs `cf deploy ./public` on the production branch and `cf previews deploy ./public` on others.
import { defineConfig } from "cf/config";

export default defineConfig({
	accountId: "7c68c577dbb1358c9476cf9eb252ea2d",
	worker: {
		name: "factory-floor-com",
		compatibilityDate: "2026-10-26",
		// Branch preview URLs live on workers.dev and need it enabled; a custom
		// domain would otherwise switch both off.
		workersDev: true,
		previewUrls: true,
		assets: {
			notFoundHandling: "404-page",
		},
		domains: ["factory-floor.com"],
	},
});
