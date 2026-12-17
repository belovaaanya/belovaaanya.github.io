# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio for **Анна Белова (Anna Belova), product designer** — a
bio header followed by case studies. Built from a Figma design as **vanilla HTML/CSS/JS
(ES modules), no build step, no framework, no dependencies**.

The design lives in Figma (see `docs/superpowers/asset-manifest.md` for file key + node ids);
Figma is the source of truth for showcase geometry. Layout, type and colors follow the «Итоги 2026»
page (https://belovaaanya.github.io/itogi-2026/): 1080px column, two-tone headings,
monochrome palette with green used once, in the lead case title. The first screen is the role as a large
`h1` with the round photo beside it (next to the name on narrow screens), then the lead case; cases carry no client pills or tags.

## Commands

There is no build, lint, or test step — it's static files served as-is.

- **Run locally:** `python3 serve.py 5555`, then open `http://localhost:5555`.
  `serve.py` is a `SimpleHTTPRequestHandler` that adds `Cache-Control: no-store` so edits
  show up on reload without cache-busting.
- **Share on LAN/Wi-Fi:** `serve.py` binds `0.0.0.0` by default, so `python3 serve.py 8000`
  is reachable at `http://<machine-LAN-IP>:8000` from other devices on the same network
  (subject to the OS firewall / VPN / AP-isolation). Second arg overrides host:
  `python3 serve.py 8000 127.0.0.1`.
- **Preview in Claude Code:** the `portfolio` config in `.claude/launch.json` runs `serve.py`
  on 5555 — use `preview_start`/`preview_*` tools, not raw Bash, to run and verify.

## Editing content

**All copy, images, links, and per-case config live in `js/data.js` — it's the only file
to touch to change content.** `main.js` renders everything from the `bio` object and `cases[]`
array. Per case: `title` (wrap the highlighted fragment in `**double asterisks**`), `img` (image box, optional `alt` and `note`, rendered right under
the title), `summary[]` (one `<p>` each), and optional `links: [{ label, href }]` under the
summary (the first one also opens on a click on the image), then optional `facts: [{ value, unit?, text }]` — stat cards
as in the «Итоги 2026» hero (`.stats` / `.stat`: caption on top, big number, even cards step down). The
`bio` object (`role` is an array, one item per line of the `h1`; then photo, name, text) has `actions[]` (the
contact buttons: `{ label, href, variant: "ghost" | "primary", inHeader? }`) plus `contactTitle`. The
header shows the buttons flagged `inHeader`; the footer shows all of them under `contactTitle`.

**RU / EN on the portfolio page.** `en` in `data.js` maps each Russian string of `bio` / `cases` to
its English version (keys must match the Russian text exactly — edit both together; a missing key
silently stays Russian). `main.js` deep-copies the content through `tr()` and switches the page when
an option of the `.lang-switch` RU | EN segmented control is clicked (built in `main.js`, placed before `#theme-toggle`; `cv.js` renders the same control as links — one component, styles in `styles.css`); the choice
is stored in `localStorage.lang`, shared with `cv.html` (`cv.js` writes it, so the page follows the
CV's language), and in English the CV button points to `cv.html?lang=en`.

**Language switch happens in place (`js/lang-swap.js`, all four pages).** Never reload or re-render on a
switch: each page has a builder that returns its markup in one language (`buildPage()` / `build(lang)`),
and `swapLanguage()` compares it with the live page and changes only the texts and links that differ, so
images, scroll and focus stay. Nodes that exist only on the live page (theme toggle, the switch on the
main page, the drawn chart) carry `data-live` and are skipped. Keep the builders free of side effects.

**CV page.** The «Смотреть CV» header button links to `cv.html`, rendered by `js/cv.js` from the
`cv` object in `data.js` — `cv.ru` and `cv.en`, switched by `?lang=en` (styles in `css/cv.css`, incl.
`@media print`). Write each language natively (RU: perfective feminine verb of the result, metric at
the end; EN: past-tense action verb, effect via "…, raising/reducing …"), never a 1:1 translation.
Summary paragraphs and experience points end without a period. No colons in CV sentences in either language
(they read as AI-written): split the sentence or rephrase, and don't swap a colon for a dash. Colons stay only after
labels (`Telegram:`, `Портфолио:` / `Portfolio:`, skill groups in the PDF). The projects section is screen-only: the PDF leaves it out.
«Скачать PDF» downloads the **static** `assets/cv/anna-belova-cv-{ru,en}.pdf` — whenever `cv` or the
print styles change, regenerate both
with `node tools/build-cv-pdf.mjs` (server on 5555 running, uses the installed Chrome) and commit
the PDF in the same change, or the download goes stale.

**Cash QR prototype.** `cash-qr/` is a hosted copy from the private `plata-qr-withdrawal` repo — never
edit it here; see README for what was copied. The case page's screens in `assets/cash-qr/` are shot from that
copy with `node tools/capture-qr-shots.mjs`; reshoot them whenever the prototype changes.

**VOC dashboard case.** `voc-dashboard/` is self-contained: copy lives in the `T` object of
`voc-dashboard/case.js`, styles in `voc-dashboard/case.css`; edit content there, not in `data.js`.
All its numbers are synthetic, and red / green mean only bad / good. The metric-card states are
screenshots of the real card from the synthetic demo (`assets/alfa/states/`, a dark and a light file each),
never a redrawn card.

**Keep the docs in sync:** when you change the content model, fonts, theming, deploy, or file
layout, update `README.md` (and this file) in the **same change** — don't let them go stale.

## Architecture (the parts that span multiple files)

**Data-driven render.** `js/main.js` builds the whole DOM from `js/data.js` at load: `renderBio`,
`renderCase`, and `renderFooter` create `<section/footer class="block …">` nodes and append them
to `#app`. `bio.actions` are the CV / email / TG contact buttons (`buildActions()` → `.action`,
built with the shared `makeLink()` helper; `nbsp`, `makeLink`, `buildActions` and `initTheme` live in
`js/shared.js`, used by both `main.js` and `cv.js`): the top-right header row shows only the ones flagged
`inHeader`, and `renderFooter` shows all of them as a button row under the `bio.contactTitle`
heading. There is no templating engine and no HTML for content in `index.html` (just `#app` + the
theme toggle).

Russian prose (titles, case summaries, bio paragraph, footer heading) is passed through `nbsp()`,
which glues short prepositions/conjunctions (the `SHORT_WORDS` set) to the next word with a
non-breaking space so they don't hang at the end of a line (висячие предлоги). It's token-based
and punctuation-agnostic; edit `SHORT_WORDS` to tune which words get bound.

**Showcase image system (non-obvious).** Each case image is a composition of layers positioned in
**raw Figma design pixels**. `data.js` stores `img.w/h` (the design box size) and `layers[]` with
`box:[x,y,w,h]`, `radius`, and `crop:[l,t,w,h]%` (inner-image position; `null` = `object-fit:cover`).
`buildMedia`/`buildLayer` render the box at literal design px, and `sizeShowcases()` sets
`transform: scale(columnWidth / designWidth)` on `.showcase` to fit its column while preserving
exact positioning. `sizeShowcases()` runs on load + resize and **owns the `.showcase` transform** —
don't set that transform elsewhere. Spans `data.js` (model) → `main.js` (build + scale) →
`styles.css` (`.showcase`/`.layer`).

**Reveal-on-scroll (this is the scroll model — not a carousel).** The page is a normal vertical
scroll; every block stays visible. Animatable elements get `class="reveal"` + `style="--i:<n>"`
(stagger index). `html.js .reveal` hides them (opacity 0 + translateY); an `IntersectionObserver`
in `main.js` adds `.is-in` to each `.block` once as it enters the viewport, and CSS transitions
them in with a per-element delay from `--i`. Hover micro-interactions live in a
`prefers-reduced-motion: no-preference` block in `styles.css`; the lift of clickable
images is on `.case__open` (not `.case__media`, whose transition belongs to the reveal). `document.documentElement.classList.add("js")` gates
the hiding so content is visible if JS fails. On load the page force-scrolls to top so blocks
reveal in sequence. Respects `prefers-reduced-motion` (reveal disabled).

**Theming (light/dark).** CSS custom properties on `:root` (dark is the default); light overrides
live under `:root[data-theme="light"]` and `@media (prefers-color-scheme: light)`. The light theme is
hidden for now: every page has `data-theme="dark"` on `<html>` and a `hidden` `#theme-toggle`, and an
inline script in `<head>` saves "dark" for the embedded prototypes that read `localStorage`. New pages do
the same. To bring the light theme back, remove `data-theme="dark"`
from `<html>`, restore the saved-theme script, the `light dark` meta and the toggle, and drop `js/dark-frame.js`
with its `.is-ready` rules (it keeps the QR prototype dark in `cash-qr/` and `cash-qr/full/`). `index.html` also
declares `<meta name="color-scheme">` and `<meta name="darkreader-lock">` so the Dark Reader
extension leaves the site's own colors alone.

## Fonts (and the Cyrillic rule)

- **Wix Madefor Display** (`--font-display`, `--display-weight`) for headings and **Manrope** (`--font-body`) for the
  rest, loaded from Google Fonts in the `<head>` of all four pages — change them together. The PDF sets its own.
- Keep heading tracking loose enough that Cyrillic pairs such as «кт», «ит», «за» never touch; check them zoomed in.
- Never put Russian copy in a font that lacks Cyrillic glyphs.

## Assets

Case images are downloaded from Figma into `assets/<case-id>/`. **Figma asset URLs expire ~7 days**,
so images are always pulled into the repo, never hotlinked. Images are stored as **WebP**
(converted from the Figma PNG exports with `cwebp -q 80` — cut ~12.5 MB of PNGs to ~0.8 MB for
fast loading; conversion preserves pixel dimensions, so layer `crop` geometry is unaffected).
When refreshing from a new Figma revision: re-fetch each node's `get_design_context`, download the
new URLs, convert to `.webp`, and update `js/data.js` + `docs/superpowers/asset-manifest.md`
(the node→file→coordinates mapping).

## Where the design intent is recorded

`docs/superpowers/` holds the original spec (`specs/`), the implementation plan (`plans/`), and
`asset-manifest.md` (Figma node ids, per-case background colors, and layer coordinates). Consult
the manifest before touching showcase layer geometry.
