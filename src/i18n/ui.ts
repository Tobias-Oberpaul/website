/**
 * Interface texts in both languages. Every key must exist in every language:
 * the type of `de` is derived from `en`, so a missing key fails `npm run check`.
 */
const en = {
	'meta.description': 'Portfolio of Tobias Oberpaul. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	'skip': 'Skip to content',
	'lang.switchLabel': 'Diese Seite auf Deutsch',
	'mode.label': 'Color mode',
	'mode.light': 'Light',
	'mode.dark': 'Dark',
	'mode.display': 'Passenger information',

	'work.title': 'Work',
	'work.type.professional': 'Professional project',
	'work.type.collaborative': 'Collaborative work',
	'work.type.independent': 'Independent exploration',
	'work.preview': 'interactive preview',
	'work.open': 'View project: {name}',

	'case.type': 'Type',
	'case.organization': 'Organization',
	'case.role': 'Role',
	'case.period': 'Period',
	'case.close': 'Close project',
	'case.tldr': 'TL;DR',
	'case.highlights': 'Highlights',
	'intro.work': 'View projects',

	'about.title': 'About',
	'about.present': 'today',
	'about.cv': 'Download CV (PDF)',
	'cv.experience': 'Experience',
	'cv.projects': 'Selected projects',
	'cv.education': 'Education',
	'cv.skills': 'Skills',
	'cv.languages': 'Languages',
	'about.avatar': '3D avatar of Tobias, drag to turn',

	'cloud.open': 'Explore more about me',
	'cloud.title': 'More about me',
	'cloud.hint': 'Drag, scroll or use the arrow keys to look around',
	'cloud.close': 'Close',
	'cloud.life': 'My life in pictures',
	'cloud.lifeHint': 'Click to watch',
	'cloud.lifeAlt': 'Tobias over the years, photo',
	'cloud.enlarge': 'show larger',
	'cloud.closePhoto': 'Close photo',
	'cloud.play': 'Play',
	'cloud.tipEvent': 'View event',
	'cloud.tipLife': 'Explore my life',
	'cloud.previous': 'Previous photo',
	'cloud.next': 'Next photo',
	'cloud.pause': 'Pause',

	'footer.imprint': 'Imprint',
	'footer.privacy': 'Privacy',

	'imprint.title': 'Imprint',
	'privacy.title': 'Privacy policy',

	'external': 'opens in a new tab',
};

const de: Record<keyof typeof en, string> = {
	'meta.description': 'Portfolio von Tobias Oberpaul. Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
	'skip': 'Zum Inhalt springen',
	'lang.switchLabel': 'This page in English',
	'mode.label': 'Farbmodus',
	'mode.light': 'Hell',
	'mode.dark': 'Dunkel',
	'mode.display': 'Reisendeninformation',

	'work.title': 'Projekte',
	'work.type.professional': 'Berufliches Projekt',
	'work.type.collaborative': 'Gemeinsame Arbeit',
	'work.type.independent': 'Eigenes Projekt',
	'work.preview': 'interaktive Vorschau',
	'work.open': 'Projekt anzeigen: {name}',

	'case.type': 'Art',
	'case.organization': 'Organisation',
	'case.role': 'Rolle',
	'case.period': 'Zeitraum',
	'case.close': 'Projekt schließen',
	'case.tldr': 'TL;DR',
	'case.highlights': 'Highlights',
	'intro.work': 'Projekte ansehen',

	'about.title': 'Über mich',
	'about.present': 'heute',
	'about.cv': 'Lebenslauf herunterladen (PDF)',
	'cv.experience': 'Berufserfahrung',
	'cv.projects': 'Ausgewählte Projekte',
	'cv.education': 'Ausbildung',
	'cv.skills': 'Kenntnisse',
	'cv.languages': 'Sprachen',
	'about.avatar': '3D-Avatar von Tobias, ziehen zum Drehen',

	'cloud.open': 'Mehr von mir entdecken',
	'cloud.title': 'Mehr über mich',
	'cloud.hint': 'Ziehen, scrollen oder Pfeiltasten zum Umsehen',
	'cloud.close': 'Schließen',
	'cloud.life': 'Mein Leben in Bildern',
	'cloud.lifeHint': 'Klicken zum Ansehen',
	'cloud.lifeAlt': 'Tobias über die Jahre, Foto',
	'cloud.enlarge': 'größer anzeigen',
	'cloud.closePhoto': 'Foto schließen',
	'cloud.play': 'Abspielen',
	'cloud.tipEvent': 'Event anzeigen',
	'cloud.tipLife': 'Mein Leben entdecken',
	'cloud.previous': 'Vorheriges Foto',
	'cloud.next': 'Nächstes Foto',
	'cloud.pause': 'Pausieren',

	'footer.imprint': 'Impressum',
	'footer.privacy': 'Datenschutz',

	'imprint.title': 'Impressum',
	'privacy.title': 'Datenschutzerklärung',

	'external': 'öffnet in einem neuen Tab',
};

export const ui = { en, de } as const;
export type UiKey = keyof typeof en;
