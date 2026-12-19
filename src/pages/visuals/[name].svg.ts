/**
 * Builds every visual in src/visuals/<name>.json into /visuals/<name>.svg.
 * Reference it in a project as cover.src: visuals/<name>.svg
 *   mode "crop" (default): a clean UI panel cut off by the frame (lib/crop.ts)
 *   mode "extrude": gradient background with an extruded 3D object (lib/render.ts)
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderCrop, type CropSpec } from '../../visuals/lib/crop';
import { renderVisual, type VisualSpec } from '../../visuals/lib/render';

/** in the JSON files `mode` may be left out, it defaults to "crop" */
type Spec = CropSpec | (VisualSpec & { mode: 'extrude' });
type SpecFile = Omit<CropSpec, 'mode'> & { mode?: Spec['mode'] } | (VisualSpec & { mode: 'extrude' });

const specs = import.meta.glob<SpecFile>('/src/visuals/*.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('/src/visuals/*.svg', { eager: true, query: '?raw', import: 'default' });

const nameOf = (path: string) => path.split('/').pop()!.replace(/\.json$/, '');

export const getStaticPaths: GetStaticPaths = () =>
	Object.entries(specs).map(([path, spec]) => ({ params: { name: nameOf(path) }, props: { spec } }));

export const GET: APIRoute = ({ params, props }) => {
	const raw = props.spec as SpecFile;
	const spec = { ...raw, mode: raw.mode ?? "crop" } as Spec;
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
