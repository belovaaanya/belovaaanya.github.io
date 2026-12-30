# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio for **Анна Белова (Anna Belova), product designer** — a
bio header followed by case studies. Built from a Figma design as **vanilla HTML/CSS/JS
(ES modules), no build step, no framework, no dependencies**.

The design lives in Figma (see `docs/superpowers/asset-manifest.md` for file key + node ids);
the home grid follows its frame «1 · Ритм — 1441». The home page is a 1200px column: the role as a large
`h1` with the round photo beside it (next to the name on narrow screens), then one big card per case
with the low card of a game among them, then the white contact footer (the same on every page). The case and CV pages keep the 1080px column. Details belong on the case pages.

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
to touch to change content.** `main.js` renders everything from `bio` and
`cases[]`. Each case is one big card: the interface is the illustration and is shown whole, a title, one line, one number and the link
stand under it. Only the dashboard is cropped and melts into a blur: it is the role page of the synthetic VOC demo taken as markup and CSS by `tools/capture-dash.mjs` (`as: "dash"`, `js/dash.js`, `assets/dash/`), never a screenshot and never redrawn by hand. `extras[]` adds small cards under a case:
a metric that changes its state, the finding that answers to it, and a deck of quotes. The metric cards repeat the dark card of the dashboard, the quotes the black cards with a lit edge of the «Итоги» page: measure the source, do not restyle by eye; where a size has a token, the token wins. The fields are described at the top of `data.js`. The grid: the dashboard
takes the full row, the desktop redesign stands beside the statement, then the game over QR (where the phone and the ATM screen go through the same steps) and Squeven, with the drawings from `tiles[]` as the third column. Cards sit almost flush and part only at the rounded corners
(`--gap`, `--corner`). Every phone has the same width, `--phone`.
A dark interface stands on a dark `fill`, a light one on a bright `fill`. Each case keeps its own colour, neighbours do not repeat it.
`spot` is the glow that follows the pointer. `live: true` starts the steps of a card (`js/live.js`): the screen is shown whole, a part of it flies
out (`shots[].lift`) with a two or three word `note`, the finger taps, the next screen comes. Lift only what carries the idea of the case (an entry point, a timer,
the key feature), the other steps just change. With a mouse a card tells its story only while the pointer is on it, on a touch screen once as it comes into view; the card itself never moves. `model` puts a 3D character on a card that turns on its card's turn and can be dragged any time (`js/model.js`, three.js is vendored in `js/three/` and loads only when the card comes near the screen); without motion or WebGL its still picture stays. `lift` and `tap` are
pixels of the screenshot, so measure them again when a screenshot changes. Between turns and with reduced motion one `still` step stays. The `bio` object (`role` is an array,
joined in the `h1`; then photo, name, text; the header stays compact, so the first case shows on the first screen) has `actions[]` (the contact buttons:
`{ label, href, variant: "ghost" | "primary", inHeader? }`) plus `contactTitle`. The header shows the buttons flagged
`inHeader`; the footer shows all of them under `contactTitle`.

**RU / EN on the portfolio page.** `en` in `data.js` maps each Russian string of `bio` / `cases` / `game` to
its English version (keys must match the Russian text exactly — edit both together; a missing key
silently stays Russian). `main.js` deep-copies the content through `tr()` and switches the page when
an option of the `.lang-switch` RU | EN segmented control is clicked (`buildLangSwitch` in `components.js`, placed before `#theme-toggle`; `cv.js` renders the same control as links — one component, styles in `styles.css`); a `?lang=en|ru` link wins, then the choice
stored in `localStorage.lang`, shared with `cv.html` (`cv.js` writes it, so the page follows the
CV's language), and in English the CV button points to `cv.html?lang=en`.

**Language switch happens in place (`js/lang-swap.js`, every page).** Never reload or re-render on a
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

**Cash QR prototype.** `cash-qr/app/` began as a copy of the private `plata-qr-withdrawal` prototype
and has diverged since: edit it here, never refresh it by plain copying (README says why). The case page's screens in `assets/cash-qr/` are shot from that
copy with `node tools/capture-qr-shots.mjs`; reshoot them whenever the prototype changes.

**Statement case is light**, built like the bank home case: the task and three goals, a claim with a hypothesis and its metric for each goal, special cases behind tabs, the palette by meaning, the result. It has no `caseCover`, `caseAbout` or `caseTakeaway`.
Its four colours mean the same on the page and in the prototype: blue for ready statements, emerald for a saved file, violet for a draft, pink for a warning. Do not use them as decoration.
The page's own look (background, the coloured light at the top, the accent, the dark hypothesis card, title sizes) repeats the bank home case; change both together.

**Statement and Squeven cases.** `statement/` and `squeven/` are self-contained like the VOC case: copy in the `T` object of their
`case.js`, styles in `case.css`, the shared look in `css/case-flow.css`. `statement/app/` is a clickable prototype of the statement flow;
the screens in `assets/statement/` are shot from it, and the home card plays some of them, so measure `shots[].lift` again after a reshoot.
Squeven's screens are shots of the real app (390 × 797 at 2x under a drawn status bar) filled with an invented trip; retake them when the app changes, do not redraw them. The handwritten sums, drawn icons, characters and the struck-out debt are Anya's proposal that the released app does not have, and the note under the walkthrough says so. On the settled screen `settled-debt.webp`, the same words without the stroke, lies over the shot and goes from left to right, so retake both together. Their pins and the areas the pins light up are in `squeven/screens.js`. So are the short plays (`PLAYS`): a finger presses and the next screen comes over the shot; a lit comment stops them, and reduced motion keeps the shot still. The voice wave and the seconds are drawn over the shot in `case.js`. Names and amounts in both cases are invented.
A main button at the bottom of a phone stands 24 px from both sides and from the bottom, 72 px high with a 28 px corner, so the gap to the phone's corner is the same on the diagonal; no screen has its own values.
Faces and category signs on the app's screens are cards with rounded corners; those that overlap lie at different angles, one alone stands straight. Every icon has straight ends, every currency sign one bar.
On the couple's offer the two faces are separate pictures over `pair-offer-bare.webp`, so they can meet and part; `pair-offer.webp` is the whole shot for still places.
The wide window (`WIDE` in `squeven/screens.js`) is shot at 1360 × 760 at 2x with the same trip; the first two steps are taken before the khinkali are added, so the sums differ on purpose. The form is a shot of its own (`wide-panel.webp`) that slides in over the dimmed first screen. The header shows the word without the sign, which the app shows together: the sign beside it read as a second S. On a phone it scrolls inside its block and starts at the right side.
A short play on a phone (`PLAYS` in `squeven/screens.js`) never opens a screen that stands beside it: the finger presses, the next phone shows what opens. The numbers of comments and pins have one look for every case, in `css/case-flow.css`.
The turning 3D kitten of Squeven is off the site for now: `assets/squeven/kitten.*`, `js/model.js` and `as: "model"` stay for its return.

**Bank home page case.** `bank-home/index.html` (Russian) and `bank-home/en.html` (English) are light pages with their own script and the live mockup as data inside; edit both directly, a change of one needs the same change in the other. Mockup styles live in `#mcss`, the points progress is one plain strip (`.pb`) everywhere on the page. The language switch opens the other page, `?lang=` and the saved language lead to the right one. Their pictures are shared in `assets/desktop/case/`.
The header buttons, language switch and contacts are the shared ones. It is Anna's concept for Alfa-Business and says so; names and amounts are invented. What the roles need is worded as hypotheses: no figures from the bank's customer feedback on this page. `assets/desktop/main.webp` and `main-en.webp` are shots of the same mockup,
so measure `shots[].lift` of the home card again when it changes.

**Game «Дожить до пятницы».** `friday/` is Anna's card game with its story and characters, not a case: it lives in `game` of `data.js`, outside `cases[]`, and its low
card (`renderGame`) stands on the home grid before the case named in `game.before`. Its characters (`game.cast`, five at most) are on the left, away from the drawings, so the two styles do not argue; they are scattered on purpose and go over its edges. `js/cast.js` makes them 3D with the renderer of the game page: they sway in turn, the one under the mouse turns, all of them on keyboard focus. The words of the page are in `friday/text.js` (the lines of the characters are Anna's, do not rewrite them), the pictures of the characters in `assets/friday/`.
The characters of the page are 3D from the start (`friday/cats3d.js`: one hidden WebGL canvas draws them all, each keeps its last frame), the page comes first: the models wait until it has loaded, then the ones near the screen load one by one, the one that is pointed at skips the line. A character that is pointed at, tapped or focused sways by itself with a small turn and calms down after; it cannot be turned by hand, that was Anna's decision. `NN-front.webp`, shot by `tools/shoot-cats.mjs`, stands in until the model loads and without WebGL 2: after any change of a model (`tools/pack-cats.mjs`, the back is cut off) or of the light and glaze shoot them again. The sizes in the crowd are set by hand in `CROWD`. Every character stands on the page once, in `ASIDES` or in `CROWD`. `assets/friday/NN.webp` are the drawings the models are fitted to by the packer, no page shows them.
On the badges of the game the characters are 3D too (`MODEL` in `friday/play/index.html`): on a swipe they turn a little and sway like the ones on the page (`SWAY`), and the three of the team chat sit lower than the rest (`dip`), or a gap shows between them; the still picture of each in `friday/play/cats/` is shot from the model, so after copying the game's `cats/` run `tools/shoot-cats.mjs` with the third argument. The faces after an answer are still drawings, a character without them stays 3D.
The game is in Russian and English: the page passes its language in `?lang=` and hands the current turn over on a switch. In `friday/play/` a Russian line is the key of its English version in `english.js`, so change both together; `display.js` puts names into the lines, `friday-locale.js` picks the language. English lines are adapted jokes, not translations; the spelling is American and the characters have English names, the same in `english.js` and `friday/text.js`.
`friday/play/` began as a copy of the game fitted into the page by `tools/embed-game.py` and has gone its own way since it got English: edit it here and bring new cards of the standalone game over by hand, the tool refuses to write over it. The tool also drops the cards that joke about customer data, the church and swearing: they stay in the game but not on the site, and the tool stops if their text has changed. It also adds the swipe of the badge from the ceramic version of the game.
The page tells a few endings and no more, the winning one stays a secret.

**Every case page has the same frame**, built by `js/components.js`, styled at the end of `css/styles.css`, shown on `design/`: `caseCover`
(a wide cover on the colour of the home card, under a centred title: first what was made, then the picture), `caseAbout` («[ О проекте ]», the essence in one phrase, the facts «Задача / Моя роль / Срок / Результат»),
`sectionLabel` on the first section of each part, `caseTakeaway` (a phrase from the case over 3–5 screens, right before the result). The contact buttons and the one link back to the home page come from `caseActions` (`js/shared.js`); there is no row of other cases, that was Anna's decision. The words sit in the page's `T` (`labels`, `phrase`, `facts`, `takeaway`). A fact with an empty text is not shown:
never invent one, ask Anna. No perspective mockups, no caps.

**VOC dashboard case.** `voc-dashboard/` is self-contained: copy lives in the `T` object of
`voc-dashboard/case.js`, styles in `voc-dashboard/case.css`; edit content there, not in `data.js`.
It is one story and the model for the other cases: «О проекте» for a hiring manager, then problem, the stakeholder map (`who`, `rings`), research (who said it, what it became), solution, process (the double diamond in `phases`, the log of edits with priorities, the agents, the roadmap `miles`, where `turn` marks the change of direction) and the outcome. Every block defends one thesis: its title states what the work proves (a careful process, a needed product, a grounded decision), not what the block contains, and everything under the title is evidence for it.
Every section follows from the one before; one idea appears once, so the page has no `caseTakeaway`. Plain columns (`columns()`), rows and lines carry the structure, outlined
cards are only for product screens. `tour` asks the product manager's questions over `assets/alfa/path.webp`; `REGIONS` are pixels of it. Counts, dates and sources of the work come from the public project journal: never invent one, and say plainly that the effect is not measured.
All its product data is synthetic. The page is black and white: gradients, glass (`--glass`, `--glass-edge`) and white light (`--light`, `--shine`). An accent in a scheme is the brightest, glowing part, never a colour; red and green stay on the dashboard screens and mean only bad / good. On the other cases `caseTone()` paints the second line of the title in the colour of the home card. Every home card with screens says under its text that their data is synthetic (`mock: true`); this page says it in the same words under the cover. On the case page the metric-card states are
screenshots of the real card from the synthetic demo (`assets/alfa/states/`, a dark and a light file each).

**Keep the docs in sync:** when you change the content model, fonts, theming, deploy, or file
layout, update `README.md` (and this file) in the **same change** — don't let them go stale.

## Architecture (the parts that span multiple files)

**Data-driven render.** `js/main.js` builds the whole DOM from `js/data.js` at load: `renderBio` there, the cards, the footer,
the language switch and the pointer glow from `js/components.js` (the building blocks `design/` shows too); all are nodes with `class="block …"` in `#app`. `bio.actions` are the CV / email / TG contact buttons (`buildActions()` → `.action`,
built with the shared `makeLink()` helper; `nbsp`, `makeLink`, `buildActions`, `caseActions` (the footer of a case page) and `initTheme` live in
`js/shared.js`). An email action copies the address and shows its `done` text; it never opens a mail app: the top-right header row shows only the ones flagged
`inHeader`, and `renderFooter` shows all of them as a button row under the `bio.contactTitle`
heading. There is no templating engine and no HTML for content in `index.html` (just `#app` + the
theme toggle).

Prose in both languages goes through `nbsp()`, which glues short words (the `SHORT_WORDS` set) and numbers with their
units to the next word with a non-breaking space, so they don't hang at the end of a line (висячие предлоги), and the
particles «же», «бы», «ли» to the word before. Text that a script adds later goes through it too; edit `SHORT_WORDS` to tune which words get bound.

**Type scale.** Page text uses only the `--text-*` steps of `css/styles.css`; a new size is a new level, never a near twin of
an existing one. `tools/check-tokens.mjs` guards it. The app prototypes keep their own iOS-like scales.

**Card grid.** `.covers` has 6 columns; `.cover--<id>` places a card and its pictures. The game, QR, Squeven and the drawings share their rows (`subgrid`), so the edges of the columns meet; the QR card sets the height and the drawings stay nearly square. On narrower screens the drawings move to rows of their own, four in a row with the big one in the middle. A drawing with `frames` rests on the second one. On a phone the cards go one under another, each with its own height.
`assets/alfa/dashboard.webp` (the VOC case page) and `assets/dash/` both come from the public synthetic demo (README says how).

**Reveal-on-scroll (this is the scroll model — not a carousel).** The page is a normal vertical
scroll; every block stays visible. Animatable elements get `class="reveal"` + `style="--i:<n>"`
(stagger index). `html.js .reveal` hides them (opacity 0 + translateY); an `IntersectionObserver`
in `main.js` adds `.is-in` to each `.block` once as it enters the viewport, and CSS transitions
them in with a per-element delay from `--i`. Hover micro-interactions live in a
`prefers-reduced-motion: no-preference` block in `styles.css`, inside `(hover: hover) and (pointer: fine)`; the glow of every home card follows the pointer, the photo moves too. `document.documentElement.classList.add("js")` gates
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

## Design system

Read [`docs/interface.md`](docs/interface.md) before drawing or changing any screen and go through its checklist after: hierarchy, sizes, air, colour, icons, words.

Every value comes from the tokens in `:root` of `css/styles.css`: space, radii, type, motion (durations and curves; never ease-in) and colour by meaning. Move only `transform` and `opacity`. A page's own palette sits in `:root` of its CSS;
a product screen inside a case keeps its product's values between `/* @product-screen … */` and `/* @end */`. `node tools/check-tokens.mjs` fails on
anything off the scale: run it after every CSS change and fix the CSS, not the guard. `design/` (noindex, linked from nowhere) shows every token and
component live, built by the site's own code; a new component goes there too.

## Fonts (and the Cyrillic rule)

- **Wix Madefor Display** (`--font-display`, `--display-weight`) for headings and **Manrope** (`--font-body`) for the
  rest, loaded from Google Fonts in the `<head>` of every page — change them together. The PDF sets its own.
- Keep heading tracking loose enough that Cyrillic pairs such as «кт», «ит», «за» never touch; check them zoomed in.
- Never put Russian copy in a font that lacks Cyrillic glyphs.

## Assets

Case images live in `assets/<case-id>/` as **WebP** (`cwebp -q 80`). **Figma asset URLs expire**, so images are
always pulled into the repo, never hotlinked. `assets/bio/favicon.png` and `apple-touch-icon.png` are cut from the
photo; every page shell links them, so replace them together with `photo.webp`.

## Where the design intent is recorded

`docs/superpowers/` holds the original spec (`specs/`), the implementation plan (`plans/`) and `asset-manifest.md`
(Figma node ids of the first version). They describe the first version of the home page, not the cards.
