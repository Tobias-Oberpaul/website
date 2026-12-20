// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/*
 * Hosting
 * Until oberpaul.com points to GitHub Pages, the site runs at
 * https://tobias-oberpaul.github.io/website/ and needs the base path /website.
 * Switch to the custom domain: set SITE to https://oberpaul.com and BASE to '/'
 * (all steps in README.md, "Custom domain").
 */
const SITE = 'https://tobias-oberpaul.github.io';
const BASE = '/website';

export default defineConfig({
	site: SITE,
	base: BASE,
	trailingSlash: 'always',
	// pdfkit reads its font metrics from its own folder at run time: keep it out of the bundle
	vite: { ssr: { external: ['pdfkit'] } },
	integrations: [
		mdx(),
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', de: 'de' },
			},
			// the root page only forwards to a language
			filter: (page) => page !== `${SITE}${BASE}/`,
		}),
	],
});
