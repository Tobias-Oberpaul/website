/**
 * Copies the photos for the content cloud from the private reference folder into the site.
 *
 *   npm run import:cloud
 *
 * Source: .references/events/events.json and .references/events/Private-Images/life.json
 * (not in git). Photos with other recognizable people are taken only with released: true, and photos that
 * have a note to use them in one place only are left out of the life sequence.
 * Every photo is converted to JPEG, at most 2000 px, without metadata (no camera, date or
 * place in the published file).
 * Output: src/assets/cloud/** and src/data/cloud.generated.json (both in git).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const references = join(root, '.references/events');
const assets = join(root, 'src/assets/cloud');
if (!existsSync(join(references, 'events.json'))) {
	console.error('Not found: .references/events/events.json');
	process.exit(1);
}

const temp = mkdtempSync(join(tmpdir(), 'cloud-'));
rmSync(assets, { recursive: true, force: true });

/** HEIC is converted by macOS first, sharp cannot read it */
const convert = async (source, target) => {
	let input = source;
	if (/\.heic$/i.test(source)) {
		input = join(temp, 'in.jpg');
		execFileSync('sips', ['-s', 'format', 'jpeg', source, '--out', input], { stdio: 'ignore' });
	}
	mkdirSync(join(target, '..'), { recursive: true });
	// rotate() applies the orientation, then the metadata is dropped by default
	await sharp(input).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
};

const slug = (text) => text.toLowerCase().replace(/\.[a-z]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const { events } = JSON.parse(readFileSync(join(references, 'events.json'), 'utf8'));
const outEvents = [];
let skipped = 0;
for (const event of events) {
	// published: false keeps an event in the reference data without showing it
	if (event.published === false) continue;
	const photos = [];
	for (const photo of event.photos) {
		// photos with other people only when Tobias released them (released: true)
		// hidden: true leaves a photo in the reference data without showing it
if ((photo.otherPeopleRecognizable && !photo.released) || photo.credit || photo.hidden) {
			skipped++;
			continue;
		}
		const name = `${slug(photo.file.split('/').pop())}.jpg`;
		await convert(join(references, event.folder, photo.file), join(assets, 'events', event.folder, name));
		photos.push({ src: `events/${event.folder}/${name}`, motif: photo.motif });
	}
	const { folder, event: title, date, place, role, links = [], talk, result } = event;
	outEvents.push({ id: folder, title, date, place, role, links, talk, result, photos });
}

// chronological, events without a date at the end
outEvents.sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));

const life = JSON.parse(readFileSync(join(references, 'Private-Images/life.json'), 'utf8'));
const outLife = [];
for (const photo of life.photos) {
	if (photo.otherPeopleRecognizable || photo.note) {
		skipped++;
		continue;
	}
	const name = `${String(outLife.length + 1).padStart(2, '0')}.jpg`;
	await convert(join(references, 'Private-Images', photo.file), join(assets, 'life', name));
	outLife.push({ src: `life/${name}` });
}

rmSync(temp, { recursive: true, force: true });
writeFileSync(join(root, 'src/data/cloud.generated.json'), `${JSON.stringify({ events: outEvents, life: outLife }, null, '\t')}\n`);
console.log(`${outEvents.reduce((n, e) => n + e.photos.length, 0)} event photos, ${outLife.length} life photos, ${skipped} left out`);
