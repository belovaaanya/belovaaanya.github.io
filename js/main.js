import { bio, tiles, en as EN } from "./data.js";
import { nbsp, buildActions, initTheme } from "./shared.js";
import { swapLanguage } from "./lang-swap.js";
import { buildPart } from "./parts.js";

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

// Wrap **fragment** of the title in an accent span (after binding hanging prepositions).
function titleHTML(title) {
  return nbsp(title).replace(/\*\*(.+?)\*\*/g, '<span class="accent">$1</span>');
}

// Mark an element as reveal-on-scroll with its stagger index.
function reveal(el, i) {
  el.classList.add("reveal");
  el.style.setProperty("--i", i);
  return el;
}

function buildPicture({ as, src, light, part, focus, alt }) {
  const box = document.createElement("div");
  box.className = `tile__pic tile__pic--${as}`;
  const image = (path, theme) => {
    const img = document.createElement("img");
    if (theme) img.className = `on-${theme}`;
    if (focus) img.style.objectPosition = focus;
    Object.assign(img, { loading: light ? "eager" : "lazy", decoding: "async", src: path, alt }); // the other theme must be ready before the toggle
    return img;
  };
  if (src) box.append(...(light ? [image(src, "dark"), image(light, "light")] : [image(src)]));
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

function ctaLabel(className) {
  const label = textEl("span", className, tr("Смотреть кейс"));
  label.setAttribute("aria-hidden", "true");
  return label;
}

// Covers the whole tile; its label follows the pointer.
function caseLink({ href, title, text }) {
  const link = document.createElement("a");
  link.className = "tile__link";
  link.href = href;
  link.setAttribute("aria-label", `${tr("Смотреть кейс")}, ${(title || text).replaceAll("**", "")}`);
  link.append(ctaLabel("tile__cta"));
  return link;
}

function renderTile(t) {
  const tile = document.createElement("article");
  tile.className = ["block tile", `tile--w${t.span}`, `tile--${t.height}`, t.number && "tile--number", t.side && `tile--${t.side}`, t.hang && "tile--hang", t.solid && "tile--solid"].filter(Boolean).join(" ");
  if (t.tone) tile.dataset.tone = t.tone;
  if (t.tint) tile.style.setProperty("--tint", t.tint);

  const body = document.createElement("div");
  body.className = "tile__body";
  if (t.title) {
    const title = document.createElement(t.number ? "p" : "h2"); // a number tile repeats the name of its case
    title.className = "tile__title";
    title.innerHTML = titleHTML(t.title);
    body.append(title);
  }
  if (t.number) body.append(textEl("p", "tile__number", t.number));
  if (t.text) body.append(textEl("p", "tile__text", t.text));
  if (t.lead || t.note) {
    const foot = document.createElement("p");
    foot.className = "tile__foot";
    if (t.lead) foot.append(ctaLabel("tile__open"));
    if (t.note) foot.append(textEl("span", "tile__note", t.note));
    body.append(foot);
  }

  const inner = document.createElement("div");
  inner.className = "tile__inner";
  if (body.hasChildNodes()) inner.append(body);
  if (t.media) {
    const media = document.createElement("div");
    media.className = "tile__media";
    media.append(...t.media.map(buildPicture));
    inner.append(media);
  }
  if (t.href) inner.append(caseLink(t));
  tile.append(reveal(inner, 0));
  return tile;
}

function renderFooter(b) {
  const f = document.createElement("footer");
  f.className = "block footer";
  const title = document.createElement("h2");
  title.className = "footer__title";
  title.textContent = nbsp(b.contactTitle);
  f.append(reveal(title, 0), reveal(buildActions(b.actions, "footer__actions"), 1));
  return f;
}

/* ── boot ────────────────────────────────────────────────────────────── */

function buildPage() {
  const page = document.createElement("main");
  const b = tr(bio), ts = tr(tiles);
  // the CV opens in the same language as the page
  if (LANG === "en") b.actions.forEach((a) => { if (a.href === "cv.html") a.href = "cv.html?lang=en"; });
  if (LANG === "en") ts.forEach((t) => { if (t.href) t.href += "?lang=en"; });
  page.appendChild(renderBio(b));
  const grid = document.createElement("section");
  grid.className = "tiles";
  grid.append(...ts.map(renderTile));
  page.append(grid);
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

// The glow and the label of a tile follow the pointer, CSS eases them; on leaving, the glow goes back to its corner.
let lit = null;
function dim() {
  lit?.style.removeProperty("--x");
  lit?.style.removeProperty("--y");
  lit = null;
}
app.querySelector(".tiles").addEventListener("pointermove", (e) => {
  const inner = e.pointerType === "mouse" && e.target.closest(".tile__inner");
  if (!inner) return;
  const box = inner.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
  inner.style.setProperty("--x", `${Math.round(x)}px`);
  inner.style.setProperty("--y", `${Math.round(y)}px`);
  if (lit !== inner) dim();
  lit = inner;
});
app.querySelector(".tiles").addEventListener("pointerleave", dim);

langBtn.addEventListener("click", (e) => {
  const opt = e.target.closest("button");
  if (!opt || opt.dataset.lang === LANG) return;
  LANG = opt.dataset.lang;
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  renderLangBtn();
  toggle.dispatchEvent(new Event("langchange")); // theme toggle re-labels itself
  swapLanguage(app, buildPage());
});

console.log("[portfolio] rendered", tiles.length, "tiles");
