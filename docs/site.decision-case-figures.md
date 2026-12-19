# Figures in the case studies: coded UI, no raster images

Status: accepted (19 Dec 2026)

Question: how are the figures inside a project story made?
Scope: `<Figure>` in `src/content/projects/**`. The preview at the top of the overlay is covered by [site.decision-live-ui-previews.md](site.decision-live-ui-previews.md).

## Decision

- Direction from Tobias (19 Dec 2026): no material from the old site oberpaul.com. Everything is made new, either coded or as a fresh screenshot of a live product. Coded visuals are preferred over JPGs.
- A figure is real UI built with the Foundation tokens: `<Figure alt caption><ContextChoice lang="de" /></Figure>`. The components are in `src/visuals/` and are registered in `ProjectDialog.astro`. Text stays selectable, sharp in every size, and follows light, dark and blue mode.
- Coded figures show the principle, rebuilt with this site's Foundation, not a copy of the product UI. Captions say so where it could be mistaken for the product ("nachgebaut", "Beispieldaten"). The real product is linked in the text.
- Every figure gets its own motif from the section it belongs to. Motifs of the old article (one table in three densities, the palette grid, the Themebuilder screen) are not rebuilt either (Tobias, 19 Dec 2026).
- A screenshot of a live product stays possible as `<Figure src>` when the real UI matters and cannot be rebuilt honestly.

## Current figures

| Project | Figure | Component |
| --- | --- | --- |
| DB UX Design System | Relations: pick surface and size, everything inside follows; shows the one line of code | `ContextChoice` |
| DB UX Design System | Themebuilder: color and shape decided, states and dark mode follow | `ThemeStates` |
| DB UX Design System | Domain example: what the base provides and what an extension adds | `DomainExtension` |
| Travel Assistant | Sentence with tags, follow-up question, connections | `Trip view="sentence|question|connections"`, after the local app |
| AI Companion | The four display states | `AiCompanion still="…"` (the overlay demo without controls) |

## Alternatives

| Approach | For | Against |
| --- | --- | --- |
| Coded UI (chosen) | No image files, sharp, adapts to the modes, shows the system thinking itself | Only a rebuild of the product; effort per figure |
| Fresh screenshots of the live sites | Exactly the product | Raster, fixed to one mode, goes stale with every release |
| Images from oberpaul.com | Already there | Excluded by Tobias; partly outdated (old Themebuilder) |

## Open questions

- Unknown: whether a real screenshot of the current Themebuilder (design-system.deutschebahn.com/themebuilder/) should be added next to the rebuild.
- Unknown: whether the AI Companion needs a photo of the device; a CSS sketch cannot show the enclosure.
