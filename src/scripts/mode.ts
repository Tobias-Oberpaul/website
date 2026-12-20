/**
 * Color modes of the site. Light and dark are the Foundation schemes; "display" is the dark
 * scheme on the navy color family (#192176) with the origin material: the look of a station
 * display. Without a stored choice the system setting decides between light and dark.
 *
 * The same mapping runs inline in the <head> before the first paint (BaseLayout.astro).
 *
 * Scrolling past the middle of the page shows the next mode (light, dark, display, light ...),
 * scrolling back shows the chosen one again (Tobias, 19 Dec 2026). The step is only shown, not
 * stored; the switch in the header shows the mode on screen, and a click there sets that mode.
 *
 * ?mode=light|dark|display in the URL sets the mode for this visit, before any stored choice,
 * so a link can carry it; it is not stored (Tobias, 19 Dec 2026).
 */
export type Mode = 'light' | 'dark' | 'display';

export const modes: Record<Mode, { scheme: 'light' | 'dark'; color: string; material: string }> = {
	light: { scheme: 'light', color: 'neutral', material: 'filled-1' },
	dark: { scheme: 'dark', color: 'neutral', material: 'filled-1' },
	display: { scheme: 'dark', color: 'navy', material: 'origin' },
};

const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');

const stored = (): Mode | null => {
	try {
		const value = localStorage.getItem('mode');
		return value && value in modes ? (value as Mode) : null;
	} catch {
		return null;
	}
};

const fromUrl = (): Mode | null => {
	const value = new URLSearchParams(location.search).get('mode');
	return value && value in modes ? (value as Mode) : null;
};

/** the explicit choice (URL first, then storage), also when storage is blocked */
let chosen: Mode | null = fromUrl() ?? stored();

export const current = (): Mode => chosen ?? (systemDark.matches ? 'dark' : 'light');

const order: Mode[] = ['light', 'dark', 'display'];
const next = (mode: Mode, step: number) => order[(order.indexOf(mode) + step + order.length) % order.length];
/** past the middle of the page */
let shifted = false;
const shown = (): Mode => (shifted ? next(current(), 1) : current());

export const apply = (mode: Mode | null) => {
	root.dataset.siteMode = mode ?? current();
	if (!mode) {
		delete root.dataset.scheme;
		root.dataset.color = 'neutral';
		root.dataset.material = 'filled-1';
		return;
	}
	const { scheme, color, material } = modes[mode];
	root.dataset.scheme = scheme;
	root.dataset.color = color;
	root.dataset.material = material;
};

const render = () => {
	const mode = shown();
	root.dataset.siteMode = mode;
	for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-mode]')) {
		button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
	}
};

document.addEventListener('click', (event) => {
	const button = (event.target as Element).closest<HTMLButtonElement>('button[data-mode]');
	if (!button) return;
	// what is clicked is what is shown: past the middle the stored choice is the step before it
	const mode = next(button.dataset.mode as Mode, shifted ? -1 : 0);
	chosen = mode;
	try {
		localStorage.setItem('mode', mode);
	} catch {
		/* storage blocked: the choice lasts for this page */
	}
	// a mode from the URL is replaced by the click: the address shows the new one
	if (fromUrl()) {
		const url = new URL(location.href);
		url.searchParams.set('mode', mode);
		history.replaceState(history.state, '', url);
	}
	apply(shown());
	render();
});

/*
 * The step at the middle of the page: the same instant switch as the buttons in the header, all
 * at once. No view transition (its still snapshot looked like a ghost while scrolling) and no
 * color fade (elements with their own transitions changed one after the other).
 */
const onScroll = () => {
	const page = document.documentElement;
	page.toggleAttribute('data-scrolled', scrollY > 0);
	// the fade at the bottom edge gives way over its own height as the end of the page comes in,
	// so the last content (the footer) is never faded (Tobias, 20 Dec 2026)
	const fade = parseFloat(getComputedStyle(document.body, '::after').blockSize) || 1;
	const rest = page.scrollHeight - innerHeight - scrollY;
	page.style.setProperty('--fade-end', String(Math.min(1, Math.max(0, rest / fade))));
	const past = scrollY + innerHeight / 2 > page.scrollHeight / 2;
	if (past === shifted || page.scrollHeight <= innerHeight * 1.5) return;
	shifted = past;
	apply(shifted || chosen ? shown() : null);
	render();
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });
if (fromUrl()) {
	apply(chosen);
	// the language switch keeps it
	for (const link of document.querySelectorAll<HTMLAnchorElement>('a[hreflang]')) {
		const url = new URL(link.href);
		url.searchParams.set('mode', chosen!);
		link.href = url.href;
	}
}
onScroll();

systemDark.addEventListener('change', () => {
	if (shifted && !chosen) apply(shown());
	render();
});
render();
