// Screen transitions on the stage (ADR-0046 → «Переходы»): the leaving page stays in its device until the new one is in.
import { motionMs, motionEase, reducedMotion } from "../components/lib/motion.js";

const REVERSE = { push: "pop", fade: "fade", swap: "swap", none: "none" };
let running = [];

const own = step => (step?.enter === "up" ? "push" : step?.enter) || "push";

// way: forward, back or jump; a sheet step ("up") rises over its `over` page and moves with any other page like a plain step;
// from one sheet to a sheet over another page the first goes down and the second rises, as in iOS Maps ("swap").
export function transitionKind({ device, way, from, to, enterStep, leaveStep, enterOver, leaveOver }) {
  if (way === "jump" || from === to) return "none";
  if (!from) return "fade";
  if (device === "atm") return "fade";
  if (leaveStep?.enter === "up" && to === leaveOver) return "dismiss";
  if (leaveStep?.enter === "up" && enterStep?.enter === "up" && enterOver === leaveOver) return "replace";
  if (leaveStep?.enter === "up" && enterStep?.enter === "up") return "swap";
  if (enterStep?.enter === "up" && from === enterOver) return "none";
  const kind = way === "back" ? REVERSE[own(leaveStep)] : own(enterStep);
  return reducedMotion() && kind !== "none" ? "fade" : kind;
}

const SHIFTED = { transform: "translateX(-28%)", filter: "brightness(.85)" };
const REST = { transform: "none", filter: "none" };
// Keyframes of the entering and the leaving page, and whether the leaving one stays on top.
const MOVES = {
  push: { enter: [{ transform: "translateX(100%)" }, { transform: "none" }], leave: [REST, SHIFTED], leaveOnTop: false },
  pop: { enter: [SHIFTED, REST], leave: [{ transform: "none" }, { transform: "translateX(100%)" }], leaveOnTop: true },
  fade: { enter: [{ opacity: 0 }, { opacity: 1 }], leave: null, leaveOnTop: false },
  swap: { enter: [{ opacity: 0 }, { opacity: 1 }], leave: null, leaveOnTop: false },
};

const finite = a => a.effect?.getTiming().iterations !== Infinity;
const pause = el => el.getAnimations({ subtree: true }).map(a => (a.pause(), a));
// The leaving page's own motion lands at its end before the shell moves it: one motion at a time on a device.
const land = el => { for (const a of el.getAnimations({ subtree: true })) if (finite(a)) a.finish(); };

// A page under the top of its stack keeps its DOM, scroll and timers but is not seen or tapped (ADR-0055).
export function cover(page, on) {
  page.toggleAttribute("data-covered", on);
  page.inert = on;
}

const sheetOf = page => page.querySelector(":scope > .device__sheet");

// A sheet that gives way to another over a different page goes down and stays down, kept in its page; `raise` brings it back.
export function stow(page) {
  const layer = sheetOf(page);
  if (!layer) return [];
  layer.inert = true;
  layer.dataset.lowering = "all";
  return layer.getAnimations({ subtree: true }).filter(a => a.playState === "running");
}

function raise(page) {
  const layer = sheetOf(page);
  if (!layer?.hasAttribute("data-lowering")) return null;
  layer.inert = false;
  layer.removeAttribute("data-lowering");
  layer.dataset.raising = "";
  return layer;
}

// `entering` comes on top, `leaving` stays under it (keep) or goes; the entering page's own entrance holds until the move ends.
export function turn(entering, leaving, kind, keep = false) {
  const move = MOVES[kind];
  cover(entering, false);
  const held = move ? pause(entering) : [];
  if (!leaving) {
    const appear = move && entering.animate(move.enter, timing(kind));
    return track(appear ? [appear] : [], () => {}, held);
  }
  land(leaving);
  const lowered = kind === "swap" ? stow(leaving) : [];
  const flights = move ? [...carry(entering, leaving, kind), ...slide(entering, leaving, kind)] : [];
  leaving.inert = true;
  leaving.dataset.leaving = "";
  const done = () => {
    for (const f of flights) f.land();
    const sheet = kind === "swap" && raise(entering);
    if (sheet) track(sheet.getAnimations({ subtree: true }).filter(a => a.playState === "running"), () => sheet.removeAttribute("data-raising"));
    leaving.removeAttribute("data-leaving");
    for (const el of [entering, leaving]) el.style.zIndex = "";
    if (keep) cover(leaving, true);
    else leaving.remove();
  };
  if (!move) return track([], done);
  entering.style.zIndex = move.leaveOnTop ? "1" : "2";
  leaving.style.zIndex = move.leaveOnTop ? "2" : "1";
  const animations = [move.enter && entering.animate(move.enter, timing(kind)), move.leave && leaving.animate(move.leave, timing(kind)), ...flights.flatMap(f => f.animations), ...lowered].filter(Boolean);
  return track(animations, done, held);
}

// An element both pages share by `data-shared`, as the QR plate of M76 and M77, does not dissolve with its page: a stand-in of each flies between
// the two rects, one fading into the other, and the real ones show again when the move lands; Reduce Motion keeps the plain fade (ADR-0064).
function carry(entering, leaving, kind) {
  if (reducedMotion()) return [];
  const screen = entering.parentElement, box = screen.getBoundingClientRect(), k = box.width / screen.offsetWidth;
  const local = el => { const r = el.getBoundingClientRect(); return { x: (r.left - box.left) / k, y: (r.top - box.top) / k, w: r.width / k }; };
  const flights = [];
  for (const from of leaving.querySelectorAll("[data-shared]")) {
    const to = entering.querySelector(`[data-shared="${from.dataset.shared}"]`);
    if (!to || !from.getClientRects().length || !to.getClientRects().length) continue;
    const a = local(from), b = local(to);
    const standIn = (el, at) => {
      const copy = el.cloneNode(true);
      copy.removeAttribute("data-shared");
      Object.assign(copy.style, { position: "absolute", left: `${at.x}px`, top: `${at.y}px`, width: `${at.w}px`, margin: "0", zIndex: "5", pointerEvents: "none", transformOrigin: "0 0" });
      screen.append(copy);
      return copy;
    };
    const out = standIn(from, a), into = standIn(to, b);
    from.style.visibility = to.style.visibility = "hidden";
    flights.push({
      animations: [
        out.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${b.x - a.x}px, ${b.y - a.y}px) scale(${b.w / a.w})`, opacity: 0 }], timing(kind)),
        into.animate([{ transform: `translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${a.w / b.w})`, opacity: 0 }, { transform: "none", opacity: 1 }], timing(kind)),
      ],
      land: () => { out.remove(); into.remove(); from.style.visibility = to.style.visibility = ""; },
    });
  }
  return flights;
}

// Home and Payments show the same tab bar with the active pill in different slots; a copy of the pill slides from one slot to the other
// over a patch of the bar cut from the art itself with both tabs grey, and the patch fades out to let the entering page's own active tab show (ADR-0063 keeps the tab press).
const box = (style, ...children) => {
  const node = document.createElement("div");
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
// The baked pill and its light rim reach a few px past the tap box.
const PILL_RIM = 4;
const tabOf = page => page.querySelector("[data-tab-pill]")?.tabPill;
function slide(entering, leaving, kind) {
  const from = tabOf(leaving), to = tabOf(entering);
  if (reducedMotion() || !from?.ink || !to || from.active.x === to.active.x) return [];
  const [L, E] = [from.active, to.active];
  const [first, second] = L.x < E.x ? [from, to] : [to, from];
  const lo = Math.min(L.x, E.x) - PILL_RIM, hi = Math.max(L.x + L.w, E.x + E.w) + PILL_RIM, top = L.y - PILL_RIM, h = L.h + 2 * PILL_RIM;
  // Columns x0…x1 of the patch, cut from `art` at column `src`; one extra column under the next cut, so the scaled device shows no hairline between them.
  const cut = (art, x0, x1, src = x0) => box({ position: "absolute", left: `${x0 - lo}px`, top: "0", width: `${x1 - x0 + 1}px`, height: `${h}px`,
    backgroundImage: `url("${art.photo}")`, backgroundRepeat: "no-repeat", backgroundSize: `${art.size.w}px ${art.size.h}px`, backgroundPosition: `${art.size.x - src}px ${art.size.y - top}px` });
  // Each side comes from the art whose pill is on the other side; where the pills overlap, both arts hold a pill edge, so plain bar goes there.
  const seam = [second.active.x - 1, first.active.x + first.active.w + 1];
  const parts = [cut(second, lo, seam[0]), cut(first, seam[1], hi), ...(seam[1] > seam[0] ? [cut(from, ...seam, from.gap)] : [])];
  const pill = box({ position: "absolute", left: `${L.x - lo}px`, top: `${PILL_RIM}px`, width: `${L.w}px`, height: `${L.h}px`, borderRadius: `${L.h / 2}px`, background: from.ink, mixBlendMode: "multiply" });
  const patch = box({ position: "absolute", left: `${lo}px`, top: `${top}px`, width: `${hi - lo}px`, height: `${h}px`, zIndex: "5", pointerEvents: "none" }, ...parts, pill);
  entering.parentElement.append(patch);
  const total = timing(kind).duration;
  return [{
    animations: [
      pill.animate([{ transform: "none" }, { transform: `translateX(${E.x - L.x}px)` }], timing(kind)),
      patch.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.65 }, { opacity: 0 }], { duration: total, easing: "linear" }),
    ],
    land: () => patch.remove(),
  }];
}

const timing = kind => ({ duration: motionMs(kind === "fade" || kind === "swap" ? "--motion-quick" : "--motion-emphasis"), easing: motionEase("--ease-out") });

// A sheet comes over its page and rises by itself (components/organisms/sheet.js); a move still running (`after`) holds it.
export function present(page, layer, after = null) {
  page.append(layer);
  if (after) after.held.push(...pause(layer));
}

// A sheet goes down by `data-lowering`: "all" takes its scrim too, "sheet" leaves the scrim to the next sheet.
export function lower(layer, mode) {
  land(layer);
  layer.inert = true;
  layer.dataset.leaving = "";
  layer.dataset.lowering = mode;
  return track(layer.getAnimations({ subtree: true }).filter(a => a.playState === "running"), () => layer.remove());
}

// A device that goes off the stage in flow fades out in its slot.
export function leaveStage(frame) {
  frame.inert = true;
  frame.dataset.leaving = "";
  track([frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motionMs("--motion-quick"), easing: motionEase("--ease-out"), fill: "forwards" })], () => frame.remove());
}

function track(animations, done, held = []) {
  const record = { animations, done, held };
  running.push(record);
  const end = () => settle(record);
  Promise.all(animations.map(a => a.finished)).then(end, end);
  return record;
}

function settle(record, cut = false) {
  if (!running.includes(record)) return;
  running = running.filter(r => r !== record);
  record.done();
  // Cut short, the held entrance lands at its end too, so it never runs under the next move.
  for (const a of record.held) cut && finite(a) ? a.finish() : a.play();
}

// The next step does not wait: whatever still moves jumps to its end and the leaving pages go.
export function finishTransitions() {
  for (const record of running) for (const a of record.animations) a.finish();
  for (const record of [...running]) settle(record, true);
}
