// Prototype hint (ADR-0057): a dead-end button says what it would do and that it is out of scope; one at a time, never in the layout.
import { HINT_EVENT } from "../components/lib/hint.js";
import { motionMs } from "../components/lib/motion.js";

const STAYS_MS = 2600;
const NOTE = "out of scope here";
const EDGE = 12;
const GAP = 10;
let hint = null;
let timers = [];

export function clearHint() {
  timers.forEach(clearTimeout);
  timers = [];
  hint?.remove();
  hint = null;
}

function place(frame, target) {
  const f = frame.getBoundingClientRect(), t = target.getBoundingClientRect();
  const left = t.left + t.width / 2 - hint.offsetWidth / 2 - f.left;
  const above = t.top - f.top - hint.offsetHeight - GAP;
  hint.style.left = `${Math.min(Math.max(left, EDGE), Math.max(EDGE, f.width - hint.offsetWidth - EDGE))}px`;
  hint.style.top = `${above >= EDGE ? above : t.bottom - f.top + GAP}px`;
  hint.dataset.side = above >= EDGE ? "above" : "below";
}

function show(target, line) {
  const frame = target.closest(".device");
  if (!frame) return;
  clearHint();
  hint = document.createElement("div");
  hint.className = "chrome device__hint";
  hint.setAttribute("role", "status");
  const text = document.createElement("span");
  text.textContent = line;
  const note = document.createElement("span");
  note.className = "device__hint-note";
  note.textContent = `\u00b7 ${NOTE}`;
  hint.append(text, " ", note);
  frame.append(hint);
  place(frame, target);
  const shown = hint;
  timers.push(setTimeout(() => {
    shown.dataset.leaving = "";
    timers.push(setTimeout(clearHint, motionMs("--motion-quick")));
  }, STAYS_MS));
}

export function listenHints() {
  document.addEventListener(HINT_EVENT, e => show(e.target, e.detail.line));
}
