/**
 * Builds every visual in src/visuals/<name>.json into /visuals/<name>.svg.
 * Reference it in a project as cover.src: visuals/<name>.svg
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { renderVisual, type VisualSpec } from '../../visuals/lib/render';

const specs = import.meta.glob<VisualSpec>('/src/visuals/*.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('/src/visuals/*.svg', { eager: true, query: '?raw', import: 'default' });

const nameOf = (path: string) => path.split('/').pop()!.replace(/\.json$/, '');

export const getStaticPaths: GetStaticPaths = () =>
	Object.entries(specs).map(([path, spec]) => ({ params: { name: nameOf(path) }, props: { spec } }));

export const GET: APIRoute = ({ params, props }) => {
	const spec = props.spec as VisualSpec;
	const name = params.name!;
	let source: string | undefined;
	if (spec.source) {
		source = sources[`/src/visuals/${spec.source}`];
		if (source === undefined) throw new Error(`src/visuals/${name}.json: source "${spec.source}" not found in src/visuals/`);
	}
	return new Response(renderVisual(spec, source, name, name), {
		headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
	});
};
