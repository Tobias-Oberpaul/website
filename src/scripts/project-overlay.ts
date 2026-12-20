/**
 * Opens projects as modal dialogs on the one-pager and keeps the URL in sync:
 * /<lang>/ is the page, /<lang>/work/<slug>/ the page with that project open.
 * Back and forward work, Escape and a click beside the sheet close it, focus returns to the
 * link that opened it. Without JavaScript the links load the project route instead.
 *
 * A project opened from the chat lies over the chat instead of replacing it (Tobias,
 * 20 Dec 2026): closing it shows the chat again with its conversation. The history entry of the
 * project then carries `over: 'chat'`.
 */

const dialogs = [...document.querySelectorAll<HTMLDialogElement>('dialog.project-dialog')];
const main = document.querySelector<HTMLElement>('[data-home]');

if (dialogs.length > 0 && main) {
	const home = main.dataset.home ?? '/';
	const homeTitle = main.dataset.homeTitle ?? document.title;
	const langLink = document.querySelector<HTMLAnchorElement>('a.lang-switch');
	const langHome = main.dataset.alternateHome ?? langLink?.getAttribute('href') ?? '';
	const bySlug = new Map(dialogs.map((dialog) => [dialog.dataset.slug, dialog]));
	const byPath = new Map(dialogs.map((dialog) => [dialog.dataset.href, dialog]));
	const chat = bySlug.get('chat');
	let opener: HTMLElement | null = null;
	/** the link in the chat that opened the project lying over it */
	let chatOpener: HTMLElement | null = null;
	/** open dialogs, bottom first: one, or the chat with a project over it */
	let layers: HTMLDialogElement[] = [];

	const current = () => layers.at(-1);
	const stacked = () => layers.length > 1;
	// opened with the pointer or by a direct load, the first button (close) gets the focus without
	// the focus ring; only a keyboard user sees where the focus is
	let keyboard = false;
	document.addEventListener('keydown', () => (keyboard = true), true);
	document.addEventListener('pointerdown', () => (keyboard = false), true);

	const describe = (dialog: HTMLDialogElement) => {
		document.title = dialog.dataset.title ?? homeTitle;
		langLink?.setAttribute('href', dialog.dataset.alternate ?? langHome);
	};

	/** shows a dialog; with `over` it lies over that dialog, all other layers close */
	const show = (dialog: HTMLDialogElement, over?: HTMLDialogElement) => {
		const keep = over && over !== dialog ? [over] : [];
		for (const layer of layers) if (layer !== dialog && !keep.includes(layer)) layer.close();
		for (const layer of keep) if (!layer.open) layer.showModal();
		layers = [...keep, dialog];
		describe(dialog);
		if (dialog.open && dialog.matches(':modal')) return;
		if (dialog.open) dialog.close();
		dialog.showModal();
		const focused = dialog.querySelector<HTMLElement>(':focus');
		if (focused && !keyboard) {
			// focusing the focused element again changes nothing: blur first
			focused.blur();
			focused.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
		}
		dialog.scrollTop = 0;
	};

	/** back to the chat below: the project over it closes */
	const uncover = () => {
		const below = layers[0];
		for (const layer of layers.slice(1)) layer.close();
		layers = [below];
		describe(below);
		chatOpener?.focus({ preventScroll: true });
		chatOpener = null;
	};

	const hide = () => {
		const dialog = layers[0];
		if (!dialog) return;
		for (const layer of layers.reverse()) layer.close();
		layers = [];
		document.title = homeTitle;
		langLink?.setAttribute('href', langHome);
		// focus the link that opened it, after a direct load the card of the project
		const card = document.querySelector<HTMLElement>(`main a[data-project="${dialog.dataset.slug}"]`);
		const target = opener ?? card;
		if (!opener) target?.scrollIntoView({ block: 'center' });
		target?.focus({ preventScroll: true });
		opener = null;
	};

	/**
	 * open from a click: a new history entry from the page and from the chat (the project lies
	 * over it), a replaced one between projects
	 */
	const openProject = (slug: string, link: HTMLElement) => {
		const dialog = bySlug.get(slug);
		if (!dialog) return false;
		const fromChat = Boolean(chat && dialog !== chat && link.closest('dialog') === chat);
		const fromPage = !current();
		const state = {
			project: slug,
			fromPage: fromPage || Boolean(history.state?.fromPage),
			...(fromChat || (stacked() && dialog !== chat) ? { over: 'chat' } : {}),
		};
		if (fromPage || fromChat) history.pushState(state, '', dialog.dataset.href);
		else history.replaceState(state, '', dialog.dataset.href);
		if (fromChat) chatOpener = link;
		if (!link.closest('dialog')) opener = link;
		show(dialog, state.over ? chat : undefined);
		return true;
	};

	const closeProject = () => {
		if (!current()) return;
		// over the chat: going back restores the chat entry and uncovers it via popstate
		if (stacked() || history.state?.fromPage) history.back();
		else {
			history.replaceState(null, '', home);
			hide();
		}
	};

	document.addEventListener('click', (event) => {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const target = event.target as Element;
		const link = target.closest<HTMLAnchorElement>('a[data-project]');
		if (link && openProject(link.dataset.project ?? '', link)) {
			event.preventDefault();
			return;
		}
		if (target.closest('[data-close]')) {
			event.preventDefault();
			closeProject();
		}
	});

	for (const dialog of dialogs) {
		// Escape
		dialog.addEventListener('cancel', (event) => {
			event.preventDefault();
			closeProject();
		});
		// a click on the dialog itself is a click beside the sheet
		dialog.addEventListener('click', (event) => {
			if (event.target === dialog) closeProject();
		});
	}

	window.addEventListener('popstate', () => {
		const dialog = byPath.get(location.pathname);
		if (dialog && dialog === layers[0] && stacked()) uncover();
		else if (dialog) show(dialog, history.state?.over === 'chat' ? chat : undefined);
		else if (current()) hide();
	});

	// loaded on a project route: the dialog is rendered open, make it modal
	const initial = dialogs.find((dialog) => dialog.open);
	if (initial) {
		initial.setAttribute('data-instant', '');
		initial.close();
		show(initial);
		requestAnimationFrame(() => requestAnimationFrame(() => initial.removeAttribute('data-instant')));
	}
}
