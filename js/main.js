import { bio, cases } from "./data.js";
import { nbsp, buildActions, initTheme } from "./shared.js";
import { swapLanguage } from "./lang-swap.js";
import { runLive } from "./live.js";
import { runModels } from "./model.js";
import { runDashes } from "./dash.js";
import { setLang, tr, reveal, box, renderCase, renderExtra } from "./components.js";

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
const asked = new URLSearchParams(location.search).get("lang"); // a shared ?lang=en link wins over the saved choice
try { LANG = asked === "en" || asked === "ru" ? asked : localStorage.getItem("lang") === "en" ? "en" : "ru"; } catch (e) { if (asked === "en") LANG = "en"; }
setLang(LANG);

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
runDashes(app);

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
  setLang(LANG);
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  if (location.search.includes("lang=")) history.replaceState(null, "", location.pathname + location.hash);
  renderLangBtn();
  toggle.dispatchEvent(new Event("langchange")); // theme toggle re-labels itself
  swapLanguage(app, buildPage());
});
