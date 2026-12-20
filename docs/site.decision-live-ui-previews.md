# Live UI previews for the projects

Status: accepted

Question: what shows a project on its tile and in the overlay?
Scope: the preview on the tile and at the top of the project overlay.
Conclusion: a real, working piece of UI, cut off by its frame. Text can be selected, buttons and fields work. Direction from Tobias (19 Dec 2026), after the SVG visuals of [site.decision-coded-visuals.md](site.decision-coded-visuals.md) (superseded).

## How it works

- `src/components/UiPreview.astro`: a quiet frame and a panel with a window bar. The panel starts inside the frame and runs past its right and bottom edge.
- `src/demos/*.astro`: one demo per idea, registered in `src/demos/index.ts`. A project picks one with `demo: <key>`.
- Size comes from the Foundation: the tile renders the demo with `data-size="sm"`, the overlay with `md`. Units inside the panel are `em`, so the whole panel follows the size. No CSS scaling: text stays sharp and targets keep the size the Foundation guarantees (R-03).
- `src/demos/demo.ts`: one small script for all demos (option groups that set an attribute, steps through a list). It works per demo root, because every demo exists twice on the page.

## Consequences

- The whole tile opens the project, only the UI panel is separate (direction from Tobias, 19 Dec 2026). The title link is stretched over the card and the panel lies above it; the card cannot be one `<a>`, because a link may not contain buttons. The frame around the panel, the title and the kind of work open the project. With a mouse, a tooltip ("View project") follows the pointer wherever a click opens it; the hovered color of the frame was too strong (palette step 10), so the tooltip is the only feedback. Observation: the target size and attaching checks pass with the previews.
- Controls belong in the top left part of the panel; that part is visible at every width. The frame uses `overflow: clip`, so focusing a cut-off element does not scroll the crop.
- The demos double as proof of the Foundation (sizes, attaching, color modes) and follow light and dark mode with the page.
- Hypothesis: real UI reads as hands-on work more than a picture of it, which supports the positioning in the briefing (craft, systems, technical understanding).

## Exception: a device instead of the window (DB UX Design System)

- Direction from Tobias (19 Dec 2026): the design system is shown as a 3D laptop with the live platform design-system.deutschebahn.com on its screen, turned by dragging. A rebuilt piece of UI said less about the system than its real platform.
- `src/components/Laptop.astro`: three.js, the laptop built in code after a MacBook Pro 14" without logo (proportions 312.6 x 221.2 mm, keyboard with keys, speaker grilles, trackpad, black glass with thin bezels and the notch; no model file, no shadow: Tobias, 19 Dec 2026), a screenshot of the live site (19 Dec 2026, `public/work/db-ux-design-system/website.jpg`, 1920 x 1200, about 145 KB) as screen texture. Three.js is loaded only when the laptop comes into view and is shared with the avatar; a frame is drawn only while something moves (the lid opening, a drag), there is no render loop at rest. Without JavaScript or WebGL the screenshot is shown flat.
- `UiPreview bare`: no window panel, the device fills the stage. Which demos are bare is listed in `src/demos/keys.ts` (`bareDemos`).
- In the tile a click without dragging opens the project, a drag only turns the laptop. Observation (19 Dec 2026, headless Chromium): drag does not open the overlay, a click does.
- Until three.js has drawn its first frame, a rendered image of the same laptop in the same pose stands in its place (`laptop.webp`, 44 KB, transparent, 2.9:2.1 like the camera fit): no visible jump (Tobias, 19 Dec 2026). Renew it with the screen texture.
- Trade-off: a raster screenshot goes stale with the platform and does not follow the site's dark mode. Accepted, because it is the real product and the user asked for it; renew it with the platform.

## The other projects (Tobias, 19 Dec 2026)

- AI Companion: the real 3D preview of https://tobias-oberpaul.github.io/aic/ as the main visual, with the firmware face and its idle eye animation, interactive as on that site (drag turns it, a tap or swipe on the display makes the face react, arrow keys), without the state and color menus. In the tile only the title and the frame open the project. `public/aic/` holds the preview of that site unchanged (`preview.js`, `dotface.wasm`, `case-pose.json`, firmware 0.1.4) and `embed.html`, which provides the elements the script expects. It runs in an iframe, because the script uses fixed ids and can exist once per page; tile and overlay each get one, loaded lazily. Its render loop runs while the frame is loaded (one more WebGL context).
- The companion has a poster like the laptop: `public/aic/poster.webp`, a frame of the embed in its start pose. The iframe stays invisible until `embed.html` reports `aic-ready` (postMessage, after the status hides and the pose is applied). Both the iframe element and the embed are set to `color-scheme: light` explicitly; with different schemes the browser paints the frame opaque (with `normal` the element followed the dark page and the frame turned white).
- Travel Assistant: the start screen of the real app rebuilt in its measures (question, chat bar with dictation and send, the example cards with the app's photos), centered in the visible part of the panel (the stage is a size container). The field takes text and the example cards type into it, nothing is sent. The fanned cards keep one hit area, gaps included, so the fan stays open between two cards.
- Tiles with a device (DB, AI Companion) are split: title, description and numbers on the left (38 %), the device on the right; stacked below 48em. Every tile shows the mark of its product above the title (DB logo, the Travel Assistant and AI Companion marks from their open source repositories), in the text color.
- Three projects: one below the other, each card over the full width (16:9, 6:5 on phones).
- Every window panel runs past the bottom edge as well: no rounded corner at the bottom, the frame cuts it straight.

## Open questions

- Unknown: whether the laptop is fast enough on older phones; it is one more WebGL context next to the avatar (and a second one when the overlay is open).
- Unknown: which real UI each project shows. The current demos are placeholders with sample data (stations, times, lines) and must not be read as project results.
- Unknown: whether the overlay should show more than one demo or larger parts of a UI.
