/**
 * Color modes of the site. Light and dark are the Foundation schemes; "display" is the dark
 * scheme on the navy color family (#192176) with the origin material: the look of a station
 * display. Without a stored choice the site starts in dark, whatever the system setting says
 * (Tobias, 20 Dec 2026).
 *
 * The same mapping runs inline in the <head> before the first paint (BaseLayout.astro).
 *
 * Scrolling past the middle of the page flips the mode back and forth, no loop: dark turns
 * display (the RI theme), light and display turn dark; scrolling back shows the chosen one
 * again (Tobias, 19/20 Dec 2026). The flip is only shown, not stored; the switch in the header shows the mode
 * on screen, and a click there sets that mode for the side of the page it is clicked on.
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
const fallback: Mode = 'dark';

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

export const current = (): Mode => chosen ?? fallback;

/** the other side of the page: back and forth, no loop; dark turns display, light and display turn dark */
const flip = (mode: Mode): Mode => (mode === 'dark' ? 'display' : 'dark');
/** past the middle of the page */
let shifted = false;
/** the side of the page the choice was made on; the other side shows the flipped mode */
let chosenSide = false;
const shown = (): Mode => (shifted !== chosenSide ? flip(current()) : current());

export const apply = (mode: Mode | null) => {
	const effective = mode ?? current();
	root.dataset.siteMode = effective;
	const { scheme, color, material } = modes[effective];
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
	// the stepping button on phones names the mode on screen; its icon follows by CSS (Header.astro)
	for (const button of document.querySelectorAll<HTMLButtonElement>('button[data-mode-cycle]')) {
		const label = button.getAttribute(`data-label-${mode}`);
		if (label) button.setAttribute('aria-label', label);
		// the tooltip names only the mode, the same text as on the three buttons of larger screens
		const tip = button.getAttribute(`data-tip-${mode}`);
		if (tip) button.dataset.tip = tip;
	}
	// the browser bar in the color of the page
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.body).backgroundColor);
};

document.addEventListener('click', (event) => {
	const target = event.target as Element;
	const button = target.closest<HTMLButtonElement>('button[data-mode]');
	// the stepping button on phones: the mode after the one on screen, in the order of the switch
	const cycle = target.closest<HTMLButtonElement>('button[data-mode-cycle]');
	if (!button && !cycle) return;
	// what is clicked is what is shown, on this side of the page; the other side shows it flipped
	const order = Object.keys(modes) as Mode[];
	const mode = button ? (button.dataset.mode as Mode) : order[(order.indexOf(shown()) + 1) % order.length];
	chosen = mode;
	chosenSide = shifted;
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

render();
