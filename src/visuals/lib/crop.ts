/**
 * "crop" visuals: a clean UI panel that starts inside the frame and runs past its right and
 * bottom edge, on a quiet background. The panel draws a window bar; the content is a flat SVG
 * that uses the palette variables below, so light and dark mode follow the system setting.
 *
 * Palette for sources: var(--surface) var(--raised) var(--line) var(--skeleton) var(--muted)
 * var(--text) var(--accent) var(--accent-soft)
 */
import { ELEMENT_NODE, parse, renderSync, type Node } from 'ultrahtml';

export interface CropSpec {
	mode: 'crop';
	/** flat SVG next to the spec with the panel content, drawn below the window bar */
	source: string;
	/** accent color in light and dark mode */
	accent?: { light: string; dark: string };
	/** start of the panel as share of the frame width and height */
	offset?: [number, number];
	/** window bar with three dots */
	bar?: boolean;
}

const WIDTH = 1600;
const HEIGHT = 1000;
const BAR = 72;

/** inner markup and size of the source, without scripts or event handlers */
function content(svg: string, file: string) {
	const root = parse(svg).children.find((node: Node) => node.type === ELEMENT_NODE && node.name === 'svg');
	if (!root) throw new Error(`${file}: no <svg> element`);
	const strip = (node: Node): Node | null => {
		if (node.type !== ELEMENT_NODE) return node;
		if (node.name === 'script' || node.name === 'foreignObject') return null;
		for (const key of Object.keys(node.attributes)) if (/^on/i.test(key)) delete node.attributes[key];
		node.children = node.children.map(strip).filter(Boolean) as Node[];
		return node;
	};
	strip(root);
	const viewBox = root.attributes.viewBox;
	if (!viewBox) throw new Error(`${file}: the <svg> needs a viewBox`);
	const [, , width, height] = viewBox.split(/[\s,]+/).map(Number);
	return { inner: root.children.map((child: Node) => renderSync(child)).join(''), viewBox, width, height };
}

export function renderCrop(spec: CropSpec, source: string, file: string) {
	const { inner, viewBox, width, height } = content(source, file);
	const [ox, oy] = spec.offset ?? [0.14, 0.2];
	const accent = spec.accent ?? { light: '#3b5bdb', dark: '#8ea5ff' };
	const x = Math.round(WIDTH * ox);
	const y = Math.round(HEIGHT * oy);
	const bar = spec.bar ?? true;
	const top = bar ? BAR : 0;

	const style = `
:root{--frame:#f1f1f3;--surface:#ffffff;--raised:#f6f6f8;--line:#16181c1f;--skeleton:#e7e8ec;--muted:#c9ccd4;--text:#16181c;--accent:${accent.light};--accent-soft:${accent.light}22}
@media (prefers-color-scheme:dark){:root{--frame:#1c1d21;--surface:#111214;--raised:#18191c;--line:#ffffff1f;--skeleton:#26282d;--muted:#3a3d44;--text:#e9eaee;--accent:${accent.dark};--accent-soft:${accent.dark}2e}}`;

	const dots = bar
		? [0, 1, 2].map((i) => `<circle cx="${x + 36 + i * 26}" cy="${y + BAR / 2}" r="7" fill="var(--muted)"/>`).join('') +
			`<rect x="${x}" y="${y + BAR - 1}" width="${WIDTH}" height="2" fill="var(--line)"/>`
		: '';

	// the panel runs past the right and bottom edge of the frame
	const panelWidth = WIDTH - x + 40;
	const panelHeight = HEIGHT - y + 40;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice"><style>${style}</style><rect width="${WIDTH}" height="${HEIGHT}" fill="var(--frame)"/><rect x="${x}" y="${y}" width="${panelWidth}" height="${panelHeight}" rx="20" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/>${dots}<svg x="${x}" y="${y + top}" width="${width}" height="${height}" viewBox="${viewBox}" overflow="hidden">${inner}</svg></svg>\n`;
}
