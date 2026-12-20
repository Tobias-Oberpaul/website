/**
 * The CV as one A4 page, generated at build time from the content of the site: role, intro and
 * about (src/data/profile.ts), the experience list with its details, education, skills and
 * languages (cv in profile.ts), and the projects with their summary and measured numbers
 * (src/content/projects). Change the content there, not here; this file is only the layout.
 * Standard PDF font (Helvetica): no font file, and every character of the texts is in its
 * encoding (WinAnsi; no arrows).
 */
import type { APIRoute } from 'astro';
import PDFDocument from 'pdfkit';
import { site } from '../../config/site';
import { cv, profile } from '../../data/profile';
import { langPaths, localePath, useTranslations, type Lang } from '../../i18n/utils';
import { getProjects, slugOf } from '../../lib/projects';

export const getStaticPaths = langPaths;

const A4 = { width: 595.28, height: 841.89 };
const M = 40;
const W = A4.width - 2 * M;
const ink = '#141416';
const muted = '#5b5d63';
const line = '#dcdde0';

export const GET: APIRoute = async ({ params, site: origin }) => {
	const lang = params.lang as Lang;
	const t = useTranslations(lang);
	const { intro, about, experience } = profile[lang];
	const extra = cv[lang];
	const projects = await getProjects(lang);
	const url = (path: string) => new URL(path, origin).href;

	const doc = new PDFDocument({
		size: 'A4',
		margin: M,
		bufferPages: true,
		info: { Title: `${site.name}, CV`, Author: site.name },
		lang: lang === 'de' ? 'de-DE' : 'en-US',
	});
	const chunks: Buffer[] = [];
	doc.on('data', (chunk: Buffer) => chunks.push(chunk));
	const done = new Promise<Buffer>((resolve) => doc.on('end', () => resolve(Buffer.concat(chunks))));

	const text = (value: string, x: number, y: number, options: PDFKit.Mixins.TextOptions & { size?: number; bold?: boolean; color?: string } = {}) => {
		const { size = 9, bold = false, color = ink, ...rest } = options;
		doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(size).fillColor(color);
		doc.text(value, x, y, { lineGap: size * 0.28, ...rest });
		return doc.y;
	};
	const height = (value: string, width: number, size = 9, bold = false) => {
		doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(size);
		return doc.heightOfString(value, { width, lineGap: size * 0.28 });
	};
	const section = (label: string, y: number) => {
		doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.5).strokeColor(line).stroke();
		text(label, M, y + 7, { size: 8, color: muted, characterSpacing: 0.4 });
		return y + 24;
	};

	// header: name, role, contact
	let y = M;
	text(site.name, M, y, { size: 22, bold: true });
	text(intro.role, M, y + 28, { size: 11, color: muted });
	const contact = [site.email, site.links.linkedin.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''), url(localePath(lang)).replace(/^https:\/\//, '')];
	contact.forEach((item, i) => text(item, M, y + 4 + i * 13, { size: 9, color: muted, width: W, align: 'right' }));
	y += 58;

	// intro and about
	y = text(intro.title, M, y, { size: 13, bold: true, width: W }) + 3;
	y = text(intro.text, M, y, { size: 9, width: W, color: muted }) + 5;
	const aboutText = about.map((paragraph) => paragraph.map((part) => (typeof part === 'string' ? part : part.text)).join('')).join('\n');
	y = text(aboutText, M, y, { size: 9, width: W }) + 10;

	// experience: role and organization, years right, the detail below
	y = section(t('cv.experience'), y);
	const yearsWidth = 70;
	experience.forEach((item, i) => {
		const years = `${item.from}–${item.to ?? t('about.present')}`;
		text(`${item.role}, ${item.organization}`, M, y, { size: 9.5, bold: true, width: W - yearsWidth });
		text(years, M + W - yearsWidth, y, { size: 9.5, color: muted, width: yearsWidth, align: 'right' });
		y += height(`${item.role}, ${item.organization}`, W - yearsWidth, 9.5, true) + 1;
		if (extra.details[i]) y = text(extra.details[i], M, y, { size: 8.5, color: muted, width: W }) + 5;
	});
	y += 5;

	// projects: title, summary, the numbers, the link to the case study
	y = section(t('cv.projects'), y);
	for (const project of projects) {
		const { title, organization, summary, highlights = [] } = project.data;
		const name = organization ? `${title}, ${organization}` : title;
		const link = url(localePath(lang, `work/${slugOf(project)}/`)).replace(/^https:\/\//, '');
		text(name, M, y, { size: 9.5, bold: true, width: W });
		y += height(name, W, 9.5, true) + 1;
		const numbers = highlights.filter((item) => /^[\d€$£]/.test(item.value)).map((item) => `${item.value.replace(/\s*€\s*/, ' EUR ').trim()} ${item.label}`); // the € of the standard font has no room after it
		const body = [summary, ...numbers].join(' · ');
		y = text(body, M, y, { size: 8.5, color: muted, width: W });
		y = text(link, M, y, { size: 8.5, color: muted, width: W, link: `https://${link}`, underline: false }) + 7;
	}
	y += 5;

	// education | skills and languages, side by side
	const col = (W - 24) / 2;
	const start = section(`${t('cv.education')}`, y);
	let left = start;
	for (const entry of extra.education) {
		left = text(entry.title, M, left, { size: 9.5, bold: true, width: col }) + 1;
		left = text(entry.years, M, left, { size: 8.5, color: muted, width: col }) + 6;
	}
	left = text(t('cv.languages'), M, left + 6, { size: 8, color: muted }) + 4;
	text(extra.languages, M, left, { size: 9, width: col });
	const x2 = M + col + 24;
	text(t('cv.skills'), x2, start - 17, { size: 8, color: muted, characterSpacing: 0.4 });
	let right = start;
	for (const skill of extra.skills) {
		right = text(skill.level, x2, right, { size: 9, bold: true, width: col }) + 1;
		right = text(skill.items, x2, right, { size: 8.5, color: muted, width: col }) + 6;
	}

	if (process.env.CV_NO_CHECK !== '1' && doc.bufferedPageRange().count > 1 || Math.max(doc.y, right, left) > A4.height - M) {
		throw new Error(`cv.pdf (${lang}): the content runs past one A4 page, shorten it in src/data/profile.ts`);
	}
	doc.end();
	return new Response(new Uint8Array(await done), { headers: { 'Content-Type': 'application/pdf' } });
};
