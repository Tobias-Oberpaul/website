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

/** the explicit choice, also when storage is blocked */
let chosen: Mode | null = stored();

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
	apply(shown());
	render();
});

/** the step at the middle of the page, with a short cross-fade where the browser has one */
const onScroll = () => {
	const page = document.documentElement;
	const past = scrollY + innerHeight / 2 > page.scrollHeight / 2;
	if (past === shifted || page.scrollHeight <= innerHeight * 1.5) return;
	shifted = past;
	const change = () => {
		apply(shifted || chosen ? shown() : null);
		render();
	};
	const transition = (document as Document & { startViewTransition?: (update: () => void) => unknown }).startViewTransition;
	if (transition && !matchMedia('(prefers-reduced-motion: reduce)').matches) transition.call(document, change);
	else change();
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

systemDark.addEventListener('change', () => {
	if (shifted && !chosen) apply(shown());
	render();
});
render();
