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

/**
 * Additional content for the generated CV (src/pages/[lang]/cv.pdf.ts), one A4 page. Taken from
 * Tobias' CV (19 Dec 2026). Experience, intro and about come from the profile above, the projects
 * from the case studies. No address and no phone number: the PDF is public.
 */
export interface CvContent {
	/** what each role was about, in the order of the experience list */
	details: string[];
	education: { title: string; years: string }[];
	skills: { level: string; items: string }[];
	languages: string;
}

export const cv: Record<Lang, CvContent> = {
	en: {
		details: [
			'Lead the company-wide UX capability (Design System, Design Ops, Community): standards and governance, release cadence and the central platform.',
			'Scaled the system from a style guide to an enterprise design system (tokens, components, patterns); established a contribution workflow and predictable releases with designers and engineers.',
			'Independent studio for brand, websites and campaigns, end to end from strategy to shipped digital experiences.',
			'Co-created a new design system and rebuilt the web UX and UI; more consistency and a better design-to-development flow across site and platform.',
			'Led the rebrand and the website redesign; produced multi-channel campaign assets (email, social, landing pages, motion).',
		],
		education: [{ title: 'Apprenticeship, Mediadesign University of Applied Sciences, Munich', years: '2013–2016' }],
		skills: [
			{ level: 'Expert', items: 'Design systems (tokens, components, patterns) · Design ops (governance, workflows) · UX design in Figma (libraries, variables) · Enablement (docs, training)' },
			{ level: 'Proficient', items: 'Accessibility and WCAG · HTML · CSS · Git and GitHub · Jira and Confluence · Community building and facilitation' },
			{ level: 'Working knowledge', items: 'JavaScript · React and Next.js · User research' },
		],
		languages: 'German (native), English (professional)',
	},
	de: {
		details: [
			'Verantworte die unternehmensweite UX-Kompetenz (Design System, Design Ops, Community): Standards und Governance, Release-Rhythmus und die zentrale Plattform.',
			'Das System vom Styleguide zum unternehmensweiten Design System ausgebaut (Tokens, Komponenten, Muster); einen Beitragsprozess und verlässliche Releases mit Design und Entwicklung etabliert.',
			'Unabhängiges Studio für Marke, Websites und Kampagnen, durchgehend von der Strategie bis zum fertigen digitalen Produkt.',
			'Ein neues Design System mitentwickelt und UX und UI der Website neu gebaut; mehr Konsistenz und ein besserer Übergang von Design zu Entwicklung.',
			'Rebrand und Website-Relaunch geleitet; Kampagnen für viele Kanäle produziert (E-Mail, Social, Landingpages, Motion).',
		],
		education: [{ title: 'Ausbildung, Mediadesign Hochschule München', years: '2013–2016' }],
		skills: [
			{ level: 'Experte', items: 'Design Systems (Tokens, Komponenten, Muster) · Design Ops (Governance, Workflows) · UX-Design in Figma (Bibliotheken, Variablen) · Enablement (Dokumentation, Schulung)' },
			{ level: 'Fortgeschritten', items: 'Barrierefreiheit und WCAG · HTML · CSS · Git und GitHub · Jira und Confluence · Community-Aufbau und Moderation' },
			{ level: 'Grundkenntnisse', items: 'JavaScript · React und Next.js · Nutzerforschung' },
		],
		languages: 'Deutsch (Muttersprache), Englisch (verhandlungssicher)',
	},
};
