/**
 * Content of the cloud layer: events, talks and media, and the photos of Tobias growing older.
 * The facts and photos come from src/data/cloud.generated.json (npm run import:cloud);
 * this file adds the texts in both languages.
 */
import type { ImageMetadata } from 'astro';
import generated from './cloud.generated.json';
import type { Lang } from '../i18n/utils';

const images = import.meta.glob<ImageMetadata>('/src/assets/cloud/**/*.jpg', { eager: true, import: 'default' });
const image = (src: string) => {
	const found = images[`/src/assets/cloud/${src}`];
	if (!found) throw new Error(`src/data/cloud.ts: image ${src} not found, run npm run import:cloud`);
	return found;
};

const roles: Record<string, Record<Lang, string>> = {
	speaker: { en: 'Speaker', de: 'Vortrag' },
	participant: { en: 'Participant', de: 'Teilnahme' },
	'invited attendee': { en: 'Invited attendee', de: 'Eingeladener Gast' },
	interview: { en: 'Interview', de: 'Interview' },
	'book interview': { en: 'Book interview', de: 'Buchinterview' },
	'visitor for DB': { en: 'Visitor for DB', de: 'Besuch für die DB' },
	'team event': { en: 'Team event', de: 'Team-Event' },
};

const places: Record<string, Record<Lang, string>> = {
	Wien: { en: 'Vienna', de: 'Wien' },
	'Wien (ÖBB Open Innovation Factory)': { en: 'Vienna, ÖBB Open Innovation Factory', de: 'Wien, ÖBB Open Innovation Factory' },
	'Bern (SBB)': { en: 'Bern, SBB', de: 'Bern, SBB' },
	'Frankfurt (Silberturm)': { en: 'Frankfurt, Silberturm', de: 'Frankfurt, Silberturm' },
	print: { en: 'Print', de: 'Print' },
};

/** a result replaces the role: the caption stays three short lines (date and place, title, role) */
const results: Record<string, Record<Lang, string>> = {
	'2026-06-22_hack4rail_wien': { en: 'Audience Choice Award', de: 'Publikumspreis' },
};

/** German alt texts per motif; the English ones are the motifs of the generated data */
const motifsDe: Record<string, string> = {
	'Interview cover graphic': 'Titelgrafik des Interviews',
	'Keynote stage': 'Bühne der Keynote',
	'Show floor, Graphic Design area': 'Messehalle, Bereich Graphic Design',
	'Graffiti wall with DB': 'Graffiti-Wand mit DB',
	'MAX Bash sign': 'Schild des MAX Bash',
	'Los Angeles Convention Center': 'Los Angeles Convention Center',
	'Live T-shirt printing': 'Live-T-Shirt-Druck',
	'At the banner': 'Tobias am Banner des World Usability Day',
	'The book in hand': 'Das Buch in der Hand',
	'Balloon sculptures': 'Ballon-Skulpturen',
	Keynote: 'Keynote',
	Hall: 'Halle',
	'Sticker wall with DB': 'Sticker-Wand mit DB',
	'SBB headquarters': 'Hauptsitz der SBB',
	Whiteboard: 'Whiteboard',
	'Prototype on screen': 'Prototyp auf dem Bildschirm',
	'Challenge 12 sign': 'Schild der Challenge 12',
	'Open Innovation Factory': 'Open Innovation Factory',
	Sketches: 'Skizzen',
	'Two speakers on stage with the slide': 'Zwei Vortragende auf der Bühne mit der Folie',
	'Tobias on stage': 'Tobias auf der Bühne',
	'The audience in the hall': 'Das Publikum im Saal',
	'Conversation after the talk': 'Gespräch nach dem Vortrag',
	'Moderation at the banner': 'Moderation am Banner',
	'Talk in front of the screen wall': 'Vortrag vor der Bildschirmwand',
	'Two speakers at the screen': 'Zwei Vortragende am Bildschirm',
	'The audience': 'Das Publikum',
	'Conversation in the break': 'Gespräch in der Pause',
	'Group photo on stage': 'Gruppenfoto auf der Bühne',
	'Exhibition with passenger information displays': 'Ausstellung mit Anzeigen der Reisendeninformation',
	'Working together at laptops': 'Gemeinsames Arbeiten an Laptops',
	'Team at the table': 'Team am Tisch',
	'Team outside in the courtyard': 'Team draußen im Innenhof',
	'Group at the banner': 'Gruppe am Banner',
	'Mobility hub display': 'Anzeige zum Mobilitäts-Hub',
	'Mirror installation with a colleague': 'Spiegelinstallation mit einem Kollegen',
	'Panel on the inspiration stage': 'Podium auf der Inspirationsbühne',
	'Sitting in a vehicle mock-up': 'Im Modell eines Fahrzeugs',
	'SBB double-deck train': 'Doppelstockzug der SBB',
	'Passenger information display Bern to Zürich': 'Fahrgastinformation von Bern nach Zürich',
	'Keynote with Figma Make on stage': 'Keynote mit Figma Make auf der Bühne',
	'Paddington station': 'Station Paddington',
	'Selfie at Tower Bridge': 'Selfie an der Tower Bridge',
	'Foyer full of people': 'Volles Foyer',
	'With two colleagues': 'Mit zwei Kolleginnen und Kollegen',
	'Opening in the lecture hall': 'Eröffnung im Hörsaal',
	'Design Community table': 'Tisch der Design Community',
	'DJ set': 'DJ-Set',
	'Group photo of the community': 'Gruppenfoto der Community',
	'Talk at the heart balloon': 'Vortrag am Herzballon',
	'Selfie on the roof': 'Selfie auf dem Dach',
	'Sunset over the tracks': 'Sonnenuntergang über den Gleisen',
	'Workshop with cards on the floor': 'Workshop mit Karten auf dem Boden',
	'Working at the long table': 'Arbeiten am langen Tisch',
	'Castle ruin': 'Burgruine',
	'Talk on stage, three speakers': 'Vortrag auf der Bühne, drei Vortragende',
'Open Source Workshop on the screen': 'Open Source Workshop auf dem Bildschirm',
	'Hall at the top of the Silberturm': 'Saal oben im Silberturm',
	'View over Frankfurt from the Silberturm': 'Blick über Frankfurt vom Silberturm',
	'Frankfurt skyline at night': 'Frankfurter Skyline bei Nacht',
	'Teams at work in the factory': 'Teams bei der Arbeit in der Factory',
	'Pitch with the journey display': 'Pitch mit der Reiseanzeige',
	'Team Choo Choo with the Audience Choice Award': 'Team Choo Choo mit dem Publikumspreis',
};

const months: Record<Lang, string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'],
};
/** '2023' -> '2023', '2023-10-10/…' -> 'Oct 2023' */
const when = (date: string, lang: Lang) => {
	if (!date) return '';
	const [year, month] = date.split('/')[0].split('-');
	return month ? `${months[lang][Number(month) - 1]} ${year}` : year;
};

export interface CloudPhoto {
	image: ImageMetadata;
	alt: string;
	/** the motif alone, without the event (for the tooltip, where the event is known) */
	motif: string;
}
export interface CloudEvent {
	id: string;
	title: string;
	when: string;
	place: string;
	role: string;
	links: string[];
	photos: CloudPhoto[];
}

/**
 * The photo in front of each stack (index in the generated order): always an appealing one,
 * people or the stage rather than a sign or a hallway (Tobias, 19 Dec 2026). Not listed: 0.
 */
const covers: Record<string, number> = {
	'dbux-onsite': 2,
	'2023_open-source-day-db_frankfurt': 1,
	'2024_ux-logistics-klm-ns_amsterdam': 1,
	'2025-UXCamp-Europe': 1,
	'2025-06-23_hack4rail_bern': 2,
	'2026-DB-Design-Day': 3,
	'2026-DBUX-Offsite': 1,
	'2026-06-22_hack4rail_wien': 5,
};
const coverFirst = <T>(photos: T[], id: string) => {
	const k = covers[id] ?? 0;
	return k > 0 && k < photos.length ? [photos[k], ...photos.slice(0, k), ...photos.slice(k + 1)] : photos;
};

export const cloudEvents = (lang: Lang): CloudEvent[] =>
	generated.events.map((event) => ({
		id: event.id,
		title: event.title,
		when: when(event.date, lang),
		place: places[event.place]?.[lang] ?? event.place,
		role: results[event.id]?.[lang] ?? roles[event.role]?.[lang] ?? event.role,
		links: event.links ?? [],
		photos: coverFirst(event.photos, event.id).map((photo) => ({
			image: image(photo.src),
			motif: lang === 'de' ? (motifsDe[photo.motif] ?? photo.motif) : photo.motif,
			alt: `${event.title}: ${lang === 'de' ? (motifsDe[photo.motif] ?? photo.motif) : photo.motif}`,
		})),
	}));

export const lifePhotos: ImageMetadata[] = generated.life.map((photo) => image(photo.src));
