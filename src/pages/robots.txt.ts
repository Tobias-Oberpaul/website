import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { withBase } from '../i18n/utils';

/*
 * GitHub Pages reads robots.txt only at the domain root. Under the github.io base path this
 * file has no effect, the noindex meta tag covers the draft phase there.
 */
export const GET: APIRoute = ({ site: url }) => {
	const body = site.draft
		? 'User-agent: *\nDisallow: /\n'
		: `User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase('sitemap-index.xml'), url).href}\n`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
