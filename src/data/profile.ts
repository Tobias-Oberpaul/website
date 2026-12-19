/**
 * Content of the home and about page in both languages.
 * Prose is placeholder text (lorem ipsum). Organizations, roles, years and events are taken
 * from the CV and the current website, so the structure can be judged with real proportions.
 */
import type { Lang } from '../i18n/utils';

const lorem = {
	short: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	medium:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
	long: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
};

export interface Experience {
	role: string;
	organization: string;
	from: number;
	/** null: until today */
	to: number | null;
	text: string;
}

export interface MediaItem {
	title: string;
	kind: string;
	place: string;
	year: number;
	url?: string;
}

export interface Profile {
	hero: { title: string; intro: string };
	about: { title: string; teaser: string; paragraphs: string[]; portraitAlt: string };
	contact: { title: string; text: string };
	experience: Experience[];
	skills: { title: string; items: string[] }[];
	values: { title: string; text: string }[];
	media: MediaItem[];
}

const experience: Experience[] = [
	{ role: 'Lead DB UX', organization: 'Deutsche Bahn', from: 2024, to: null, text: lorem.medium },
	{ role: 'Lead DB UX Design System', organization: 'Deutsche Bahn', from: 2022, to: 2024, text: lorem.medium },
	{ role: 'CEO / Co-Founder', organization: 'SOVYY', from: 2020, to: 2024, text: lorem.short },
	{ role: 'UX Designer', organization: 'Techpilot (Dynamic Markets)', from: 2019, to: 2022, text: lorem.short },
	{ role: 'Art Director', organization: 'Fidor Bank', from: 2017, to: 2019, text: lorem.short },
];

const media = (kind: Record<'speaker' | 'participant' | 'attendee' | 'interview' | 'book', string>): MediaItem[] => [
	{ title: 'Config (Figma)', kind: kind.attendee, place: 'London', year: 2025 },
	{ title: 'Hack4Rail (SBB)', kind: kind.participant, place: 'Bern', year: 2025 },
	{ title: 'UX Titans', kind: kind.book, place: 'Print', year: 2025 },
	{ title: 'UX Logistics @ KLM/NS', kind: kind.speaker, place: 'Amsterdam', year: 2024 },
	{ title: 'Design System Leadership Summit (SAP × Figma)', kind: kind.participant, place: 'Frankfurt', year: 2024 },
	{ title: 'World Usability Day @ DB', kind: kind.speaker, place: 'Frankfurt', year: 2023 },
	{ title: 'Open Source Day @ DB', kind: kind.speaker, place: 'Frankfurt', year: 2023 },
	{ title: 'Adobe MAX', kind: kind.attendee, place: 'Los Angeles', year: 2023 },
	{ title: 'The Design System Guide', kind: kind.interview, place: 'Online', year: 2023 },
];

/** Placeholder content, the same in both languages until the texts exist */
const placeholder = (skillGroups: string[], portraitAlt: string): Omit<Profile, 'experience' | 'media'> => ({
	hero: { title: lorem.short, intro: lorem.medium },
	about: {
		title: 'Lorem ipsum dolor sit amet',
		teaser: lorem.long,
		paragraphs: [lorem.long, lorem.medium, lorem.long],
		portraitAlt,
	},
	contact: { title: 'Lorem ipsum dolor sit amet', text: lorem.medium },
	skills: skillGroups.map((title) => ({
		title,
		items: ['Lorem ipsum', 'Dolor sit amet', 'Consectetur', 'Adipiscing elit'],
	})),
	values: [1, 2, 3, 4].map(() => ({ title: 'Lorem ipsum dolor', text: lorem.short })),
});

export const profile: Record<Lang, Profile> = {
	en: {
		...placeholder(['Design', 'Systems', 'Technology', 'Collaboration'], 'Portrait of Tobias Oberpaul'),
		experience,
		media: media({ speaker: 'Speaker', participant: 'Participant', attendee: 'Invited attendee', interview: 'Interview', book: 'Book interview' }),
	},
	de: {
		...placeholder(['Design', 'Systeme', 'Technologie', 'Zusammenarbeit'], 'Porträt von Tobias Oberpaul'),
		experience,
		media: media({ speaker: 'Vortrag', participant: 'Teilnahme', attendee: 'Eingeladener Gast', interview: 'Interview', book: 'Buchinterview' }),
	},
};
