/**
 * A cover letter as one A4 page in the layout of the CV (src/pages/[lang]/cv.pdf.ts): the same
 * header with name, headline and contact, Inter embedded, the same type sizes and colors.
 *
 *   node scripts/letter-pdf.mjs .references/letters/<name>.md [de|en]
 *
 * The letter is a Markdown file: the first line `# Subject`, then paragraphs separated by blank
 * lines, the last one the closing ("Mit freundlichen Grüßen"); the name is added below it.
 * **bold** works inside paragraphs. Letters are written for one employer and are not published:
 * keep them in .references/ (not in git). Output: the PDF next to the Markdown file.
 * Fails if the letter runs past the page: shorten the text then, do not shrink the type.
 *
 * Name, contact and headline come from src/config/site.ts and src/data/profile.ts (imported as
 * TypeScript, Node 22.18+). Change the measures here together with cv.pdf.ts.
 */
import { createWriteStream, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { site } from '../src/config/site.ts';
import { cv } from '../src/data/profile.ts';

const [input, lang = 'de'] = process.argv.slice(2);
if (!input || !['de', 'en'].includes(lang)) {
	console.error('usage: node scripts/letter-pdf.mjs <letter.md> [de|en]');
	process.exit(1);
}
const root = fileURLToPath(new URL('..', import.meta.url));
const blocks = readFileSync(input, 'utf8').trim().split(/\n\s*\n/).map((block) => block.replace(/\s*\n\s*/g, ' ').trim());
const subject = blocks.shift()?.replace(/^#\s*/, '') ?? '';
const closing = blocks.pop() ?? '';
const output = input.replace(/\.md$/, '') + '.pdf';

// the measures of the CV
const M = 40;
const V = 36;
const W = 595.28 - 2 * M;
const BOTTOM = 841.89 - V;
const ink = '#111114';
const body = '#2a2c31';
const muted = '#55575d';
const rule = '#c4c6cb';
const size = { name: 26, headline: 12.5, lead: 10.5, section: 11.5, meta: 9 };
const leading = (pt) => pt * 1.4;
const short = (href) => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

const doc = new PDFDocument({
	size: 'A4',
	margins: { top: V, bottom: V, left: M, right: M },
	displayTitle: true,
	info: { Title: `${site.name}, ${subject}`, Author: site.name, Subject: subject },
	lang: lang === 'de' ? 'de-DE' : 'en-US',
});
doc.pipe(createWriteStream(output));
const fonts = join(root, 'src/assets/fonts');
doc.registerFont('regular', join(fonts, 'Inter-Regular.ttf'));
doc.registerFont('bold', join(fonts, 'Inter-Bold.ttf'));
const font = (bold) => (bold ? 'bold' : 'regular');
const widthOf = (text, bold, pt) => doc.font(font(bold)).fontSize(pt).widthOfString(text);

/** '**bold** rest' broken into lines of runs, as in the CV */
const lay = (value, width, pt, allBold = false) => {
	const words = value
		.split(/\*\*(.+?)\*\*/)
		.flatMap((text, i) => text.split(/(?<=\s)/).map((word) => ({ word, bold: allBold || i % 2 === 1 })))
		.filter((item) => item.word);
	const lines = [[]];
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
const write = (value, x, top, width, pt, color = body, allBold = false) => {
	const lines = lay(value, width, pt, allBold);
	lines.forEach((line, i) => {
		for (const run of line) {
			doc.font(font(run.bold)).fontSize(pt).fillColor(run.bold ? ink : color);
			doc.text(run.text, x + run.x, top + i * leading(pt), { lineBreak: false });
		}
	});
	return top + lines.length * leading(pt);
};
const right = (value, top, { href, color = muted, pt = size.meta } = {}) => {
	doc.font(font(false)).fontSize(pt).fillColor(color);
	doc.text(value, M + W - widthOf(value, false, pt), top, { lineBreak: false, ...(href ? { link: href } : {}) });
};

// header as in the CV
let y = V;
const contact = [
	{ text: site.email, href: `mailto:${site.email}` },
	{ text: short(site.links.linkedin), href: site.links.linkedin },
	{ text: site.domain, href: `https://${site.domain}/${lang}/` },
];
write(site.name, M, y - 2, W - 210, size.name, ink, true);
write(cv[lang].headline, M, y + 31, W - 210, size.headline, body);
contact.forEach((item, i) => right(item.text, y + 2 + i * 14, { href: item.href, color: body }));
y += 58;

// rule, subject left and date right, like a section heading of the CV
const date = new Date().toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
y += 3;
doc.moveTo(M, y).lineTo(M + W, y).lineWidth(0.75).strokeColor(rule).stroke();
right(date, y + 9);
y = write(subject, M, y + 7, W - widthOf(date, false, size.meta) - 16, size.section, ink, true) + 14;

// the letter in the size of the CV profile
for (const block of blocks) y = write(block, M, y, W, size.lead, body) + 7;
y = write(closing, M, y + 3, W, size.lead, body);
y = write(site.name, M, y + 22, W, size.lead, ink, true);

const pages = doc.bufferedPageRange?.().count ?? 1;
if (y > BOTTOM || pages > 1) {
	console.error(`${input}: the letter runs ${Math.ceil(y - BOTTOM)} pt past the one A4 page; shorten the text`);
	process.exit(1);
}
doc.end();
console.log(`${output} (${Math.floor(BOTTOM - y)} pt left on the page)`);
