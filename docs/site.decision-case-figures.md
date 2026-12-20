# Figures in the case studies: screenshots of the live products

Status: accepted (19 Dec 2026), replaces the coded figures of the same day

Question: how are the figures inside a project story made?
Scope: `<Figure>` in `src/content/projects/**`. The preview at the top of the overlay is covered by [site.decision-live-ui-previews.md](site.decision-live-ui-previews.md).

## Decision

- Direction from Tobias (19 Dec 2026): use the real products and rebuild nothing. Every figure is a screenshot of a live site:
  - DB UX Design System: https://design-system.deutschebahn.com/ (documentation pages and the Themebuilder)
  - Travel Assistant: https://tobias-oberpaul.github.io/travel-assistant/ (one real trip, German UI)
  - AI Companion: https://tobias-oberpaul.github.io/aic/de/ (the four display states, light design)
- No material from the old oberpaul.com (Tobias, 19 Dec 2026), and no motifs of the old article.
- Format: JPEG, quality 82, 1600 px wide (AI Companion 900 px square), taken at 2x in headless Chromium on 19 Dec 2026. Files in `public/work/<project>/`.

## Current figures

| Project | Section | File | Source |
| --- | --- | --- | --- |
| DB UX Design System | Relationships instead of single values | `colors.jpg` | /documentation/learn/colors-and-modes (no density: Tobias does not want to go into it, 19 Dec 2026) |
| DB UX Design System | Themebuilder | `themebuilder.jpg` | /themebuilder/, welcome dialog closed |
| DB UX Design System | Passenger information as a domain example | `extensions.jpg` | /documentation/extensions (overview with the extension cards, 1440 px viewport; Tobias, 20 Dec 2026) |
| Travel Assistant | From sentence to structured data | `sentence.jpg` | typed: "Am Freitag nach Wien" |
| Travel Assistant | Follow-up question | `question.jpg` | after sending |
| Travel Assistant | Connections | `connections.jpg` | after answering every question with the first answer |
| AI Companion | Display states | `idle.jpg`, `working.jpg`, `done.jpg`, `approval.jpg` | state buttons of the site, menu hidden for the shot |

## Alternatives

| Approach | For | Against |
| --- | --- | --- |
| Screenshots of the live sites (chosen) | Exactly the product; quick to renew | Raster, fixed to light mode, goes stale with every release |
| Coded rebuilds with the Foundation of this site (tried and dropped the same day) | Sharp, adapts to the modes | A rebuild is not the product; Tobias rejected it |
| Images from oberpaul.com | Already there | Excluded by Tobias; partly outdated (old Themebuilder) |

## Open questions

- Unknown: how often the screenshots must be renewed. The Travel Assistant connections are real timetable data of one day.
- Unknown: whether the dark mode of the site should get dark screenshots.
