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
 * Content of the generated CV (src/pages/[lang]/cv.pdf.ts). Roles, organizations and years come
 * from the experience list above, title, period and link of each project from its case study;
 * everything here is only in the CV. Direction from Tobias (20 Dec 2026): a hands-on designer with
 * leadership experience, contributions and results instead of responsibilities, own work kept
 * apart from team work, no unverified numbers. No address and no phone number: the PDF is public.
 *
 * Markup in the texts: **bold** marks a key contribution or result.
 */
export interface CvProject {
	/** name in the CV when it differs from the title of the case study */
	title?: string;
	/** the challenge and what the project does */
	text: string;
	/** my contribution, one point each */
	points: string[];
	/** measured or calculated values, shown large; the label says what kind of value it is */
	metrics?: { value: string; label: string }[];
	/** further links after the case study */
	links?: { text: string; href: string }[];
}

export interface CvContent {
	/** under the name; the roles in the experience list stay the actual job titles */
	headline: string;
	profile: string;
	/** contributions per role, in the order of the experience list */
	details: string[][];
	/** work that belongs to both Deutsche Bahn roles (2022 until today), shown after the second one */
	across: string;
	/** by slug of the case study; projects without an entry are not in the CV */
	projects: Record<string, CvProject>;
	skills: { group: string; items: string }[];
	engagement: { text: string; points: string[] };
	education: { title: string; years: string }[];
	languages: string;
}

/** figures of the DB UX Design System, the same as in the case study (src/content/projects) */
const dbMetrics = {
	en: [
		{ value: '40', label: 'products fully integrated' },
		{ value: '26', label: 'products partially integrated' },
		{ value: '1.4M+', label: 'component insertions in Figma' },
		{ value: 'EUR 16.2M', label: 'estimated avoided effort over five years' },
	],
	de: [
		{ value: '40', label: 'Produkte vollständig integriert' },
		{ value: '26', label: 'Produkte teilweise integriert' },
		{ value: '1,4 Mio.+', label: 'Component Insertions in Figma' },
		{ value: '16,2 Mio. €', label: 'geschätzter vermiedener Aufwand über fünf Jahre' },
	],
};

export const cv: Record<Lang, CvContent> = {
	en: {
		headline: 'Senior UX/UI Designer & Design Lead',
		profile:
			'I connect UX/UI design, technology and systemic thinking. At Deutsche Bahn I took on leadership responsibility to advance the user experience across the group. At the same time I design and build myself: from complex design systems and digital products down to the smallest interaction detail.',
		details: [
			[
				'Professional responsibility for developing UX capability across the Deutsche Bahn group.',
				'Shaped **shared UX standards** together with interdisciplinary product teams.',
				'Conceived, designed and built the **DB Themebuilder** on my own with AI-assisted development: teams extend the DB theme without knowing every dependency of the system. Code review by developers of the team.',
				'Professional exchange across companies and industries.',
			],
			[
				'Developed a style guide into a scalable, group-wide **open-source design system**.',
				'Designed cross-system components, patterns and the **design token architecture**; implemented by the team.',
				'Established an **open contribution model** through which design and development teams evolve the system together.',
				'Shaped the collaboration between design and development: Figma libraries, code and documentation connected on one central platform.',
			],
			['Independent studio for brand, websites and campaigns, from strategy to the finished digital product.'],
			['Co-created a new design system; redesigned the UX and UI of the website and the platform.'],
			['Led the rebrand and the website relaunch; campaigns for email, social, landing pages and motion.'],
		],
		across:
			'Close collaboration with the passenger information team on the **RI Extension**, which adds the requirements of passenger information to the DB UX Design System.',
		projects: {
			'db-ux-design-system': {
				title: 'DB UX Design System',
				text: 'Many independent teams build products for passengers and employees on different devices. The system gives them one design language of foundations, semantic tokens, components and patterns, with themes and domain extensions where a product needs its own.',
				points: ['My part: the conceptual direction, the standards and the connection of design and code. Components, code and guidelines are built by the team.'],
				metrics: dbMetrics.en,
			},
			'travel-assistant': {
				text: 'Planning a train trip in one sentence instead of a row of separate fields: natural-language input, guided dialogue and real connections from open timetable data, handed over for booking to bahn.de, SBB or ÖBB.',
				points: [
					'Recognized details become **editable tags in the sentence**; anything missing is asked one question at a time, with answers to choose from.',
					'**AI-like, without an LLM:** the dialogue runs on deterministic rules in the browser, predictable and without cost per request. Dictation is transcribed locally, no tracking, Lighthouse performance 100 (local desktop build).',
					'Concept, interaction and interface design, requirements, architecture decisions and quality checks are mine; built with AI coding agents whose output I review.',
				],
			},
			'ai-companion': {
				text: 'Coding agents work on their own for minutes, and it is easy to miss when they finish or need approval. A desk device shows the state of the agent with an animated face; a swipe answers a request, holding the button dictates the next instruction.',
				points: [
					'**From the idea to a working prototype**, on my own: product and interaction design for a round 39 mm display, physical and digital interfaces.',
					'**Enclosure design** in a parametric editor and hardware integration (ESP32-S3), firmware, desktop app for Windows and macOS, and product website.',
					'Built with AI assistance: concept, design, requirements, technical decisions and quality assurance are my responsibility.',
				],
				links: [{ text: 'Product website', href: 'https://tobias-oberpaul.github.io/aic/' }],
			},
		},
		skills: [
			{ group: 'UX/UI and product design', items: 'Interaction design · Interface design · Information architecture · User flows · Prototyping · Responsive design' },
			{ group: 'Design systems', items: 'Design tokens · Components · Patterns · Theming · Documentation · Figma (libraries, variables)' },
			{ group: 'Design engineering', items: 'HTML · CSS · JavaScript · Git and GitHub · AI-assisted development with coding agents' },
			{ group: 'Accessibility', items: 'WCAG · Accessible interactions · Automated checks (axe, Lighthouse)' },
			{ group: 'Collaboration and leadership', items: 'Design leadership · Interdisciplinary collaboration · Open source · Community building and facilitation · Jira and Confluence' },
		],
		engagement: {
			text: 'Collaboration across companies creates value that no single company reaches on its own.',
			points: [
				'**Hack4Rail:** took part in 2025 in Bern and in 2026 in Vienna, where our team won the Audience Choice Award.',
				'**Open source in the rail sector:** exchange with other railways on standardization and open-source initiatives.',
				'**Professional exchange** with colleagues at ÖBB, SBB and NS, and across industries with companies such as SAP, Deutsche Bank and Volkswagen.',
			],
		},
		education: [{ title: 'Apprenticeship, Mediadesign University of Applied Sciences, Munich', years: '2013–2016' }],
		languages: 'German (native), English (professional)',
	},
	de: {
		headline: 'Senior UX/UI Designer & Design Lead',
		profile:
			'Ich verbinde UX/UI-Design, Technologie und systemisches Denken. Bei der Deutschen Bahn habe ich Führungsverantwortung übernommen, um die User Experience konzernweit voranzubringen. Gleichzeitig gestalte und entwickle ich selbst: von komplexen Designsystemen und digitalen Produkten bis ins kleinste Interaktionsdetail.',
		details: [
			[
				'Fachliche Verantwortung für die konzernweite Weiterentwicklung der UX-Kompetenz.',
				'**Gemeinsame UX-Standards** in Zusammenarbeit mit interdisziplinären Produktteams gestaltet.',
				'Den **DB Themebuilder** eigenständig konzipiert, gestaltet und KI-gestützt entwickelt: Teams ergänzen das DB Theme, ohne jede Abhängigkeit des Systems kennen zu müssen. Code-Review durch Entwickler des Teams.',
				'Unternehmens- und branchenübergreifender fachlicher Austausch.',
			],
			[
				'Einen Styleguide zu einem skalierbaren, konzernweiten **Open-Source-Designsystem** weiterentwickelt.',
				'Systemübergreifende Komponenten, Patterns und die **Design-Token-Architektur** gestaltet; umgesetzt im Team.',
				'Ein **offenes Beitragsmodell** etabliert, über das Design- und Entwicklungsteams das System gemeinsam weiterentwickeln.',
				'Die Zusammenarbeit von Design und Entwicklung gestaltet: Figma-Bibliotheken, Code und Dokumentation auf einer zentralen Plattform verbunden.',
			],
			['Eigenes Studio für Marke, Websites und Kampagnen, von der Strategie bis zum fertigen digitalen Produkt.'],
			['Ein neues Designsystem mitentwickelt; UX und UI von Website und Plattform neu gestaltet.'],
			['Rebrand und Website-Relaunch geleitet; Kampagnen für E-Mail, Social, Landingpages und Motion.'],
		],
		across:
			'Enge Zusammenarbeit mit dem Fachteam der Reisendeninformation an der **RI Extension**, die das DB UX Design System um die Anforderungen der Reisendeninformation ergänzt.',
		projects: {
			'db-ux-design-system': {
				title: 'DB UX Design System',
				text: 'Viele unabhängige Teams entwickeln Produkte für Reisende und Mitarbeitende auf unterschiedlichen Geräten. Das System gibt ihnen eine gemeinsame Gestaltungssprache aus Grundlagen, semantischen Tokens, Komponenten und Patterns, mit Themes und Domänen-Erweiterungen, wo ein Produkt Eigenes braucht.',
				points: ['Mein Anteil: die konzeptionelle Richtung, die Standards und die Verbindung von Design und Code. Komponenten, Code und Richtlinien entstehen im Team.'],
				metrics: dbMetrics.de,
			},
			'travel-assistant': {
				text: 'Eine Bahnreise in einem Satz planen statt in einer Reihe einzelner Felder: natürlichsprachliche Eingabe, dialogbasierte Nutzerführung und echte Verbindungen aus offenen Fahrplandaten, zur Buchung übergeben an bahn.de, SBB oder ÖBB.',
				points: [
					'Erkannte Angaben werden zu **bearbeitbaren Tags im Satz**; Fehlendes klärt der Assistent mit je einer Frage und passenden Antworten zur Auswahl.',
					'**Wie KI, ohne LLM:** Der Dialog entsteht aus deterministischen Regeln im Browser, vorhersehbar und ohne Kosten pro Anfrage. Diktate werden lokal transkribiert, kein Tracking, Lighthouse-Performance 100 (lokaler Desktop-Build).',
					'Konzept, Interaktions- und Interface-Design, Anforderungen, Architekturentscheidungen und Qualitätsprüfung liegen bei mir; umgesetzt mit KI-Coding-Agenten, deren Ergebnisse ich prüfe.',
				],
			},
			'ai-companion': {
				text: 'Coding-Agenten arbeiten minutenlang selbstständig, und man verpasst leicht, wann sie fertig sind oder eine Freigabe brauchen. Ein Gerät für den Schreibtisch zeigt den Zustand des Agenten mit einem animierten Gesicht; eine Wischgeste beantwortet Anfragen, per Taste diktiert man die nächste Anweisung.',
				points: [
					'**Von der Idee bis zum funktionsfähigen Prototyp**, eigenständig: Produkt- und Interaktionsdesign für ein rundes 39-mm-Display, physische und digitale Schnittstellen.',
					'**Gehäusedesign** im parametrischen Editor und Hardware-Integration (ESP32-S3), Firmware, Desktop-App für Windows und macOS sowie Produkt-Website.',
					'KI-gestützt entwickelt: Konzept, Design, Anforderungen, technische Entscheidungen und Qualitätssicherung verantworte ich.',
				],
				links: [{ text: 'Produkt-Website', href: 'https://tobias-oberpaul.github.io/aic/de/' }],
			},
		},
		skills: [
			{ group: 'UX/UI und Product Design', items: 'Interaction Design · Interface Design · Informationsarchitektur · User Flows · Prototyping · Responsive Design' },
			{ group: 'Design Systems', items: 'Design Tokens · Komponenten · Patterns · Theming · Dokumentation · Figma (Bibliotheken, Variablen)' },
			{ group: 'Design Engineering', items: 'HTML · CSS · JavaScript · Git und GitHub · KI-gestützte Entwicklung mit Coding-Agenten' },
			{ group: 'Barrierefreiheit', items: 'WCAG · Barrierefreie Interaktionen · Automatisierte Prüfverfahren (axe, Lighthouse)' },
			{ group: 'Zusammenarbeit und Leadership', items: 'Design Leadership · Interdisziplinäre Zusammenarbeit · Open Source · Community-Aufbau und Moderation · Jira und Confluence' },
		],
		engagement: {
			text: 'Unternehmensübergreifende Zusammenarbeit schafft Mehrwerte, die ein einzelnes Unternehmen allein nicht erreicht.',
			points: [
				'**Hack4Rail:** Teilnahme 2025 in Bern und 2026 in Wien, wo unser Team den Publikumspreis gewann.',
				'**Open Source im Bahnsektor:** Austausch mit anderen Bahnen zu Standardisierung und Open-Source-Initiativen.',
				'**Fachlicher Austausch** mit Kolleginnen und Kollegen von ÖBB, SBB und NS sowie branchenübergreifend mit Unternehmen wie SAP, Deutsche Bank und Volkswagen.',
			],
		},
		education: [{ title: 'Ausbildung, Mediadesign Hochschule München', years: '2013–2016' }],
		languages: 'Deutsch (Muttersprache), Englisch (beruflich)',
	},
};
