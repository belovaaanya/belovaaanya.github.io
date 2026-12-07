// Portfolio layer over the copied prototype: phone layout and the embedded view (?embed) of the case page.
import manifest from "./scenarios/manifest.js";
import { createModel } from "./shell/model.js";

const embed = new URLSearchParams(location.search).has("embed");
const narrow = matchMedia("(max-width: 700px)");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const SIZE = { phone: [402, 874], atm: [540, 960] };
const GAP = embed ? 120 : 56, SIDE = 24, TOP = embed ? 48 : 28, BELOW = embed ? 120 : 62;
const model = createModel(manifest);
const root = document.documentElement;
const stage = document.querySelector(".stage");
const toggle = name => document.querySelector(`[data-toggle="${name}"]`);
const isOpen = name => toggle(name).getAttribute("aria-pressed") === "true";
const close = name => { if (isOpen(name)) toggle(name).click(); };
let current = "phone";

const bar = document.createElement("div");
bar.className = "device-switch";
for (const [device, label] of [["phone", "Phone"], ["atm", "ATM"]]) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.show = device;
  b.textContent = label;
  b.addEventListener("click", () => show(device));
  bar.append(b);
}
document.querySelector(".topbar__title").after(bar);

// On the case page the devices are named, the ATM gets a body with a scanner and a cash slot, and a dashed QR link joins them.
function decorate() {
  const devices = document.querySelector(".devices");
  if (!embed || !devices?.querySelector(".device--atm") || devices.querySelector(".qr-link")) return;
  const ru = new URLSearchParams(location.search).get("lang") === "ru";
  for (const [device, label] of [["phone", ru ? "Телефон клиента" : "Customer’s phone"], ["atm", ru ? "Банкомат Plata" : "Plata ATM"]]) {
    const p = document.createElement("p");
    p.className = "device-label";
    p.textContent = label;
    devices.querySelector(`.device--${device}`)?.append(p);
  }
  const body = document.createElement("div");
  body.className = "atm-body";
  body.setAttribute("aria-hidden", "true");
  body.innerHTML = '<i class="atm-body__scanner"></i><i class="atm-body__slot"></i>';
  devices.querySelector(".device--atm")?.append(body);
  const link = document.createElement("div");
  link.className = "qr-link";
  link.setAttribute("aria-hidden", "true");
  link.textContent = "QR";
  devices.append(link);
}

function mark(device) {
  current = device;
  for (const b of bar.children) b.setAttribute("aria-pressed", String(b.dataset.show === device));
}

function show(device, behavior = "smooth") {
  mark(device);
  if (narrow.matches) stage.scrollTo({ left: device === "atm" ? stage.clientWidth : 0, behavior: calm.matches ? "instant" : behavior });
}

function size() {
  if (!narrow.matches && !embed) return;
  const w = stage.clientWidth - 2 * SIDE, h = stage.clientHeight - TOP - BELOW;
  const fit = ([dw, dh]) => Math.min(1, w / dw, h / dh);
  const both = fit([SIZE.phone[0] + SIZE.atm[0] + GAP, SIZE.atm[1]]);
  for (const device in SIZE) root.style.setProperty(`--s-${device}`, narrow.matches ? fit(SIZE[device]) : both);
  show(current, "instant");
}

// The acting device comes into view on every step.
function follow() {
  decorate();
  const { scenario, step } = document.body.dataset;
  const device = step && model.actor(scenario, step);
  if (device && device !== current) show(device);
}

// Embedded steps stay out of the case page's browser history: the prototype walks its own list instead.
if (embed) {
  const write = history.replaceState.bind(history);
  const urls = [location.hash || "#"];
  let at = 0;
  history.pushState = (state, title, url) => { urls.length = ++at; urls.push(url); write(state, title, url); };
  history.replaceState = (state, title, url) => { urls[at] = url; write(state, title, url); };
  history.go = n => { at = Math.max(0, at + n); write(null, "", urls[at]); };
}
// The prototype stamps the shown step on <body> after every move.
new MutationObserver(follow).observe(document.body, { attributeFilter: ["data-rendered"] });
stage.addEventListener("scrollend", () => { if (narrow.matches) mark(stage.scrollLeft > stage.clientWidth / 2 ? "atm" : "phone"); });

function layout() {
  root.classList.toggle("embed", embed);
  root.classList.toggle("one", narrow.matches);
  root.classList.toggle("layer", embed || narrow.matches);
  if (embed) document.body.classList.add("no-nav", "no-notes");
  else if (narrow.matches) { close("nav"); close("notes"); }
  size();
}
document.querySelector(".navigator").addEventListener("click", e => { if (narrow.matches && e.target.closest(".nav-item")) close("nav"); });
for (const [name, other] of [["nav", "notes"], ["notes", "nav"]]) toggle(name).addEventListener("click", () => { if (narrow.matches && isOpen(name)) close(other); });

narrow.addEventListener("change", layout);
new ResizeObserver(size).observe(stage);
mark("phone");
layout();
follow();
