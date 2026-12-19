/**
 * Color modes of the site. Light and dark are the Foundation schemes; "display" is the dark
 * scheme on the navy color family (#192176) with the origin material: the look of a station
 * display. Without a stored choice the system setting decides between light and dark.
 *
 * The same mapping runs inline in the <head> before the first paint (BaseLayout.astro).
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
	const mode = current();
	root.dataset.siteMode = mode;
	for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-mode]')) {
		button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
	}
};

document.addEventListener('click', (event) => {
	const button = (event.target as Element).closest<HTMLButtonElement>('button[data-mode]');
	if (!button) return;
	const mode = button.dataset.mode as Mode;
	chosen = mode;
	try {
		localStorage.setItem('mode', mode);
	} catch {
		/* storage blocked: the choice lasts for this page */
	}
	apply(mode);
	render();
});

systemDark.addEventListener('change', render);
render();
