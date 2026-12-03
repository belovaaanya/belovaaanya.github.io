// Presenter shell: the apps' point and its URL, device stage, stepper, fork chips, navigator and narrator.
import manifest from "../scenarios/manifest.js";
import { createModel, validate, DEVICES } from "./model.js";
import { icon } from "./icons.js";
import sources from "../screens/_sources.js";
import figmaNow from "../screens/_figma.js";
import { SHOW_REVIEW, staleScreens } from "./stale.js";
import { preload, screenIdsOf } from "./preload.js";
import { transitionKind, turn, cover, stow, present, lower, leaveStage, finishTransitions } from "./transition.js";
import { motionMs, motionEase, reducedMotion } from "../components/lib/motion.js";
import { StatusBar } from "../components/index.js";
import { css } from "../components/lib/core.js";
import { pressFeedback } from "../components/lib/press.js";
import { listenHints, clearHint } from "./hint.js";
import { NOTICE_EVENT } from "../components/lib/hint.js";
import { createStartPicker } from "./start.js";

// The shell's own buttons press with the library's bounce (ADR-0063); an inert one (disabled, or aria-disabled where the tap has no result) stays still.
css("shell-press", `.chrome button { --p-press-scale: 0.97; }\n.chrome :is(.toggle, .chip, .device__scan, .start__close) { --p-press-scale: 0.94; }${pressFeedback(".chrome button")}`);

const model = createModel(manifest);
const SIZE = { phone: { w: 402, h: 874 }, atm: { w: 540, h: 960 } };
const BEZEL = 16;
const MARK = { redesign: "Redesign", draft: "Draft · not reviewed", stub: "Stub" };
const FIGMA_NODE = "https://www.figma.com/design/5Czh7ibfD3XeRq45DYaSXQ/?node-id=";
const stale = SHOW_REVIEW ? staleScreens(sources, figmaNow) : {};
let state = {};
// How the next render was reached — "forward", "back" or "jump" — and the step on stage before it.
let way = "jump";
// The app the next in-flow move comes from: the other one keeps its screen as it was left (ADR-0064).
let cause = null;
let shown = null;
// The URL the shell wrote or took last: a hashchange to any other is a deep link.
let takenHash = null;
// Where an in-flow move takes the apps; the moves of one task land in one render.
let pending = null;
// The points the apps passed in flow, the last on top: Back goes where they came from, as an app does (ADR-0055).
let trail = [];
// The browser entries the apps wrote since the last deep link and the one the browser stands on: Back returns to an entry, never stacks one (ADR-0059).
let entries = [], here = 0;
// A screen whose main action checks its input takes the presenter's Next, as Create QR on M6 does (ctx.onNext).
let nextAction = null;
const $ = sel => document.querySelector(sel);
// Screen modules by id, filled once at start; a step never imports one.
let screens = null;

const problems = validate(manifest);
if (problems.length) {
  console.error("Manifest problems:\n" + problems.join("\n"));
  const box = $(".problems");
  box.hidden = false;
  box.textContent = problems.join("\n");
}

const hashOf = pos => `#/${pos.scenario}/${pos.step}`;
// A step title ends in its screen codes, `Home · M1`: the panel shows the name, the codes stay in `data-codes`.
const CODES = / · ([A-Z]\d+[a-z]?(?:, [A-Z]\d+[a-z]?)*)$/;
const nameOf = title => title.replace(CODES, "");

function position() {
  const m = location.hash.match(/^#\/([^/]+)\/([^/]+)$/);
  let pos = null;
  try { pos = m && { scenario: decodeURIComponent(m[1]), step: decodeURIComponent(m[2]) }; } catch { /* malformed escape: treat as an unknown URL */ }
  return pos && model.step(pos.scenario, pos.step) ? pos : null;
}

// In flow the apps move themselves and the URL only follows them (ADR-0055); the map, a review step or a typed URL come in as a deep link.
function go(pos, inFlow = false, how = inFlow ? "forward" : "jump", by = actingAt(current())) {
  if (!pos || !screens) return;
  if (inFlow && how === "forward" && by !== "atm") pos = besideAtm(pos);
  if (!inFlow) {
    if (location.hash === hashOf(pos)) render();
    else location.hash = hashOf(pos);
    return;
  }
  way = how;
  cause = by;
  if (!pending) queueMicrotask(render);
  pending = pos;
  if (how !== "back") {
    // Forward to a point the apps already passed goes back to it, as the stack pops to a page it holds.
    const i = trail.findLastIndex(p => sameAt(p, pos));
    if (i >= 0) trail.length = i + 1; else trail.push(pos);
  }
  takenHash = hashOf(pos);
}

// The phone's move to a step that puts the ATM on A1 (S9) keeps an ATM that stands on a session screen there: it goes to M76 beside that screen (manifest `atm.beside`, ADR-0073).
function besideAtm(pos) {
  if (model.step(pos.scenario, pos.step)?.screens.atm !== model.manifest.atm?.idle) return pos;
  const atm = devices.get("atm");
  if (!atm?.stack.at(-1)?.el.querySelector(".device__body:not([inert]) [data-atm-session]:not([inert])")) return pos;
  const [scenario, step] = model.manifest.atm.beside?.[atm.frame.dataset.screen]?.split("/") || [];
  const to = { scenario, step };
  return step && !sameAt(current(), to) ? to : pos;
}

// The address follows the apps once per render: to an entry they wrote at that point, else a new entry forward or the same entry on Back.
function follow(point, how) {
  const at = entries.findLastIndex((p, i) => i < here && sameAt(p, point));
  if (at >= 0) history.go(at - here);
  else if (how === "back") history.replaceState(null, "", hashOf(point));
  else history.pushState(null, "", hashOf(point));
  here = at >= 0 ? at : how === "back" ? here : here + 1;
  entries.length = here;
  entries[here] = point;
}

const current = () => pending || shown || position() || model.first(model.start);
// The presenter's Next is the step's main action: the acting screen's own when it gave one, else its `done` event from the acting app, so the other app hears it too.
const next = () => {
  const p = current(), done = model.step(p.scenario, p.step).done;
  if (nextAction && sameAt(nextAction.at, p)) nextAction.run();
  else if (done) emit(p, actingAt(p), done);
  else go(model.next(p.scenario, p.step), true);
};
// Where Back goes: the point the apps came from, or by the manifest when a deep link left no trail.
const behind = () => { const p = current(); return trail.length > 1 ? trail.at(-2) : model.back(p.scenario, p.step); };
function retreat(to, by) {
  if (!to) return;
  const i = trail.findLastIndex(p => sameAt(p, to));
  if (i >= 0) trail.length = i + 1;
  else trail[Math.max(trail.length - 1, 0)] = to;
  go(to, true, "back", by);
}
const back = by => retreat(behind(), by);
const parent = () => retreat(model.parentOf(current().scenario));
const fork = (sid, by) => go(model.first(sid), true, "forward", by);

// Domain events of both apps on one bus (ADR-0055): a screen says what happened, its data joins ctx.state, the manifest says where the flow goes.
function emit(point, device, event, data = {}) {
  Object.assign(state, data);
  document.dispatchEvent(new CustomEvent("app:event", { detail: { event, device, data, at: `${point.scenario}/${point.step}` } }));
  const to = model.edge(point.scenario, point.step, event, device);
  if (to && model.step(point.scenario, point.step)?.closes?.includes(event) && sameAt(trail.at(-1), point)) trail.pop();
  // A finished flow starts over: the next one begins from Home, so Back does not reopen the flow that ended.
  if (to && model.step(point.scenario, point.step)?.restarts?.includes(event) && sameAt(trail.at(-1), point)) trail = [model.first(model.start)];
  if (to) go(to, true, "forward", device);
  // The other app may try what leads nowhere here, as A1 after the QR is spent; the acting app may not.
  else if (device === actingAt(point)) console.error(`${event} from the ${device} at ${point.scenario}/${point.step}: no way in the manifest`);
  return !!to;
}

// Two apps on the stage (ADR-0055): device → { frame, stack: [{ page, el, body, root, at, sheet: { screen, el, root, at } | null }] }, top last.
const devices = new Map();
const split = id => { const over = screens.get(id)?.over; return over ? { page: over, sheet: id } : { page: id, sheet: null }; };
const topScreen = entry => entry.sheet?.screen ?? entry.page;
const sameAt = (a, b) => a?.scenario === b?.scenario && a?.step === b?.step;
// A fork with `hidden` stays in the map and the model, but gets no chip and no button on the screen.
const shownForks = step => (step.forks || []).filter(f => !f.hidden);

function render() {
  if (!screens) return;
  const flow = pending;
  pending = null;
  // Screens left behind by a jump keep writing into their own object.
  if (!flow) { state = {}; way = "jump"; }
  const how = way;
  way = "jump";
  const from = how === "jump" ? null : shown;
  const pos = flow || position();
  if (!pos) {
    if (location.hash) console.error(`No step at ${location.hash}: opening the start`);
    history.replaceState(null, "", hashOf(model.first(model.start)));
  }
  const point = pos || model.first(model.start);
  if (flow) { follow(flow, how); Object.assign(state, model.step(flow.scenario, flow.step).given); }
  else { trail = model.pathTo(point.scenario, point.step); entries = [point]; here = 0; }
  takenHash = hashOf(point);
  const { scenario: sid, step: stepId } = point;
  const scenario = model.scenario(sid);
  const step = model.step(sid, stepId);
  document.body.dataset.scenario = sid;
  document.body.dataset.step = stepId;
  clearHint();
  finishTransitions();
  try {
    if (from) moveTo(point, how, from);
    else seed(point);
  } catch (e) { console.error(`Screen failed on ${sid}/${stepId}: ${e.message}`); }
  shown = point;
  renderBar(sid, stepId, scenario, step);
  fit();
  renderNarrator(scenario, step);
  markNavigator(sid, stepId);
  offerScan();
  offerForks(point, step);
  tintStatusBar();
  tellNotice();
  picker.close({ restoreFocus: false });
  document.body.dataset.rendered = `${sid}/${stepId}`;
}

// A deep link: the stacks are planned along the path to the point and only the pages that stay are drawn, with no motion.
function seed(point) {
  for (const { frame } of devices.values()) frame.remove();
  devices.clear();
  const path = model.pathTo(point.scenario, point.step);
  // A step's `given` holds whichever way the apps come to it (ADR-0059): a deep link starts from the givens of its path, not from nothing.
  for (const at of path) Object.assign(state, model.step(at.scenario, at.step).given);
  const plan = new Map();
  for (const at of path) {
    const wanted = model.devicesAt(at.scenario, at.step);
    for (const device of DEVICES) {
      const want = wanted.find(d => d.device === device);
      const dev = plan.get(device);
      if (!want) {
        if (dev && device === "phone") { dev.idle = true; park(dev.stack.at(-1), at); }
        else plan.delete(device);
        continue;
      }
      const entry = { ...split(want.screenId), at, sheetAt: at };
      if (!dev) { plan.set(device, { stack: [entry], want, idle: false }); continue; }
      Object.assign(dev, { want, idle: false });
      const below = dev.stack.findIndex(e => e.page === entry.page);
      if (below >= 0) {
        if (entry.sheet) entry.at = dev.stack[below].at;
        dev.stack.length = below;
      }
      dev.stack.push(entry);
    }
  }
  const stage = $(".devices");
  for (const device of DEVICES) {
    const dev = plan.get(device);
    if (!dev) continue;
    const frame = makeFrame(device, dev.want);
    frame.dataset.transition = "none";
    const stack = dev.stack.map((e, i) => {
      const entry = Object.assign(makeEntry(device, e, "jump", null, dev.want.idle), { parked: e.parked });
      if (i < dev.stack.length - 1) {
        cover(entry.el, true);
        if (dev.stack[i + 1].sheet) stow(entry.el);
      }
      frame.firstChild.append(entry.el);
      return entry;
    });
    if (dev.idle) {
      frame.dataset.idle = "";
      frame.firstChild.inert = true;
    }
    stage.append(frame);
    devices.set(device, { frame, stack });
    // A page under the top was left long ago: its own entrance is over.
    for (const { el } of stack.slice(0, -1)) for (const a of el.getAnimations({ subtree: true })) if (a.effect?.getTiming().iterations !== Infinity) a.finish();
  }
}

const actingAt = point => model.actor(point.scenario, point.step);

// A stack entry: the page drawn for `at`, and a sheet layer over it drawn for `sheetAt`; the page under a sheet takes no taps.
function makeEntry(device, { page, sheet, at, sheetAt = at }, how, from, idle) {
  const root = drawScreen(device, page, at, how, from, idle, !sheet);
  const el = layer("page", root, page);
  const entry = { page, el, body: el.firstChild, root, at, sheet: null };
  if (sheet) putSheet(entry, device, sheet, sheetAt, how, from, idle);
  return entry;
}

// What a drawn screen's ctx is bound to, by its root: an app that stays through a move gets the new point here, not a new draw.
const bindings = new WeakMap();

function drawScreen(device, screenId, point, how, from, idle, onTop = true) {
  const bound = { point, idle, acts: onTop && device === actingAt(point) };
  const root = screens.get(screenId).render(ctxFor({ device, screenId, how, from, bound }));
  bindings.set(root, bound);
  return root;
}

function putSheet(entry, device, screenId, point, how, from, idle, after = null) {
  const root = drawScreen(device, screenId, point, how, from, idle);
  entry.sheet = { screen: screenId, el: layer("sheet", root, screenId), root, at: point };
  if (after === null) entry.el.append(entry.sheet.el);
  else present(entry.el, entry.sheet.el, after || null);
  entry.body.inert = true;
}

// A screen the user comes back to gets `resume` on its root: it drops its one-shot latches and reads ctx.state again (ADR-0055).
const resume = root => root.dispatchEvent(new Event("resume"));

function ctxFor({ device, screenId, how, from, bound }) {
  const { point, idle, acts } = bound;
  const { scenario: sid, step: stepId } = point;
  const scenario = model.scenario(sid);
  const step = model.step(sid, stepId);
  // An action counts only from the point its screen was drawn for: a page under a sheet or a screen from an older point is still.
  const live = action => (...args) => sameAt(shown, bound.point) ? action(...args) : undefined;
  const here = () => model.step(bound.point.scenario, bound.point.step);
  return {
    device, screenId, idle,
    preview: false,
    scenario: { id: sid, title: scenario.title },
    step,
    phase: model.phaseOf(sid, stepId),
    state,
    from,
    way: from ? how : "jump",
    acts,
    hasNext: !!model.next(sid, stepId),
    forks: shownForks(step),
    // The step's main action: its `done` event when the manifest names one.
    next: live(() => here().done ? emit(bound.point, device, here().done) : go(model.next(bound.point.scenario, bound.point.step), true, "forward", device)),
    onNext: action => { if (acts) nextAction = { at: point, run: live(action) }; },
    emit: live((event, data) => emit(bound.point, device, event, data)),
    back: live(() => back(device)),
    // A fork button says its branch's event when the manifest names one.
    fork: live(to => { const on = here().forks?.find(f => f.to === to)?.on; if (on) emit(bound.point, device, on); else fork(to, device); }),
  };
}

// One action of the flow: each device turns its own stack to the point.
function moveTo(point, how, from) {
  const step = model.step(point.scenario, point.step);
  const leaveStep = from && model.step(from.scenario, from.step);
  const wanted = model.devicesAt(point.scenario, point.step);
  const stage = $(".devices");
  for (const device of DEVICES) {
    const want = wanted.find(d => d.device === device);
    const dev = devices.get(device);
    if (!want) {
      // The phone stays on stage all session; the ATM leaves only when the flow goes back before the QR.
      if (dev && device === "phone") {
        if (how === "back") dropToPark(dev, point, how, leaveStep);
        park(dev.stack.at(-1), point);
        // In flow the phone dims and wakes by a fade (shell.css); a jump builds the stage anew, at once.
        dev.frame.dataset.dim = "";
        dev.frame.dataset.idle = "";
        dev.frame.firstChild.inert = true;
      }
      else if (dev) { devices.delete(device); leaveStage(dev.frame); }
      continue;
    }
    const { page, sheet } = split(want.screenId);
    if (!dev) {
      const entry = makeEntry(device, { page, sheet, at: point }, how, from, want.idle);
      const frame = makeFrame(device, want);
      frame.firstChild.append(entry.el);
      stage.append(frame);
      devices.set(device, { frame, stack: [entry] });
      frame.dataset.transition = "fade";
      turn(entry.el, null, frame.dataset.transition);
      continue;
    }
    const { frame, stack } = dev;
    const top = stack.at(-1);
    // The phone's move gives the ATM no screen of its own: it stays where it stands, waiting on A1 only from the start or after its own move (ADR-0064).
    // The ATM stands too where the step names the screen it already shows (S11 → R1 on A3), and where it names A1 (S9) while the ATM is on its scan; A1 itself is drawn again for its main action.
    const named = top.page === page && !top.sheet && !sheet && (want.screenId !== model.manifest.atm?.idle || atmScanning());
    const onScan = want.screenId === model.manifest.atm?.idle && atmScanning();
    if (device === "atm" && how !== "jump" && cause && cause !== "atm" && (want.idle || named || onScan)) { keepStanding(dev, point); continue; }
    // Forward to a page the stack already holds goes back to it, as Done on M14 returns Home: the move plays as Back.
    const returns = how === "forward" && top.page !== page && stack.some(e => e.page === page);
    const kind = transitionKind({ device, way: returns ? "back" : how, from: topScreen(top), to: want.screenId, enterStep: step, leaveStep, enterOver: screens.get(want.screenId)?.over, leaveOver: screens.get(topScreen(top))?.over });
    Object.assign(frame.dataset, { screen: want.screenId, transition: kind });
    // A device back from idle is an app brought to the front: its top page resumes.
    const woke = frame.hasAttribute("data-idle") && !want.idle;
    frame.dataset.dim = "";
    frame.toggleAttribute("data-idle", want.idle);
    frame.firstChild.inert = false;
    frame.querySelector(":scope > .device__source")?.replaceWith(sourceMark(want.screenId));
    const show = (entry, back) => showAt(entry, device, sheet, point, how, from, want.idle, back);
    if (top.page === page) {
      if (woke || !stays(top, device, sheet, point, how, want.idle)) show(top, woke);
      continue;
    }
    const below = stack.findIndex(e => e.page === page);
    if (below >= 0) {
      // Back, or forward to a page already in the stack: the pages above it go, it comes back as it was left.
      const entry = stack[below];
      for (const e of stack.slice(below + 1, -1)) e.el.remove();
      stack.length = below + 1;
      show(entry, true);
      turn(entry.el, top.el, kind);
    } else if (how === "back") {
      // Back to a page that is not in the stack: it takes the top's place.
      const entry = makeEntry(device, { page, sheet, at: point }, how, from, want.idle);
      top.el.before(entry.el);
      stack[stack.length - 1] = entry;
      turn(entry.el, top.el, kind);
    } else {
      const entry = makeEntry(device, { page, sheet, at: point }, how, from, want.idle);
      frame.firstChild.append(entry.el);
      stack.push(entry);
      turn(entry.el, top.el, kind, true);
    }
  }
}

// The app stays as it is for the new point: its taps and its views count there, the screen is not drawn again.
function keepStanding(dev, point) {
  for (const entry of dev.stack) for (const part of [entry, entry.sheet].filter(Boolean)) {
    part.at = point;
    const b = bindings.get(part.root);
    if (b) b.point = point;
  }
}

// An app the move did not come from keeps its screen as the user left it, its own views and timers too (ADR-0064): the same screen
// at both points, acting at neither, unless the screen `follows` the other app's moves, as M76 shows the ATM's scan.
function stays(entry, device, sheet, point, how, idle) {
  const parts = [entry, entry.sheet].filter(Boolean), top = parts.at(-1), bound = bindings.get(top.root);
  if (how === "jump" || device === cause || (entry.sheet?.screen ?? null) !== sheet || !bound || bound.acts || bound.idle !== idle) return false;
  if (device === actingAt(point) || screens.get(topScreen(entry)).follows) return false;
  for (const part of parts) { part.at = point; const b = bindings.get(part.root); if (b) b.point = point; }
  return true;
}

// An entry turns to show `sheet` (or its page alone) at the point; a page or sheet that comes back to the top as it was left resumes.
function showAt(entry, device, sheet, point, how, from, idle, back) {
  const had = entry.sheet;
  if (had && had.screen === sheet) {
    if (sameAt(had.at, point)) { if (back) resume(had.root); }
    else redraw(entry.sheet, device, sheet, point, how, from, idle);
    return;
  }
  const going = had && (back ? (had.el.remove(), null) : lower(had.el, sheet ? "sheet" : "all"));
  entry.sheet = null;
  entry.body.inert = false;
  if (sheet) return putSheet(entry, device, sheet, point, how, from, idle, back ? null : going || false);
  if (!sameAt(entry.at, point)) redraw(entry, device, entry.page, point, how, from, idle);
  else if (back || had) resume(entry.root);
}

// The page an idle phone stood on at a point: Back to that point lands there again.
const park = (entry, point) => { entry.parked = [...(entry.parked || []), point]; };

// Back to a point with no phone screen takes off the pages the phone got after it stood there; it stays idle, so no resume.
function dropToPark(dev, point, how, leaveStep) {
  let keep = dev.stack.findLastIndex(e => e.parked?.some(at => sameAt(at, point)));
  if (keep < 0) { const path = model.pathTo(point.scenario, point.step); keep = dev.stack.findLastIndex(e => path.some(at => sameAt(at, e.at))); }
  if (keep < 0 || keep === dev.stack.length - 1) return;
  const top = dev.stack.at(-1), entry = dev.stack[keep];
  for (const e of dev.stack.slice(keep + 1, -1)) e.el.remove();
  dev.stack.length = keep + 1;
  const kind = transitionKind({ device: "phone", way: how, from: topScreen(top), to: topScreen(entry), leaveStep, leaveOver: screens.get(topScreen(top))?.over, enterOver: screens.get(topScreen(entry))?.over });
  turn(entry.el, top.el, kind);
}

// A screen that stays on top for another point is drawn again in place and carries on by ctx.from (ADR-0046).
function redraw(part, device, screenId, point, how, from, idle) {
  const fresh = drawScreen(device, screenId, point, how, from, idle);
  part.root.replaceWith(fresh);
  part.root = fresh;
  part.at = point;
}

// A page holds its screen in a body layer, so the shell's inert under a sheet never touches the screen's own.
function layer(kind, root, screenId) {
  const el = document.createElement("div");
  el.className = `device__${kind}`;
  el.dataset[kind] = "";
  el.dataset.screen = screenId;
  if (kind === "page") {
    const body = document.createElement("div");
    body.className = "device__body";
    body.append(root);
    el.append(body);
  } else el.append(root);
  return el;
}

function makeFrame(device, want) {
  const frame = document.createElement("div");
  frame.className = `device device--${device}`;
  frame.dataset.device = device;
  frame.dataset.screen = want.screenId;
  if (want.idle) frame.dataset.idle = "";
  const screen = document.createElement("div");
  screen.className = "device__screen";
  screen.style.width = SIZE[device].w + "px";
  screen.style.height = SIZE[device].h + "px";
  if (device === "phone") screen.append(deviceStatusBar());
  frame.append(screen, ...(SHOW_REVIEW ? [sourceMark(want.screenId)] : []), deviceActions(device), ...(device === "phone" ? [deviceNotice()] : []));
  return frame;
}

// One status bar per phone stays put above its pages while they move; each page's own is hidden and only lends its tint (ADR-0064).
function deviceStatusBar() {
  const layer = document.createElement("div");
  layer.className = "device__statusbar";
  layer.append(StatusBar({ theme: "Light" }));
  return layer;
}

// A page with no status bar of its own, as a Home exported whole, hides the device's.
const tintStatusBar = () => {
  const phone = devices.get("phone");
  const layer = phone?.frame.querySelector(".device__statusbar");
  if (!layer) return;
  const own = phone.stack.at(-1)?.el.querySelector(":scope > .device__body .p-status-bar");
  layer.toggleAttribute("data-shown", !!own);
  if (own) layer.firstChild.dataset.theme = own.dataset.theme;
};

// Over the phone, centred, a line from its live screen to the presenter (ADR-0071): a fixed slot in the room the stage keeps above the frame, so showing it moves nothing.
function deviceNotice() {
  const notice = document.createElement("div");
  notice.className = "chrome device__notice";
  notice.setAttribute("role", "status");
  notice.setAttribute("aria-live", "polite");
  const close = document.createElement("button");
  close.className = "device__notice-close";
  close.ariaLabel = "Hide";
  close.title = "Hide";
  close.append(icon("close"));
  notice.append(Object.assign(document.createElement("span"), { className: "device__notice-line" }), close);
  return notice;
}

// Under each device a fixed row of presenter actions: the step's forks for the device that acts, and the ATM's scan (ADR-0064).
function deviceActions(device) {
  const row = document.createElement("div");
  row.className = "chrome device__actions";
  if (device === "atm") row.append(scanButton());
  return row;
}

const forkChip = f => {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.dataset.fork = f.to;
  chip.append(icon("fork"), f.label);
  chip.title = model.scenario(f.to).title;
  chip.addEventListener("click", () => fork(f.to));
  return chip;
};

// The step's success: a chip that says its `done` event, the presenter's way to the happy outcome next to the failure forks.
const okChip = step => {
  const chip = document.createElement("button");
  chip.className = "chip";
  chip.dataset.ok = "";
  chip.append(icon("next"), step.ok);
  chip.title = step.title;
  chip.addEventListener("click", () => emit(current(), actingAt(current()), step.done));
  return chip;
};

const offerForks = (point, step) => {
  for (const { frame } of devices.values()) for (const chip of frame.querySelectorAll(":scope > .device__actions > .chip")) chip.remove();
  devices.get(actingAt(point))?.frame.querySelector(":scope > .device__actions")?.append(...(step.ok ? [okChip(step)] : []), ...shownForks(step).map(forkChip));
};

// The ATM in withdrawal waits for a code: its scan screen, A2 in the flow or the scan A1 opens on its own, marks itself `data-atm-scan`.
const atmScanning = () => !!devices.get("atm")?.stack.at(-1)?.el.querySelector(".device__body:not([inert]) [data-atm-scan]:not([inert])");
// The tap that scans is marked `data-scanner` by A2 where the flow reaches it, as by its phone drawing.
const scannerOnAtm = () => devices.get("atm")?.stack.at(-1)?.el.querySelector(".device__body:not([inert]) [data-scanner]");
// The phone is on its QR ticket (M76), not under a sheet and not parked.
const phoneShowsQr = () => {
  const phone = devices.get("phone");
  return !!phone && !phone.frame.hasAttribute("data-idle") && !!phone.stack.at(-1)?.el.querySelector(".device__body:not([inert]) [data-qr-ticket]");
};

// Under the ATM in withdrawal the presenter holds the phone to it. The ATM scans only a phone on its QR ticket: elsewhere the press and the phone still move, the ATM does not.
// A scan the flow has not reached yet starts through the manifest's own `scan.started` edge, then the same tap as on the screen's scanner (ADR-0058, ADR-0072).
function scanButton() {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "device__scan";
  button.textContent = "Hold phone to ATM";
  button.addEventListener("click", () => {
    if (!atmScanning()) return;
    nudgePhone();
    if (!phoneShowsQr()) return;
    const scan = () => scannerOnAtm()?.click();
    if (scannerOnAtm()) scan();
    else if (emit(current(), "atm", "scan.started")) queueMicrotask(scan);
    else return;
    button.disabled = true;
  });
  return button;
}

const offerScan = () => {
  const button = devices.get("atm")?.frame.querySelector(":scope > .device__actions > .device__scan");
  if (!button) return;
  const shown = atmScanning();
  button.toggleAttribute("data-shown", shown);
  button.disabled = !shown;
};
// The ATM's own views change without a step (A1 opens its scan), so the button follows the stage.
new MutationObserver(offerScan).observe($(".devices"), { childList: true, subtree: true, attributes: true, attributeFilter: ["inert"] });

// The phone's live screen speaks to the presenter above the phone by `data-notice` (ADR-0071); Hide drops that line until the screen says another.
let hiddenNotice = null;
function tellNotice() {
  const phone = devices.get("phone");
  const line = phone && !phone.frame.hasAttribute("data-idle") ? phone.stack.at(-1)?.el.querySelector(".device__body:not([inert]) [data-notice]")?.dataset.notice : null;
  const shown = !!line && line !== hiddenNotice;
  const notice = phone?.frame.querySelector(":scope > .device__notice");
  if (!notice) return;
  if (shown) notice.querySelector(".device__notice-line").textContent = line;
  notice.toggleAttribute("data-shown", shown);
}

// The phone leans toward the ATM while it is held to the scanner; Reduce Motion keeps it still.
function nudgePhone() {
  const phone = devices.get("phone")?.frame;
  if (!phone || reducedMotion()) return;
  phone.animate([{ translate: "0 0" }, { translate: "16px 0" }, { translate: "0 0" }], { duration: motionMs("--motion-emphasis"), easing: motionEase("--ease-in-out") });
}

function renderBar(sid, stepId, scenario, step) {
  const i = scenario.steps.indexOf(step);
  const nextPos = model.next(sid, stepId);
  $('[data-nav="back"]').disabled = !behind();
  $('[data-nav="next"]').disabled = !nextPos;
  const done = model.progress(sid, stepId);
  let text = `${scenario.title} · ${Math.round(done * 100)}%`;
  if (!nextPos) text += ` · End: ${scenario.end}`;
  else if (i === scenario.steps.length - 1) text += ` · Next: back to ${model.scenario(nextPos.scenario).title}`;
  $(".progress__text").textContent = text;
  $(".progress__fill").style.transform = `scaleX(${done})`;

  const up = model.parentOf(sid);
  const parentBtn = $('[data-nav="parent"]');
  parentBtn.hidden = !up;
  if (up) parentBtn.replaceChildren(icon("up"), nameOf(model.step(up.scenario, up.step).title));

}

function renderNarrator(scenario, step) {
  $(".narrator__scenario").textContent = scenario.title;
  $(".narrator__step").textContent = nameOf(step.title);
  $(".narrator__note").textContent = step.note;
}

// The review borrows the notes panel: it opens it without touching the saved choice and gives it back as it was.
let notesBeforeReview = null;
function setReview(on) {
  if (on === document.body.classList.contains("review-on")) return;
  document.body.classList.toggle("review-on", on);
  $("[data-review]").setAttribute("aria-pressed", String(on));
  $(".review").hidden = !on;
  $(".narrator").setAttribute("aria-label", on ? "Review" : "Notes");
  for (const el of $(".narrator").children) if (!el.classList.contains("review")) el.hidden = on;
  if (on) notesBeforeReview = !document.body.classList.contains("no-notes");
  setPanel("notes", on || notesBeforeReview, false);
}

function buildReview() {
  const box = $(".review");
  const ids = Object.keys(stale);
  const line = (cls, text) => Object.assign(document.createElement("p"), { className: cls, textContent: text });
  const uses = id => manifest.scenarios.flatMap(s => (s.steps || []).filter(st => Object.values(st.screens || {}).includes(id)).map(st => ({ scenario: s.id, step: st.id, title: st.title })));
  const items = ids.map(id => {
    const { code, status, figma } = sources[id];
    const li = document.createElement("li");
    li.className = "review__item";
    li.dataset.screen = id;
    const steps = document.createElement("div");
    steps.className = "review__steps";
    steps.append(...uses(id).map(u => {
      const b = Object.assign(document.createElement("button"), { className: "review__step", textContent: nameOf(u.title) });
      b.dataset.goto = `${u.scenario}/${u.step}`;
      b.addEventListener("click", () => go({ scenario: u.scenario, step: u.step }));
      return b;
    }));
    const link = Object.assign(document.createElement("a"), { className: "review__figma", textContent: "Open in Figma", href: FIGMA_NODE + figma.replace(":", "-"), target: "_blank", rel: "noopener" });
    li.append(line("review__code", `${MARK[status]} · ${code}`), line("review__why", stale[id]), steps, link);
    return li;
  });
  const list = document.createElement("ul");
  list.className = "review__list";
  list.append(...items);
  box.replaceChildren(line("review__summary", ids.length ? `${ids.length} built screen${ids.length > 1 ? "s" : ""} to check against Figma` : "Every built screen matches Figma"),
    list, line("review__checked", `Figma checked ${figmaNow.checked}`));
  const count = $(".toggle__count");
  count.textContent = ids.length || "";
  count.hidden = !ids.length;
  $("[data-review]").setAttribute("aria-label", `Review, ${ids.length} screen${ids.length === 1 ? "" : "s"}`);
}

function navItem(sid, stepId, title, label = nameOf(title)) {
  const b = document.createElement("button");
  b.className = "nav-item";
  b.dataset.goto = `${sid}/${stepId}`;
  b.dataset.codes = title.match(CODES)?.[1] ?? "";
  b.textContent = label;
  b.addEventListener("click", () => go({ scenario: sid, step: stepId }));
  return b;
}

// A step's branches, indented under it; the start step's entries live in «Start» instead (ADR-0060).
function navBranches(step, seen) {
  const list = document.createElement("ul");
  list.className = "nav-branches";
  for (const f of step.forks || []) {
    if (seen.has(f.to) || f.entry) continue;
    const branch = model.scenario(f.to);
    const li = document.createElement("li");
    const head = document.createElement("div");
    head.className = "nav-branch";
    head.append(icon("fork"), f.label);
    li.append(head, navSteps(branch, new Set([...seen, f.to])));
    list.append(li);
  }
  return list;
}

function navSteps(scenario, seen, { phase = null, from = 0, tag = "ul" } = {}) {
  const list = document.createElement(tag);
  list.className = "nav-steps";
  for (const step of scenario.steps.slice(from)) {
    if (phase && step.phase !== phase) continue;
    const li = document.createElement("li");
    li.append(navItem(scenario.id, step.id, step.title));
    if (step.forks?.some(f => !f.entry && !seen.has(f.to))) li.append(navBranches(step, seen));
    list.append(li);
  }
  return list;
}

const heading = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });

// The map in sections (ADR-0060): «Start» — the ways in, «Happy path» — numbered steps by phase, branches indented under the step they leave from.
function buildNavigator() {
  const nav = $(".navigator");
  const start = model.scenario(model.start);
  const [, ...ways] = model.entries();

  const entry = document.createElement("section");
  entry.className = "nav-section nav-section--start";
  const head = document.createElement("div");
  head.className = "nav-head";
  const allWays = Object.assign(document.createElement("button"), { className: "nav-allways", textContent: "All ways" });
  allWays.setAttribute("aria-haspopup", "dialog");
  allWays.addEventListener("click", () => picker.open());
  head.append(heading("h3", "Start"), allWays);
  const list = document.createElement("ul");
  list.className = "nav-steps";
  for (const way of ways) {
    const branch = model.scenario(way.branch);
    const li = document.createElement("li");
    li.append(navItem(way.at.scenario, way.at.step, branch.steps[0].title, way.title));
    if (branch.steps.length > 1) li.append(navSteps(branch, new Set([start.id, branch.id]), { from: 1 }));
    list.append(li);
  }
  entry.append(head, list);

  const happy = document.createElement("section");
  happy.className = "nav-section nav-section--happy";
  happy.append(heading("h3", start.title));
  for (const phase of manifest.phases) happy.append(heading("h4", phase.title), navSteps(start, new Set([start.id]), { phase: phase.id, tag: "ol" }));
  nav.append(entry, happy);
}

// Picking a way in is a deep link to its first step, so it starts from its own context (ADR-0055); Home on Home only closes.
const picker = createStartPicker($(".stage"), model.entries().map(e => ({ ...e, title: nameOf(e.title) })), e => { if (!sameAt(shown, e.at)) go(e.at); });

function markNavigator(sid, stepId) {
  for (const el of document.querySelectorAll(".nav-item[aria-current]")) el.removeAttribute("aria-current");
  const el = document.querySelector(`.nav-item[data-goto="${sid}/${stepId}"]`);
  if (el) { el.setAttribute("aria-current", "step"); el.scrollIntoView({ block: "nearest" }); }
}

function sourceMark(screenId) {
  const { code, status, figma } = sources[screenId];
  const mark = document.createElement(figma ? "a" : "span");
  mark.className = `chrome device__source device__source--${status}`;
  mark.textContent = `${MARK[status]} · ${code}` + (stale[screenId] ? " · Stale" : "");
  if (stale[screenId]) mark.classList.add("device__source--stale");
  if (figma) mark.title = `Figma checked ${figmaNow.checked}`;
  if (figma) Object.assign(mark, { href: FIGMA_NODE + figma.replace(":", "-"), target: "_blank", rel: "noopener", ariaLabel: `${mark.textContent}, open ${code} in Figma` });
  return mark;
}

// One scale for every step, panel and review: the stage holds both devices' slots, so a device keeps its size and place in flow (ADR-0046 → «Сцена»).
function fit() {
  const box = $(".devices");
  const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
  const root = getComputedStyle(document.documentElement);
  const hidden = ["nav", "notes"].filter(name => document.body.classList.contains(`no-${name}`)).reduce((sum, name) => sum + parseFloat(root.getPropertyValue(`--shell-${name}-w`)), 0);
  // Room under the devices for the review mark and the ATM's scan slot, held even while the slot is empty.
  const below = Math.max(0, ...[...box.querySelectorAll(".device > .device__source, .device > .device__actions")].map(el => el.offsetTop + el.offsetHeight - el.parentElement.offsetHeight));
  const w = SIZE.phone.w + SIZE.atm.w + gap;
  const h = Math.max(SIZE.phone.h, SIZE.atm.h);
  const scale = Math.min(1, (box.clientWidth - hidden - 2 * BEZEL) / w, (box.clientHeight - 2 * (BEZEL + below)) / h);
  for (const [device, size] of Object.entries(SIZE)) box.style.setProperty(`--slot-${device}`, size.w * scale + "px");
  box.style.setProperty("--slot-h", h * scale + "px");
  for (const f of box.children) {
    const { w: fw, h: fh } = SIZE[f.dataset.device];
    f.style.width = fw * scale + "px";
    f.style.height = fh * scale + "px";
    f.firstChild.style.transform = `scale(${scale})`;
  }
}

function readPref(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function writePref(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode: the toggle still works for this visit */ }
}

// A panel that opens or closes moves the stage's centre: the devices glide there instead of jumping.
function setPanel(name, on, remember = true) {
  const box = $(".devices");
  const was = box.firstElementChild?.getBoundingClientRect().x;
  document.body.classList.toggle(`no-${name}`, !on);
  $(`[data-toggle="${name}"]`).setAttribute("aria-pressed", String(on));
  if (remember) writePref(`shell.${name}`, on ? "1" : "0");
  fit();
  const dx = was - box.firstElementChild?.getBoundingClientRect().x;
  if (dx && !reducedMotion()) box.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: motionMs("--motion-base"), easing: motionEase("--ease-in-out") });
}

for (const name of ["nav", "notes"]) {
  setPanel(name, readPref(`shell.${name}`) !== "0");
  $(`[data-toggle="${name}"]`).addEventListener("click", e => {
    if (name === "notes" && document.body.classList.contains("review-on")) return setReview(false);
    setPanel(name, e.currentTarget.getAttribute("aria-pressed") !== "true");
  });
}
if (SHOW_REVIEW) {
  buildReview();
  $("[data-review]").addEventListener("click", e => setReview(e.currentTarget.getAttribute("aria-pressed") !== "true"));
} else {
  $("[data-review]").remove();
  $(".review").remove();
}
$('[data-nav="next"]').addEventListener("click", next);
$('[data-nav="back"]').addEventListener("click", () => back());
$('[data-nav="parent"]').addEventListener("click", parent);
document.addEventListener("keydown", e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest("input, textarea, select, [contenteditable]")) return;
  if (picker.isOpen() && e.key === "Escape") return picker.close();
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") back();
});
window.addEventListener("hashchange", () => { if (location.hash !== takenHash) render(); });
window.addEventListener("resize", fit);
listenHints();
document.addEventListener(NOTICE_EVENT, tellNotice);
$(".devices").addEventListener("click", e => {
  const line = e.target.closest(".device__notice-close")?.previousElementSibling;
  if (line) { hiddenNotice = line.textContent; tellNotice(); }
});
for (const el of document.querySelectorAll("[data-icon]")) el.replaceWith(icon(el.dataset.icon));
buildNavigator();

function showProgress(done, total) {
  const percent = total ? Math.round((done / total) * 100) : 100;
  $(".loader__fill").style.width = `${percent}%`;
  $(".loader__count").textContent = `${percent}%`;
  $(".loader__track").setAttribute("aria-valuenow", String(percent));
}

preload({ screenIds: screenIdsOf(manifest), onProgress: showProgress }).then(loaded => {
  screens = loaded.modules;
  $(".loader").hidden = true;
  document.body.dataset.loaded = "";
  render();
});
