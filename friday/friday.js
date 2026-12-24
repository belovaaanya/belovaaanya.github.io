import { bio, en as EN } from "../js/data.js";
import { nbsp, caseActions, initTheme } from "../js/shared.js";
import { swapLanguage, onLanguageLink } from "../js/lang-swap.js";
import { CAST, T } from "./text.js";
import { createCats3D } from "./cats3d.js";

const PICTURES = "../assets/friday/3d/"; // the models seen from the front, so the change to 3D does not show
const SCALES = [
  "M23 3L7 23h10l-3 14 19-21H22z",
  "M2 20C10 6 30 6 38 20C30 34 10 34 2 20zM20 13a7 7 0 1 0 0 14a7 7 0 1 0 0-14z",
  "M20 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16zM4 37a16 14 0 0 1 32 0z",
  "M20 4a16 16 0 1 0 0 32a16 16 0 1 0 0-32zM17 12h6v16h-6z",
];
const ENDINGS = [["lighthouse", 0], ["bali", 0], ["ai", 1], ["threat", 1], ["nanny", 2], ["audit", 3]]; // the picture of the game and the scale that led there
const WIN_ICONS = [
  "M4 20c6-10 18-10 24 0c-6 10-18 10-24 0zM28 20l8-7v14zM12 18.5v.1",
  "M20 6a14 14 0 1 0 0 28a14 14 0 1 0 0-28zM20 15a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM9 13c6-5 16-5 22 0",
  "M7 10h26v23H7zM7 17h26M14 6v7M26 6v7M17 25h6",
  "", // the gradient is its own icon
  "M12 25h16l-2 10H14zM20 25V13M20 17c-8 0-10-4-10-9c7 0 10 3 10 9zM20 14c0-6 3-9 10-9c0 6-3 9-10 9z",
  "M4 20c7-12 25-12 32 0c-7 12-25 12-32 0zM20 15a5 5 0 1 0 0 10a5 5 0 1 0 0-10z",
  "M6 21h28v13H6zM6 27c4 3 6-2 9 0s6 2 10 0s6 2 9 0M13 21v-7M20 21v-7M27 21v-7M13 9v.1M20 9v.1M27 9v.1",
  "M9 18h22v17H9zM13 18v-5a7 7 0 0 1 14 0v5",
];
const ASIDES = { idea: [["21", "6%", 30, 138, -9], ["06", "54%", 0, 132, 8]], rules: [["19", "44%", 8, 152, -7]], path: [["05", "4%", 20, 134, 6], ["07", "54%", 2, 140, -8]], wins: [["04", "44%", 2, 168, 7]] };
const CROWD = { "09": 1.5, 26: 1.42, 23: 1.36, 10: 1.3, 12: 1.2, 25: 1.12, 13: 1.08, 11: 1.04, 15: 1, 17: 0.98, "08": 0.97, "02": 0.96, "01": 0.94, 14: 0.9, 18: 0.84, 16: 0.82, 24: 0.8, 22: 0.72, 20: 0.7 }; // the funniest are the biggest
const touch = matchMedia("(hover: none)").matches;
const cats = createCats3D({ still: matchMedia("(prefers-reduced-motion: reduce)") });

const shape = (d) => `<svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
const drawn = (d) => `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const speech = (lang, id) => { const [name, role, line] = CAST[lang][id]; return `${name}, ${role}. ${line}`; };
const cat = (lang, [id, x, y, w, turn]) => `<button type="button" class="cat" data-id="${id}" style="--x:${x};--y:${y}px;--w:${w}px;--turn:${turn}deg;--side:${turn < 0 ? -1 : 1}" aria-label="${speech(lang, id)}"><img src="${PICTURES}${id}-front.webp" width="480" height="480" alt="" loading="lazy" decoding="async"></button>`;

let picked = 1;
// Every answer spends one scale and feeds another, the reply of Timur comes months later.
const fork = (lang) => {
  const t = T[lang], [name, role] = CAST[lang]["03"];
  const move = (i, up) => `<span class="${up ? "is-up" : "is-down"}">${shape(SCALES[i])}${t.scale[i][0]} <b role="img" aria-label="${up ? t.more : t.less}">${up ? "↑" : "↓"}</b></span>`;
  return `<div class="fork"><div class="fork__ask">${cat(lang, ["03", 0, 0, 168, 6])}<div><small>${name}, ${role}</small><p>${nbsp(t.ask)}</p></div></div>
    <div class="fork__answers">${t.answers.map(([answer], i) => `<div><button type="button" class="fork__pick" data-pick="${i}" aria-pressed="${i === picked}">${i ? "" : "← "}${answer}${i ? " →" : ""}</button><p class="fork__moves">${move(0, !i)}${move(2, !!i)}</p></div>`).join("")}</div>
    <div class="fork__later" aria-live="polite"><small>${t.later}</small><p>${nbsp(t.answers[picked][1])}</p></div></div>`;
};

// Pure markup of the page in one language; the crowd is filled later, it depends on the width.
function build(lang) {
  const t = T[lang], page = document.createElement("template");
  const part = ([title, lead], body, aside) => `<section class="part${aside ? " part--side" : ""}"><div class="part__head"><h2>${nbsp(title)}</h2><p class="part__lead">${nbsp(lead)}</p></div>${aside ? `<div class="part__aside">${aside.map((c) => cat(lang, c)).join("")}</div>` : ""}${body}</section>`;
  page.innerHTML = `
  <section class="stage"><header class="top">
      <a class="action action--ghost" href="../${lang === "en" ? "?lang=en" : ""}">← ${t.back}</a><h1>${nbsp(t.title)}</h1>
      <div class="lang-switch">${["ru", "en"].map((l) => `<a class="lang-switch__opt" lang="${l}" href="${l === "en" ? "?lang=en" : "./"}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("")}</div>
    </header><iframe class="game" src="play/index.html?lang=${lang}" title="${t.frame}"></iframe>
    <p class="stage__note"><a class="text-link" href="play/index.html?lang=${lang}&amp;office=1">${nbsp(t.office)}</a></p></section>
  ${part(t.idea, "", ASIDES.idea)}
  ${part(t.scales, `<div class="scales">${t.scale.map(([name, low, high], i) => `<div>${shape(SCALES[i])}<h3>${name}</h3><p><b>${t.low}</b> ${nbsp(low)}</p><p><b>${t.high}</b> ${nbsp(high)}</p></div>`).join("")}</div>`)}
  ${part(t.rules, `${fork(lang)}<div class="rules">${t.rule.map(([title, text]) => `<div><h3>${nbsp(title)}</h3><p>${nbsp(text)}</p></div>`).join("")}</div>`, ASIDES.rules)}
  ${part(t.path, `<ol class="path">${t.grades.map(([grade, team], i) => `<li${i > 2 ? ' class="has-team"' : ""}><i></i><div><b>${grade}</b>${team ? `<span>${team}</span>` : ""}${i === 0 ? `<p class="path__scales">${SCALES.slice(0, 3).map(shape).join("")}</p>` : ""}${i === 3 ? `<p class="path__new">${shape(SCALES[3])}${t.budget}</p>` : ""}</div></li>`).join("")}</ol><div class="twist"><h3>${nbsp(t.twist[0])}</h3><p>${nbsp(t.twist[1])}</p></div>`, ASIDES.path)}
  ${part(t.endings, `<ul class="endings">${t.ending.map(([why, title, text], i) => `<li><img src="play/cats/end-${ENDINGS[i][0]}.webp" alt="" loading="lazy" decoding="async"><div><p class="endings__why">${shape(SCALES[ENDINGS[i][1]])}${why}</p><h3>${nbsp(title)}</h3><p>${nbsp(text)}</p></div></li>`).join("")}</ul>`)}
  ${part(t.wins, `<ul class="wins">${t.win.map((name, i) => `<li${i === t.win.length - 1 ? ' class="is-secret"' : ""}><button type="button" class="win" data-win="${i}" aria-label="${name}. ${t.why[i]}"><i${WIN_ICONS[i] ? "" : ' class="is-gradient"'}>${WIN_ICONS[i] && drawn(WIN_ICONS[i])}</i><span>${nbsp(name)}</span></button></li>`).join("")}</ul>`, ASIDES.wins)}
  ${part([t.cast[0], t.cast[touch ? 2 : 1]], `<div class="crowd" data-live></div><p class="fine">${nbsp(t.fine)}</p>`)}
  <footer class="footer footer--light"><h2 class="footer__title">${tr(bio.contactTitle, lang)}</h2></footer>`;
  page.content.querySelector(".footer").append(caseActions(bio, (s) => tr(s, lang), lang));
  return page.content;
}
const tr = (s, lang) => (lang === "en" && EN[s]) || s;

// Every cat drops at random until it finds a free place. The seed is fixed, so the crowd looks the same on every visit.
function scatter(width) {
  let seed = 29;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const base = Math.min(150, Math.max(84, width * 0.17)), placed = [];
  const cats = Object.entries(CROWD).map(([id, size]) => ({ id, w: base * size })).sort((a, b) => b.w - a.w);
  let height = (cats.reduce((sum, c) => sum + c.w * c.w, 0) / width) * 1.75;
  for (const c of cats) {
    for (let tries = 0; ; tries++) {
      if (tries > 400) { height += 24; tries = 0; }
      const x = random() * (width - c.w), y = random() * (height - c.w);
      if (placed.some((p) => Math.hypot(x + c.w / 2 - p.x - p.w / 2, y + c.w / 2 - p.y - p.w / 2) <= (c.w + p.w) * 0.53)) continue;
      placed.push({ ...c, x, y });
      break;
    }
  }
  const top = Math.min(...placed.map((p) => p.y)), bottom = Math.max(...placed.map((p) => p.y + p.w));
  return { height: bottom - top, places: placed.sort((a, b) => a.y - b.y).map((p) => [p.id, `${Math.round(p.x)}px`, Math.round(p.y - top), Math.round(p.w), Math.round(random() * 44 - 22)]) };
}

let LANG = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru";
function setLanguage(lang) {
  LANG = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  document.documentElement.lang = lang;
  document.title = `${T[lang].title} — ${lang === "en" ? "Anna Belova" : "Анна Белова"}`;
}

const app = document.getElementById("app");
setLanguage(LANG);
app.append(build(LANG));
const toggle = document.getElementById("theme-toggle");
app.querySelector(".top").append(toggle);
initTheme();

const crowd = app.querySelector(".crowd");
let drawnFor = 0;
function fillCrowd() {
  const width = crowd.clientWidth;
  if (width === drawnFor) return;
  drawnFor = width;
  const focused = crowd.contains(document.activeElement) && document.activeElement.dataset.id;
  const { height, places } = scatter(width);
  crowd.style.height = `${height}px`;
  crowd.innerHTML = places.map((p) => cat(LANG, p)).join("");
  cats?.watch(crowd);
  if (focused) crowd.querySelector(`[data-id="${focused}"]`).focus({ preventScroll: true });
}

const bubble = document.getElementById("bubble");
let speaker = null;
function hush() {
  speaker?.classList.remove("is-on");
  if (speaker) cats?.calm(speaker);
  speaker = null;
  bubble.hidden = true;
}
function say(el) {
  if (el === speaker) return;
  hush();
  speaker = el;
  el.classList.add("is-on");
  if (el.matches(".cat")) cats?.sway(el);
  const [name, role, line] = CAST[LANG][el.dataset.id] ?? [];
  bubble.innerHTML = name ? `<small>${name}, ${role}</small>${nbsp(line)}` : nbsp(T[LANG].why[el.dataset.win]);
  bubble.hidden = false;
  const r = (el.querySelector("i") ?? el).getBoundingClientRect(), w = bubble.offsetWidth, h = bubble.offsetHeight, page = document.documentElement.clientWidth;
  const middle = r.left + r.width / 2, left = Math.min(Math.max(16, middle - w / 2), page - w - 16), above = r.top - h > 24;
  bubble.style.left = `${left + scrollX}px`;
  bubble.style.top = `${(above ? r.top - h - 12 : r.bottom + 12) + scrollY}px`;
  bubble.style.setProperty("--tail", `${Math.min(Math.max(24, middle - left), w - 24)}px`);
  bubble.classList.toggle("is-below", !above);
}
const speakerAt = (e) => e.target.closest?.(".cat, .win");
const sayOrHush = (el) => (el ? say(el) : hush());
let mouse = "";
document.addEventListener("pointerover", (e) => {
  const place = `${e.screenX} ${e.screenY}`, scrolled = place === mouse; // the page moved under a still mouse
  mouse = place;
  if (e.pointerType === "mouse" && !(scrolled && document.activeElement === speaker)) sayOrHush(speakerAt(e));
});
document.documentElement.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hush(); });
document.addEventListener("click", (e) => sayOrHush(speakerAt(e)));
document.addEventListener("focusin", (e) => { const el = speakerAt(e); if (el?.matches(":focus-visible")) say(el); });
document.addEventListener("focusout", (e) => { if (speakerAt(e) === speaker) hush(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") hush(); });

fillCrowd();
cats?.watch(app);
let pageWidth = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === pageWidth) return; // a phone hides its address bar
  pageWidth = innerWidth;
  hush();
  fillCrowd();
});

app.addEventListener("click", (e) => {
  const pick = e.target.closest("[data-pick]");
  if (!pick) return;
  picked = Number(pick.dataset.pick);
  app.querySelectorAll("[data-pick]").forEach((el) => el.setAttribute("aria-pressed", String(el === pick)));
  app.querySelector(".fork__later p").textContent = nbsp(T[LANG].answers[picked][1]);
});

onLanguageLink(app, (lang) => {
  window.fridayTurn = app.querySelector(".game").contentWindow.fridaySnapshot?.(); // the game takes the same turn back in the other language
  hush();
  setLanguage(lang);
  toggle.dispatchEvent(new Event("langchange"));
  crowd.querySelectorAll(".cat").forEach((el) => el.setAttribute("aria-label", speech(lang, el.dataset.id)));
  swapLanguage(app, build(lang));
});
