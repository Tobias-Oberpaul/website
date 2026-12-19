/**
 * Custom tooltip for buttons with data-tip (icon-only buttons get it from Button.astro). The text
 * is data-tip, or the accessible name when data-tip is empty, read when the tooltip opens, so a
 * changing label (play / pause) is always current. The button keeps its own accessible name, the
 * tooltip is aria-hidden and only visual.
 * Mouse: after a short rest on the button. Keyboard: at once on visible focus. It hides on
 * leaving, on a click and on Escape. Inside an open dialog it is placed in that dialog, so it
 * lies above it in the top layer.
 */
const tip = document.createElement('span');
tip.className = 'tooltip tooltip--button';
tip.dataset.material = 'inverted';
tip.dataset.size = 'sm';
tip.setAttribute('aria-hidden', 'true');

const DELAY = 400;
const GAP = 8;
let current: HTMLElement | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
// focus shows the tooltip only when it came from the keyboard, not when a dialog sets the focus
let keyboard = false;
document.addEventListener('keydown', () => (keyboard = true), true);
document.addEventListener('pointerdown', () => (keyboard = false), true);

const hide = () => {
	clearTimeout(timer);
	current = null;
	tip.removeAttribute('data-visible');
};

const show = (target: HTMLElement) => {
	const text = target.dataset.tip || target.getAttribute('aria-label') || '';
	if (!text || !target.isConnected) return;
	const host = target.closest('dialog[open]') ?? document.body;
	if (tip.parentElement !== host) host.append(tip);
	tip.textContent = text;
	// below the button and centered, kept inside the window; above it when there is no room below
	const box = target.getBoundingClientRect();
	const { width, height } = tip.getBoundingClientRect();
	const x = Math.max(GAP, Math.min(innerWidth - width - GAP, box.left + box.width / 2 - width / 2));
	const below = box.bottom + GAP;
	const y = below + height > innerHeight - GAP ? box.top - GAP - height : below;
	tip.style.translate = `${Math.round(x)}px ${Math.round(y)}px`;
	tip.setAttribute('data-visible', '');
};

const find = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>('[data-tip]') : null);

document.addEventListener('pointerover', (event) => {
	if (event.pointerType !== 'mouse') return;
	const target = find(event.target);
	if (!target || target === current) return;
	hide();
	current = target;
	timer = setTimeout(() => current === target && show(target), DELAY);
});
document.addEventListener('pointerout', (event) => {
	if (current && !current.contains(event.relatedTarget as Node)) hide();
});
document.addEventListener('focusin', (event) => {
	const target = find(event.target);
	if (!keyboard || !target?.matches(':focus-visible')) return;
	hide();
	current = target;
	show(target);
});
document.addEventListener('focusout', hide);
document.addEventListener('pointerdown', hide, true);
document.addEventListener('keydown', (event) => event.key === 'Escape' && hide());
addEventListener('scroll', hide, { passive: true, capture: true });

/**
 * Places a pointer tooltip (tiles, content cloud) above and right of the pointer, so it does not
 * cover what is clicked. Where that leaves the window it goes to the left of the pointer or
 * below it: the tooltip always stays inside the window. Coordinates are relative to the box the
 * tooltip is positioned in.
 */
export const placeAtPointer = (tip: HTMLElement, container: Element, event: PointerEvent) => {
	const OFFSET_X = 12;
	const OFFSET_Y = 40;
	const { width, height } = tip.getBoundingClientRect();
	let x = event.clientX + OFFSET_X;
	if (x + width > innerWidth - GAP) x = event.clientX - OFFSET_X - width;
	x = Math.max(GAP, Math.min(innerWidth - GAP - width, x));
	let y = event.clientY - OFFSET_Y;
	if (y < GAP) y = event.clientY + OFFSET_Y - height;
	y = Math.max(GAP, Math.min(innerHeight - GAP - height, y));
	const box = container.getBoundingClientRect();
	tip.style.translate = `${Math.round(x - box.left)}px ${Math.round(y - box.top)}px`;
};
