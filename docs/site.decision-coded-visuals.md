# Coded visuals for the projects

Status: exploring

Question: how do project visuals get made without PNG or JPEG, as gradient backgrounds and simple 3D objects, and can a small tool come out of Forma Studio (`Tobias-Oberpaul/3d-editor`)?
Scope: the cover visuals on the tiles and in the project overlay.
Current state: a working prototype in this repository. Every visual is a small JSON spec plus an optional flat SVG. The build turns them into static SVG files under `/visuals/<name>.svg`.

## What exists now

- `src/visuals/<name>.json`: background colors and seed, camera angle, extrusion, gap, size.
- `src/visuals/<name>.svg`: optional flat source, for example a Figma export. Supported shapes: rect (rounded), circle, ellipse, polygon, `translate()`. Anything else stops the build with a message.
- `src/visuals/lib/render.ts`: gradient background from soft radial spots, deterministic per seed; layers extruded and projected with an orthographic camera, walls shaded by direction, top faces in the source color, overlap stacking by the same bounding-box rule as Forma Studio (`depth.js`), a light contact shadow.
- `src/pages/visuals/[name].svg.ts`: writes one SVG per spec at build time. A project uses it as `cover.src: visuals/<name>.svg`.

Observation (build of 19 Dec 2026): four visuals, 2 to 55 KB each, about 11 KB gzipped for the largest. No filters, no scripts, no runtime cost, sharp at every size. Target size and attaching checks pass.

## Alternatives

| Approach | For | Against |
| --- | --- | --- |
| Build-time SVG (chosen for the prototype) | Static, tiny, sharp, no JavaScript, fits the one-pager and GitHub Pages | Flat shading only: no glass, chrome or reflections; painter's order is approximate for complex overlaps |
| Three.js in the page (as Forma Studio) | Real materials, light, could rotate | About 150 KB gzipped of JavaScript, a WebGL context per tile, battery and load time on a page that should feel light |
| Exported PNG or WebP from Forma Studio | Full material quality | Excluded: no raster images wanted |

## Relation to Forma Studio

Observation (source of `3d-editor`, main branch): Forma Studio parses SVG with three.js `SVGLoader`, extrudes with `ExtrudeGeometry` and bevels, renders with PBR materials, a studio environment and an HDR, and exports PNG, GLB and a model-viewer page. It also has a file workspace, layer selection, camera panel, animation and texture handling.

The prototype takes over only the ideas, not the code: SVG layers as input, depth levels from overlap, extrusion, camera by azimuth and elevation. It needs no three.js, because the output is SVG.

## Mini tool, proposed scope

Hypothesis: a small tool is worth releasing if it does one thing: a flat SVG in, a coded visual out.

- Input: drop an SVG, or no SVG for a background only.
- Controls: background colors and seed, camera (azimuth, elevation), extrusion, gap. Nothing else.
- Output: the JSON spec (for this site) and the finished SVG file.
- The same `render.ts` runs in the tool and in the site build, so the preview is exactly what the site shows.

## Open questions

- Unknown: whether paths (Figma exports rounded shapes and icons as `<path>`) are needed from the start. They need curve flattening; polygons with holes need more work.
- Unknown: whether the tool should be a separate public repository with its own page, or a page of this site.
- Unknown: whether a subtle motion (slow drift of the background, a small camera sway) is wanted. It would need CSS or a little script and costs some of the calm.
