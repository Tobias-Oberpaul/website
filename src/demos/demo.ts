/**
 * Behavior of the UI previews. Every demo can exist twice on a page (tile and overlay),
 * so everything works from the clicked element up to its own [data-demo] root.
 *
 * Option groups: <div data-demo-set="data-size"> with buttons data-value="md" set that attribute
 * on the [data-demo-target] of the same demo and mark the pressed button.
 * Steps: buttons data-demo-step="1" or "-1" move aria-current through [data-demo-item].
 */
document.addEventListener('click', (event) => {
	const button = (event.target as Element).closest<HTMLButtonElement>('[data-demo] button');
	if (!button) return;
	const demo = button.closest<HTMLElement>('[data-demo]')!;

	const set = button.closest<HTMLElement>('[data-demo-set]');
	if (set && button.dataset.value !== undefined) {
		for (const option of set.querySelectorAll('button')) option.setAttribute('aria-pressed', String(option === button));
		const target = demo.querySelector<HTMLElement>('[data-demo-target]') ?? demo;
		target.setAttribute(set.dataset.demoSet!, button.dataset.value);
		return;
	}

	const step = Number(button.dataset.demoStep);
	if (step) {
		const items = [...demo.querySelectorAll<HTMLElement>('[data-demo-item]')];
		const current = Math.max(0, items.findIndex((item) => item.hasAttribute('aria-current')));
		const next = Math.min(items.length - 1, Math.max(0, current + step));
		items.forEach((item, i) => (i === next ? item.setAttribute('aria-current', 'step') : item.removeAttribute('aria-current')));
		for (const control of demo.querySelectorAll<HTMLButtonElement>('[data-demo-step]')) {
			const direction = Number(control.dataset.demoStep);
			control.disabled = direction < 0 ? next === 0 : next === items.length - 1;
		}
	}
});
