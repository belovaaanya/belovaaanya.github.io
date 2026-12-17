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

## Edit the content

All copy, links and images live in **`js/data.js`** — the only file to touch to change
content. `js/main.js` renders the bio, cases and footer from it; `js/cv.js` renders the CV page.

- `bio`:
  - `name`, `role`, `photo`
  - `actions` — contact buttons `{ label, href, variant: "ghost" | "primary", inHeader? }`. All appear
    in the **footer** under `contactTitle`; those marked `inHeader: true` also appear as the
    **top-right header buttons**. `ghost` = translucent, `primary` = solid.
  - `contactTitle` — heading above the footer buttons (e.g. `"Связаться со мной"`)
  - `text` — the bio paragraph. The first screen is `role` as a large `h1` (an array, one item per
    line; the round photo is beside it), then name and text. The first case is the lead: its title
    carries the green accent
- `en` — the **English version of the portfolio page** (the **RU | EN** switch next to the
  theme toggle). Keys are the exact Russian strings from `bio` / `cases`, values their English
  versions, written natively. A string with no entry stays Russian, so **when you edit Russian copy,
  update its key in `en` too**. The choice is saved in `localStorage` (`lang`); in English the
  «View CV» button opens `cv.html?lang=en`, and opening the CV in a language switches the page to it.
- `cases[]` — per case:
  - `title` — wrap the highlighted fragment in `**double asterisks**`
  - `img` — the image box: `w`, `h`, `bg`, `radius`, and positioned `layers` (raw Figma design px;
    `crop` = inner `[left%,top%,width%,height%]` or `null` for `object-fit:cover`). Rendered at
    design size and scaled to fit its column. Optional `alt` and `note` (caption under the image).
  - `summary` — array of paragraph strings shown under the image (one `<p>` each). Cases have no
    client pills or tags: the title, then the product, then the story
  - `links` — optional `[{ label, href }]` under the summary (live demo, journal, Figma); they open
    in a new tab, and the first one also opens on a click on the image. Add the labels to `en` too.
  - `facts` — optional `[{ value, unit?, text }]`, rendered as stat cards like the «Итоги 2026» hero
    (`.stats` / `.stat` in `styles.css`): caption on top, big number with a smaller unit, even cards step
    down; 2×2 without the step on narrow screens. Add `text` and `unit` to `en`.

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
`cash-qr.js` holds where each number sits on a screen, so check it after reshooting.

The screens are shot from the hosted prototype with `node tools/capture-qr-shots.mjs` (server on 5555 running, the list is `SHOTS`
in the script). Two drafts are drawn over it (`DRAWN`), and the Dynamic Island timer is the page in `tools/qr-screens/`, because the prototype has no
such steps. The case page puts its own moving silver under the QR, creation and confirmation
screens, so it uses shots without a background (`*-clear.webp`). Elsewhere take `qr.webp` and `confirm.webp`, the clear ones vanish on dark.

**`cash-qr/app/` has diverged from its source, do not refresh it by plain copying.** It began as a copy of `prototype/app` from the
private `plata-qr-withdrawal` repo, and the light phone screens, the QR sign with a coin, the ATM pins and statuses exist only here.
A new build copied over it brings the old dark look back. Edit the copy here, or port a source change by hand, then reshoot the screens.
The scenarios and their logic are the source's. `layer.css` / `layer.js` are the site's own: the phone layout, the `?embed` view and the
Dynamic Island. `full/` shows all scenarios; `flow/`, `qr-screen/` and `first/` are older pages linked from the PDF.

### VOC dashboard case (`voc-dashboard/`)

`voc-dashboard/index.html` is the dashboard case page (RU / EN via `?lang=en`). Unlike the main page it
keeps its copy, script and styles next to it: `voc-dashboard/case.js` (all copy in its `T` object, the
synthetic drop chart drawn as SVG) and `voc-dashboard/case.css` (on top of `css/styles.css`). The
screenshot is the shared `assets/alfa/dashboard.webp`; the metric-card states are real cards shot from the
synthetic demo, one WebP per theme in `assets/alfa/states/`. Every number on the page is synthetic.

Images are stored as **WebP** in `assets/<case-id>/` (converted from Figma PNG exports for fast
loading; conversion preserves pixel dimensions, so `crop` geometry is unaffected).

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
  focus on load, case images settle and collages assemble piece by piece, the RU | EN thumb slides while
  the copy changes in place (`js/lang-swap.js`: no reload, headings come in word by word), links underline on hover, buttons press, the photo tilts, and the theme switches
  with a circular reveal (View Transitions API, `initTheme`). Only clickable images lift on hover.
- Respects `prefers-reduced-motion` — the reveal animation, micro-interactions and theme reveal are
  disabled and everything shows.

## Layout

```
index.html          hidden theme toggle + #app + inline theme script; no content markup
cv.html             CV page shell (#cv); content from data.js `cv` (?lang=en for English)
css/styles.css      all styles: fonts, buttons, showcase, reveal, theming, responsive
css/cv.css          CV page layout + print/PDF styles
css/case-flow.css   shared parts of a case page: brief, portions of the flow, numbered comments
css/cash-qr.css     the cash QR case: ATM body, diagrams, the first-screen scene
js/data.js          ALL content — edit here (bio + cases[] + en + cv)
js/lang-swap.js     switches RU / EN in place: changes only the texts and links that differ
js/main.js          renders bio/cases/footer from data.js, scales showcase images,
                    reveal-on-scroll (IntersectionObserver)
js/cv.js            renders the CV page
js/shared.js        helpers used by both pages: nbsp(), makeLink(), buildActions(), theme toggle
tools/build-cv-pdf.mjs  regenerates assets/cv/anna-belova-cv-{ru,en}.pdf from cv.html (headless Chrome)
cash-qr/            hosted copy of the cash QR prototype (see above)
voc-dashboard/      VOC dashboard case page with its own case.js / case.css (see above)
assets/<case-id>/   case images (WebP)
serve.py            no-cache static dev server
.github/workflows/  GitHub Pages deploy (Actions workflow; retries the deploy step)
.nojekyll           serve files raw (Jekyll off)
docs/superpowers/   design spec, plan, asset manifest
CLAUDE.md           guide for AI agents working in this repo
```
