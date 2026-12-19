/**
 * Turns a visual spec into one static SVG: a soft gradient background and, optionally, the
 * layers of a flat SVG extruded into 3D and drawn from a camera angle.
 *
 * The 3D is computed here, at build time, with an orthographic camera: every top face is a
 * projected polygon, every side wall a shaded quad. The result is plain SVG without filters
 * or scripts, so it is small, sharp at every size and costs nothing at runtime.
 */
import { parseSource, type Layer, type Point } from './parse';

export interface VisualSpec {
	/** flat SVG next to the spec, for example "hack4rail.svg". Without it: background only */
	source?: string;
	background?: {
		/** first color is the base, the others become soft light spots */
		colors?: string[];
		/** same seed, same picture */
		seed?: number;
	};
	camera?: {
		/** degrees around the vertical axis, 0 = straight on, negative = from the left */
		azimuth?: number;
		/** degrees above the object, 0 = level */
		elevation?: number;
	};
	/** extrusion of every layer, in source units */
	depth?: number;
	/** space between overlapping layers, in source units */
	gap?: number;
	/** share of the frame the object may fill */
	size?: number;
}

const WIDTH = 1600;
const HEIGHT = 1000;
/** light from the upper left, slightly in front, in view space */
const LIGHT = normalize3([-0.45, 0.65, 0.6]);
/** walls: share of light that does not depend on the direction */
const AMBIENT = 0.66;

type Vec3 = [number, number, number];

function normalize3([x, y, z]: Vec3): Vec3 {
	const length = Math.hypot(x, y, z) || 1;
	return [x / length, y / length, z / length];
}

/** small deterministic random numbers (mulberry32) */
const random = (seed: number) => () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const rgb = (hex: string): Vec3 => {
	const full = hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex;
	return [1, 3, 5].map((i) => Number.parseInt(full.slice(i, i + 2), 16)) as Vec3;
};

/** light factor < 1 darkens, > 1 mixes towards white */
const shade = (hex: string, factor: number) => {
	const channels = rgb(hex).map((c) => (factor <= 1 ? c * factor : c + (255 - c) * (factor - 1)));
	return `#${channels.map((c) => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, '0')).join('')}`;
};

const round = (value: number) => Math.round(value * 10) / 10;
const pointsAttr = (points: Point[]) => points.map(([x, y]) => `${round(x)},${round(y)}`).join(' ');

/** same rule as the editor: a shape that overlaps an earlier one sits one level above it */
const levels = (layers: Layer[]) => {
	const boxes = layers.map(({ outline }) => {
		const xs = outline.map((p) => p[0]);
		const ys = outline.map((p) => p[1]);
		return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
	});
	const result: number[] = [];
	boxes.forEach((b, i) => {
		let level = 0;
		for (let j = 0; j < i; j++) {
			const a = boxes[j];
			if (b.minX < a.maxX && b.maxX > a.minX && b.minY < a.maxY && b.maxY > a.minY) level = Math.max(level, result[j] + 1);
		}
		result.push(level);
	});
	return result;
};

function background(spec: VisualSpec['background'] = {}, id: string) {
	const [base = '#eef0f6', ...spots] = spec.colors ?? ['#eef0f6', '#c9d3ff', '#d9f2ea', '#ffffff'];
	const next = random(spec.seed ?? 1);
	const defs: string[] = [];
	const shapes: string[] = [`<rect width="${WIDTH}" height="${HEIGHT}" fill="${base}"/>`];
	// two passes over the colors: large calm spots, then smaller ones on top
	[...spots, ...spots].forEach((color, i) => {
		const large = i < spots.length;
		const r = (large ? 0.55 + next() * 0.35 : 0.25 + next() * 0.25) * WIDTH;
		const cx = next() * WIDTH;
		const cy = next() * HEIGHT;
		defs.push(
			`<radialGradient id="${id}-s${i}"><stop offset="0" stop-color="${color}" stop-opacity="${large ? 0.9 : 0.7}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
		);
		shapes.push(`<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r)}" fill="url(#${id}-s${i})"/>`);
	});
	return { defs, shapes };
}

function object(spec: VisualSpec, svg: string, file: string) {
	const { width, height, layers } = parseSource(svg, file);
	const depth = spec.depth ?? Math.max(width, height) * 0.025;
	const gap = spec.gap ?? depth * 1.4;
	const az = ((spec.camera?.azimuth ?? -24) * Math.PI) / 180;
	const el = ((spec.camera?.elevation ?? 18) * Math.PI) / 180;

	/** world: x right, y up, z towards the camera in the straight-on view; result: view space */
	const view = ([x, y, z]: Vec3): Vec3 => {
		const x1 = x * Math.cos(-az) + z * Math.sin(-az);
		const z1 = -x * Math.sin(-az) + z * Math.cos(-az);
		const y2 = y * Math.cos(el) - z1 * Math.sin(el);
		const z2 = y * Math.sin(el) + z1 * Math.cos(el);
		return [x1, y2, z2];
	};
	/** source point at height z -> world, centered */
	const world = ([x, y]: Point, z: number): Vec3 => [x - width / 2, height / 2 - y, z];
	/** walls are shaded by their direction; top faces keep the color of the source */
	const lit = (normal: Vec3) => {
		const n = view(normal);
		return AMBIENT + (1 - AMBIENT) * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
	};

	const level = levels(layers);
	const faces: { depth: number; layer: number; points: Vec3[]; fill: string; opacity: number; top: boolean }[] = [];
	layers.forEach((layer, index) => {
		const z0 = level[index] * gap;
		const z1 = z0 + depth;
		const { outline } = layer;
		outline.forEach((p, i) => {
			const q = outline[(i + 1) % outline.length];
			// outward normal of a clockwise outline in source coordinates (y down), as world vector
			const normal = normalize3([q[1] - p[1], q[0] - p[0], 0]);
			const facing = view(normal)[2];
			if (facing <= 1e-4) return;
			const quad = [world(p, z0), world(q, z0), world(q, z1), world(p, z1)].map(view);
			faces.push({
				depth: quad.reduce((sum, v) => sum + v[2], 0) / 4,
				layer: index,
				points: quad,
				fill: shade(layer.color, lit(normal)),
				opacity: layer.opacity,
				top: false,
			});
		});
		faces.push({
			depth: Number.POSITIVE_INFINITY,
			layer: index,
			points: outline.map((p) => view(world(p, z1))),
			fill: layer.color,
			opacity: layer.opacity,
			top: true,
		});
	});

	// fit the projected object into the frame
	const all = faces.flatMap((face) => face.points);
	const minX = Math.min(...all.map((v) => v[0]));
	const maxX = Math.max(...all.map((v) => v[0]));
	const minY = Math.min(...all.map((v) => -v[1]));
	const maxY = Math.max(...all.map((v) => -v[1]));
	const size = spec.size ?? 0.62;
	const scale = Math.min((WIDTH * size) / (maxX - minX), (HEIGHT * size) / (maxY - minY));
	const screen = (v: Vec3): Point => [
		WIDTH / 2 + (v[0] - (minX + maxX) / 2) * scale,
		HEIGHT / 2 + (-v[1] - (minY + maxY) / 2) * scale,
	];

	// painter's order: lower levels first, inside a layer the walls back to front, the top last
	const order = layers.map((_, i) => i).sort((a, b) => level[a] - level[b] || a - b);
	const shapes: string[] = [];

	// soft contact shadow: the silhouette of the lowest layers, moved down, very light
	const ground = layers
		.map((layer, i) => ({ layer, i }))
		.filter(({ i }) => level[i] === 0)
		.map(({ layer }) => layer.outline.map((p) => screen(view(world(p, 0)))));
	for (const [offset, opacity] of [[0.06, 0.05], [0.035, 0.06], [0.015, 0.07]] as const) {
		for (const silhouette of ground) {
			shapes.push(
				`<polygon points="${pointsAttr(silhouette.map(([x, y]) => [x, y + offset * HEIGHT] as Point))}" fill="#0b1020" fill-opacity="${opacity}"/>`
			);
		}
	}

	for (const index of order) {
		const own = faces.filter((face) => face.layer === index).sort((a, b) => a.depth - b.depth);
		const group = own
			.map((face) => {
				const points = pointsAttr(face.points.map(screen));
				// walls get a hairline in their own color, so neighboring quads show no seam
				return face.top
					? `<polygon points="${points}" fill="${face.fill}"/>`
					: `<polygon points="${points}" fill="${face.fill}" stroke="${face.fill}" stroke-width="0.6" stroke-linejoin="round"/>`;
			})
			.join('');
		const opacity = layers[index].opacity;
		shapes.push(opacity < 1 ? `<g opacity="${opacity}">${group}</g>` : `<g>${group}</g>`);
	}
	return shapes;
}

export function renderVisual(spec: VisualSpec, source: string | undefined, name: string, title: string) {
	const bg = background(spec.background, name);
	const shapes = [...bg.shapes, ...(source ? object(spec, source, `src/visuals/${spec.source}`) : [])];
	const escaped = title.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="xMidYMid slice" role="img"><title>${escaped}</title><defs>${bg.defs.join('')}</defs>${shapes.join('')}</svg>\n`;
}
