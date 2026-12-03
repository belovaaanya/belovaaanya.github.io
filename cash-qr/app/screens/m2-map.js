import { StatusBar, SearchField, ButtonIcon, Chip, AtmPin, Sheet, AtmRow, TextBody, TextCaption, ButtonPrimary, motionMs, motionEase, reducedMotion } from "../components/index.js";
import { motionCss } from "./_motion.js";
import { ATMS, atmEvent } from "./_atms.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children.filter(Boolean));
  return node;
};

const MAP = new URL("./assets/atm-map.svg", import.meta.url).href;

const AMOUNT = "$1,000";
// With an amount picked (ADR-0033, M18) the ATMs that may lack it shrink to dots and their rows say so.
const likelyHas = atm => atm.cash === "Available";

// A chip is on or off; `keep` leaves an ATM on the map and in the list, the amount chip keeps them all.
const FILTERS = [
  { key: "amount", label: "Any amount", onLabel: `Cash for ${AMOUNT}` },
  { key: "plata", label: "Plata only", keep: atm => atm.owner === "Plata" },
  { key: "open", label: "Open now", keep: atm => atm.open },
  { key: "small", label: "Small bills", keep: atm => atm.small },
];

// The search finds an ATM by every word of the query in its name, place or address, case and accents aside.
const fold = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const found = (atm, query) => fold(query).split(/\s+/).filter(Boolean).every(word => fold(`${atm.name} ${atm.place} ${atm.address}`).includes(word));

export const visibleAtms = (on, query = "") => ATMS.filter(atm => FILTERS.every(f => !on.has(f.key) || !f.keep || f.keep(atm)) && found(atm, query));

const detailsOf = atm => [atm.distance, atm.hours, atm.extra].filter(Boolean).join(" · ");

// The sheet stands over the whole map, 686 px tall; peek puts it where M2 draws it, expanded lifts it under the filter chips.
const EXPANDED_TOP = 188;
const PEEK_TOP = 466;
const TRAVEL = PEEK_TOP - EXPANDED_TOP;
const SLOP = 6;
// Faster than this (px per ms) the sheet follows the flick; slower, it settles on the nearer state.
const FLICK = 0.4;
// A wheel that just scrolled the list to its top does not also close the sheet: the close waits for a fresh turn.
const WHEEL_REST = 250;
// The last row scrolls clear of the fade and of Create cash QR.
const UNDER_FADE = 104;
// Under the ATM card the map zooms in and centres the ATM between the status bar and the card's top (an assumption, prototype/README.md → «Упрощения»).
const FOCUS_ZOOM = 1.3;
const STATUS_BAR = 54;
const SCREEN = [402, 874];

const CSS = `
.m2-pin, .m2-pin > *, .m2-tag { transition: opacity var(--motion-quick) var(--ease-out), transform var(--motion-quick) var(--ease-out); }
.m2-pin[data-off], .m2-tag[data-off] { opacity: 0; transform: scale(0.5); pointer-events: none; }
.m2-tag[data-mini] { opacity: 0; }
.m2-pin > .m2-full { display: block; }
.m2-pin > .m2-mini { position: absolute; inset: 0; opacity: 0; transform: scale(0.5); }
.m2-pin[data-mini] > .m2-full { opacity: 0; transform: scale(0.5); }
.m2-pin[data-mini] > .m2-mini { opacity: 1; transform: none; }
.m2-pin[role=button] { cursor: pointer; }
.m2-pin[data-picked] { z-index: 1; transform: scale(1.27); }
.m2-row::before { content: ''; position: absolute; inset: 0 -12px; border-radius: var(--plata-radius-card); background: var(--plata-white); opacity: 0; transition: opacity var(--motion-quick) var(--ease-out); }
.m2-row[data-picked]::before { opacity: 1; }
.m2-row > * { position: relative; }

.m2-sheet { position: absolute; left: 0; top: ${EXPANDED_TOP}px; width: 100%; height: ${874 - EXPANDED_TOP}px; translate: 0 0;
  border-radius: var(--plata-radius-sheet) var(--plata-radius-sheet) 0 0; box-shadow: var(--plata-effect-shadow-sheet);
  transition: translate var(--motion-base) var(--ease-swift); }
.m2-sheet[data-sheet=peek] { translate: 0 ${TRAVEL}px; }
.m2-sheet[data-dragging] { transition: none; }
.m2-sheet > .p-sheet { height: 100%; }
.m2-sheet .p-sheet__content { flex: 1 1 0; min-height: 0; justify-content: flex-start; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; }
.m2-sheet .p-sheet__content::-webkit-scrollbar { display: none; }
.m2-sheet[data-sheet=peek] .p-sheet__content { overflow-y: hidden; touch-action: none; }
.m2-sheet .p-sheet__head { touch-action: none; }
.m2-sheet .p-sheet__head, .m2-sheet .p-sheet__grabber { user-select: none; -webkit-user-select: none; }
.m2-route { transition: opacity var(--motion-quick) var(--ease-out); }
.m2-sheet[data-sheet=expanded] .m2-route { opacity: 0; pointer-events: none; }

.m2-row > [data-m2=amount] { display: none; }
.m2-list[data-amount] .m2-row > [data-m2=amount] { display: flex; }
.m2-list[data-amount] .m2-row > [data-m2=plain] { display: none; }
.m2-row { position: relative; flex: none; --p-press-scale: 0.98; }
.m2-row[role=button] { cursor: pointer; }
.m2-empty[hidden] { display: none; }
.m2-empty { display: flex; flex-direction: column; align-items: center; gap: var(--plata-space-xs); padding: 40px 0; text-align: center; }

.m2-world { position: absolute; left: 0; top: 0; width: ${SCREEN[0]}px; height: ${SCREEN[1]}px; transform-origin: 0 0; transition: transform var(--motion-emphasis) var(--ease-in-out); }
.m2-chrome { transition: opacity var(--motion-quick) var(--ease-out); }
.m2-root[data-focus] > .m2-chrome { opacity: 0; pointer-events: none; }
.m2-root[data-focus] > .m2-sheet[data-sheet] { translate: 0 110%; transition: translate var(--motion-base-exit) var(--ease-in); }
.m2-pin[data-picked][data-off] { opacity: 1; transform: scale(1.27); }
/* The list comes back once the ATM card has gone down. */
.m2-root[data-back] > .m2-sheet { transition-delay: var(--motion-base-exit); }
.m2-root[data-still] .m2-world, .m2-root[data-still] > .m2-chrome, .m2-root[data-still] > .m2-sheet { transition: none !important; }

@media (prefers-reduced-motion: reduce) {
  .m2-pin[data-off], .m2-tag[data-off], .m2-pin[data-mini] > .m2-full, .m2-pin > .m2-mini, .m2-pin[data-picked], .m2-pin[data-picked][data-off] { transform: none; }
  .m2-world { transition: none; }
  .m2-sheet, .m2-root[data-focus] > .m2-sheet[data-sheet] { transition: opacity var(--motion-quick) var(--ease-out); }
  .m2-root[data-focus] > .m2-sheet[data-sheet] { translate: 0 ${TRAVEL}px; opacity: 0; }
}
`;

function mapCss() {
  if (document.querySelector("style[data-m2-map]")) return;
  const style = document.createElement("style");
  style.dataset.m2Map = "";
  style.textContent = CSS;
  document.head.append(style);
}

// M2 draws no client dot, so the pin wave starts from the middle of the visible map (an assumption, prototype/README.md → «Упрощения»).
const CLIENT = [201, 300];
const PIN_CENTRE = 22;

// Pins and their labels grow from the client outwards: nearest first, one stagger step per rank (motion.md → «Банкоматы на карте»), once the sheet is up; after a push the shell holds them until it ends.
function growPins(boxes) {
  const [from, to] = reducedMotion() ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "scale(0.5)" }, { opacity: 1, transform: "none" }];
  const rank = [...boxes].sort((a, b) => a.distance - b.distance);
  for (const { nodes, distance } of boxes) {
    const delay = motionMs("--motion-base") + rank.findIndex(box => box.distance === distance) * motionMs("--motion-stagger");
    for (const node of nodes) node.animate([from, to], { duration: motionMs("--motion-base"), delay, easing: motionEase("--ease-out"), fill: "backwards" });
  }
}

// The sheet rises from below the frame; under Reduce Motion it fades in.
function riseSheet(sheet) {
  const frames = reducedMotion() ? [{ opacity: 0 }, { opacity: 1 }] : [{ transform: "translateY(110%)" }, { transform: "none" }];
  sheet.animate(frames, { duration: motionMs("--motion-base"), easing: motionEase("--ease-swift"), fill: "backwards" });
}

// The grabber and the title bar take a drag or a tap; at peek the list does too, past a few px. An expanded list scrolls.
function sheetGestures({ wrapper, sheet, state, snap }) {
  const onHandle = target => !!target.closest(".p-sheet__grabber, .p-sheet__head");
  const clamp = y => Math.min(TRAVEL, Math.max(0, y));
  let g = null;
  let swallow = false;
  // The pointer leaves the sheet as it drags, so the gesture listens on the window until it ends.
  const move = e => {
    if (!g || e.pointerId !== g.id) return;
    g.dy = (e.clientY - g.y) / g.scale;
    if (!g.drag && Math.abs(g.dy) > SLOP) {
      g.drag = true;
      wrapper.setAttribute("data-dragging", "");
    }
    if (g.drag) wrapper.style.translate = `0 ${clamp(g.from + g.dy)}px`;
  };
  const end = (e, cancelled) => {
    if (!g || e.pointerId !== g.id) return;
    const { drag, from, dy, at } = g;
    g = null;
    for (const [type, fn] of [["pointermove", move], ["pointerup", up], ["pointercancel", cancel]]) removeEventListener(type, fn);
    if (!drag) return;
    swallow = true;
    setTimeout(() => { swallow = false; });
    const speed = dy / Math.max(1, e.timeStamp - at);
    const settle = cancelled ? state() : Math.abs(speed) > FLICK ? (speed < 0 ? "expanded" : "peek") : clamp(from + dy) < TRAVEL / 2 ? "expanded" : "peek";
    wrapper.removeAttribute("data-dragging");
    wrapper.style.translate = "";
    snap(settle);
  };
  const up = e => end(e, false);
  const cancel = e => end(e, true);
  sheet.addEventListener("pointerdown", e => {
    if (e.button !== 0 || (!onHandle(e.target) && state() === "expanded")) return;
    const box = wrapper.getBoundingClientRect(), scale = box.height / wrapper.offsetHeight || 1;
    // A finger that lands on a settling sheet takes it where it is.
    const from = clamp((box.top - wrapper.offsetParent.getBoundingClientRect().top) / scale - EXPANDED_TOP);
    g = { id: e.pointerId, y: e.clientY, at: e.timeStamp, from, scale, dy: 0, drag: false };
    for (const [type, fn] of [["pointermove", move], ["pointerup", up], ["pointercancel", cancel]]) addEventListener(type, fn);
  });
  // A drag's own click goes nowhere; a tap on a handle, or a click from the keyboard or assistive tech, toggles.
  sheet.addEventListener("click", e => {
    if (swallow) { e.stopPropagation(); e.preventDefault(); return; }
    if (onHandle(e.target)) snap(state() === "peek" ? "expanded" : "peek");
  }, true);
}

// M2 from board 05 (ADR-0033, ADR-0036); a tap on the Antara pin is the step's primary action — M3 shows that ATM.
export function render(ctx) {
  mapCss();
  motionCss();
  // A preview render and a return show the map as it stands, no wave.
  const arrived = ctx.preview || ctx.way === "back";
  const on = new Set();
  const at = ([left, top], node) => el("div", { position: "absolute", left: `${left}px`, top: `${top}px` }, node);
  // Every ATM, by its pin or its row, is picked on both and opens its card: M3, or M3b for a partner. A map entry sets its own context (ADR-0055).
  const select = atm => {
    pick(atm.id);
    ctx.emit("atm.selected", { atm: atmEvent(atm), account: "Cuenta", amount: null });
  };
  const tappable = (node, atm, label) => {
    if (!ctx.acts) return node;
    Object.assign(node, { tabIndex: 0, onclick: () => select(atm), onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(atm); } } });
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", label);
    return node;
  };

  const pins = new Map();
  const tags = new Map();
  for (const atm of ATMS) {
    const full = AtmPin({ owner: atm.owner, cash: atm.cash, selected: "No" });
    const mini = AtmPin({ owner: "Mini" });
    full.classList.add("m2-full");
    mini.classList.add("m2-mini");
    const pin = el("div", { position: "absolute", left: `${atm.pin[0]}px`, top: `${atm.pin[1]}px`, width: "44px", height: "44px" }, full, mini);
    pin.classList.add("m2-pin");
    pin.dataset.atmPin = atm.id;
    tappable(pin, atm, `${atm.name}, ${atm.status}`);
    if (atm.id === "antara" && ctx.acts) pin.dataset.primary = "";
    const tag = at(atm.tag, Chip({ type: "Map label", label: atm.label }));
    tag.classList.add("m2-tag");
    tag.dataset.atmTag = atm.id;
    pins.set(atm.id, pin);
    tags.set(atm.id, tag);
  }
  if (!arrived) {
    growPins(ATMS.map(atm => ({ nodes: [pins.get(atm.id), tags.get(atm.id)], distance: Math.hypot(atm.pin[0] + PIN_CENTRE - CLIENT[0], atm.pin[1] + PIN_CENTRE - CLIENT[1]) })));
  }

  const rows = new Map();
  for (const atm of ATMS) {
    const base = { status: atm.status, name: atm.name, details: detailsOf(atm), icon: "ATM pin", pin: { owner: atm.owner, cash: atm.cash, selected: "No" } };
    const likely = likelyHas(atm);
    const plain = AtmRow({ ...base, muted: "No" });
    const amount = AtmRow({ ...base, muted: likely ? "No" : "Yes", showNote: true, note: likely ? `Likely has ${AMOUNT}` : `May not have ${AMOUNT}` });
    plain.dataset.m2 = "plain";
    amount.dataset.m2 = "amount";
    const row = el("div", {}, plain, amount);
    row.className = "m2-row";
    row.dataset.atmRow = atm.id;
    tappable(row, atm, `${atm.name}, ${atm.status}`);
    if (ctx.acts) row.dataset.press = "";
    rows.set(atm.id, row);
  }
  const emptyHint = TextCaption({ style: "Footnote", tone: "Secondary", text: "Try turning a filter off" });
  const empty = el("div", {}, TextBody({ style: "Headline", tone: "Primary", text: "No ATMs like that" }), emptyHint);
  empty.className = "m2-empty";
  empty.dataset.atmEmpty = "";
  empty.hidden = true;
  const list = Sheet({ type: "List", listTitle: "ATMs nearby", content: [
    TextCaption({ style: "Footnote", tone: "Secondary", text: "Only Plata ATMs accept QR", align: "center" }),
    ...rows.values(),
    empty,
    el("div", { height: `${UNDER_FADE}px`, flex: "none" }),
  ] });
  list.querySelector(".p-sheet__close").style.visibility = "hidden";
  const content = list.querySelector(".p-sheet__content");
  content.classList.add("m2-list");
  // Tab into a row the peeking sheet hides opens the list, so the focused row is in view.
  content.addEventListener("focusin", e => { if (wrapper.dataset.sheet === "peek" && e.target.matches(":focus-visible")) snap("expanded"); });

  // Rows that stay slide to their new place, rows that come back rise in a stagger; under Reduce Motion they fade.
  function showRows(keep) {
    const scale = content.getBoundingClientRect().height / content.offsetHeight || 1;
    const items = [...rows.values(), empty];
    const before = new Map(items.filter(item => !item.hidden).map(item => [item, item.getBoundingClientRect().top]));
    for (const [id, row] of rows) row.hidden = !keep.has(id);
    empty.hidden = keep.size > 0;
    if (ctx.preview) return;
    const easing = motionEase("--ease-out");
    const shift = getComputedStyle(document.documentElement).getPropertyValue("--motion-shift").trim();
    let rank = 0;
    for (const item of items.filter(item => !item.hidden)) {
      if (!before.has(item)) {
        item.animate([{ opacity: 0, transform: `translateY(${shift})` }, { opacity: 1, transform: "none" }],
          { duration: motionMs("--motion-base"), delay: rank++ * motionMs("--motion-stagger"), easing, fill: "backwards" });
        continue;
      }
      const dy = (before.get(item) - item.getBoundingClientRect().top) / scale;
      if (dy && !reducedMotion()) item.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: motionMs("--motion-base"), easing });
    }
  }

  function showPins(keep) {
    const amount = on.has("amount");
    for (const atm of ATMS) {
      const shown = keep.has(atm.id), mini = amount && !likelyHas(atm);
      const pin = pins.get(atm.id), tag = tags.get(atm.id);
      pin.toggleAttribute("data-off", !shown);
      pin.inert = !shown;
      pin.toggleAttribute("data-mini", mini);
      tag.toggleAttribute("data-off", !shown);
      tag.toggleAttribute("data-mini", mini);
    }
  }

  const chips = FILTERS.map(f => {
    const chip = Chip({ type: "Filter", label: f.label, onClick: () => toggle(f.key) });
    chip.dataset.filter = f.key;
    chip.style.flex = "none";
    if (f.key === "amount") Object.assign(chip.style, { minWidth: "128px", justifyContent: "center" });
    return chip;
  });
  function toggle(key) {
    if (ctx.preview) return;
    if (!on.delete(key)) on.add(key);
    const f = FILTERS.find(x => x.key === key), chip = chips[FILTERS.indexOf(f)], now = on.has(key);
    chip.dataset.state = now ? "Selected" : "Default";
    chip.setAttribute("aria-pressed", String(now));
    chip.textContent = now && f.onLabel ? f.onLabel : f.label;
    chip.classList.remove("sm-m6-chip-on", "sm-m6-chip-off");
    void chip.offsetWidth;
    chip.classList.add(now ? "sm-m6-chip-on" : "sm-m6-chip-off");
    if (key === "amount") content.toggleAttribute("data-amount", now);
    refresh();
  }
  // Chips and the search narrow the same pins and rows; an empty list says which one to loosen.
  let query = "";
  function refresh() {
    const keep = new Set(visibleAtms(on, query).map(atm => atm.id));
    emptyHint.textContent = query ? "Try another address or colonia" : "Try turning a filter off";
    showPins(keep);
    showRows(keep);
  }
  const search = SearchField({ clearable: true, onInput: e => {
    if (ctx.preview) return;
    query = e.target.value.trim();
    refresh();
    if (query && wrapper.dataset.sheet === "peek") snap("expanded");
  } });
  // Enter picks the first ATM found, as a tap on its row does.
  search.querySelector("input").addEventListener("keydown", e => {
    if (e.key !== "Enter" || !ctx.acts) return;
    const first = visibleAtms(on, query)[0];
    if (first) { e.preventDefault(); select(first); }
  });

  const wrapper = el("div", {}, list);
  wrapper.className = "m2-sheet";
  wrapper.dataset.sheet = "peek";
  const grabber = list.querySelector(".p-sheet__grabber");
  Object.assign(grabber, { tabIndex: 0, onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); snap(wrapper.dataset.sheet === "peek" ? "expanded" : "peek"); } } });
  grabber.setAttribute("role", "button");
  list.dataset.draggable = "";
  const route = at([334, -62], ButtonIcon({ tone: "Map", icon: "Route", wouldDo: "Shows the route to the nearest ATM" }));
  route.className = "m2-route";
  wrapper.prepend(route);
  function snap(next) {
    wrapper.dataset.sheet = next;
    grabber.setAttribute("aria-expanded", String(next === "expanded"));
    grabber.setAttribute("aria-label", next === "expanded" ? "Collapse ATM list" : "Expand ATM list");
    route.inert = next === "expanded";
    if (next === "peek") setTimeout(() => { if (wrapper.dataset.sheet === "peek") content.scrollTop = 0; }, reducedMotion() ? 0 : motionMs("--motion-base"));
  }
  snap("peek");
  sheetGestures({ wrapper, sheet: list, state: () => wrapper.dataset.sheet, snap });
  // The wheel or a trackpad: down over a peeking sheet opens it, up at the top of the open list closes it; in between the list scrolls.
  let scrolledAt = 0;
  content.addEventListener("scroll", e => { scrolledAt = e.timeStamp; });
  wrapper.addEventListener("wheel", e => {
    const peek = wrapper.dataset.sheet === "peek";
    if (peek && e.deltaY > 0) { e.preventDefault(); snap("expanded"); scrolledAt = e.timeStamp; return; }
    if (peek) return e.preventDefault();
    if (e.deltaY < 0 && content.scrollTop <= 0 && e.timeStamp - scrolledAt > WHEEL_REST) { e.preventDefault(); snap("peek"); scrolledAt = e.timeStamp; }
  }, { passive: false });
  if (!arrived) riseSheet(wrapper);

  const strip = el("div", { position: "absolute", left: "0", top: "120px", width: "100%", boxSizing: "border-box", display: "flex", gap: "var(--plata-space-s)", padding: "4px 20px 10px", overflowX: "auto", scrollbarWidth: "none", whiteSpace: "nowrap" },
    ...chips);
  const chrome = node => { node.classList.add("m2-chrome"); return node; };
  const world = el("div", {},
    Object.assign(el("img", { position: "absolute", left: "0", top: "0", width: `${SCREEN[0]}px`, height: `${SCREEN[1]}px` }), { src: MAP, alt: "" }),
    ...pins.values(), ...tags.values());
  world.className = "m2-world";
  const root = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-gray-150)", color: "var(--plata-ink)" },
    world,
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
    chrome(el("div", { position: "absolute", left: "20px", top: "64px", width: "302px" }, search)),
    chrome(at([334, 64], ButtonIcon({ tone: "Map", icon: "Close", label: "Close map", onClick: () => ctx.back() }))),
    chrome(strip),
    wrapper,
    chrome(el("div", { position: "absolute", left: "0", top: "726px", width: "100%", height: "148px", background: "linear-gradient(rgb(255 255 255 / 0), var(--plata-white))", pointerEvents: "none" })),
    chrome(el("div", { position: "absolute", left: "20px", top: "764px", width: "362px" }, ButtonPrimary({ size: "Large", label: "Create cash QR", showIcon: false, onClick: () => ctx.emit("amount.opened", { atm: null, account: "Cuenta", amount: null }) }))),
    el("div", { position: "absolute", left: "131px", top: "861px", width: "140px", height: "5px", borderRadius: "3px", background: "var(--plata-ink)", pointerEvents: "none" }));
  root.classList.add("m2-root");

  const pick = id => { for (const node of [...pins.values(), ...rows.values()]) node.toggleAttribute("data-picked", node === pins.get(id) || node === rows.get(id)); };
  // The map pans and zooms so the ATM stands centred above the card, clamped so the map never shows its edge.
  function focusOn(id, card) {
    const atm = ATMS.find(a => a.id === id);
    if (!atm) return;
    root.dataset.focus = id;
    pick(id);
    const cardTop = SCREEN[1] - (card.offsetHeight || SCREEN[1] / 2);
    const fit = (want, size) => Math.min(0, Math.max(size - size * FOCUS_ZOOM, want));
    const x = fit(SCREEN[0] / 2 - (atm.pin[0] + PIN_CENTRE) * FOCUS_ZOOM, SCREEN[0]);
    const y = fit((STATUS_BAR + cardTop) / 2 - (atm.pin[1] + PIN_CENTRE) * FOCUS_ZOOM, SCREEN[1]);
    world.style.transform = `translate(${x}px, ${y}px) scale(${FOCUS_ZOOM})`;
  }
  function overview() {
    root.dataset.back = "";
    setTimeout(() => delete root.dataset.back, motionMs("--motion-base-exit") + motionMs("--motion-base"));
    delete root.dataset.focus;
    pick(null);
    world.style.transform = "";
  }
  // The ATM card (M3) is the shell's sheet layer over this page: while it stands, the map frames its ATM; as it goes, the same map comes back (ADR-0055).
  const sync = () => {
    const card = root.closest(".device__page")?.querySelector(':scope > .device__sheet[data-screen="m3-atm-card"]:not([data-leaving]) .p-sheet[data-atm]:not([data-leaving])');
    if (card) { if (root.dataset.focus !== card.dataset.atm) focusOn(card.dataset.atm, card); }
    else if (root.dataset.focus) overview();
  };
  queueMicrotask(() => {
    const page = root.closest(".device__page");
    if (!page) return;
    new MutationObserver(sync).observe(page, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-leaving"] });
    // Drawn with the card already over it (a deep link, M26 → M3): the map starts framed, no pan.
    root.setAttribute("data-still", "");
    sync();
    // The list is already under the card: its own rise (a fade under Reduce Motion) would show it for a moment, and the shell replays held animations.
    if (root.dataset.focus) for (const a of wrapper.getAnimations()) a.effect.updateTiming({ duration: 0 });
    void root.offsetWidth;
    root.removeAttribute("data-still");
  });
  // Back from the card drops the pick: the map names no ATM until the next tap (ADR-0055).
  root.addEventListener("resume", () => {
    ctx.state.atm = null;
    pick(null);
  });
  return root;
}
