import { bio, cases, en as EN } from "./data.js";
import { nbsp, makeLink, buildActions, initTheme } from "./shared.js";
import { swapLanguage } from "./lang-swap.js";

document.documentElement.classList.add("js"); // enables reveal hiding only when JS runs
// Always start at the top so blocks reveal in sequence (no mid-page restore
// leaving upper blocks hidden).
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
const app = document.getElementById("app");

/* ── language (RU / EN) ──────────────────────────────────────────────── */
// The page is written in Russian; `en` in data.js maps each Russian string to its
// English version. The choice is saved in localStorage ("lang") and shared with cv.html.
const TITLES = { ru: "Анна Белова — Продуктовый дизайнер и аналитик", en: "Anna Belova — Product Designer & Analyst" };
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

function buildLayer(layer) {
  const [x, y, w, h] = layer.box;
  const box = document.createElement("div");
  box.className = "layer";
  box.style.cssText = `left:${x}px; top:${y}px; width:${w}px; height:${h}px; border-radius:${layer.radius}px;`;
  const img = document.createElement("img");
  img.className = "layer__img";
  img.src = layer.src;
  img.alt = "";
  img.loading = "lazy";
  if (layer.crop) {
    const [l, t, cw, ch] = layer.crop; // pre-computed cover fit, in %
    img.style.cssText = `left:${l}%; top:${t}%; width:${cw}%; height:${ch}%;`;
  } else {
    img.style.cssText = `left:0; top:0; width:100%; height:100%; object-fit:cover;`;
  }
  box.appendChild(img);
  return box;
}

function buildMedia(img) {
  const wrap = document.createElement("div");
  wrap.className = img.radius ? "showcase-wrap showcase-wrap--framed" : "showcase-wrap"; // radius 0 = free-floating layers, no frame
  if (img.layers.length > 1) wrap.classList.add("showcase-wrap--layered");
  wrap.style.aspectRatio = `${img.w} / ${img.h}`;
  const sc = document.createElement("div");
  sc.className = "showcase";
  sc.dataset.dw = img.w;
  sc.style.cssText =
    `width:${img.w}px; height:${img.h}px; border-radius:${img.radius}px;` +
    (img.bg ? `background:${img.bg};` : "");
  img.layers.forEach((l, i) => {
    const layer = buildLayer(l);
    layer.style.setProperty("--layer", i);
    if (i === 0) layer.firstChild.alt = img.alt || "";
    sc.appendChild(layer);
  });
  wrap.appendChild(sc);
  return wrap;
}

/* ── blocks ──────────────────────────────────────────────────────────── */

// Decorative chart in % of its box: the metric drops, recovers, and the photo is its last point.
const TREND = [[2, 84], [9, 79], [16, 85], [23, 82], [31, 95], [38, 89], [46, 72], [54, 75], [63, 54], [71, 57], [80, 34], [88, 28]];
const TREND_LOW = TREND.reduce((low, p) => (p[1] > low[1] ? p : low));
function buildTrend(photo) {
  const trend = document.createElement("span");
  trend.className = "bio__trend";
  trend.innerHTML =
    `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${TREND.map((p) => p.join()).join(" ")}" /></svg>` +
    `<i class="bio__low" style="left:${TREND_LOW[0]}%;top:${TREND_LOW[1]}%"></i>` +
    `<img class="bio__photo" src="${photo}" width="400" height="400" alt="" />`;
  return trend;
}

function renderBio(b) {
  const s = document.createElement("section");
  s.className = "block bio";

  // top-right action bar; the language switch and the theme toggle join it once at boot
  const actions = buildActions(b.actions.filter((a) => a.inHeader), "bio__actions");

  // The role is the page's h1, one line per item; a metric line runs on from the last one to the photo.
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
    if (i === b.role.length - 1) line.append(buildTrend(b.photo));
    return [line, " "]; // the space keeps the lines apart for screen readers
  }));

  const about = document.createElement("div");
  about.className = "bio__about";
  const name = document.createElement("p");
  name.className = "bio__name";
  name.textContent = b.name;
  const text = document.createElement("p");
  text.className = "bio__text";
  text.textContent = nbsp(b.text).replace("ИИ-", "ИИ\u2011"); // keeps «ИИ-агентами» on one line
  about.append(name, text);

  const inner = document.createElement("div");
  inner.className = "bio__inner";
  inner.append(title, reveal(about, 4));

  s.append(reveal(actions, 0), inner);
  return s;
}

// Stat cards, as in the «Итоги 2026» hero: caption on top, big number below with a smaller unit.
function buildFacts(items) {
  const list = document.createElement("ul");
  list.className = "stats";
  items.forEach(({ value, unit, text }) => {
    const li = document.createElement("li");
    li.className = "stat";
    const span = document.createElement("span");
    span.textContent = nbsp(text);
    const b = document.createElement("b");
    b.textContent = value;
    if (value.length > 4) b.className = "stat__word";
    if (unit) { const u = document.createElement("small"); u.textContent = unit; b.appendChild(u); }
    li.append(span, b);
    list.appendChild(li);
  });
  return list;
}

function renderCase(c, lead) {
  const s = document.createElement("section");
  s.className = lead ? "block case case--lead" : "block case";
  let i = 0;

  const title = document.createElement("h2");
  title.className = "case__title";
  title.innerHTML = titleHTML(c.title);
  s.appendChild(reveal(title, i++));

  // Product first: the image goes right under the title, the story below it.
  const figure = document.createElement("figure");
  figure.className = "case__media";
  const media = buildMedia(c.img);
  if (c.links) {
    const open = makeLink({ ...c.links[0], label: "" }, "case__open");
    open.setAttribute("aria-label", c.links[0].label);
    open.appendChild(media);
    figure.appendChild(open);
  } else {
    figure.appendChild(media);
  }
  if (c.img.note) {
    const note = document.createElement("figcaption");
    note.className = "case__note";
    note.textContent = nbsp(c.img.note);
    figure.appendChild(note);
  }
  s.appendChild(reveal(figure, i++));

  const body = document.createElement("div");
  body.className = "case__summary";
  c.summary.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = nbsp(t);
    body.appendChild(p);
  });
  s.appendChild(reveal(body, i++));

  if (c.links) {
    const links = document.createElement("div");
    links.className = "case__links";
    c.links.forEach((l) => links.appendChild(makeLink(l, "text-link text-link--out")));
    s.appendChild(reveal(links, i++));
  }

  if (c.facts) s.appendChild(reveal(buildFacts(c.facts), i++));
  return s;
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

/* ── scale each showcase from design px to its rendered width ─────────── */

function sizeShowcases() {
  document.querySelectorAll(".showcase").forEach((sc) => {
    const dw = parseFloat(sc.dataset.dw);
    sc.style.transform = `scale(${sc.parentElement.clientWidth / dw})`;
  });
}

/* ── boot ────────────────────────────────────────────────────────────── */

function buildPage() {
  const page = document.createElement("main");
  const b = tr(bio), cs = tr(cases);
  // the CV opens in the same language as the page
  if (LANG === "en") b.actions.forEach((a) => { if (a.href === "cv.html") a.href = "cv.html?lang=en"; });
  if (LANG === "en") cs.forEach((c) => c.links?.forEach((l) => { if (l.href === "cash-qr/" || l.href === "voc-dashboard/") l.href += "?lang=en"; }));
  page.appendChild(renderBio(b));
  cs.forEach((c, n) => page.appendChild(renderCase(c, n === 0)));
  page.appendChild(renderFooter(b));
  return page;
}
renderLangBtn();
app.append(...buildPage().childNodes);
const toggle = document.getElementById("theme-toggle");
app.querySelector(".bio__actions").append(langBtn, toggle);

sizeShowcases();
window.addEventListener("resize", sizeShowcases);
window.addEventListener("load", sizeShowcases);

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
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );
  document.querySelectorAll(".block").forEach((b) => io.observe(b));
}

initTheme();

langBtn.addEventListener("click", (e) => {
  const opt = e.target.closest("button");
  if (!opt || opt.dataset.lang === LANG) return;
  LANG = opt.dataset.lang;
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  renderLangBtn();
  toggle.dispatchEvent(new Event("langchange")); // theme toggle re-labels itself
  swapLanguage(app, buildPage());
});

console.log("[portfolio] rendered", cases.length, "cases (vertical scroll)");
