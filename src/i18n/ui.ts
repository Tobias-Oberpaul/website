/**
 * Interface texts in both languages. Every key must exist in every language:
 * the type of `de` is derived from `en`, so a missing key fails `npm run check`.
 */
const en = {
	'meta.description': 'Portfolio of Tobias Oberpaul. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	'skip': 'Skip to content',
	'nav.label': 'Main',
	'nav.home': 'Home',
	'nav.work': 'Work',
	'nav.about': 'About',
	'nav.contact': 'Contact',
	'nav.menu': 'Menu',
	'nav.close': 'Close',
	'lang.label': 'Language',
	'lang.switch': 'Deutsch',
	'lang.switchLabel': 'Diese Seite auf Deutsch',
	'theme.toDark': 'Switch to dark mode',
	'theme.toLight': 'Switch to light mode',

	'home.cta.work': 'View work',
	'home.cta.contact': 'Get in touch',
	'home.work.eyebrow': 'Selected work',
	'home.work.all': 'All work',
	'home.about.eyebrow': 'About',
	'home.about.more': 'More about me',

	'work.eyebrow': 'Work',
	'work.title': 'Lorem ipsum dolor sit amet',
	'work.filter.label': 'Show',
	'work.filter.all': 'All',
	'work.empty': 'No projects in this category yet.',
	'work.type.professional': 'Professional project',
	'work.type.collaborative': 'Collaborative work',
	'work.type.independent': 'Independent exploration',
	'work.typeFilter.professional': 'Professional',
	'work.typeFilter.collaborative': 'Collaborative',
	'work.typeFilter.independent': 'Independent',
	'work.read': 'Read case study',

	'case.role': 'My role',
	'case.organization': 'Organization',
	'case.period': 'Period',
	'case.team': 'Team',
	'case.links': 'Links',
	'case.back': 'All work',
	'case.previous': 'Previous project',
	'case.next': 'Next project',

	'about.eyebrow': 'About',
	'about.experience.eyebrow': 'Experience',
	'about.skills.eyebrow': 'Skills',
	'about.values.eyebrow': 'Values',
	'about.media.eyebrow': 'Talks & media',
	'about.cv': 'Download CV (PDF)',
	'about.present': 'present',

	'contact.eyebrow': 'Contact',
	'contact.email': 'Write an email',
	'contact.linkedin': 'LinkedIn',
	'contact.github': 'GitHub',

	'footer.imprint': 'Imprint',
	'footer.privacy': 'Privacy',
	'footer.top': 'Back to top',

	'imprint.title': 'Imprint',
	'privacy.title': 'Privacy policy',

	'image.placeholder': 'Image placeholder',
	'external': 'opens in a new tab',
};

const de: Record<keyof typeof en, string> = {
	'meta.description': 'Portfolio von Tobias Oberpaul. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	'skip': 'Zum Inhalt springen',
	'nav.label': 'Hauptnavigation',
	'nav.home': 'Start',
	'nav.work': 'Projekte',
	'nav.about': 'Über mich',
	'nav.contact': 'Kontakt',
	'nav.menu': 'Menü',
	'nav.close': 'Schließen',
	'lang.label': 'Sprache',
	'lang.switch': 'English',
	'lang.switchLabel': 'This page in English',
	'theme.toDark': 'Zum dunklen Modus wechseln',
	'theme.toLight': 'Zum hellen Modus wechseln',

	'home.cta.work': 'Projekte ansehen',
	'home.cta.contact': 'Kontakt aufnehmen',
	'home.work.eyebrow': 'Ausgewählte Projekte',
	'home.work.all': 'Alle Projekte',
	'home.about.eyebrow': 'Über mich',
	'home.about.more': 'Mehr über mich',

	'work.eyebrow': 'Projekte',
	'work.title': 'Lorem ipsum dolor sit amet',
	'work.filter.label': 'Anzeigen',
	'work.filter.all': 'Alle',
	'work.empty': 'In dieser Kategorie gibt es noch keine Projekte.',
	'work.type.professional': 'Berufliches Projekt',
	'work.type.collaborative': 'Gemeinsame Arbeit',
	'work.type.independent': 'Eigenes Projekt',
	'work.typeFilter.professional': 'Beruflich',
	'work.typeFilter.collaborative': 'Gemeinsam',
	'work.typeFilter.independent': 'Eigene',
	'work.read': 'Case Study lesen',

	'case.role': 'Meine Rolle',
	'case.organization': 'Organisation',
	'case.period': 'Zeitraum',
	'case.team': 'Team',
	'case.links': 'Links',
	'case.back': 'Alle Projekte',
	'case.previous': 'Vorheriges Projekt',
	'case.next': 'Nächstes Projekt',

	'about.eyebrow': 'Über mich',
	'about.experience.eyebrow': 'Werdegang',
	'about.skills.eyebrow': 'Fähigkeiten',
	'about.values.eyebrow': 'Werte',
	'about.media.eyebrow': 'Vorträge & Medien',
	'about.cv': 'Lebenslauf herunterladen (PDF)',
	'about.present': 'heute',

	'contact.eyebrow': 'Kontakt',
	'contact.email': 'E-Mail schreiben',
	'contact.linkedin': 'LinkedIn',
	'contact.github': 'GitHub',

	'footer.imprint': 'Impressum',
	'footer.privacy': 'Datenschutz',
	'footer.top': 'Nach oben',

	'imprint.title': 'Impressum',
	'privacy.title': 'Datenschutzerklärung',

	'image.placeholder': 'Bildplatzhalter',
	'external': 'öffnet in einem neuen Tab',
};

export const ui = { en, de } as const;
export type UiKey = keyof typeof en;
