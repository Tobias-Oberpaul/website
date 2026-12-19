/**
 * Builds every visual in src/visuals/<name>.json into /visuals/<name>.svg.
 * Reference it in a project as cover.src: visuals/<name>.svg
 *   mode "crop" (default): a clean UI panel cut off by the frame (lib/crop.ts)
 *   mode "extrude": gradient background with an extruded 3D object (lib/render.ts)
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderCrop, type CropSpec } from '../../visuals/lib/crop';
import { renderVisual, type VisualSpec } from '../../visuals/lib/render';

type Spec = CropSpec | (VisualSpec & { mode: 'extrude' });

const specs = import.meta.glob<Spec>('/src/visuals/*.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('/src/visuals/*.svg', { eager: true, query: '?raw', import: 'default' });

const nameOf = (path: string) => path.split('/').pop()!.replace(/\.json$/, '');

export const getStaticPaths: GetStaticPaths = () =>
	Object.entries(specs).map(([path, spec]) => ({ params: { name: nameOf(path) }, props: { spec } }));

export const GET: APIRoute = ({ params, props }) => {
	const spec = { mode: 'crop', ...(props.spec as Spec) } as Spec;
	const name = params.name!;
	const file = `src/visuals/${name}.json`;
	const source = spec.source ? sources[`/src/visuals/${spec.source}`] : undefined;
	if (spec.source && source === undefined) throw new Error(`${file}: source "${spec.source}" not found in src/visuals/`);

	let svg: string;
	if (spec.mode === 'crop') {
		if (!source) throw new Error(`${file}: mode "crop" needs a source`);
		svg = renderCrop(spec, source, `src/visuals/${spec.source}`);
	} else {
		svg = renderVisual(spec, source, name, name);
	}
	return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
