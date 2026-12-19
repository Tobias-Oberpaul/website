# oberpaul.com

Personal portfolio of Tobias Oberpaul. Static site built with [Astro](https://astro.build), styled with the Foundation design tokens, hosted on GitHub Pages.

Status: structure and functionality are done, all texts are placeholders (lorem ipsum). While `draft` is `true` in `src/config/site.ts`, every page has `noindex`.

## Work on it

```bash
npm install
npm run dev        # http://localhost:4321/website/
npm run check      # types and content schema
npm run build      # static site in dist/
npm run preview    # serves dist/
npm run check:product   # Foundation checks (target size, attaching) on every built page, local only
```

`check:product` needs the Foundation in `Design-System/Foundation` with Playwright (`npm install && npm run setup:browser` there).

## Where things are

| What | Where |
| --- | --- |
| Name, email, links, CV file, draft flag | `src/config/site.ts` |
| Interface texts (labels, buttons), EN and DE | `src/i18n/ui.ts` |
| One-pager: sections and their order | `src/components/OnePage.astro` |
| Texts of the one-pager: intro, about, experience | `src/data/profile.ts` |
| Project overlay: layout / behavior | `src/components/ProjectDialog.astro` / `src/scripts/project-overlay.ts` |
| Projects, one MDX file per language | `src/content/projects/<en\|de>/<slug>.mdx` |
| Project visuals (coded, no raster images) | `src/visuals/<name>.json` and an optional flat `<name>.svg`, built to `/visuals/<name>.svg` |
| Imprint, privacy policy | `src/pages/[lang]/imprint.astro`, `privacy.astro` |
| Design tokens (copy) | `src/styles/foundation.css`, update with `npm run sync:foundation` |

## Structure

A one-pager per language (`/en/`, `/de/`): intro, work, about, and a footer with contact and legal links. Imprint and privacy policy are separate pages.

The site has as few elements as possible. Why each one exists, what was removed and what is open: [docs/site.decision-minimal-elements.md](docs/site.decision-minimal-elements.md) `proposed`. A new element needs a reason there.

Projects open as an overlay (modal dialog) on the one-pager. Every project has its own URL, `/<lang>/work/<slug>/`: opening a project changes the URL without a page load, Back closes it, and the URL can be shared. Loaded directly, the route renders the one-pager with the project open. Escape, the close button and a click beside the panel close it, focus returns to the card. Without JavaScript the links still work and load the project route.

## Visuals

Project visuals are generated at build time as plain SVG, no raster images. Use one in a project as `cover.src: visuals/<name>.svg`.

**Crop (current):** a clean UI panel that starts inside the frame and runs past its right and bottom edge, with a window bar. The content is a flat SVG (`viewBox` 1400 × 760) that colors only with the palette variables, so light and dark mode follow the system:

`var(--surface)` `var(--raised)` `var(--line)` `var(--skeleton)` `var(--muted)` `var(--text)` `var(--accent)` `var(--accent-soft)`

```json
{
	"mode": "crop",
	"source": "hack4rail.svg",
	"accent": { "light": "#2f9e6e", "dark": "#63d6a4" },
	"offset": [0.14, 0.2],
	"bar": true
}
```

**Extrude (kept for later):** a gradient background with the shapes of a flat SVG extruded into 3D. Fields: `source`, `background.colors`, `background.seed`, `camera.azimuth`, `camera.elevation`, `depth`, `gap`, `size`; the source may contain rect, circle, ellipse and polygon with hex fills. Set `"mode": "extrude"`. Status and direction: [docs/site.decision-coded-visuals.md](docs/site.decision-coded-visuals.md) `exploring`.

## Languages

Every page exists at `/en/…` and `/de/…` under the same path. The root page forwards to the language the visitor chose before, otherwise to the browser language, otherwise to English. The language switch keeps the current page, including an open project.

## Projects

Frontmatter fields are defined in `src/content.config.ts`. `type` is `professional`, `collaborative` or `independent` and is shown on every tile and in the overlay. `order` sorts, `draft: true` hides a project in production. Links belong in the text.

The body is free MDX, so every project can tell its story in its own structure. Use `###` for headings (the project title is the `h2`). Two components are available without import:

```mdx
<Figure src="visuals/hack4rail-flow.svg" alt="User flow of the prototype" caption="…" ratio="16/9" wide />

<Gallery>
  <Figure src="…" alt="…" ratio="9/16" />
  <Figure src="…" alt="…" ratio="9/16" />
</Gallery>
```

Without `src`, `Figure` shows a placeholder in the given ratio.

## Design tokens

The site binds only to public Foundation tokens and sets modes as attributes: `data-material="filled-1"` and `data-shape="rounded"` on `<html>`, `filled-2` on the buttons, `filled-3` on image placeholders, `data-size` on the container of a button. Dark mode follows the system setting. The design system itself is not part of this repository (see `.gitignore`), the site keeps a copy of `dist/foundation.css`.

## Custom domain

The site runs at https://tobias-oberpaul.github.io/website/ until oberpaul.com points to GitHub Pages. oberpaul.com currently points to Figma Sites; switching DNS takes the old site offline.

Order matters: GitHub recommends adding the domain on GitHub before changing DNS, otherwise someone else could claim it for their Pages site.

1. Verify the domain for the GitHub account: profile Settings → Pages → Verified domains → `oberpaul.com`. GitHub shows a `TXT` record to add at the domain provider.
2. In `astro.config.mjs` set `SITE = 'https://oberpaul.com'` and `BASE = '/'`, push.
3. Repository Settings → Pages → Custom domain: `oberpaul.com`. With a GitHub Actions deployment this setting replaces a `CNAME` file, none is needed.
4. At the domain provider remove the current records for `oberpaul.com` and `www` (they point to Figma Sites) and set:
   - `@`, type `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `@`, type `AAAA`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www`, type `CNAME`: `tobias-oberpaul.github.io`
5. Once the certificate is issued (up to 24 hours), enable "Enforce HTTPS" in the Pages settings. `www.oberpaul.com` then redirects to `oberpaul.com`.
6. Before the launch: set `draft: false` in `src/config/site.ts`, fill in imprint and privacy policy.

Check the DNS: `dig oberpaul.com +noall +answer -t A` and `dig www.oberpaul.com +noall +answer`.

Source: [GitHub Docs, managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
