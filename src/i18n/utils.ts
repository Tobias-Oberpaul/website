import { ui, type UiKey } from './ui';

export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

export const isLang = (value: unknown): value is Lang => langs.includes(value as Lang);
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'de' : 'en');

/** Text lookup for one language */
export const useTranslations = (lang: Lang) => (key: UiKey) => ui[lang][key];

/** Prefixes a site path with the base path, for links and assets: withBase('en/work/') */
export const withBase = (path = '') => {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const clean = path.replace(/^\//, '');
	return `${base}/${clean}`;
};

/**
 * Link to a page in a language. `route` is the path without the language, for example
 * 'work/' or 'work/hack4rail/'. Every page exists in every language under the same route.
 */
export const localePath = (lang: Lang, route = '') => withBase(`${lang}/${route.replace(/^\//, '')}`);

/** static paths for pages that exist once per language */
export const langPaths = () => langs.map((lang) => ({ params: { lang } }));
