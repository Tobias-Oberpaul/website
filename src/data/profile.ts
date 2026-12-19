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

/** logo of an organization from the experience list, drawn in the text color (CSS mask) */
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

/** the organizations of the experience list, newest first */
export const logos: Logo[] = [
	{ name: 'Deutsche Bahn', src: 'logos/deutsche-bahn.svg', ratio: 58 / 40, scale: 1.15 },
	{ name: 'SOVYY', src: 'logos/sovyy.svg', ratio: 168 / 26, scale: 0.62 },
	{ name: 'Techpilot', src: 'logos/techpilot.svg', ratio: 181 / 32, scale: 0.85 },
	{ name: 'Fidor Bank', src: 'logos/fidor-bank.png', ratio: 300 / 125, scale: 1.25 },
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
