// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/*
 * Hosting
 * GitHub Pages serves the site at its custom domain www.oberpaul.com (oberpaul.com redirects to it),
 * so it runs at the domain root (all steps in README.md, "Custom domain").
 */
const SITE = 'https://www.oberpaul.com';
const BASE = '/';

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
			filter: (page) => page !== new URL(BASE, SITE).href,
		}),
	],
});
