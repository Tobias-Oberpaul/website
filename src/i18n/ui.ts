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
	'lang.switchLabel': 'Diese Seite auf Deutsch',
	'theme.toDark': 'Switch to dark mode',
	'theme.toLight': 'Switch to light mode',

	'home.cta.work': 'View work',
	'home.cta.contact': 'Get in touch',
	'work.eyebrow': 'Selected work',
	'work.type.professional': 'Professional project',
	'work.type.collaborative': 'Collaborative work',
	'work.type.independent': 'Independent exploration',

	'case.role': 'My role',
	'case.organization': 'Organization',
	'case.period': 'Period',
	'case.team': 'Team',
	'case.links': 'Links',
	'case.close': 'Close project',
	'case.next': 'Next project',

	'about.eyebrow': 'About',
	'about.experience': 'Experience',
	'about.skills': 'Skills',
	'about.values': 'Values',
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
	'lang.switchLabel': 'This page in English',
	'theme.toDark': 'Zum dunklen Modus wechseln',
	'theme.toLight': 'Zum hellen Modus wechseln',

	'home.cta.work': 'Projekte ansehen',
	'home.cta.contact': 'Kontakt aufnehmen',
	'work.eyebrow': 'Ausgewählte Projekte',
	'work.type.professional': 'Berufliches Projekt',
	'work.type.collaborative': 'Gemeinsame Arbeit',
	'work.type.independent': 'Eigenes Projekt',

	'case.role': 'Meine Rolle',
	'case.organization': 'Organisation',
	'case.period': 'Zeitraum',
	'case.team': 'Team',
	'case.links': 'Links',
	'case.close': 'Projekt schließen',
	'case.next': 'Nächstes Projekt',

	'about.eyebrow': 'Über mich',
	'about.experience': 'Werdegang',
	'about.skills': 'Fähigkeiten',
	'about.values': 'Werte',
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

	'external': 'öffnet in einem neuen Tab',
};

export const ui = { en, de } as const;
export type UiKey = keyof typeof en;
