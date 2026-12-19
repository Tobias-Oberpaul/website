/**
 * Opens projects as modal dialogs on the one-pager and keeps the URL in sync:
 * /<lang>/ is the page, /<lang>/work/<slug>/ the page with that project open.
 * Back and forward work, Escape and a click beside the sheet close it, focus returns to the
 * link that opened it. Without JavaScript the links load the project route instead.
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
	let opener: HTMLElement | null = null;

	const current = () => dialogs.find((dialog) => dialog.open);
	// opened with the pointer or by a direct load, the first button (close) gets the focus without
	// the focus ring; only a keyboard user sees where the focus is
	let keyboard = false;
	document.addEventListener('keydown', () => (keyboard = true), true);
	document.addEventListener('pointerdown', () => (keyboard = false), true);

	const show = (dialog: HTMLDialogElement) => {
		const open = current();
		if (open === dialog && dialog.matches(':modal')) return;
		open?.close();
		dialog.showModal();
		const focused = dialog.querySelector<HTMLElement>(':focus');
		if (focused && !keyboard) {
			// focusing the focused element again changes nothing: blur first
			focused.blur();
			focused.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
		}
		dialog.scrollTop = 0;
		document.title = dialog.dataset.title ?? homeTitle;
		langLink?.setAttribute('href', dialog.dataset.alternate ?? langHome);
	};

	const hide = () => {
		const dialog = current();
		if (!dialog) return;
		dialog.close();
		document.title = homeTitle;
		langLink?.setAttribute('href', langHome);
		// focus the link that opened it, after a direct load the card of the project
		const card = document.querySelector<HTMLElement>(`main a[data-project="${dialog.dataset.slug}"]`);
		const target = opener ?? card;
		if (!opener) target?.scrollIntoView({ block: 'center' });
		target?.focus({ preventScroll: true });
		opener = null;
	};

	/** open from a click: a new history entry from the page, a replaced one between projects */
	const openProject = (slug: string) => {
		const dialog = bySlug.get(slug);
		if (!dialog) return false;
		const fromPage = !current();
		const state = { project: slug, fromPage: fromPage || Boolean(history.state?.fromPage) };
		if (fromPage) history.pushState(state, '', dialog.dataset.href);
		else history.replaceState(state, '', dialog.dataset.href);
		show(dialog);
		return true;
	};

	const closeProject = () => {
		if (!current()) return;
		// opened from the page: going back restores the page entry and closes via popstate
		if (history.state?.fromPage) history.back();
		else {
			history.replaceState(null, '', home);
			hide();
		}
	};

	document.addEventListener('click', (event) => {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const target = event.target as Element;
		const link = target.closest<HTMLAnchorElement>('a[data-project]');
		if (link && openProject(link.dataset.project ?? '')) {
			event.preventDefault();
			if (!link.closest('dialog')) opener = link;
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
		if (dialog) show(dialog);
		else if (current()) hide();
	});

	// loaded on a project route: the dialog is rendered open, make it modal
	const initial = current();
	if (initial) {
		initial.setAttribute('data-instant', '');
		initial.close();
		show(initial);
		requestAnimationFrame(() => requestAnimationFrame(() => initial.removeAttribute('data-instant')));
	}
}
