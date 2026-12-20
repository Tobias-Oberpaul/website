/**
 * The CV as an A4 PDF, generated at build time from the content of the site: the experience list
 * (src/data/profile.ts), title, period and link of each case study (src/content/projects), and the
 * CV texts in `cv` of profile.ts. Change the content there, not here; this file is only the layout.
 *
 * One column in reading order, real text in Inter, the font of the site (embedded as a subset from
 * src/assets/fonts, SIL Open Font License), so it can be selected and read by applicant tracking
 * systems. With an embedded font every viewer draws the metrics the layout was measured with; the
 * standard Helvetica is replaced by the viewer and left gaps after bold words. Lines are broken
 * here, not by pdfkit, so bold words sit inside a line and every height is known in advance.
 * Blocks are kept together across the page break; at most two pages, the build fails beyond that.
 */
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import PDFDocument from 'pdfkit';
import { site } from '../../config/site';
import { cv, profile, type CvProject } from '../../data/profile';
import { langPaths, localePath, useTranslations, type Lang } from '../../i18n/utils';
import { getProjects, slugOf } from '../../lib/projects';

export const getStaticPaths = langPaths;

const A4 = { width: 595.28, height: 841.89 };
const M = 48;
const W = A4.width - 2 * M;
/** lowest line for content; the footer sits below it */
const BOTTOM = A4.height - M;
const MAX_PAGES = 2;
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
		margin: M,
		bufferPages: true,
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
			const visible = widthOf(word.trimEnd(), bold, pt);
			if (x > 0 && x + visible > width) {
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
	const measure = (value: string, width: number, pt: number, allBold = false) => lay(value, width, pt, allBold).length * leading(pt);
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

	let y = M;
	/** a new page when the next block does not fit */
	const keep = (height: number) => {
		if (y + height > BOTTOM) {
			doc.addPage();
			y = M;
		}
	};
	const sectionHeight = 4 + 8 + leading(size.section) + 6;
	const section = (label: string, next: number) => {
		keep(sectionHeight + next);
		y += 4;
		doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.75).strokeColor(rule).stroke();
		y = write(label, M, y + 8, W, size.section, ink, true) + 6;
	};

	const indent = 10;
	const bulletHeight = (value: string) => measure(value, W - indent, size.text) + 1.5;
	const bullet = (value: string) => {
		doc.font(font(false)).fontSize(size.text).fillColor(muted).text('•', M + 1, y, { lineBreak: false });
		y = write(value, M + indent, y, W - indent, size.text) + 1.5;
	};
	/** one point as a sentence, several as a list */
	const pointsHeight = (items: string[]) => (items.length === 1 ? measure(items[0], W, size.text) + 1.5 : items.reduce((sum, item) => sum + bulletHeight(item), 0));
	const points = (items: string[]) => {
		if (items.length === 1) y = write(items[0], M, y, W, size.text) + 1.5;
		else items.forEach(bullet);
	};

	/** bold title left, the years or period right */
	const rightWidth = 120;
	const titleHeight = (title: string) => measure(title, W - rightWidth, size.title, true) + 2;
	const titleLine = (title: string, right: string) => {
		write(title, M, y, W - rightWidth, size.title, ink, true);
		doc.font(font(false)).fontSize(size.meta).fillColor(muted).text(right, M + W - rightWidth, y + 1, { width: rightWidth, align: 'right', lineBreak: false });
		y += titleHeight(title);
	};

	/** bold label, then the value in the same line (skills, education, languages); one text flow, so
	 * applicant tracking systems read label and value together, not a column of labels first */
	const rowText = (label: string, value: string) => `**${label}:** ${value}`;
	const rowHeight = (label: string, value: string) => measure(rowText(label, value), W, size.text) + 3;
	const row = (label: string, value: string) => {
		keep(rowHeight(label, value));
		write(rowText(label, value), M, y, W, size.text);
		y += rowHeight(label, value);
	};

	// header: name, headline, contact as short link texts
	const contact = [
		{ text: site.email, href: `mailto:${site.email}` },
		{ text: short(site.links.linkedin), href: site.links.linkedin },
		{ text: short(url(localePath(lang))), href: url(localePath(lang)) },
	];
	write(site.name, M, y - 2, W - 210, size.name, ink, true);
	write(content.headline, M, y + 31, W - 210, size.headline, body);
	contact.forEach((item, i) =>
		doc.font(font(false)).fontSize(size.meta).fillColor(body).text(item.text, M + W - 210, y + 2 + i * 14, { width: 210, align: 'right', link: item.href, lineBreak: false })
	);
	y += 66;

	// claim and profile
	y = write(profile[lang].intro.title, M, y, W, size.claim, ink, true) + 4;
	y = write(content.profile, M, y, W, size.lead, body) + 10;

	// experience: role and organization, years right, the contributions below
	const entryHeight = (title: string, items: string[]) => titleHeight(title) + pointsHeight(items) + 7;
	const entry = (title: string, years: string, items: string[]) => {
		keep(entryHeight(title, items));
		titleLine(title, years);
		points(items);
		y += 7;
	};
	const roleTitle = (index: number) => `${experience[index].role}, ${experience[index].organization}`;
	section(t('cv.experience'), entryHeight(roleTitle(0), content.details[0] ?? []));
	experience.forEach((item, i) => {
		entry(roleTitle(i), `${item.from}–${item.to ?? t('about.present')}`, content.details[i] ?? []);
		// after the second Deutsche Bahn role: what belongs to both
		if (i === 1) entry(`${t('cv.across')}, ${item.organization}`, `${item.from}–${t('about.present')}`, [content.across]);
	});

	// skills by topic, right after the experience: the overview recruiters look for
	section(t('cv.skills'), rowHeight(content.skills[0].group, content.skills[0].items));
	content.skills.forEach((skill) => row(skill.group, skill.items));
	y += 6;

	// projects: title and period, kind, the challenge, my part, the numbers, short links
	const metricGap = 14;
	const metricWidth = (count: number) => (W - (count - 1) * metricGap) / count;
	const metricsHeight = (metrics: CvProject['metrics'] = []) =>
		metrics.length ? 4 + leading(size.metric) + Math.max(...metrics.map((metric) => measure(metric.label, metricWidth(metrics.length), size.small))) + 2 : 0;
	const kindOf = (project: (typeof projects)[number]) => {
		const { type, role } = project.data;
		const kind = t(`work.type.${type}`);
		return type === 'independent' ? `${kind} · ${role}` : kind;
	};
	const nameOf = (project: (typeof projects)[number]) => {
		const { title, organization } = project.data;
		return content.projects[slugOf(project)].title ?? (organization ? `${title}, ${organization}` : title);
	};
	const projectHeight = (project: (typeof projects)[number]) => {
		const item = content.projects[slugOf(project)];
		return titleHeight(nameOf(project)) + leading(size.meta) + 3 + measure(item.text, W, size.text) + 3 + pointsHeight(item.points) + metricsHeight(item.metrics) + 10;
	};
	if (projects.length) section(t('cv.projects'), projectHeight(projects[0]));
	for (const project of projects) {
		const item = content.projects[slugOf(project)];
		keep(projectHeight(project));
		titleLine(nameOf(project), project.data.period);
		// the kind of project left, the links as short texts right
		const links = [{ text: t('cv.caseStudy'), href: url(localePath(lang, `work/${slugOf(project)}/`)) }, ...(item.links ?? [])];
		write(kindOf(project), M, y, W - 160, size.meta, muted);
		doc.font(font(false)).fontSize(size.meta).fillColor(ink);
		let x = M + W;
		for (const link of [...links].reverse()) {
			x -= doc.widthOfString(link.text);
			doc.text(link.text, x, y, { link: link.href, underline: true, lineBreak: false });
			x -= 16;
		}
		y += leading(size.meta) + 3;
		y = write(item.text, M, y, W, size.text) + 3;
		points(item.points);
		if (item.metrics?.length) {
			// the numbers side by side: the value large, what it counts below
			const height = metricsHeight(item.metrics);
			const col = metricWidth(item.metrics.length);
			y += 4;
			item.metrics.forEach((metric, i) => {
				const x = M + i * (col + metricGap);
				write(metric.value, x, y, col, size.metric, ink, true);
				write(metric.label, x, y + leading(size.metric) - 2, col, size.small, muted);
			});
			y += height - 4;
		}
		y += 10;
	}

	// engagement: the motivation, then what happened
	const { engagement } = content;
	section(t('cv.engagement'), measure(engagement.text, W, size.text) + 3 + bulletHeight(engagement.points[0]));
	y = write(engagement.text, M, y, W, size.text) + 3;
	engagement.points.forEach((point) => {
		keep(bulletHeight(point));
		bullet(point);
	});
	y += 7;

	// education and languages, compact at the end
	const rows = [
		...content.education.map((item) => [t('cv.education'), `${item.title}, ${item.years}`]),
		[t('cv.languages'), content.languages],
	];
	section(t('cv.educationLanguages'), rows.reduce((sum, [label, value]) => sum + rowHeight(label, value), 0));
	rows.forEach(([label, value]) => row(label, value));

	const range = doc.bufferedPageRange();
	if (process.env.CV_NO_CHECK !== '1' && range.count > MAX_PAGES) {
		throw new Error(`cv.pdf (${lang}): the content runs to ${range.count} pages, at most ${MAX_PAGES}; shorten it in src/data/profile.ts`);
	}
	// footer on every page, below the content: name and page
	for (let i = 0; i < range.count; i++) {
		doc.switchToPage(range.start + i);
		doc.page.margins.bottom = 0;
		const line = A4.height - M + 16;
		const label = t('cv.page').replace('{n}', String(i + 1)).replace('{total}', String(range.count));
		doc.font(font(false)).fontSize(size.small).fillColor(muted);
		doc.text(site.name, M, line, { width: W / 2, lineBreak: false });
		doc.text(label, M + W / 2, line, { width: W / 2, align: 'right', lineBreak: false });
	}
	doc.end();
	return new Response(new Uint8Array(await done), { headers: { 'Content-Type': 'application/pdf' } });
};
