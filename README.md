# oberpaul.com

Personal portfolio of Tobias Oberpaul. Static site built with [Astro](https://astro.build), styled with the Foundation design tokens, hosted on GitHub Pages.

Status: structure and functionality are done, all texts are placeholders (lorem ipsum). While `draft` is `true` in `src/config/site.ts`, every page has `noindex`.

## Work on it

```bash
npm install
npm run dev        # http://localhost:4321/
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
| Project previews: working UI demos | `src/demos/*.astro`, registered in `src/demos/index.ts` |
| Cover letter in the CV layout (not published, text in `.references/letters/`) | `node scripts/letter-pdf.mjs .references/letters/<name>.md [de\|en]` |
| Imprint, privacy policy | `src/pages/[lang]/imprint.astro`, `privacy.astro` |
| Design tokens (copy) | `src/styles/foundation.css`, update with `npm run sync:foundation` |

## Structure

A one-pager per language (`/en/`, `/de/`): intro, work, about, and a footer with contact and legal links. Imprint and privacy policy are separate pages.

The site has as few elements as possible. Why each one exists, what was removed and what is open: [docs/site.decision-minimal-elements.md](docs/site.decision-minimal-elements.md) `proposed`. A new element needs a reason there.

Projects open as an overlay (modal dialog) on the one-pager. Every project has its own URL, `/<lang>/work/<slug>/`: opening a project changes the URL without a page load, Back closes it, and the URL can be shared. Loaded directly, the route renders the one-pager with the project open. Escape, the close button and a click beside the panel close it, focus returns to the card. Without JavaScript the links still work and load the project route.

## Previews

Every project shows a real, working piece of UI instead of a picture: text can be selected, buttons and fields work. It sits in a frame and is cut off at the right and bottom edge (`src/components/UiPreview.astro`). The tile renders it with Foundation size `sm`, the overlay with `md`; units inside are `em`, so the whole panel follows the size without scaling.

- A demo is an Astro component in `src/demos/`, registered in `src/demos/index.ts`. A project picks it with `demo: <key>`.
- Behavior without own script: a group with `data-demo-set="data-size"` and buttons with `data-value` sets that attribute on the `[data-demo-target]` of the demo; buttons with `data-demo-step="1"` or `"-1"` move `aria-current` through `[data-demo-item]` (`src/demos/demo.ts`).
- Put controls in the top left part of the panel; that part is visible at every width.
- The whole tile opens the project (stretched title link), including the empty areas of the UI panel; only the content inside it (controls, text, rows) stays usable. With a mouse a tooltip shows where a click opens the project.

The current demos are placeholders with sample data. Why previews are live UI: [docs/site.decision-live-ui-previews.md](docs/site.decision-live-ui-previews.md) `accepted`; the SVG visuals before it: [docs/site.decision-coded-visuals.md](docs/site.decision-coded-visuals.md) `superseded`.

## Cloud

"Explore more about me" under About opens a separate layer (`src/components/CloudDialog.astro`, route `/<lang>/explore/`): events, talks and media (the photos of an event stacked, fanned out with the facts on hover or focus), and a sequence of photos of Tobias growing older to scrub through. The layer is full screen: the visitor stands in the middle of a sphere, the cards sit on its inside. Dragging, the wheel or the arrow keys turn it freely in every direction, the cards are spread over the whole sphere and always stay upright (turned to face the visitor without roll); focusing a card with the keyboard turns the sphere to it. Built with CSS 3D transforms (perspective = radius), no WebGL. The DOM order is chronological.

Content: `src/data/cloud.generated.json` and `src/assets/cloud/`, created by `npm run import:cloud` from `.references/events/events.json` and `.references/events/Private-Images/life.json` (private, not in git). The import leaves out photos with other recognizable people (`otherPeopleRecognizable`) unless Tobias released them (`released: true`), press photos (`credit`) and photos with a note, converts HEIC, scales to 2000 px and removes all metadata. Texts in both languages: `src/data/cloud.ts`.

## Color modes

Three modes in the header: light, dark and passenger information. Light and dark are the Foundation schemes and follow the system until a visitor picks one. Passenger information is a minimal allusion to station displays: dark scheme, Foundation color `navy` (origin `#192176`) and material `origin` on `<html>`. The choice is stored in `localStorage` (`mode`) and applied before the first paint. Mapping: `src/scripts/mode.ts`, and the same in the inline script of `src/layouts/BaseLayout.astro`.

`navy` is part of the Foundation (generated with the Theme Builder palette rule, see the Foundation README). After a Foundation build run `npm run sync:foundation`.

## Languages

Every page exists at `/en/…` and `/de/…` under the same path. The root page forwards to the language the visitor chose before, otherwise to the browser language, otherwise to English. The language switch keeps the current page, including an open project.

## Projects

Frontmatter fields are defined in `src/content.config.ts`. `type` is `professional`, `collaborative` or `independent` and is shown in the overlay. `order` sorts, `draft: true` hides a project, also on the dev server (to see drafts: `SHOW_DRAFTS=1 npm run dev`). `tldr` and `highlights` (at most three) are optional. Links belong in the text.

The body is free MDX, so every project can tell its story in its own structure. Use `###` for headings (the project title is the `h2`). Two components are available without import:

```mdx
<Figure src="work/hack4rail/flow.svg" alt="User flow of the prototype" caption="…" ratio="16/9" wide />

<Gallery>
  <Figure src="…" alt="…" ratio="9/16" />
  <Figure src="…" alt="…" ratio="9/16" />
</Gallery>
```

Without `src`, `Figure` shows a placeholder in the given ratio.

Figures in the case studies are screenshots of the live products (design-system.deutschebahn.com, the Travel Assistant and AI Companion sites), not rebuilds and no material from the old oberpaul.com; why: [docs/site.decision-case-figures.md](docs/site.decision-case-figures.md).

The content config must not import Astro components (only `src/demos/keys.ts`): otherwise the dev server fails to load it and shows no projects.

## Metadata, performance, security

- Every page: title, description (own text for projects, layers and legal pages, `meta.*` in `src/i18n/ui.ts`), canonical, hreflang, Open Graph and Twitter tags with a 1200 x 630 preview, theme color (follows the mode), web manifest, and structured data (Person, WebSite, ProfilePage or CreativeWork with breadcrumb), all in `src/layouts/BaseLayout.astro`.
- Preview images: `node scripts/og-images.mjs` renders `public/og/<home|slug>-<lang>.png` with the font of the site. Run it after changing a title, summary or the intro.
- Performance: the laptop starts three.js after the page load, within a screen of the view, in idle time, or earlier on the first pointer or focus (its poster is the same image); the companion frame loads when in view and the browser is idle. Lighthouse (mobile, 20 Dec 2026): 94 home, total blocking time 220 ms.
- Security: a Content Security Policy as meta tag (GitHub Pages sends no headers; `frame-ancestors` is not possible that way), every external link with `rel="noopener noreferrer"`, referrer policy `strict-origin-when-cross-origin`.

## Design tokens

The site binds only to public Foundation tokens and sets modes as attributes: `data-material="filled-1"` and `data-shape="rounded"` on `<html>`, `outlined` (the default material: no fill, decorative border) on the buttons of the one-pager, `filled-2` on the buttons in overlays, `filled-3` on image placeholders, `data-size` on the container of a button. Without a stored choice the site starts in dark mode (Tobias, 20 Dec 2026). The design system itself is not part of this repository (see `.gitignore`), the site keeps a copy of `dist/foundation.css`.

## Custom domain

The custom domain in the repository's Pages settings is `www.oberpaul.com`; `astro.config.mjs` builds for it at the root (`SITE = 'https://www.oberpaul.com'`, `BASE = '/'`). https://tobias-oberpaul.github.io/website/ redirects there. The DNS is at STRATO (nameservers `rzone.de`).

1. Verify the domain for the GitHub account: profile Settings → Pages → Verified domains → `oberpaul.com`. GitHub shows a `TXT` record to add at the domain provider. This keeps others from claiming the domain for their Pages site.
2. Repository Settings → Pages → Custom domain: `www.oberpaul.com`. With a GitHub Actions deployment this setting replaces a `CNAME` file, none is needed.
3. At STRATO (Domains → Domainverwaltung → gear at `oberpaul.com` → DNS) replace the records that point to Figma Sites:
   - A record of `oberpaul.com`: own IP address `185.199.108.153`. STRATO takes one IPv4 address; GitHub lists `185.199.108.153` to `185.199.111.153`, each of them works.
   - AAAA record of `oberpaul.com`, if STRATO shows one: own address `2606:50c0:8000::153`.
   - CNAME of the subdomain `www` (create `www` as a subdomain first if it is missing): `tobias-oberpaul.github.io`.
4. Once the certificate is issued (up to 24 hours), enable "Enforce HTTPS" in the Pages settings. `oberpaul.com` then redirects to `www.oberpaul.com`.
5. Before the launch: set `draft: false` in `src/config/site.ts`, fill in imprint and privacy policy.

Check the DNS: `dig oberpaul.com +noall +answer -t A` and `dig www.oberpaul.com +noall +answer`.

Source: [GitHub Docs, managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
