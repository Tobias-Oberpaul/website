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
	/** the organization's website, a click on the mark opens it; none where it no longer exists */
	href?: string;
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
	{ name: 'Deutsche Bahn', src: 'logos/deutsche-bahn.svg', ratio: 58 / 40, scale: 0.9, href: 'https://www.deutschebahn.com/' },
	{ name: 'SOVYY', src: 'logos/sovyy-mark.svg', ratio: 48 / 24, scale: 0.75, href: 'https://sovyy.com/' },
	{ name: 'Techpilot', src: 'logos/techpilot-mark.svg', ratio: 27.1 / 21.8, scale: 0.9, href: 'https://www.techpilot.com/' },
	{ name: 'Fidor Bank', src: 'logos/fidor-bank-mark.png', ratio: 1, scale: 1 },
];

const experience: Experience[] = [
	{ role: 'Lead @ DB UX', organization: 'Deutsche Bahn', from: 2024, to: null },
	{ role: 'Lead @ DB UX Design System', organization: 'Deutsche Bahn', from: 2022, to: 2024 },
	{ role: 'Co-Founder', organization: 'SOVYY', from: 2020, to: 2024 },
	{ role: 'UX Designer', organization: 'Techpilot', from: 2019, to: 2022 },
	{ role: 'Art Director', organization: 'Fidor Bank', from: 2017, to: 2019 },
];

export const profile: Record<Lang, Profile> = {
	en: {
		intro: {
			role: 'Designer @ Deutsche Bahn',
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
			role: 'Designer @ Deutsche Bahn',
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
 * Content of the generated CV (src/pages/[lang]/cv.pdf.ts), exactly one A4 page. Roles,
 * organizations and years come from the experience list above, title, period and link of each
 * project from its case study; everything here is only in the CV.
 *
 * Direction from Tobias (20 Dec 2026): a quick, self-contained overview beside the site, which is
 * the detailed portfolio. A hands-on designer with leadership experience; contributions and results
 * instead of responsibilities, own work kept apart from team work, no unverified numbers, nothing
 * said twice. It fits on one page by priority, not by smaller type. No address and no phone
 * number: the PDF is public.
 *
 * Markup in the texts: **bold** marks a key contribution or result.
 */
export interface CvContent {
	/** under the name; the roles in the experience list stay the actual job titles */
	headline: string;
	/** at most three lines */
	profile: string;
	/** per role, in the order of the experience list: up to three points, or one short line */
	details: string[][];
	/** figures of the DB UX Design System, shown large under its role */
	metrics: { value: string; label: string }[];
	/** work that belongs to both Deutsche Bahn roles, one line after them */
	across: string;
	/** by slug of the case study, two to three lines each; projects without an entry are not in the CV */
	projects: Record<string, string>;
	/** what holds for all projects (how they were built), beside the heading instead of in every project */
	projectsNote: string;
	skills: { group: string; items: string }[];
	engagement: string;
	/** with its own bold label, the kind of education */
	education: string;
	languages: string;
}

export const cv: Record<Lang, CvContent> = {
	en: {
		headline: 'Senior UX/UI Designer & Design Lead',
		profile:
			'I connect UX/UI design, technology and systemic thinking. At Deutsche Bahn I lead the advancement of the user experience across the group, and I design and build myself: from design systems and digital products down to the smallest interaction detail.',
		details: [
			[
				'Professional responsibility for developing UX capability across the Deutsche Bahn group.',
				'Shaped **shared UX standards** together with interdisciplinary product teams.',
				'Conceived, designed and built the **DB Themebuilder** on my own with AI assistance; code review by the team.',
			],
			[
				'Developed a style guide into a scalable, group-wide **open-source design system**.',
				'Designed cross-system components, patterns and **design token architecture**, implemented by the team.',
				'Established an **open contribution model**: design and development extend the system together.',
			],
			['Independent studio for brand, websites and campaigns'],
			['Co-created a design system, redesigned website and platform'],
			['Led the rebrand and website relaunch, campaigns for email and social'],
		],
		metrics: [
			{ value: '40', label: 'products fully integrated' },
			{ value: '26', label: 'products partially integrated' },
			{ value: '1.4M+', label: 'component insertions in Figma' },
			{ value: '€16.2M', label: 'avoided effort in five years, projected' },
		],
		across: '**Passenger information:** long-standing close collaboration with the specialist team on the **RI Extension**.',
		projects: {
			'travel-assistant':
				'Dialogue-based train trip planning with natural-language input, editable details and real timetable data. An **AI-like experience** from resource-efficient, deterministic logic without LLM inference.',
			'ai-companion':
				'A physical companion for coding agents that shows their working state and lets you decide with a swipe. **Independent product development** from the concept through interaction and enclosure design to a working build.',
		},
		projectsNote: 'Own projects, built with AI assistance',
		skills: [
			{ group: 'UX/UI design', items: 'Interaction design · Information architecture · User flows · Prototyping · Responsive design' },
			{ group: 'Design systems', items: 'Design tokens · Components · Patterns · Theming · Figma (libraries, variables)' },
			{ group: 'Design engineering', items: 'HTML · CSS · JavaScript · Git and GitHub · AI-assisted development' },
			{ group: 'Accessibility', items: 'WCAG · Accessible interactions · Automated checks (axe, Lighthouse)' },
			{ group: 'Leadership and collaboration', items: 'Interdisciplinary teams · Open source · Community building · Facilitation' },
		],
		engagement:
			'Hack4Rail 2025 in Bern and 2026 in Vienna (Audience Choice Award). Exchange on design systems and open source with ÖBB, SBB and NS, and across industries with SAP, Deutsche Bank and Volkswagen.',
		education: '**Apprenticeship:** Mediadesign Hochschule Munich, 2013–2016',
		languages: 'German (native), English (professional)',
	},
	de: {
		headline: 'Senior UX/UI Designer & Design Lead',
		profile:
			'Ich verbinde UX/UI-Design, Technologie und systemisches Denken. Bei der Deutschen Bahn bringe ich die User Experience konzernweit voran und gestalte und entwickle selbst: von Designsystemen und digitalen Produkten bis ins kleinste Interaktionsdetail.',
		details: [
			[
				'Fachliche Verantwortung für die konzernweite Weiterentwicklung der UX-Kompetenz.',
				'**Gemeinsame UX-Standards** mit interdisziplinären Produktteams gestaltet.',
				'Den **DB Themebuilder** eigenständig konzipiert, gestaltet und KI-gestützt entwickelt; Code-Review im Team.',
			],
			[
				'Einen Styleguide zum skalierbaren, konzernweiten **Open-Source-Designsystem** weiterentwickelt.',
				'Komponenten, Patterns und **Design-Token-Architektur** systemübergreifend gestaltet, im Team umgesetzt.',
				'Ein **offenes Beitragsmodell** etabliert: Design und Entwicklung erweitern das System gemeinsam.',
			],
			['Eigenes Studio für Marke, Websites und Kampagnen'],
			['Designsystem mitentwickelt, Website und Plattform neu gestaltet'],
			['Rebrand und Website-Relaunch geleitet, Kampagnen für E-Mail und Social'],
		],
		metrics: [
			{ value: '40', label: 'Produkte vollständig integriert' },
			{ value: '26', label: 'Produkte teilweise integriert' },
			{ value: '1,4 Mio.+', label: 'Component Insertions in Figma' },
			{ value: '16,2 Mio. €', label: 'vermiedener Aufwand in fünf Jahren, hochgerechnet' },
		],
		across: '**Reisendeninformation:** langjährige enge Zusammenarbeit mit dem Fachteam an der **RI Extension**.',
		projects: {
			'travel-assistant':
				'Dialogbasierte Bahnreiseplanung mit natürlichsprachlicher Eingabe, bearbeitbaren Angaben und realen Fahrplandaten. **KI-ähnliches Nutzungserlebnis** durch ressourcenschonende, deterministische Logik ohne LLM-Inferenz.',
			'ai-companion':
				'Physischer Begleiter für Coding-Agenten, der Arbeitszustände visualisiert und Entscheidungen per Wischgeste ermöglicht. **Eigenständige Produktentwicklung** von der Konzeption über Interaktions- und Gehäusedesign bis zur funktionsfähigen Umsetzung.',
		},
		projectsNote: 'Eigene Projekte, KI-gestützt entwickelt',
		skills: [
			{ group: 'UX/UI Design', items: 'Interaction Design · Informationsarchitektur · User Flows · Prototyping · Responsive Design' },
			{ group: 'Design Systems', items: 'Design Tokens · Komponenten · Patterns · Theming · Figma (Bibliotheken, Variablen)' },
			{ group: 'Design Engineering', items: 'HTML · CSS · JavaScript · Git und GitHub · KI-gestützte Entwicklung' },
			{ group: 'Barrierefreiheit', items: 'WCAG · Barrierefreie Interaktionen · Automatisierte Prüfungen (axe, Lighthouse)' },
			{ group: 'Leadership und Zusammenarbeit', items: 'Interdisziplinäre Teams · Open Source · Community-Aufbau · Moderation' },
		],
		engagement:
			'Hack4Rail 2025 in Bern und 2026 in Wien (Publikumspreis). Austausch zu Designsystemen und Open Source mit ÖBB, SBB und NS sowie branchenübergreifend mit SAP, Deutsche Bank und Volkswagen.',
		education: '**Ausbildung:** Mediadesign Hochschule München, 2013–2016',
		languages: 'Deutsch (Muttersprache), Englisch (beruflich)',
	},
};
