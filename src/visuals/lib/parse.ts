/**
 * Reads a flat SVG (for example a Figma export) into layers: one closed outline per shape.
 * Supported: rect (with rx/ry), circle, ellipse, polygon, and translate() on elements and groups.
 * Anything else fails the build with a clear message, so a visual never renders half.
 */
import { ELEMENT_NODE, parse, type Node } from 'ultrahtml';

export type Point = [number, number];
export interface Layer {
	/** closed outline, counter-clockwise in SVG coordinates (y down), no repeated end point */
	outline: Point[];
	color: string;
	opacity: number;
	name: string;
}
export interface Source {
	width: number;
	height: number;
	layers: Layer[];
}

/** segments per quarter circle: smooth at the sizes of a card, few enough for small files */
const QUARTER = 10;

const num = (value: string | undefined, fallback = 0) => {
	const parsed = Number.parseFloat(value ?? '');
	return Number.isFinite(parsed) ? parsed : fallback;
};

const arc = (cx: number, cy: number, rx: number, ry: number, from: number, steps: number): Point[] =>
	Array.from({ length: steps + 1 }, (_, i) => {
		const angle = from + (i / steps) * (Math.PI / 2);
		return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
	});

const rect = (x: number, y: number, w: number, h: number, rx: number, ry: number): Point[] => {
	rx = Math.min(rx, w / 2);
	ry = Math.min(ry, h / 2);
	if (rx <= 0 || ry <= 0) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
	// clockwise on screen from the top-right corner: right, bottom, left, top
	return [
		...arc(x + w - rx, y + ry, rx, ry, -Math.PI / 2, QUARTER),
		...arc(x + w - rx, y + h - ry, rx, ry, 0, QUARTER),
		...arc(x + rx, y + h - ry, rx, ry, Math.PI / 2, QUARTER),
		...arc(x + rx, y + ry, rx, ry, Math.PI, QUARTER),
	];
};

/** circles need more segments than corners: their outline is long and fully visible */
const ellipse = (cx: number, cy: number, rx: number, ry: number): Point[] =>
	Array.from({ length: QUARTER * 8 }, (_, i) => {
		const angle = (i / (QUARTER * 8)) * Math.PI * 2;
		return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
	});

/** remove duplicate neighbors and make the winding the same for every shape */
const normalize = (points: Point[]): Point[] => {
	const clean = points.filter((p, i) => {
		const q = points[(i + 1) % points.length];
		return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6;
	});
	return signedArea(clean) < 0 ? clean.reverse() : clean;
};

export const signedArea = (points: Point[]) =>
	points.reduce((sum, [x1, y1], i) => {
		const [x2, y2] = points[(i + 1) % points.length];
		return sum + x1 * y2 - x2 * y1;
	}, 0) / 2;

const translateOf = (value: string | undefined, where: string): Point => {
	if (!value) return [0, 0];
	const match = /^\s*translate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\s*\)\s*$/.exec(value);
	if (!match) throw new Error(`${where}: only transform="translate(x, y)" is supported, found "${value}"`);
	return [num(match[1]), num(match[2])];
};

export function parseSource(svg: string, file: string): Source {
	const root = parse(svg).children.find((node: Node) => node.type === ELEMENT_NODE && node.name === 'svg');
	if (!root) throw new Error(`${file}: no <svg> element`);
	const viewBox = (root.attributes.viewBox ?? '').split(/[\s,]+/).map(Number);
	const width = viewBox.length === 4 ? viewBox[2] : num(root.attributes.width);
	const height = viewBox.length === 4 ? viewBox[3] : num(root.attributes.height);
	if (!width || !height) throw new Error(`${file}: the <svg> needs a viewBox or width and height`);

	const layers: Layer[] = [];
	const visit = (node: Node, offset: Point, inherited: { fill?: string; opacity: number }) => {
		if (node.type !== ELEMENT_NODE) return;
		const a = node.attributes;
		const where = `${file} <${node.name}${a.id ? ` id="${a.id}"` : ''}>`;
		const [tx, ty] = translateOf(a.transform, where);
		const at: Point = [offset[0] + tx, offset[1] + ty];
		const fill = a.fill ?? inherited.fill;
		const opacity = inherited.opacity * num(a.opacity, 1) * num(a['fill-opacity'], 1);

		if (node.name === 'svg' || node.name === 'g') {
			for (const child of node.children) visit(child, at, { fill, opacity });
			return;
		}
		if (['title', 'desc', 'defs', 'metadata'].includes(node.name)) return;

		let outline: Point[];
		switch (node.name) {
			case 'rect': {
				const rx = num(a.rx, num(a.ry));
				outline = rect(num(a.x), num(a.y), num(a.width), num(a.height), rx, num(a.ry, rx));
				break;
			}
			case 'circle':
				outline = ellipse(num(a.cx), num(a.cy), num(a.r), num(a.r));
				break;
			case 'ellipse':
				outline = ellipse(num(a.cx), num(a.cy), num(a.rx), num(a.ry));
				break;
			case 'polygon': {
				const values = (a.points ?? '').trim().split(/[\s,]+/).map(Number);
				outline = [];
				for (let i = 0; i + 1 < values.length; i += 2) outline.push([values[i], values[i + 1]]);
				break;
			}
			default:
				throw new Error(`${where}: not supported yet. Use rect, circle, ellipse or polygon`);
		}
		if (!fill || fill === 'none') throw new Error(`${where}: needs a solid fill (hex color)`);
		if (!/^#[\da-f]{3}([\da-f]{3})?$/i.test(fill)) throw new Error(`${where}: fill must be a hex color, found "${fill}"`);
		const points = normalize(outline.map(([x, y]) => [x + at[0], y + at[1]] as Point));
		if (points.length < 3) return;
		layers.push({ outline: points, color: fill, opacity, name: a.id ?? node.name });
	};
	visit(root, [0, 0], { fill: root.attributes.fill, opacity: 1 });
	if (layers.length === 0) throw new Error(`${file}: no shapes found`);
	return { width, height, layers };
}
