# Which elements the site has, and why

Status: proposed

Question: what is the smallest set of elements that does the job of the portfolio?
Scope: the one-pager, the project overlay and the footer. Content is still placeholder text.
Conclusion: four areas (header, intro, work, about) plus a one-line footer. Every element below has a reason; anything without one was removed. A new element needs an entry here.

Direction from Tobias: as few contents and components as possible, every element deliberate and justified, clean and easy to take in. References: molly.studio, design.block.xyz, enode.com.

Observation (screenshots of the three references, 19 Dec 2026): one large statement, much white space, large visual tiles, few and quiet labels, controls as grey pills, no decoration.

## Elements and their reasons

| Element | Reason |
| --- | --- |
| Name in the header | Says whose site it is; links back to the start of the page. |
| Language switch | The site is bilingual (requirement). |
| Color mode switch: light, dark, passenger information | Added 19 Dec 2026 on request: the third mode, a minimal allusion to station displays (Foundation color `navy`, origin `#192176`, material `origin`, dark scheme), has no system setting, so it needs a control. Light and dark follow the system until a choice is made. Three attached icon buttons with labels. |
| Intro: one sentence and one paragraph | The positioning; the first thing a hiring manager reads. |
| Logo row under the intro | Added 19 Dec 2026 on request: the organizations of the experience list (Deutsche Bahn, SOVYY, Techpilot, Fidor Bank), recognized at a glance before anything is read. One color, the text color, so they stay quiet and work in all three modes. |
| Section label ("Work", "About") | Names the section for scanning and as heading for screen readers. One quiet style for all. |
| Decorative border around cards (tiles, cloud cards and photos) | Gives every card a clear edge on the page and in all three color modes. Token `--border-enabled-decorative` (16 % opacity), no contrast requirement (direction from Tobias, 19 Dec 2026). |
| Project tile: image, title, kind of work | The image carries the work. The kind (professional, collaborative, independent) must be clear at first sight (briefing). |
| Tooltip "View project" on the tile | The tile has two kinds of areas: the usable UI and the rest, which opens the project. The tooltip shows which one is under the pointer. Mouse only, hidden over the UI. |
| Project overlay | Detail without leaving the page; own URL so a project can be shared and opened directly. |
| Overlay: close button | Required way out besides Escape and Back. |
| Overlay: title, summary, facts (kind, organization, role, period) | The frame a reader needs before the story: what, where, which role, when. |
| Overlay: TL;DR | Added 19 Dec 2026 on request: the whole project in a few sentences, for readers who stop after the first screen. |
| Overlay: up to three highlights in large type | Added 19 Dec 2026 on request: the result of a project at a glance. A number only where it was measured or calculated, with its qualification as note (DB UX Design System); otherwise a short statement (Travel Assistant, AI Companion). No cards, a quiet line above each. |
| Overlay: free MDX body | Every project tells its story in its own structure (briefing). |
| About: one paragraph | Who, beyond the projects. |
| Experience list: role, organization, years | Years and context of experience; recruiters look for it. Details stay in the CV. |
| Button "Explore more about me" under About | The only entry to the cloud: the person behind the work is an offer, not part of the page (direction from Tobias, 19 Dec 2026). |
| Cloud layer | Events, talks and media as evidence, photos of Tobias growing older for the human side. A separate full-screen layer that is opened on purpose and closed right away, so the one-pager stays calm. The visitor stands inside a sphere and turns it to bring other content into view (direction from Tobias, 19 Dec 2026; replaced a flat canvas to drag). Contents: events with date, place and role, their photos, and a sequence of 28 photos to scrub through. Photos with other recognizable people and press photos are left out until consent and rights are clear. |
| Cloud: photos of one event as a stack | One card per event instead of separate photo and fact cards. Hover or focus fans the photos out and shows date, place and role; on touch the facts are always shown (direction from Tobias, 19 Dec 2026). |
| 3D avatar in About (test) | A test with the Avaturn model (`public/models/avatar.glb`, 1.1 MB after meshopt and WebP). Three.js loads only when About comes into view. Status: being tried, not decided (19 Dec 2026). |
| Fixed name and actions at the window edges, fades at top and bottom | Always visible without covering the content column; content fades out under them (direction from Tobias, 19 Dec 2026). |
| Footer: email, LinkedIn | The two ways to get in touch. |
| Footer: imprint, privacy | Legally required in Germany. |

## Removed, and why

| Element | Reason |
| --- | --- |
| Navigation and mobile menu | One short page; scrolling is enough. |
| Dark mode toggle (19 Dec 2026, superseded by the color mode switch) | Dark mode alone follows the system setting; the toggle had no task until the third mode came. |
| Intro buttons (view work, contact) | The work follows directly below, contact is in the footer. |
| Eyebrows with colored marks, large section headings | Decoration; the label carries the section. |
| Tags, summary, organization and period on tiles | Repeated in the overlay; the tile only has to make someone open it. |
| Next-project link in the overlay | Closing returns to the grid, which shows all projects at once. |
| Links list and team in the overlay | A link can sit in the text where it matters. |
| Contact section with heading and buttons | The footer line does the same. |
| Back-to-top button, GitHub link | No task for them on a short page. |
| Portrait | Open, see below. |
| Skills, values | Generic without content; the CV has the skills. |
| Talks and media | Open, see below. |
| Alternating section backgrounds | Space separates the sections. |

## Open questions

- Unknown: whether a portrait helps for applications at ÖBB. It is on the current site. It could return in About.
- Resolved 19 Dec 2026: talks and media live in the cloud layer, not on the one-pager.
- Hypothesis: the kind of work on every tile is enough to separate professional, collaborative and independent work; a filter is not needed while there are few projects.
