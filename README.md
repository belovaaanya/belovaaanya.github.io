# Анна Белова — Portfolio

A single-page personal portfolio for **Анна Белова (Anna Belova), product designer** — a bio
header, **case studies**, and a contact footer. Vanilla HTML/CSS/JS (ES modules), **no build
step, no framework, no dependencies**.

- **Vertical scroll with reveal-on-enter:** every block stays on the page; each fades in + slides
  up once (small stagger across its title, image and text) as it scrolls into view.
- **Dark theme only for now.** Every page sets `data-theme="dark"` on `<html>` and hides `#theme-toggle`; the light styles stay in the CSS.
- Content is **Russian and English** (RU | EN switch); the whole page is rendered from data at load — there is no
  content HTML in `index.html`.

**Live:** https://belovaaanya.github.io/

## Run locally

```bash
python3 serve.py 5555      # no-cache static server
# then open http://localhost:5555
```

`serve.py` is a `SimpleHTTPRequestHandler` that sends `Cache-Control: no-store` so edits show up
on reload. It binds `0.0.0.0`, so `python3 serve.py 8000` is reachable from other devices on the
same network at `http://<machine-LAN-IP>:8000` (second arg overrides the host). Any static server
works — there's no build step.

## Deploy

Hosted on **GitHub Pages**, deployed by a **GitHub Actions workflow**
(`.github/workflows/deploy.yml`) on every push to `main` (~1 min). The workflow uploads the repo
root as a static artifact and deploys it, **retrying the deploy step up to 3× with backoff** —
Pages' deploy backend intermittently returns a transient "Deployment failed, try again later".
You can also re-run it manually from the **Actions** tab (`workflow_dispatch`).

**New Year snow:** `js/snow.js` and `css/snow.css` put snowflakes over every page until `SEASON_END`, then they stop by themselves. To remove them for good, delete both files and the `js/snow.js` script tag in the pages.

## Edit the content

All copy, links and images live in **`js/data.js`** — the only file to touch to change
content. `js/main.js` renders the home page from it with the blocks of `js/components.js`; `js/cv.js` renders the CV page.

- `bio`:
  - `name`, `role`, `photo`
  - `actions` — contact buttons `{ label, href, variant: "ghost" | "primary", inHeader? }`. All appear
    in the **footer** under `contactTitle`; those marked `inHeader: true` also appear as the
    **top-right header buttons**. `ghost` = translucent, `primary` = solid.
  - `contactTitle` — heading above the footer buttons (e.g. `"Связаться со мной"`)
  - `text` — the bio paragraph. The header is one compact row: the round photo, `role` as the `h1`, name and text,
    so the first case shows on the first screen
- `en` — the **English version of the portfolio page** (the **RU | EN** switch next to the
  theme toggle). Keys are the exact Russian strings from `bio` / `cases` / `game`, values their English
  versions, written natively. A string with no entry stays Russian, so **when you edit Russian copy,
  update its key in `en` too**. A `?lang=en` link opens it in English, then the choice is saved in `localStorage` (`lang`); in English the
  «View CV» button opens `cv.html?lang=en`, and opening the CV in a language switches the page to it.
- `cases[]` — the home page under the bio, one big card per case: the whole interface as an illustration, then a title, a line
  and a number. `extras` adds small cards under the case, a metric that changes its state and a deck of quotes. `shots` describes
  the animation of the screens. `fill` is the card colour, `live` makes its pictures change. The fields are described
  at the top of `data.js`, the grid and the places of the pictures are in `.covers` and `.cover--<id>` in `styles.css`.

  The stat cards (`.stats` / `.stat` in `styles.css`) are used on the VOC dashboard and statement case pages.

- `game` — the card that opens `friday/` (title, text, button) with its 3D characters: `cast` lists their ids, `before` names the case it stands over.

### CV page

The header **«Смотреть CV»** button opens **`cv.html`** — a web version of the CV rendered by
`js/cv.js` from the **`cv`** object in `js/data.js`, which has two languages, `cv.ru` and `cv.en`
(each: `ui` labels, contacts, summary, `experience[]` with `{ title, text }` points, `artifacts`,
`skills`, `education`, `courses`, `languages`). The **RU / EN** switch opens `cv.html` /
`cv.html?lang=en`; write each language natively, not as a literal translation. **«Скачать PDF»**
downloads that language's static file, `assets/cv/anna-belova-cv-ru.pdf` or `-en.pdf` — the same
page printed with the `@media print` styles in `css/cv.css` (A4, classic LaTeX résumé layout; the projects section is left out). **After editing `cv`,
regenerate both PDFs:**

```bash
python3 serve.py 5555 &
node tools/build-cv-pdf.mjs   # prints with the installed Google Chrome (CHROME=… for another binary)
```

Keep each PDF at two pages: trim copy rather than shrink the print type.

### Cash QR prototype (`cash-qr/`)

`cash-qr/index.html` is the case page (RU / EN, content in `js/cash-qr.js`, flow diagrams in `js/cash-qr-flow.js`, screens in
`assets/cash-qr/`). The flow is told in portions: a short claim, its screens and comments tied to numbers on them. `PINS` in
`cash-qr.js` holds where each number sits on a screen and which area stays sharp when its comment is chosen, so check it after reshooting.
`js/portions.js` lights the areas up under the pointer, on a click, and once by itself when a portion comes into view.

The screens are shot from the hosted prototype with `node tools/capture-qr-shots.mjs` (server on 5555 running, the list is `SHOTS`
in the script). Two drafts are drawn over it (`DRAWN`), and the Dynamic Island timer is the page in `tools/qr-screens/`, because the prototype has no
such steps. The case page puts its own moving silver under the QR, creation and confirmation
screens, so it uses shots without a background (`*-clear.webp`). Elsewhere take `qr.webp` and `confirm.webp`, the clear ones vanish on dark.

**`cash-qr/app/` has diverged from its source, do not refresh it by plain copying.** It began as a copy of `prototype/app` from the
private `plata-qr-withdrawal` repo, and the light phone screens, the QR sign with a coin, the ATM pins and statuses exist only here.
A new build copied over it brings the old dark look back. Edit the copy here, or port a source change by hand, then reshoot the screens.
Text styles, colours and radii of the screens live in `cash-qr/app/tokens.css`, the parts in `cash-qr/app/components/`: change a style there,
not in one screen, so that equal things stay equal. The home card uses crops of the ATM screens (`assets/cash-qr/cover/`), renew them after a reshoot.
The scenarios and their logic are the source's. `layer.css` / `layer.js` are the site's own: the phone layout, the `?embed` view and the
Dynamic Island. `full/` shows all scenarios; `flow/`, `qr-screen/` and `first/` are older pages kept for links already sent (noindex).

### Game (`friday/`)

`friday/index.html` is the page of the card game «Дожить до пятницы» (RU / EN via `?lang=en`): the live game on the first screen, then
its idea, rules, endings, types of employee, achievements and characters that introduce themselves. The game speaks both languages (`friday/play/english.js`). Copy is in `friday/text.js`, markup and behaviour in
`friday/friday.js`, styles in `friday/friday.css`, the characters in `assets/friday/`, their 3D models in `assets/friday/3d/` (shown by `friday/cats3d.js`, packed by `tools/pack-cats.mjs`).
The game stands in an iframe from `friday/play/`. It was fitted into the page by `tools/embed-game.py` and is edited here since it got English:
new cards of the standalone game are brought over by hand, each with its English line in `play/english.js`.
The game saves its progress in `localStorage` under `dp-*` keys, apart from the site's `lang` and `theme`.

### Style

[`docs/style.md`](docs/style.md) holds the rules for buttons, nested corners and the VOC cover. Read it before adding a button or a page.
[`docs/interface.md`](docs/interface.md) holds the rules for any screen (hierarchy, sizes, air, colour, icons, words) and a checklist for people and agents.

### VOC dashboard case (`voc-dashboard/`)

`voc-dashboard/index.html` is the dashboard case page (RU / EN via `?lang=en`). Unlike the main page it
keeps its copy, script and styles next to it: `voc-dashboard/case.js` (all copy in its `T` object, the
synthetic drop chart drawn as SVG) and `voc-dashboard/case.css` (on top of `css/styles.css`). The
screen of the case is `assets/alfa/path.webp`, one tall shot of the synthetic demo for the week of the outage: `node tools/capture-dash.mjs --screen` takes it, writes
the synthetic reviews that fit the story and prints where the blocks are (`REGIONS` in `case.js`). The same run
makes the conversion funnel quieter than in the demo (`FUNNEL_SHARE`), makes `assets/alfa/cover.webp`, the same screen in a wider window down to the end of the chart, with the cashback switch off, and `cover-cashback.webp`, the same switch turned on, and prints its place for `.cover-switch` in `case.css`. The switch lets the sticker out; the rest of the cover is a link to the demo.
The shared `assets/alfa/dashboard.webp` stays for the cards; the metric-card states are real cards shot from the
synthetic demo, one WebP per theme in `assets/alfa/states/`. All product data on the page is synthetic, the figures about the work come from the project journal. `dashboard.webp` comes from
repo `voc-dashboard-releases`, commit `89df7b1`: week 17–23.05.26, chart by weeks for May, shot at 1440×1170, 1.5x.

The dashboard of the home card is the «Предприниматель» role page of the hosted synthetic demo, taken as it renders with
`node tools/capture-dash.mjs` into `assets/dash/`: the markup, only the CSS rules it uses (filtered from the source files) and the
avatars. The demo's survey funnel still waits for data, so the tool lets the demo's own funnel code draw it on synthetic counts.
`js/dash.js` loads it into a shadow root when the card comes near and translates its texts for English; rerun the tool after the demo
changes and add the English for any text it lists.

Images are stored as **WebP** in `assets/<case-id>/` (converted from Figma PNG exports for fast
loading). The browser-tab icon is cut from the photo: `assets/bio/favicon.png`, `apple-touch-icon.png`.

## Fonts

- **Wix Madefor Display** 700 for headings, **Manrope** for everything else, both from Google Fonts (linked in
  the `<head>` of every page) and both with Cyrillic.

## Theming & motion

- **Dark only for now**: the light styles and the toggle code stay, but no page shows them. The QR prototype
  follows the system theme by itself, so `js/dark-frame.js` switches its light rules off, both in the case page
  and in `cash-qr/full/`, the full-screen view the page links to.
- Colors are CSS custom properties on `:root`; light overrides live under
  `:root[data-theme="light"]` and the light media query — keep those two blocks identical.
- `<meta name="darkreader-lock">` tells the Dark Reader extension to leave the site's colors alone.
- **Micro-interactions** (block near the end of `css/styles.css`): the role and the photo come into
  focus on load, the RU | EN thumb slides while
  the copy changes in place (`js/lang-swap.js`: no reload, headings come in word by word), links underline on hover, buttons press, the photo tilts, and the theme switches
  with a circular reveal (View Transitions API, `initTheme`). The glow of every home card follows a mouse pointer; hover works only with a mouse.
- **Design system**: tokens in `:root` of `css/styles.css`, checked by `node tools/check-tokens.mjs` (exit 1 on any value off the scale;
  product screens inside a case are fenced with `@product-screen` … `@end`). The hidden page `design/` shows every token and component live.
- Respects `prefers-reduced-motion` — the reveal animation, micro-interactions and theme reveal are
  disabled and everything shows.

## Layout

```
index.html          hidden theme toggle + #app + inline theme script; no content markup
cv.html             CV page shell (#cv); content from data.js `cv` (?lang=en for English)
css/styles.css      tokens and all shared styles: fonts, buttons, home cards, reveal, theming, responsive
css/dash.css        the frame of the VOC dashboard on its home card
css/cv.css          CV page layout + print/PDF styles
css/case-flow.css   shared parts of a case page: portions of the flow, numbered comments
css/cash-qr.css     the cash QR case: ATM body, diagrams, the scene on two devices
js/data.js          ALL content — edit here (bio + cases[] + en + cv)
js/live.js          plays the home cards in turn, moves the pictures and components of a card through the same steps
js/lang-swap.js     switches RU / EN in place: changes only the texts, links and pictures that differ
js/model.js         the 3D character on a home card: peeks out from behind the phone on its card's turn; loads js/three/
                    (three.js and its loader, MIT) when the card is near
js/cast.js          makes the characters on the game card 3D with friday/cats3d.js; loads when the card is near
js/main.js          renders the home page from data.js, reveal-on-scroll (IntersectionObserver)
js/components.js    building blocks of the home page (cards, pictures, footer, RU | EN switch, pointer glow) and of the case pages
                    (cover, about with the facts, section label, takeaway)
js/dash.js          loads the captured demo dashboard into its card (shadow root) and translates it
js/dark-frame.js    keeps the embedded QR prototype dark
js/cv.js            renders the CV page
js/shared.js        helpers used by all pages: nbsp() (keeps short words and numbers off line ends, both languages), makeLink(),
                    buildActions(), caseActions(), theme toggle
js/portions.js      live comments of a case portion: light up their area on the screens
js/cash-qr.js       the cash QR case page; js/cash-qr-flow.js draws its flow diagrams
tools/build-cv-pdf.mjs  regenerates assets/cv/anna-belova-cv-{ru,en}.pdf from cv.html (headless Chrome)
tools/check-tokens.mjs  fails when a stylesheet steps off the design-system scale
tools/capture-*.mjs     reshoot the QR and statement screens and take the demo dashboard; tools/qr-screens/ draws the Dynamic Island timer
tools/embed-game.py     fits the game into friday/play/
tools/pack-cats.mjs     makes light copies of the 3D characters for friday/
tools/shoot-cats.mjs    shoots their front pictures with the shader of the page
design/             the design system, live (noindex, not linked)
cash-qr/            hosted copy of the cash QR prototype (see above)
statement/          statement export case page and its clickable prototype in app/
squeven/            Squeven case page, screens and pins in screens.js
friday/             page of the card game and the game itself in play/
bank-home/          bank home page case: light pages index.html (Russian) and en.html (English) (see CLAUDE.md)
voc-dashboard/      VOC dashboard case page with its own case.js / case.css (see above)
assets/<case-id>/   case images (WebP)
serve.py            no-cache static dev server
.github/workflows/  GitHub Pages deploy (Actions workflow; retries the deploy step)
.nojekyll           serve files raw (Jekyll off)
docs/superpowers/   design spec, plan, asset manifest
CLAUDE.md           guide for AI agents working in this repo
```
