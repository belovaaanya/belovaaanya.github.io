// The building blocks of the home page: cards, pictures, lifts, links. main.js lays them out, design/ shows each one.
// Every block takes content already in one language; tr() picks the English text from data.js when the page is in English.
import { cases, en as EN } from "./data.js";
import { nbsp, buildActions } from "./shared.js";
import { buildDash } from "./dash.js";

let LANG = "ru";
export const setLang = (lang) => { LANG = lang; };

// Deep-copy content, swapping every Russian string that has an English version.
export function tr(v) {
  if (typeof v === "string") return LANG === "en" && EN[v] ? EN[v] : v;
  if (Array.isArray(v)) return v.map(tr);
  if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = tr(v[k]); return o; }
  return v;
}

// Mark an element as reveal-on-scroll with its stagger index.
export function reveal(el, i) {
  el.classList.add("reveal");
  el.style.setProperty("--i", i);
  return el;
}

// A part of the screen that flies out of it: the same picture seen through a window of its own size.
export function buildLift([x, y, w, h], [width, height], src) {
  const lift = document.createElement("span"), img = document.createElement("img");
  lift.className = "lift";
  Object.assign(lift.style, { left: `${x / width * 100}%`, top: `${y / height * 100}%`, width: `${w / width * 100}%`, height: `${h / height * 100}%` });
  Object.assign(img.style, { width: `${width / w * 100}%`, left: `${-x / w * 100}%`, top: `${-y / h * 100}%` });
  Object.assign(img, { loading: "lazy", decoding: "async", src, alt: "" });
  lift.append(img);
  return lift;
}

// Says in a word or two why this part flew out, stands right above it.
export function buildNote({ note, zoom, lift: [x, y, w, h] }, [width, height]) {
  const el = textEl("span", "lift-note", note);
  el.style.setProperty("--left", `${(x + w / 2) / width * 100}%`);
  el.style.setProperty("--top", `${y / height * 100}%`);
  el.style.setProperty("--half", `${h / height * 50}%`);
  if (zoom) el.style.setProperty("--lift", zoom);
  return el;
}

export function buildPicture({ as, src, model, frames, shots, size, focus, alt }) {
  const box = document.createElement("div");
  box.className = `pic pic--${as}`;
  if (as === "dash") { box.append(buildDash(LANG, alt)); return box; }
  if (frames) box.classList.add("pic--frames");
  if (model) box.dataset.model = model;
  (frames || [src]).filter(Boolean).forEach((path, i) => {
    const img = document.createElement("img");
    if (focus) img.style.objectPosition = focus;
    Object.assign(img, { loading: "lazy", decoding: "async", src: path, alt: i ? "" : alt });
    if (size) img.style.aspectRatio = `${size[0]} / ${size[1]}`;
    box.append(img);
  });
  if (shots) {
    box.shots = shots.map((shot, i) => {
      const frame = shot.frame ?? i;
      const lift = shot.lift && buildLift(shot.lift, size, frames[frame]);
      const tap = shot.tap && document.createElement("i");
      if (tap) Object.assign(tap.style, { left: `${shot.tap[0] / size[0] * 100}%`, top: `${shot.tap[1] / size[1] * 100}%` });
      if (tap) tap.className = "tap";
      const note = lift && shot.note && buildNote(shot, size);
      if (lift && shot.zoom) lift.style.setProperty("--lift", shot.zoom);
      box.append(...[lift, note, tap].filter(Boolean));
      return { frame, lift, note, tap };
    });
  }
  return box;
}

export function textEl(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = nbsp(text);
  return el;
}

export function paint(el, { fill, ink, spot }) {
  for (const [name, value] of Object.entries({ fill, ink, spot })) if (value) el.style.setProperty(`--${name}`, value);
}

export function box(tag, className, ...children) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(...children.filter(Boolean));
  return el;
}

// The link covers the whole card, the pill in the corner only shows it.
export function caseLink({ href, title, media, action = "Смотреть кейс" }) {
  const link = document.createElement("a");
  link.className = "cover__link";
  link.href = href;
  link.setAttribute("aria-label", `${tr(action)}, ${title || media[0].alt}`);
  return link;
}

// A drawing or a number tile; with href it opens the work. An empty href is a place kept for a link, it shows nothing yet.
export function artLink({ href, alt, number, text }) {
  if (!href) return null;
  const link = box("a", "art__link", textEl("span", "art__chip", tr("Открыть")));
  link.href = href;
  if (/^https?:/.test(href)) { link.target = "_blank"; link.rel = "noopener"; }
  link.setAttribute("aria-label", alt || `${number} ${text}`);
  return link;
}

export function renderDrawing(t) {
  const picture = (t.src || t.frames) && buildPicture({ as: "art", ...t });
  const words = t.number && box("div", "art__words", textEl("b", "", t.number), textEl("p", "", t.text));
  const inner = box("div", "tile__inner", picture, words, artLink(t));
  const tile = box("article", `block tile art${t.big ? " art--big" : ""}${t.live ? " is-live" : ""}`, reveal(inner, 0));
  paint(tile, t);
  return tile;
}

export function renderExtra(x, c) {
  let inner, tone = x.tone || "";
  if (x.quotes) {
    tone = "deck";
    inner = box("div", "tile__inner deck", ...x.quotes.map((q) => {
      const mark = textEl("span", "deck__mark", "“"), words = textEl("blockquote", "", q);
      mark.setAttribute("aria-hidden", "true");
      if (q.length < 56) words.dataset.size = "short";
      return box("figure", "deck__card", mark, words, textEl("figcaption", "", x.by));
    }));
  } else if (x.states) {
    tone = `metric tone--${x.states[0].tone}`;
    inner = box("div", "tile__inner extra", textEl("span", "extra__label", x.label), ...x.states.map((m, i) => {
      const face = box("div", `extra__face${i ? "" : " is-on"}`, textEl("span", "extra__state", m.state),
        box("p", "extra__value", textEl("b", "", m.value), m.delta && textEl("span", m.delta.startsWith("+") ? "is-rise" : "is-fall", m.delta)), textEl("p", "extra__note", m.note));
      face.dataset.tone = m.tone;
      return face;
    }));
  } else {
    inner = box("div", "tile__inner extra",
      box("div", "extra__head", textEl("span", "extra__label", x.label), textEl("span", "extra__state", x.state)),
      box("p", "extra__reason", textEl("span", "", x.lead), textEl("b", "", x.reason)),
      textEl("p", "extra__note", x.note));
  }
  const card = box("div", `block tile extra-card extra-card--${tone}`, reveal(inner, 0));
  paint(card, { ink: c.ink });
  return card;
}

// The button of a case card: «Смотреть кейс» repeats the card's link (read once, through the link), «Кейс в процессе» is read as plain text.
export function caseButton(c) {
  if (c.href) { const go = textEl("span", "cover__go", tr(c.action || "Смотреть кейс")); go.setAttribute("aria-hidden", "true"); return go; }
  return c.soon && textEl("span", "cover__go cover__go--off", tr("Кейс в процессе"));
}

export function renderCase(c, heading = "h2") {
  if (c.tiles) {
    const grid = box("section", `art-grid cover--${c.id}`, ...c.tiles.map(renderDrawing));
    grid.setAttribute("aria-label", c.title);
    return grid;
  }
  const go = caseButton(c);
  const row = c.number && box("div", "cover__row", box("p", "cover__fact", textEl("b", "", c.number), textEl("span", "", c.fact)), go);
  const working = c.media.some((m) => m.as === "dash"); // a working interface takes the pointer, the link stays on the words
  const words = row && box("div", "cover__words", c.title && textEl(heading, "cover__title", c.title), c.text && box("p", "cover__text", textEl("span", "", c.text), c.mock && "\n", c.mock && textEl("span", "", tr("Данные на экранах синтетические"))), row, working && c.href && caseLink(c));
  const inner = box("div", "tile__inner", box("div", "cover__scene", ...c.media.map(buildPicture)), words, !working && c.href && caseLink(c));
  const card = box("article", `block tile cover cover--${c.id}${c.live ? " is-live" : ""}`, reveal(inner, 0));
  if (c.still) card.dataset.still = c.still;
  paint(card, c);
  return card;
}

// The card of the game: its characters on the left (js/cast.js turns them into 3D), its words on the right.
export function renderGame(g) {
  const cast = box("div", "cover__cast", ...g.cast.map((id) => {
    const cat = box("span", "cat", Object.assign(document.createElement("img"), { loading: "lazy", decoding: "async", width: 480, height: 480, src: `assets/friday/3d/${id}-front.webp`, alt: "" }));
    cat.dataset.id = id;
    return cat;
  }));
  const words = box("div", "cover__words", textEl("h2", "cover__title", g.title), textEl("p", "cover__text", g.text), caseButton(g));
  const card = box("article", `block tile cover cover--${g.id}`, reveal(box("div", "tile__inner", cast, words, caseLink(g)), 0));
  paint(card, g);
  return card;
}

// The grid of the home page: the cases with their extras, the game stands before the case named in `before`.
export function renderCovers(cs, g) {
  return box("div", "covers", ...cs.flatMap((c) => [c.id === g.before && renderGame(g), renderCase(c), c.extras && box("div", "extras is-live", ...c.extras.map((x) => renderExtra(x, c)))]));
}

// ── the blocks of a case page: they return markup, because the case pages are built from strings ──
// Pictures are written from the site root, as in data.js, and work from any page.
const ROOT = new URL("../", import.meta.url).href;

// A small mark over the first section of each part of the case: [ Процесс ].
export const sectionLabel = (text) => `<p class="case__label">[ ${text} ]</p>`;

// One screen, or a column of them. crop = [x, y, w, h] in pixels of `size` cuts a piece out of a wide screenshot, over = markup on top of it.
const ratio = (s) => (Array.isArray(s) ? 1 / s.reduce((sum, x) => sum + 1 / ratio(x), 0) : s.crop ? s.crop[2] / s.crop[3] : s.size[0] / s.size[1]);
function screenPiece(s) {
  if (Array.isArray(s)) return `<span class="screens__col" style="--ratio:${ratio(s).toFixed(4)}">${s.map(screenPiece).join("")}</span>`;
  const { as, src, size: [W, H], crop: [x, y, w, h] = [0, 0, W, H], alt = "", over = "" } = s;
  const cut = s.crop ? ` style="width:${(W / w * 100).toFixed(3)}%;left:${(-x / w * 100).toFixed(3)}%;top:${(-y / h * 100).toFixed(3)}%"` : "";
  return `<span class="screens__item screens__item--${as}" style="--ratio:${(w / h).toFixed(4)}"><img${cut} src="${ROOT}${src}" width="${W}" height="${H}" alt="${alt}" decoding="async">${over}</span>`;
}

// The wide cover over the title of a case, on the colour of its home card.
// The colour of a case for its heading: the card fill, or `tone` when the fill is too dark for text.
export const caseTone = (id) => { const c = cases.find((x) => x.id === id); return `--tone:${c.tone ?? c.fill}`; };
// link = a ready <a> over the whole cover; controls of a screen go into its `over` and stay outside of the link.
export function caseCover(id, screens, link = "") {
  return `<div class="case-cover case-cover--${screens[0].as}" style="--fill:${cases.find((c) => c.id === id).fill}">${link}${screens.map(screenPiece).join("")}</div>`;
}

// The essence of the case in one phrase, then the facts. A fact without a text is left out.
export function caseAbout({ label, phrase, facts, action = "" }) {
  return `<section class="block case about" aria-label="${label}">${sectionLabel(label)}<p class="about__phrase">${nbsp(phrase)}</p>
    <dl class="facts">${facts.filter(([, text]) => text).map(([name, text]) => `<div><dt>${name}</dt><dd>${nbsp(text)}</dd></div>`).join("")}</dl>${action}</section>`;
}

// The takeaway between the process and the result: a phrase over a row of 3–5 screens. The screens repeat the page, so they are silent.
export function caseTakeaway(phrase, screens) {
  const total = screens.reduce((sum, s) => sum + ratio(s), 0);
  return `<section class="takeaway" style="--total:${total.toFixed(4)};--count:${screens.length}"><div class="takeaway__screens" aria-hidden="true">${screens.map(screenPiece).join("").replaceAll("<img", '<img loading="lazy"')}</div><h2 class="takeaway__phrase">${nbsp(phrase)}</h2></section>`;
}

// The other cases before the contacts: the home cards at rest, one picture each.
const DASHBOARD = { as: "window", src: "assets/alfa/dashboard.webp" };
export function moreCases(current, lang) {
  setLang(lang);
  const cards = cases.filter((c) => c.href && c.id !== current).map((c) => {
    const { media: [{ as, frames }], ...card } = tr(c);
    const still = as === "dash" ? DASHBOARD : { as, src: frames[0] };
    return renderCase({ ...card, id: "more", live: false, still: 0, href: `${ROOT}${c.href}${lang === "en" ? "?lang=en" : ""}`, media: [{ ...still, src: ROOT + still.src, alt: "" }] }, "h3");
  });
  return box("section", "case more", textEl("h2", "case__title more__title", tr("Другие кейсы")), box("div", "more__cards", ...cards));
}

// The contact footer: white on the home page and in the game, dark on the case pages.
export function renderFooter(b, variant) {
  const f = box("footer", `block footer${variant === "light" ? " footer--light" : ""}`);
  const title = textEl("h2", "footer__title", b.contactTitle);
  f.append(reveal(title, 0), reveal(buildActions(b.actions, "footer__actions"), 1));
  return f;
}

// The RU | EN segmented switch; markLang() highlights the current language.
export function buildLangSwitch() {
  const group = box("div", "lang-switch", ...["ru", "en"].map((l) => {
    const b = textEl("button", "lang-switch__opt", l.toUpperCase());
    Object.assign(b, { type: "button", lang: l });
    b.dataset.lang = l;
    return b;
  }));
  group.setAttribute("role", "group");
  group.dataset.live = "";
  return group;
}
export function markLang(group, lang) {
  group.setAttribute("aria-label", lang === "en" ? "Language" : "Язык");
  group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}

// The glow of a card follows a mouse pointer, CSS eases it; on leaving, the glow goes back to its corner.
// The light trails the pointer reluctantly, frame by frame, and drifts back to its corner when the pointer leaves.
const LAG = 0.45; // seconds to cover two thirds of the way
export function followGlow(root) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, glows = new Map();
  let frame = 0, last = 0;
  const put = (inner, g) => { inner.style.setProperty("--x", `${g.x.toFixed(1)}px`); inner.style.setProperty("--y", `${g.y.toFixed(1)}px`); };
  const clear = (inner) => { inner.style.removeProperty("--x"); inner.style.removeProperty("--y"); glows.delete(inner); };
  const step = (now) => {
    const k = 1 - Math.exp(-Math.min(0.05, (now - last) / 1000) / LAG);
    last = now;
    let moving = false;
    glows.forEach((g, inner) => {
      if (Math.hypot(g.tx - g.x, g.ty - g.y) < 0.5) { if (!g.on) clear(inner); return; }
      g.x += (g.tx - g.x) * k; g.y += (g.ty - g.y) * k; moving = true;
      put(inner, g);
    });
    frame = moving ? requestAnimationFrame(step) : 0;
  };
  const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); } };
  const rest = (inner) => ({ x: inner.clientWidth, y: 0 });
  const leave = (except) => glows.forEach((g, inner) => {
    if (inner === except || !g.on) return;
    if (calm) return clear(inner);
    Object.assign(g, { on: false, tx: rest(inner).x, ty: 0 });
  });
  root.addEventListener("pointermove", (e) => {
    const inner = e.pointerType === "mouse" && e.target.closest(".tile__inner");
    leave(inner);
    if (!inner) return wake();
    const r = inner.getBoundingClientRect(), tx = e.clientX - r.left, ty = e.clientY - r.top;
    const g = glows.get(inner) || { ...rest(inner) };
    glows.set(inner, Object.assign(g, { on: true, tx, ty }, calm && { x: tx, y: ty }));
    if (calm) return put(inner, g);
    wake();
  });
  root.addEventListener("pointerleave", () => { leave(null); wake(); });
}
