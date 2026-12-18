import { bio, cases, en as EN } from "./data.js";
import { nbsp, buildActions, initTheme } from "./shared.js";
import { swapLanguage } from "./lang-swap.js";
import { runLive } from "./live.js";
import { buildPart } from "./parts.js";
import { runModels } from "./model.js";

document.documentElement.classList.add("js"); // enables reveal hiding only when JS runs
// Always start at the top so blocks reveal in sequence (no mid-page restore
// leaving upper blocks hidden).
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
const app = document.getElementById("app");

/* ── language (RU / EN) ──────────────────────────────────────────────── */
// The page is written in Russian; `en` in data.js maps each Russian string to its
// English version. The choice is saved in localStorage ("lang") and shared with cv.html.
const TITLES = { ru: "Анна Белова — Продуктовый дизайнер", en: "Anna Belova — Product Designer" };
let LANG = "ru";
try { if (localStorage.getItem("lang") === "en") LANG = "en"; } catch (e) {}

// Deep-copy content, swapping every Russian string that has an English version.
function tr(v) {
  if (typeof v === "string") return LANG === "en" && EN[v] ? EN[v] : v;
  if (Array.isArray(v)) return v.map(tr);
  if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = tr(v[k]); return o; }
  return v;
}

// RU | EN segmented switch — the same control as on cv.html; the current language is highlighted.
const langBtn = document.createElement("div");
langBtn.className = "lang-switch";
langBtn.setAttribute("role", "group");
langBtn.dataset.live = "";
["ru", "en"].forEach((l) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "lang-switch__opt";
  b.dataset.lang = l;
  b.lang = l;
  b.textContent = l.toUpperCase();
  langBtn.appendChild(b);
});
function renderLangBtn() {
  langBtn.setAttribute("aria-label", LANG === "en" ? "Language" : "Язык");
  langBtn.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  document.documentElement.lang = LANG;
  document.title = TITLES[LANG];
}

/* ── helpers ─────────────────────────────────────────────────────────── */

// Mark an element as reveal-on-scroll with its stagger index.
function reveal(el, i) {
  el.classList.add("reveal");
  el.style.setProperty("--i", i);
  return el;
}

// A part of the screen that flies out of it: the same picture seen through a window of its own size.
function buildLift([x, y, w, h], [width, height], src) {
  const lift = document.createElement("span"), img = document.createElement("img");
  lift.className = "lift";
  Object.assign(lift.style, { left: `${x / width * 100}%`, top: `${y / height * 100}%`, width: `${w / width * 100}%`, height: `${h / height * 100}%` });
  Object.assign(img.style, { width: `${width / w * 100}%`, left: `${-x / w * 100}%`, top: `${-y / h * 100}%` });
  Object.assign(img, { loading: "lazy", decoding: "async", src, alt: "" });
  lift.append(img);
  return lift;
}

// Says in a word or two why this part flew out, stands right above it.
function buildNote({ note, zoom, lift: [x, y, w, h] }, [width, height]) {
  const el = textEl("span", "lift-note", note);
  el.style.setProperty("--left", `${(x + w / 2) / width * 100}%`);
  el.style.setProperty("--top", `${y / height * 100}%`);
  el.style.setProperty("--half", `${h / height * 50}%`);
  if (zoom) el.style.setProperty("--lift", zoom);
  return el;
}

function buildPicture({ as, src, model, frames, shots, size, part, focus, alt }) {
  const box = document.createElement("div");
  box.className = `pic pic--${as}`;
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
  if (part) box.append(buildPart(part, LANG, alt));
  return box;
}

function textEl(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = nbsp(text);
  return el;
}

/* ── blocks ──────────────────────────────────────────────────────────── */

function renderBio(b) {
  const s = document.createElement("section");
  s.className = "block bio";

  // top-right action bar; the language switch and the theme toggle join it once at boot
  const actions = buildActions(b.actions.filter((a) => a.inHeader), "bio__actions");

  // The role is the page's h1, one line per item.
  const title = document.createElement("h1");
  title.className = "bio__title";
  title.append(...b.role.flatMap((words, i) => {
    const line = document.createElement("span");
    line.className = "bio__line";
    const text = document.createElement("span");
    text.className = "bio__words";
    text.style.setProperty("--line", i);
    text.textContent = nbsp(words);
    line.append(text);
    return [line, " "]; // the space keeps the lines apart for screen readers
  }));

  const photo = document.createElement("img");
  photo.className = "bio__photo";
  Object.assign(photo, { src: b.photo, width: 400, height: 400, alt: "" });

  const about = document.createElement("div");
  about.className = "bio__about";
  const name = document.createElement("p");
  name.className = "bio__name";
  name.textContent = b.name;
  const text = document.createElement("p");
  text.className = "bio__text";
  text.textContent = nbsp(b.text);
  about.append(name, text);

  const inner = document.createElement("div");
  inner.className = "bio__inner";
  inner.append(title, photo, reveal(about, 4));

  s.append(reveal(actions, 0), inner);
  return s;
}

function paint(el, { fill, ink, spot }) {
  for (const [name, value] of Object.entries({ fill, ink, spot })) if (value) el.style.setProperty(`--${name}`, value);
}

function box(tag, className, ...children) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(...children.filter(Boolean));
  return el;
}

// The link covers the whole card, the pill in the corner only shows it.
function caseLink({ href, title, media }) {
  const link = document.createElement("a");
  link.className = "cover__link";
  link.href = href;
  link.setAttribute("aria-label", `${tr("Смотреть кейс")}, ${title || media[0].alt}`);
  return link;
}

function renderDrawing(t) {
  const picture = (t.src || t.frames) && buildPicture({ as: "art", ...t });
  const words = t.number && box("div", "art__words", textEl("b", "", t.number), textEl("p", "", t.text));
  const inner = box("div", "tile__inner", picture, words);
  const tile = box("article", `block tile art${t.big ? " art--big" : ""}${t.live ? " is-live" : ""}`, reveal(inner, 0));
  paint(tile, t);
  return tile;
}

function renderExtra(x, c) {
  let inner, tone = x.tone || "";
  if (x.quotes) {
    tone = "deck";
    inner = box("div", "tile__inner deck", ...x.quotes.map((q) => box("figure", "deck__card", textEl("figcaption", "", x.by), textEl("blockquote", "", `«${q}»`))));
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

function renderCase(c) {
  if (c.tiles) {
    const grid = box("section", `art-grid cover--${c.id}`, ...c.tiles.map(renderDrawing));
    grid.setAttribute("aria-label", c.title);
    return grid;
  }
  const go = c.href && textEl("span", "cover__go", tr("Смотреть кейс"));
  if (go) go.setAttribute("aria-hidden", "true");
  const row = c.number && box("div", "cover__row", box("p", "cover__fact", textEl("b", "", c.number), textEl("span", "", c.fact)), go);
  const words = row && box("div", "cover__words", c.title && textEl("h2", "cover__title", c.title), c.text && box("p", "cover__text", textEl("span", "", c.text), c.mock && "\n", c.mock && textEl("span", "", tr("Данные на экранах синтетические"))), row);
  const inner = box("div", "tile__inner", box("div", "cover__scene", ...c.media.map(buildPicture)), words, c.href && caseLink(c));
  const card = box("article", `block tile cover cover--${c.id}${c.live ? " is-live" : ""}`, reveal(inner, 0));
  if (c.still) card.dataset.still = c.still;
  paint(card, c);
  return card;
}

function renderFooter(b) {
  const f = document.createElement("footer");
  f.className = "block footer footer--light";
  const title = document.createElement("h2");
  title.className = "footer__title";
  title.textContent = nbsp(b.contactTitle);
  f.append(reveal(title, 0), reveal(buildActions(b.actions, "footer__actions"), 1));
  return f;
}

/* ── boot ────────────────────────────────────────────────────────────── */

function buildPage() {
  const page = document.createElement("main");
  const b = tr(bio), cs = tr(cases);
  // the CV opens in the same language as the page
  if (LANG === "en") b.actions.forEach((a) => { if (a.href === "cv.html") a.href = "cv.html?lang=en"; });
  if (LANG === "en") cs.forEach((c) => { if (c.href) c.href += "?lang=en"; });
  page.appendChild(renderBio(b));
  page.append(box("div", "covers", ...cs.flatMap((c) => [renderCase(c), c.extras && box("div", "extras is-live", ...c.extras.map((x) => renderExtra(x, c)))])));
  page.appendChild(renderFooter(b));
  return page;
}
renderLangBtn();
app.append(...buildPage().childNodes);
const toggle = document.getElementById("theme-toggle");
app.querySelector(".bio__actions").append(langBtn, toggle);

// Reveal each block once, as it scrolls into view. Previous blocks stay put.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) {
  document.querySelectorAll(".block").forEach((b) => b.classList.add("is-in"));
} else {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        obs.unobserve(e.target);
      });
    },
    { rootMargin: `0px 0px -${Math.min(100, Math.round(innerHeight * 0.12))}px 0px`, threshold: 0.08 } // capped, or a tall window never reveals the footer
  );
  document.querySelectorAll(".block").forEach((b) => io.observe(b));
}

initTheme();
runLive(app);
runModels(app);

// The glow of a tile follows the pointer, CSS eases it; on leaving, the glow goes back to its corner.
let lit = null;
function dim() {
  lit?.style.removeProperty("--x");
  lit?.style.removeProperty("--y");
  lit = null;
}
app.addEventListener("pointermove", (e) => {
  const inner = e.pointerType === "mouse" && e.target.closest(".tile__inner");
  if (!inner) return dim();
  const box = inner.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
  inner.style.setProperty("--x", `${Math.round(x)}px`);
  inner.style.setProperty("--y", `${Math.round(y)}px`);
  if (lit !== inner) dim();
  lit = inner;
});
app.addEventListener("pointerleave", dim);

langBtn.addEventListener("click", (e) => {
  const opt = e.target.closest("button");
  if (!opt || opt.dataset.lang === LANG) return;
  LANG = opt.dataset.lang;
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  renderLangBtn();
  toggle.dispatchEvent(new Event("langchange")); // theme toggle re-labels itself
  swapLanguage(app, buildPage());
});

console.log("[portfolio] rendered", cases.length, "cases");
