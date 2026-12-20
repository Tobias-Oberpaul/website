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
| Color mode switch: light, dark, passenger information | Added 19 Dec 2026 on request: the third mode, a minimal allusion to station displays (Foundation color `navy`, origin `#192176`, material `origin`, dark scheme), has no system setting, so it needs a control. Until a choice is made the site starts in dark, whatever the system says (Tobias, 20 Dec 2026). Three attached icon buttons with labels. |
| Intro: one sentence and one paragraph | The positioning; the first thing a hiring manager reads. |
| Intro: "View projects" and "Explore more about me" | Added 19 Dec 2026 on request: two ways in, the work first (scrolls to the projects), the person second (opens the cloud layer, its only entry). Not in the header: the header stays name, color mode and language. Size 2xl (48 px), the main calls to action of the page (Tobias, 19 Dec 2026). |
| Intro: "Chat with me" | Added 20 Dec 2026 on request: a third way in, a conversation with Tobias like the Travel Assistant, but with predefined questions only (no free text, nothing generated). Opens an overlay with its own route `/<lang>/chat/`. The field only finds predefined questions by label and aliases. Answers come from `src/data/chat.json`, the public export of the knowledge base (`npm run export:chat`): only `draft_public` content; gated blocks (for example the DB figures) and editorial notes stay out. The knowledge base itself is not committed. A project opened from the chat lies over the chat; closing it (button, Escape, Back) shows the chat again (Tobias, 20 Dec 2026). The chat shows nothing twice: an answer block, resource card or CV button already in the conversation is left out of later answers; if nothing new is left, the answer points to the earlier one ("Go to the answer"), and follow-ups without new content are not offered. One head per page, like the orb of the Travel Assistant: it starts large above the greeting, glides to the newest answer and looks towards the pointer (still picture on touch devices). One answer block per turn in large type (h5), the rest offered as "Tell me more". The field border is decorative. The button shows the head of the avatar in a circle on the page background with a decorative border; the field at the bottom is a Foundation component (2xl) with the send button nested in it (`data-relation="nested"`, R-06 to R-08). |
| Section label ("Work", "About") | Names the section for scanning and as heading for screen readers. One quiet style for all. |
| Decorative border around cards (tiles, cloud cards and photos) | Gives every card a clear edge on the page and in all three color modes. Token `--border-enabled-decorative` (16 % opacity), no contrast requirement (direction from Tobias, 19 Dec 2026). |
| Project tile: title and description in the card, the UI below | Changed 19 Dec 2026 on request: title and one-sentence description sit inside the card above the live UI, so the tile says what it is before the UI is read. The kind of work moved to the overlay (open: whether it should return on the tile). |
| Tooltip "View project" on the tile | The tile has two kinds of areas: the usable UI and the rest, which opens the project. The tooltip shows which one is under the pointer. Mouse only, hidden over the UI. |
| Project overlay | Detail without leaving the page; own URL so a project can be shared and opened directly. |
| Overlay: close button | Required way out besides Escape and Back. |
| Overlay: title, summary, facts (kind, organization, role, period) | The frame a reader needs before the story: what, where, which role, when. |
| Overlay: TL;DR | Added 19 Dec 2026 on request: the whole project in a few sentences, for readers who stop after the first screen. |
| Overlay: up to three highlights in large type | Added 19 Dec 2026 on request: the result of a project at a glance. A number only where it was measured or calculated, with its qualification as note (DB UX Design System); otherwise a short statement (Travel Assistant, AI Companion). No cards, a quiet line above each. |
| Overlay: free MDX body | Every project tells its story in its own structure (briefing). |
| About: one paragraph | Who, beyond the projects. |
| Experience list: logo, role, years | Years and context of experience; recruiters look for it. Details stay in the CV. Since 19 Dec 2026 each row starts with the mark of the organization (the symbol only, in the text color), the name stays written out (request). The mark is decoration for screen readers. |
| Cloud layer | Events, talks and media as evidence, photos of Tobias growing older for the human side. A separate full-screen layer that is opened on purpose and closed right away, so the one-pager stays calm. The visitor stands inside a sphere and turns it to bring other content into view (direction from Tobias, 19 Dec 2026; replaced a flat canvas to drag). Contents: events with date, place and role, their photos, and a sequence of 28 photos to scrub through. Photos with other recognizable people and press photos are left out until consent and rights are clear. |
| Cloud: photos of one event as a stack | One card per event instead of separate photo and fact cards. Hover or focus fans the photos out and shows date, place and role; on touch the facts are always shown (direction from Tobias, 19 Dec 2026). The caption has the same three short lines for every event (date and place, title, role) plus a link where one exists; long details are left out. |
| 3D avatar in About (test) | A test with the Avaturn model (`public/models/avatar.glb`, 1.1 MB after meshopt and WebP). Three.js loads only when About comes into view. Status: being tried, not decided (19 Dec 2026). |
| Fixed name and actions at the window edges, fades at top and bottom | Always visible without covering the content column; content fades out under them (direction from Tobias, 19 Dec 2026). |
| Footer: email, LinkedIn | The two ways to get in touch. |
| Footer: imprint, privacy | Legally required in Germany. |

## Removed, and why

| Element | Reason |
| --- | --- |
| Navigation and mobile menu | One short page; scrolling is enough. |
| Dark mode toggle (19 Dec 2026, superseded by the color mode switch) | Dark mode alone follows the system setting; the toggle had no task until the third mode came. |
| Intro buttons (view work, contact), until 19 Dec 2026 | Replaced by the two entries above on request; contact stays in the footer. |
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

## Layout rules (Tobias, 19 Dec 2026)

- One width per context, no jumps: on the one-pager the projects and the about section use the full content width, the about section in two columns (portrait and text, CV) under the same small label as the projects. In a project overlay every element (text, results, preview, figures) has the width of the text column, 44rem.
- In the about text, "digital" and "physical products" link to the Travel Assistant and the AI Companion: the claim and its proof.
- Past the middle of the page the color mode flips: dark turns display (the RI theme), light and display turn dark (Tobias, 20 Dec 2026); back above it returns; only shown, not stored. It switches instantly, all at once, like the buttons in the header (a view transition left a ghost while scrolling, a color fade changed elements one after the other). `?mode=light|dark|display` in the URL sets the mode for the visit without storing it; the language switch keeps it.
- Hero topline: "Designer @ Deutsche Bahn", quiet, above the claim (Tobias, 19 Dec 2026).
- Hero: each sentence of the title on its own line (wraps balanced on phones).
- The DB tile shows its measured numbers (66 products, 1,200+ designers and developers, €16.2M avoided costs, projected) under the summary; the CV shows the same values with the same short labels, read from the case study (Tobias, 20 Dec 2026: consistent everywhere), the statements stay in the overlay; hidden on phones. Request from a review Tobias forwarded (19 Dec 2026).
- CV download (PDF) under the experience list: generated at build time from the content of the site (`src/pages/[lang]/cv.pdf.ts`, data in `src/data/profile.ts` and the projects). No address or phone number, because the file is public (Tobias, 19 Dec 2026).
- CV positioning (Tobias, 20 Dec 2026): a hands-on designer with leadership experience, headline "Senior UX/UI Designer & Design Lead" (the job titles in the experience list stay as they are). Contributions and results instead of responsibilities, own work kept apart from team work, skills grouped by topic without levels, no UX research. Exactly one A4 page (Tobias, 20 Dec 2026): the site is the detailed portfolio, the CV a quick, self-contained overview; it fits by priority, not by smaller type or leading, and the build fails if it runs past the page. So: profile in three lines, three points per Deutsche Bahn role with the design system figures under them (no separate design system project), a link to the design system case study under the figures, the RI Extension in one line as "Reisendeninformation" (for ÖBB, not the bureaucratic "positionsübergreifend"), earlier roles one line each, Travel Assistant and AI Companion as one paragraph each from the user's point of view with the case study link, "own projects, built with AI assistance" once beside the projects heading instead of in each project, skills one line per topic, engagement, education and languages as labelled rows under one heading. More air between the blocks of the experience (Tobias found it cramped, 20 Dec 2026). The contact shows the site as `www.oberpaul.com` (`site.domain`) and links to the start page in the language of the CV (`/de/`, `/en/`); `https://oberpaul.com` without www did not open in a link check Tobias forwarded (20 Dec 2026). The case study links keep the working address of the build. One column in reading order and Inter embedded (the standard Helvetica was replaced by the viewer and left gaps after bold words), so text can be selected and read by applicant tracking systems. Project links as short link texts ("Fallstudie").
- Split tiles (DB, AI Companion) show the highlights of the project in the left column: only highlights with a `short` text, as value and those few words in low emphasis, one per line, the same on every tile; the full label stays in the overlay (Tobias found the tiles overloaded, 19 Dec 2026).
- The focus ring is informational blue in every mode (`--focus-color`, global.css).
- The top fade under the header only appears once the page is scrolled.
- Project tiles: title and description can be selected; a plain click on them still opens the project. Text and panel share one inset (`--preview-inset`, 32 px).

## Open questions

- Unknown: whether a portrait helps for applications at ÖBB. It is on the current site. It could return in About.
- Resolved 19 Dec 2026: talks and media live in the cloud layer, not on the one-pager.
- Hypothesis: the kind of work on every tile is enough to separate professional, collaborative and independent work; a filter is not needed while there are few projects.
