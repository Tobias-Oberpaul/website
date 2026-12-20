/**
 * Social preview images (Open Graph, 1200 x 630) for the home page and every project, in both
 * languages, rendered in Chromium with the font of the site.
 *
 *   node scripts/og-images.mjs
 *
 * Needs Playwright from the Foundation (Design-System/Foundation, npm run setup:browser).
 * Output: public/og/<home|slug>-<lang>.png (in git). Run again after changing a title, the
 * summary or the intro texts. Texts come from src/data/profile.ts and the project frontmatter.
 */
import { readFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = fileURLToPath(new URL('..', import.meta.url));
const require = createRequire(join(root, 'Design-System/Foundation/package.json'));
const { chromium } = require('playwright');
const font = readFileSync(join(root, 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')).toString('base64');
const types = { png: 'png', webp: 'webp', svg: 'svg+xml' };
const img = (path) => `data:image/${types[path.split('.').pop()]};base64,${readFileSync(join(root, 'public', path)).toString('base64')}`;
const out = join(root, 'public/og');
mkdirSync(out, { recursive: true });

// texts: intro from profile.ts (parsed, not imported: it is TypeScript), projects from frontmatter
const profile = readFileSync(join(root, 'src/data/profile.ts'), 'utf8');
const intro = (lang) => {
	const block = profile.slice(profile.indexOf(`\t${lang}: {\n\t\tintro: {`));
	const field = (name) => block.match(new RegExp(`${name}: '([^']+)'`))[1];
	return { role: field('role'), title: field('title') };
};
const front = (lang, slug) => {
	const text = readFileSync(join(root, `src/content/projects/${lang}/${slug}.mdx`), 'utf8');
	const field = (name) => text.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1].trim();
	return { title: field('title'), summary: field('summary'), logo: field('logo'), draft: field('draft') === 'true' };
};
const visuals = {
	'db-ux-design-system': 'work/db-ux-design-system/laptop.webp',
	'travel-assistant': 'work/travel-assistant/sentence.webp',
	'ai-companion': 'aic/poster.webp',
};

const page = (body) => `<!doctype html><html><head><style>
@font-face { font-family: Inter; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; padding: 72px 80px; background: #0d0d0f; color: #f2f2f3; font-family: Inter, sans-serif; display: flex; gap: 48px; align-items: center; }
.text { flex: 1; display: grid; gap: 20px; }
.top { font-size: 26px; color: #a5a7ad; }
h1 { font-size: 64px; line-height: 1.08; font-weight: 500; letter-spacing: -0.02em; }
p { font-size: 28px; line-height: 1.35; color: #c9cace; }
.logo { width: 56px; height: 56px; background: #f2f2f3; -webkit-mask: var(--logo) left center / contain no-repeat; }
.visual { flex: 0 0 520px; height: 486px; display: grid; place-items: center; }
.visual img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 16px; }
.name { position: absolute; left: 80px; bottom: 56px; font-size: 24px; font-weight: 700; }
</style></head><body>${body}</body></html>`;

const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const shoot = async (html, file) => {
	await tab.setContent(html, { waitUntil: 'load' });
	await tab.evaluate(() => document.fonts.ready);
	await tab.screenshot({ path: join(out, file) });
	console.log('og/' + file);
};
for (const lang of ['de', 'en']) {
	const { role, title } = intro(lang);
	await shoot(
		page(`<div class="text"><div class="top">${role}</div><h1>${title.replace(/\. /, '.<br>')}</h1></div>
			<div class="visual" style="flex-basis: 360px"><img src="${img('chat-avatar.webp')}" style="width: 320px; height: 320px; border-radius: 50%"></div>
			<div class="name">Tobias Oberpaul</div>`),
		`home-${lang}.png`
	);
	for (const file of readdirSync(join(root, `src/content/projects/${lang}`))) {
		const slug = file.replace(/\.mdx?$/, '');
		const project = front(lang, slug);
		if (project.draft || !visuals[slug]) continue;
		const logo = project.logo ? `<div class="logo" style="--logo: url('${img(project.logo)}')"></div>` : '';
		await shoot(
			page(`<div class="text">${logo}<h1>${project.title}</h1><p>${project.summary}</p></div>
				<div class="visual"><img src="${img(visuals[slug])}"></div>
				<div class="name">Tobias Oberpaul</div>`),
			`${slug}-${lang}.png`
		);
	}
}
await browser.close();
