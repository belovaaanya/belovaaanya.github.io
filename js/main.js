import { bio, cases, en as EN } from "./data.js";
import { nbsp, makeLink, buildActions, initTheme } from "./shared.js";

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

function renderBio(b) {
  const s = document.createElement("section");
  s.className = "block bio";

  // top-right action bar: header buttons (CV / TG) + the theme toggle to their right
  const actions = buildActions(b.actions.filter((a) => a.inHeader), "bio__actions");
  const toggle = document.getElementById("theme-toggle");
  actions.appendChild(langBtn);
  if (toggle) actions.appendChild(toggle);

  // Compact identity row: the first screen belongs to the lead case, as on the «Итоги 2026» page.
  const who = document.createElement("div");
  who.className = "bio__who";
  who.innerHTML =
    `<img class="bio__photo" src="${b.photo}" alt="" />` +
    `<div class="bio__id"><p class="bio__name">${b.name}</p><p class="bio__role">${b.role}</p></div>`;

  const text = document.createElement("p");
  text.className = "bio__text";
  text.textContent = nbsp(b.text);

  const inner = document.createElement("div");
  inner.className = "bio__inner";
  inner.append(reveal(who, 1), reveal(text, 2));

  s.append(reveal(actions, 0), inner);
  return s;
}

// Stat cards, as in the «Итоги 2026» hero: caption on top, big number below with a smaller unit.
function buildFacts(items, tag) {
  const list = document.createElement(tag);
  list.className = tag === "ul" ? "stats" : "facts";
  items.forEach(({ value, unit, text }) => {
    const li = document.createElement("li");
    li.className = tag === "ul" ? "stat" : "";
    const span = document.createElement("span");
    span.textContent = nbsp(text);
    const b = document.createElement("b");
    b.textContent = value;
    if (tag === "ul" && value.length > 4) b.className = "stat__word";
    if (unit) { const u = document.createElement("small"); u.textContent = unit; b.appendChild(u); }
    if (tag === "ul") li.append(span, b); else li.append(b, span);
    list.appendChild(li);
  });
  return list;
}

function renderCase(c, lead) {
  const s = document.createElement("section");
  s.className = lead ? "block case case--lead" : "block case";
  let i = 0;

  // The case title is the page's h1 on the lead case, so the thesis opens the page.
  const title = document.createElement(lead ? "h1" : "h2");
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

  if (c.facts) s.appendChild(reveal(buildFacts(c.facts, "ul"), i++));
  if (c.steps) {
    const title = document.createElement("p");
    title.className = "facts__title";
    title.textContent = nbsp(c.steps.title);
    s.append(reveal(title, i++), reveal(buildFacts(c.steps.items, "ol"), i++));
  }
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

function renderAll() {
  const b = tr(bio), cs = tr(cases);
  // the CV opens in the same language as the page
  if (LANG === "en") b.actions.forEach((a) => { if (a.href === "cv.html") a.href = "cv.html?lang=en"; });
  if (LANG === "en") cs.forEach((c) => c.links?.forEach((l) => { if (l.href === "cash-qr/" || l.href === "voc-dashboard/") l.href += "?lang=en"; }));
  app.appendChild(renderBio(b));
  cs.forEach((c, n) => app.appendChild(renderCase(c, n === 0)));
  app.appendChild(renderFooter(b));
}
renderLangBtn();
renderAll();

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

langBtn.addEventListener("click", async (e) => {
  const opt = e.target.closest("button");
  if (!opt || opt.dataset.lang === LANG) return;
  LANG = opt.dataset.lang;
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  renderLangBtn(); // the thumb slides first, while the old copy fades out
  const fade = (from, to) => app.querySelectorAll(".bio__inner, .case, .footer, .bio__actions .action").forEach(
    (n) => n.animate([{ opacity: from }, { opacity: to }], { duration: 180, easing: "ease-out", fill: to ? "none" : "forwards" }));
  if (!reduce) { fade(1, 0); await new Promise((r) => setTimeout(r, 180)); }
  const theme = document.getElementById("theme-toggle");
  document.body.insertBefore(theme, app); // rescue the toggle before clearing #app
  app.innerHTML = "";
  renderAll();
  document.querySelectorAll(".block").forEach((b) => b.classList.add("is-in", "is-instant")); // no re-reveal on switch
  sizeShowcases();
  if (!reduce) fade(0, 1);
  theme.dispatchEvent(new Event("langchange")); // theme toggle re-labels itself
  langBtn.querySelector(`[data-lang="${LANG}"]`).focus({ preventScroll: true });
});

console.log("[portfolio] rendered", cases.length, "cases (vertical scroll)");
