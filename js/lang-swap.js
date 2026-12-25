// Switches the page language in place: only text, links and translated pictures change, so scroll and focus stay.
// `fresh` is the same markup in the other language; nodes marked data-live belong to the page alone.

const LEAVE = 140, ENTER = 420, WORD_STEP = 28, DIM = 0.18, EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";
const HEADINGS = "h1, h2";
const BLOCKS = ".tile, .voc-shot, .state, .chapter, .fig, .shot, .qr-proto, .stat, .card, .node, .rnode";
const ATTRS = ["href", "alt", "aria-label", "title", "lang", "download", "aria-current", "data-size", "x", "width"];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

const parts = (n) => [...n.childNodes].filter((c) => !(c.nodeType === 1 && c.hasAttribute("data-live")));
const sameShape = (a, b) => a.length === b.length && a.every((n, i) => n.nodeName === b[i].nodeName);

// Walks both trees and returns what has to change: { at: element to animate, apply }.
function diff(live, fresh, out = []) {
  for (const name of fresh.nodeType === 1 ? ATTRS : []) { // a page may pass a fragment, it has no attributes
    const value = fresh.getAttribute(name);
    if (live.getAttribute(name) === value) continue;
    out.push({ apply: () => (value === null ? live.removeAttribute(name) : live.setAttribute(name, value)) });
  }
  if (live.nodeName === "IFRAME" && live.getAttribute("src") !== fresh.getAttribute("src")) {
    out.push({ apply: () => live.replaceWith(document.importNode(fresh, true)) }); // a new src would add a history entry
    return out;
  }
  if (live.nodeName === "IMG" && live.getAttribute("src") !== fresh.getAttribute("src")) {
    out.push({ apply: () => live.setAttribute("src", fresh.getAttribute("src")) });
  }
  const a = parts(live), b = parts(fresh);
  if (!sameShape(a, b)) {
    out.push({ at: live, apply: () => { a.forEach((n) => n.remove()); live.prepend(...b.map((n) => document.importNode(n, true))); } });
    return out;
  }
  a.forEach((n, i) => {
    if (n.nodeType === 1) diff(n, b[i], out);
    else if (n.data !== b[i].data) out.push({ at: n.parentElement, apply: () => { n.data = b[i].data; } });
  });
  return out;
}

const blockOf = (el) => {
  if (el.ownerSVGElement) return el.ownerSVGElement;
  while (getComputedStyle(el).display === "inline" && el.parentElement) el = el.parentElement;
  return el;
};
const onScreen = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
const revealed = (el) => !el.closest(".block:not(.is-in)");

let running = [], unsplit = [], turn = 0;
function settle() {
  running.forEach((a) => a.cancel());
  unsplit.forEach((restore) => restore());
  running = []; unsplit = [];
}
const play = (el, frames, options) => { const a = el.animate(frames, { easing: EASE, ...options }); running.push(a); return a; };

function splitWords(heading) {
  const words = [], walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT), texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach((text) => {
    const pieces = text.data.split(/( +)/).filter(Boolean).map((piece) => {
      if (!piece.trim()) return document.createTextNode(piece);
      const word = document.createElement("span");
      word.textContent = piece;
      words.push(word);
      return word;
    });
    if (!pieces.length) return;
    text.replaceWith(...pieces);
    unsplit.push(() => { pieces[0].before(text); pieces.forEach((p) => p.remove()); });
  });
  return words;
}

function enter(el) {
  const delay = Math.max(0, Math.min(1, el.getBoundingClientRect().top / innerHeight)) * 140;
  const from = { offset: 0, opacity: DIM, filter: "blur(5px)" };
  if (!el.closest(HEADINGS)) return play(el, [{ ...from, transform: "translateY(6px)" }], { duration: ENTER, delay, fill: "backwards" });
  splitWords(el).forEach((word, i) => play(word, [from], { duration: ENTER, delay: delay + i * WORD_STEP, fill: "backwards" }));
}

// Resolves to false when a newer switch took over.
export async function swapLanguage(root, fresh, onSwap) {
  const mine = ++turn;
  settle();
  const changes = diff(root, fresh);
  const apply = () => { changes.forEach((c) => c.apply()); onSwap?.(); };
  if (calm.matches) { apply(); return true; }

  const all = new Set(changes.filter((c) => c.at).map((c) => blockOf(c.at)));
  const texts = [...all].filter((el) => {
    for (let p = el.parentElement; p; p = p.parentElement) if (all.has(p)) return false;
    return true;
  });
  texts.filter((el) => onScreen(el) && revealed(el))
    .forEach((el) => play(el, [{ offset: 1, opacity: DIM }], { duration: LEAVE, fill: "forwards", easing: "ease-out" }));
  await new Promise((r) => setTimeout(r, LEAVE));
  if (mine !== turn) return false;

  const top = (el) => el.getBoundingClientRect().top;
  const blocks = [...root.querySelectorAll(BLOCKS)].filter((el) => !el.parentElement.closest(BLOCKS) && onScreen(el) && revealed(el));
  const before = new Map(blocks.map((el) => [el, top(el)]));
  const anchor = scrollY > 0 && [...root.querySelectorAll("h1, h2, h3, p, li, figure")].find((el) => top(el) >= 0);
  const anchorTop = anchor && top(anchor);
  settle();
  document.documentElement.style.overflowAnchor = "none"; // we hold the place ourselves, the browser must not do it twice
  apply();
  if (anchor && anchor.isConnected) window.scrollBy({ top: top(anchor) - anchorTop, behavior: "instant" });
  before.forEach((was, el) => {
    const shift = was - top(el);
    if (el.isConnected && Math.abs(shift) > 1) play(el, [{ offset: 0, transform: `translateY(${shift}px)` }], { duration: ENTER });
  });
  texts.filter((el) => el.isConnected && onScreen(el) && revealed(el)).forEach(enter);
  await Promise.allSettled(running.map((a) => a.finished));
  if (mine !== turn) return false;
  settle();
  document.documentElement.style.overflowAnchor = "";
  return true;
}

// Turns the RU | EN links of a page into an in-place switch; new-tab clicks keep working as links.
export function onLanguageLink(root, change) {
  root.addEventListener("click", (e) => {
    const link = e.target.closest("a.lang-switch__opt");
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (link.hasAttribute("aria-current")) return;
    history.replaceState(null, "", link.href);
    change(link.lang);
  });
}
