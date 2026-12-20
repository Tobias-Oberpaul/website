/**
 * Content of the one-pager in both languages.
 * Intro and about texts by Tobias (19 Dec 2026). Roles, organizations and years are from the CV.
 */
import type { Lang } from '../i18n/utils';

export interface Experience {
	role: string;
	organization: string;
	from: number;
	/** null: until today */
	to: number | null;
}

/** mark of an organization (the symbol, without its name), drawn in the text color (CSS mask) */
export interface Logo {
	name: string;
	/** file in public/logos/, an SVG or a PNG with transparency */
	src: string;
	/** width / height of the file */
	ratio: number;
	/** optical height relative to the others (1 = the row height) */
	scale: number;
}

/** a part of a paragraph: text, or text that links to a project (opens its overlay) */
export type Part = string | { text: string; project: string };

export interface Profile {
	/** topline: the current role */
	intro: { role: string; title: string; text: string };
	about: Part[][];
	experience: Experience[];
}

/** marks of the organizations in the experience list; the name is written next to them */
export const logos: Logo[] = [
	{ name: 'Deutsche Bahn', src: 'logos/deutsche-bahn.svg', ratio: 58 / 40, scale: 0.9 },
	{ name: 'SOVYY', src: 'logos/sovyy-mark.svg', ratio: 48 / 24, scale: 0.75 },
	{ name: 'Techpilot', src: 'logos/techpilot-mark.svg', ratio: 27.1 / 21.8, scale: 0.9 },
	{ name: 'Fidor Bank', src: 'logos/fidor-bank-mark.png', ratio: 1, scale: 1 },
];

const experience: Experience[] = [
	{ role: 'Lead DB UX', organization: 'Deutsche Bahn', from: 2024, to: null },
	{ role: 'Lead DB UX Design System', organization: 'Deutsche Bahn', from: 2022, to: 2024 },
	{ role: 'Co-Founder', organization: 'SOVYY', from: 2020, to: 2024 },
	{ role: 'UX Designer', organization: 'Techpilot', from: 2019, to: 2022 },
	{ role: 'Art Director', organization: 'Fidor Bank', from: 2017, to: 2019 },
];

export const profile: Record<Lang, Profile> = {
	en: {
		intro: {
			role: 'Lead DB UX at Deutsche Bahn',
			title: 'Understanding complexity. Designing simplicity.',
			text: 'From individual interactions to complex product ecosystems, I connect design, technology and systemic thinking.',
		},
		about: [
			[
				"I'm a Designer with experience in digital product design and complex design systems. Since 2022, I've been responsible for overarching UX initiatives at Deutsche Bahn. Beyond my professional role, I independently develop ",
				{ text: 'digital', project: 'travel-assistant' },
				' and ',
				{ text: 'physical products', project: 'ai-companion' },
				' — from the initial idea to design and functional implementation.',
			],
		],
		experience,
	},
	de: {
		intro: {
			role: 'Lead DB UX bei der Deutschen Bahn',
			title: 'Komplexes verstehen. Einfache Lösungen gestalten.',
			text: 'Von einzelnen Interaktionen bis hin zu komplexen Produktökosystemen verbinde ich Design, Technologie und systemisches Denken.',
		},
		about: [
			[
				'Ich bin Designer mit Erfahrung in der Entwicklung digitaler Produkte und komplexer Designsysteme. Seit 2022 verantworte ich übergreifende UX-Themen bei der Deutschen Bahn. Darüber hinaus entwickle ich eigenständig ',
				{ text: 'digitale', project: 'travel-assistant' },
				' und ',
				{ text: 'physische Produkte', project: 'ai-companion' },
				' – von der ersten Idee über das Design bis zur funktionalen Umsetzung.',
			],
		],
		experience,
	},
};
