/**
 * Content of the one-pager in both languages.
 * Prose is placeholder text (lorem ipsum). Roles, organizations and years are from the CV.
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

export interface Profile {
	intro: { title: string; text: string };
	about: string[];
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
	{ role: 'CEO / Co-Founder', organization: 'SOVYY', from: 2020, to: 2024 },
	{ role: 'UX Designer', organization: 'Techpilot', from: 2019, to: 2022 },
	{ role: 'Art Director', organization: 'Fidor Bank', from: 2017, to: 2019 },
];

const placeholder: Profile = {
	intro: {
		title: 'Lorem ipsum dolor sit amet, consectetur adipiscing.',
		text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
	},
	about: [
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
	],
	experience,
};

export const profile: Record<Lang, Profile> = {
	en: placeholder,
	de: placeholder,
};
