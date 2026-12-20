/**
 * The CV as exactly one A4 page, generated at build time from the content of the site: the
 * experience list (src/data/profile.ts), title, period and link of each case study
 * (src/content/projects), and the CV texts in `cv` of profile.ts. Change the content there, not
 * here; this file is only the layout. The build fails if the content runs past the page: shorten
 * the content then, do not shrink the type or the leading.
 *
 * One column in reading order, real text in Inter, the font of the site (embedded as a subset from
 * src/assets/fonts, SIL Open Font License), so it can be selected and read by applicant tracking
 * systems. With an embedded font every viewer draws the metrics the layout was measured with; the
 * standard Helvetica is replaced by the viewer and left gaps after bold words. Lines are broken
 * here, not by pdfkit, so bold words sit inside a line and every height is known in advance.
 */
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import PDFDocument from 'pdfkit';
import { site } from '../../config/site';
import { cv, profile } from '../../data/profile';
import { langPaths, localePath, useTranslations, type Lang } from '../../i18n/utils';
import { getProjects, slugOf } from '../../lib/projects';

export const getStaticPaths = langPaths;

const A4 = { width: 595.28, height: 841.89 };
/** margin left and right, top and bottom */
const M = 40;
const V = 36;
const W = A4.width - 2 * M;
const BOTTOM = A4.height - V;
const ink = '#111114';
const body = '#2a2c31';
const muted = '#55575d';
const rule = '#c4c6cb';

/** type sizes in pt: one step per level of the hierarchy */
const size = { name: 26, headline: 12.5, claim: 15, lead: 10.5, section: 11.5, title: 10.5, text: 9.5, meta: 9, metric: 16, small: 8.5 };
const leading = (pt: number) => pt * 1.4;

export const GET: APIRoute = async ({ params, site: origin }) => {
	const lang = params.lang as Lang;
	const t = useTranslations(lang);
	const { experience } = profile[lang];
	const content = cv[lang];
	const projects = (await getProjects(lang)).filter((project) => content.projects[slugOf(project)]);
	const url = (path: string) => new URL(path, origin).href;
	const short = (href: string) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

	const doc = new PDFDocument({
		size: 'A4',
		margins: { top: V, bottom: V, left: M, right: M },
		displayTitle: true,
		info: { Title: `${site.name}, ${content.headline}`, Author: site.name, Subject: lang === 'de' ? 'Lebenslauf' : 'Curriculum vitae' },
		lang: lang === 'de' ? 'de-DE' : 'en-US',
	});
	const chunks: Buffer[] = [];
	doc.on('data', (chunk: Buffer) => chunks.push(chunk));
	const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

	// the build runs in the root of the repository
	const fonts = join(process.cwd(), 'src/assets/fonts');
	doc.registerFont('regular', join(fonts, 'Inter-Regular.ttf'));
	doc.registerFont('bold', join(fonts, 'Inter-Bold.ttf'));
	const font = (bold: boolean) => (bold ? 'bold' : 'regular');
	const widthOf = (text: string, bold: boolean, pt: number) => doc.font(font(bold)).fontSize(pt).widthOfString(text);

	type Run = { text: string; bold: boolean; x: number };
	/** '**bold** rest' broken into lines of runs (words of one weight with their spaces) */
	const lay = (value: string, width: number, pt: number, allBold = false) => {
		const words = value
			.split(/\*\*(.+?)\*\*/)
			.flatMap((text, i) => text.split(/(?<=\s)/).map((word) => ({ word, bold: allBold || i % 2 === 1 })))
			.filter((item) => item.word);
		const lines: Run[][] = [[]];
		let x = 0;
		for (const { word, bold } of words) {
			if (x > 0 && x + widthOf(word.trimEnd(), bold, pt) > width) {
				lines.push([]);
				x = 0;
			}
			const line = lines[lines.length - 1];
			const last = line[line.length - 1];
			if (last && last.bold === bold) last.text += word;
			else line.push({ text: word, bold, x });
			x += widthOf(word, bold, pt);
		}
		return lines;
	};
	/** text with **bold** parts at x, top; returns the y below it */
	const write = (value: string, x: number, top: number, width: number, pt: number, color = body, allBold = false) => {
		const lines = lay(value, width, pt, allBold);
		lines.forEach((line, i) => {
			for (const run of line) {
				doc.font(font(run.bold)).fontSize(pt).fillColor(run.bold ? ink : color);
				doc.text(run.text, x + run.x, top + i * leading(pt), { lineBreak: false });
			}
		});
		return top + lines.length * leading(pt);
	};
	/** a short text at the right edge, plain or as a link */
	const right = (value: string, top: number, options: { href?: string; color?: string; pt?: number } = {}) => {
		const { href, color = muted, pt = size.meta } = options;
		doc.font(font(false)).fontSize(pt).fillColor(color);
		doc.text(value, M + W - widthOf(value, false, pt), top, { lineBreak: false, ...(href ? { link: href } : {}) });
	};
	/** a paragraph that ends with a link: after the last word if it fits, else in a new line */
	const paragraph = (value: string, link: { text: string; href: string }) => {
		const pt = size.text;
		const lines = lay(value, W, pt);
		const top = y;
		y = write(value, M, y, W, pt);
		const last = lines[lines.length - 1].at(-1);
		const end = last ? last.x + widthOf(last.text.trimEnd(), last.bold, pt) + 12 : 0;
		const fits = end + widthOf(link.text, false, pt) <= W;
		const x = fits ? M + end : M;
		const at = fits ? top + (lines.length - 1) * leading(pt) : y;
		doc.font(font(false)).fontSize(pt).fillColor(ink).text(link.text, x, at, { lineBreak: false, link: link.href, underline: true });
		if (!fits) y += leading(pt);
	};

	let y = V;
	const section = (label: string) => {
		y += 3;
		doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.75).strokeColor(rule).stroke();
		y = write(label, M, y + 7, W, size.section, ink, true) + 4;
	};
	const indent = 10;
	const bullet = (value: string) => {
		doc.font(font(false)).fontSize(size.text).fillColor(muted).text('•', M + 1, y, { lineBreak: false });
		y = write(value, M + indent, y, W - indent, size.text) + 1.5;
	};
	/** bold title left, the years right; room for the years is kept free */
	const titleLine = (title: string, side: string) => {
		const room = widthOf(side, false, size.meta) + 16;
		write(title, M, y, W - room, size.title, ink, true);
		right(side, y + 1);
		y += leading(size.title) + 1;
	};
	/** an earlier role in one line: bold role and organization, what it was, the years right */
	const shortLine = (title: string, text: string, side: string) => {
		const room = widthOf(side, false, size.meta) + 16;
		right(side, y + 1);
		y = write(`**${title}** · ${text}`, M, y, W - room, size.text) + 4;
	};

	// header: name and headline left, contact as short link texts right
	const contact = [
		{ text: site.email, href: `mailto:${site.email}` },
		{ text: short(site.links.linkedin), href: site.links.linkedin },
		{ text: short(url(localePath(lang))), href: url(localePath(lang)) },
	];
	write(site.name, M, y - 2, W - 210, size.name, ink, true);
	write(content.headline, M, y + 31, W - 210, size.headline, body);
	contact.forEach((item, i) => right(item.text, y + 2 + i * 14, { href: item.href, color: body }));
	y += 58;

	// claim and profile
	y = write(profile[lang].intro.title, M, y, W, size.claim, ink, true) + 3;
	y = write(content.profile, M, y, W, size.lead, body) + 6;

	// experience: the Deutsche Bahn roles with their points, the figures and what belongs to both;
	// earlier roles in one line each
	section(t('cv.experience'));
	experience.forEach((item, i) => {
		const years = `${item.from}–${item.to ?? t('about.present')}`;
		const details = content.details[i] ?? [];
		const title = `${item.role}, ${item.organization}`;
		if (details.length > 1) {
			titleLine(title, years);
			details.forEach(bullet);
			y += 5;
		} else shortLine(title, details[0] ?? '', years);
		if (i === 1) {
			// the figures of the design system, value large, what it counts below
			const count = content.metrics.length;
			const gap = 12;
			const col = (W - (count - 1) * gap) / count;
			let low = y;
			content.metrics.forEach((metric, k) => {
				const x = M + k * (col + gap);
				write(metric.value, x, y, col, size.metric, ink, true);
				low = Math.max(low, write(metric.label, x, y + leading(size.metric) - 2, col, size.small, muted));
			});
			y = low + 6;
			y = write(content.across, M, y, W, size.text) + 8;
		}
	});

	// projects: one paragraph each, starting with the bold name and period; the case study as a link at its end
	section(t('cv.projects'));
	for (const project of projects) {
		// own work is said in the text ("on my own"), so the kind of project is left out here
		const { title, period } = project.data;
		paragraph(`**${title}** (${period}): ${content.projects[slugOf(project)]}`, {
			text: t('cv.caseStudy'),
			href: url(localePath(lang, `work/${slugOf(project)}/`)),
		});
		y += 5;
	}

	// skills by topic, one line each: label and items in one text flow for applicant tracking systems
	section(t('cv.skills'));
	content.skills.forEach((skill) => {
		y = write(`**${skill.group}:** ${skill.items}`, M, y, W, size.text) + 3;
	});
	y += 2;

	section(t('cv.engagement'));
	y = write(content.engagement, M, y, W, size.text) + 5;

	section(t('cv.educationLanguages'));
	y = write(content.education, M, y, W, size.text) + 3;
	y = write(`**${t('cv.languages')}:** ${content.languages}`, M, y, W, size.text);

	const pages = doc.bufferedPageRange?.().count ?? 1;
	if (process.env.CV_NO_CHECK !== '1' && (y > BOTTOM || pages > 1)) {
		throw new Error(`cv.pdf (${lang}): the content runs ${Math.ceil(y - BOTTOM)} pt past the one A4 page; shorten it in src/data/profile.ts`);
	}
	doc.end();
	return new Response(new Uint8Array(await done), { headers: { 'Content-Type': 'application/pdf' } });
};
