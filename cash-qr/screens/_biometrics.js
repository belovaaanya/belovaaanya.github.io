// The system biometric dialogs on a phone screen, copied from iOS 26: iOS draws them, so Figma has no frame and they are not library components (prototype/README.md → «Упрощения»).
// Face ID: a black squircle drops out of the Dynamic Island over an undimmed screen, scans, and turns into a green ring with a check (references/scrn-gallery/01-login/18.jpg, M60).
// Touch ID: a dark iOS 26 alert, text on the left and capsule buttons, with the reason and Cancel from the start (I8, I9); the glyph turns into the ring.
// `fail` plays one miss first (C-45): the glyph shakes; Face ID folds back into the island and asks `Try Face ID Again` or Cancel in an alert, Touch ID's title turns `Try Again`. The retry succeeds; no code is offered in place of biometrics.
// Timings are the motion tokens: the drop over base, the scan emphasis + quick, the shake emphasis, the check draws over base. Alerts and the dim leave by fade over quick. A tap on the dialog or Enter skips ahead (on the Face ID alert, Enter is Try Face ID Again), a tap on the dim does nothing, Escape cancels. Reduce Motion: fades only, the haptics stay.
import { haptic, motionMs } from "../components/index.js";

const FACE = ["M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2", "M9 9v1M15 9v1M12 9v4h-1M9 16c1.7 1.3 4.3 1.3 6 0"];
const FINGER = ["M5.807 18.53L5.861 18.441C7.264 16.213 8.005 13.633 8 11C8 9.93905 8.421 8.92205 9.172 8.17105C9.922 7.42105 10.939 7.00005 12 7.00005C13.061 7.00005 14.078 7.42105 14.828 8.17105C15.579 8.92205 16 9.93905 16 11C16 12.017 15.93 13.019 15.797 14M13.679 20.844C14.296 19.612 14.796 18.325 15.171 17M19.01 18.132C19.655 15.866 20 13.473 20 11C20 9.59505 19.631 8.21605 18.929 6.99905C18.227 5.78305 17.217 4.77305 16.001 4.07005C14.785 3.36805 13.405 2.99805 12 2.99805C10.596 2.99805 9.216 3.36805 8 4.07005M3 15.364C3.64 14.045 4 12.564 4 11C4 9.54305 4.39 8.17705 5.07 7.00005M12 11C12 14.517 10.991 17.799 9.247 20.571"];
const RING = ["M12 2.75a9.25 9.25 0 1 1 0 18.5a9.25 9.25 0 1 1 0-18.5", "M8.2 12.3l2.6 2.6l5-5.3"];

// iOS 26 in dark appearance, as on the system share sheet M75: colours, radii, shadows and blur are iOS's, not Plata's Foundations; the dim is Plata's scrim token.
const STYLE = `
@keyframes fid-fade { from { opacity: 0; } }
@keyframes fid-drop { from { width: 126px; height: 37px; border-radius: 18.5px; opacity: 0; } }
@keyframes fid-rise { to { width: 126px; height: 37px; border-radius: 18.5px; opacity: 0; } }
@keyframes fid-pop { from { opacity: 0; transform: scale(1.08); } }
@keyframes fid-scan { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes fid-draw { from { stroke-dashoffset: 1; } }
@keyframes fid-shake { 20% { transform: translateX(-10px); } 40% { transform: translateX(9px); } 60% { transform: translateX(-6px); } 80% { transform: translateX(3px); } }
.fid { position: absolute; inset: 0; z-index: 60; font-family: var(--plata-font-sf); background-color: transparent;
  transition: background-color var(--motion-quick) var(--ease-out), opacity var(--motion-quick) var(--ease-in); }
.fid[data-dim] { background-color: var(--plata-scrim); }
.fid[data-leaving] { opacity: 0; }
.fid svg { fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; }
.fid__hud { position: absolute; left: 50%; top: 11px; translate: -50% 0; display: grid; place-items: center; overflow: hidden; width: 142px; height: 142px; border-radius: 44px;
  background: #000; color: #fff; box-shadow: 0 12px 32px rgb(0 0 0 / .35); animation: fid-drop var(--motion-base) var(--ease-out) backwards; }
.fid__hud[data-leaving] { animation: fid-rise var(--motion-quick) var(--ease-in) forwards; }
.fid__hud > svg { width: 76px; height: 76px; stroke-width: 1.5; }
.fid[data-ok] .fid__hud, .fid[data-ok] .fid__glyph { color: #88f888; }
.fid__hud > .fid__check { width: 90px; height: 90px; stroke-width: 1.1; }
.fid__scan { animation: fid-scan calc(var(--motion-emphasis) + var(--motion-quick)) var(--ease-in-out); }
.fid__hud > .fid__scan { animation: fid-fade var(--motion-quick) var(--ease-out) var(--motion-base) backwards, fid-scan calc(var(--motion-emphasis) + var(--motion-quick)) var(--ease-in-out) var(--motion-base); }
.fid .fid__shake { animation: fid-shake var(--motion-emphasis) var(--ease-in-out); }
.fid .fid__check path { stroke-dasharray: 1; animation: fid-draw var(--motion-base) var(--ease-out) backwards; }
.fid__alert[data-leaving] { opacity: 0; transition: opacity var(--motion-quick) var(--ease-in); }
.fid__alert { position: absolute; left: 50%; top: 50%; translate: -50% -50%; box-sizing: border-box; width: 318px; padding: 22px; border-radius: 34px; text-align: left; color: #fff;
  background: rgb(36 36 40 / .86); -webkit-backdrop-filter: blur(30px) saturate(1.6); backdrop-filter: blur(30px) saturate(1.6);
  box-shadow: inset 0 0 0 .5px rgb(255 255 255 / .16), 0 20px 50px rgb(0 0 0 / .4); animation: fid-pop var(--motion-quick) var(--ease-out) backwards; }
.fid__glyph { display: block; width: 56px; height: 56px; margin-bottom: 14px; color: #ff375f; }
.fid__glyph > svg { width: 100%; height: 100%; stroke-width: 1.5; }
.fid__title { margin: 0; font: 590 17px/22px var(--plata-font-sf); letter-spacing: -.43px; }
.fid__text { margin: 4px 0 0; font: 400 15px/20px var(--plata-font-sf); letter-spacing: -.23px; color: rgb(235 235 245 / .6); }
.fid__actions { display: grid; gap: 10px; margin-top: 22px; }
.fid__actions button { height: 48px; padding: 0 16px; border: 0; border-radius: 24px; background: rgb(120 120 128 / .32); color: #fff; cursor: pointer;
  font: 400 17px/22px var(--plata-font-sf); letter-spacing: -.43px; }
.fid__actions button[data-main] { font-weight: 590; }
@media (prefers-reduced-motion: reduce) {
  .fid__hud, .fid__hud[data-leaving] { animation-name: fid-fade; }
  .fid__hud[data-leaving] { animation-direction: reverse; }
  .fid__alert { animation-name: fid-fade; }
  .fid .fid__scan, .fid .fid__shake, .fid .fid__check path { animation: none; }
}
`;

const icon = (cls, paths) => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  if (cls) svg.setAttribute("class", cls);
  svg.setAttribute("aria-hidden", "true");
  for (const d of paths) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("pathLength", "1");
    svg.append(path);
  }
  return svg;
};

const node = (tag, cls, ...children) => {
  const el = document.createElement(tag);
  el.className = cls;
  el.append(...children);
  return el;
};

const button = (label, onClick, main = false) => {
  const b = Object.assign(document.createElement("button"), { type: "button", textContent: label });
  if (main) b.dataset.main = "";
  b.addEventListener("click", e => { e.stopPropagation(); onClick(); });
  return b;
};

// Puts the dialog of `method` ("face" or "touch") over `root` (a positioned screen); `reason` is the Touch ID text (I9). `preview` renders (ctx.preview) get nothing: no timers, no callbacks.
// Returns a cancel that removes the dialog without onDone or onCancel.
export function biometrics(root, { method = "face", fail = false, reason = "", preview = false, onDone, onCancel } = {}) {
  if (preview) return () => {};
  if (!document.querySelector("style[data-biometrics]")) {
    const style = Object.assign(document.createElement("style"), { textContent: STYLE });
    style.dataset.biometrics = "";
    document.head.append(style);
  }
  const touch = method === "touch";
  const overlay = node("div", "fid");
  overlay.dataset.method = method;
  overlay.setAttribute("role", "alertdialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", touch ? "Touch ID" : "Face ID");
  overlay.tabIndex = -1;
  const behind = [...root.children].filter(n => !n.inert);
  for (const n of behind) n.inert = true;
  root.append(overlay);

  let phase;
  let timer;
  let missLeft = fail;
  const hud = node("div", "fid__hud");
  const glyph = node("div", "fid__glyph");
  const title = node("p", "fid__title", `Touch ID for “Plata”`);
  const close = () => {
    clearTimeout(timer);
    phase = "closed";
    overlay.remove();
    for (const n of behind) n.inert = false;
  };
  const fadeOut = then => {
    phase = "leaving";
    clearTimeout(timer);
    overlay.dataset.leaving = "";
    delete overlay.dataset.dim;
    timer = setTimeout(() => { close(); then?.(); }, motionMs("--motion-quick"));
  };
  const cancel = () => { if (phase === "closed" || phase === "leaving") return; fadeOut(onCancel); };
  const label = text => overlay.setAttribute("aria-label", text);
  // Face ID folds back into the island before it goes; an alert just goes.
  const finish = () => {
    if (phase === "closed" || phase === "leaving") return;
    const attached = overlay.isConnected;
    const done = () => { close(); if (attached) onDone?.(); };
    if (!attached) return done();
    if (touch) return fadeOut(() => onDone?.());
    phase = "leaving";
    clearTimeout(timer);
    hud.dataset.leaving = "";
    timer = setTimeout(done, motionMs("--motion-quick"));
  };
  const succeed = () => {
    phase = "check";
    overlay.dataset.ok = "";
    (touch ? glyph : hud).replaceChildren(icon("fid__check", RING));
    haptic("success");
    timer = setTimeout(finish, motionMs("--motion-base") + motionMs("--motion-emphasis"));
  };
  const alert = (heading, ...children) => {
    overlay.replaceChildren(node("div", "fid__alert", ...children));
    requestAnimationFrame(() => { if (phase !== "leaving") overlay.dataset.dim = ""; });
    label(heading);
    overlay.focus({ preventScroll: true });
  };
  const faceMissed = () => {
    delete hud.dataset.leaving;
    alert("Face Not Recognized", node("p", "fid__title", "Face Not Recognized"),
      node("div", "fid__actions", button("Try Face ID Again", scan, true), button("Cancel", cancel)));
  };
  // The miss: the glyph shakes with the error haptic; Face ID then folds into the island and asks, Touch ID waits for the next touch under `Try Again`.
  const miss = () => {
    missLeft = false;
    phase = "missed";
    haptic("error");
    const shaking = touch ? glyph : hud.firstChild;
    shaking.classList.remove("fid__scan");
    shaking.classList.add("fid__shake");
    if (touch) { title.textContent = "Try Again"; label("Touch ID, Try Again"); return; }
    timer = setTimeout(() => {
      hud.dataset.leaving = "";
      timer = setTimeout(faceMissed, motionMs("--motion-quick"));
    }, motionMs("--motion-emphasis"));
  };
  const settle = () => {
    if (phase !== "scan") return;
    clearTimeout(timer);
    if (!overlay.isConnected) return close();
    missLeft ? miss() : succeed();
  };
  function scan() {
    clearTimeout(timer);
    phase = "scan";
    if (touch) {
      glyph.classList.remove("fid__shake");
      glyph.replaceChildren(icon("fid__scan", FINGER));
    } else {
      // A retry from the alert: the alert fades while the squircle drops again.
      const asked = overlay.querySelector(".fid__alert");
      if (asked) { asked.dataset.leaving = ""; setTimeout(() => asked.remove(), motionMs("--motion-quick")); }
      delete overlay.dataset.dim;
      delete hud.dataset.leaving;
      hud.replaceChildren(icon("fid__scan", FACE));
      overlay.append(hud);
      label("Face ID");
      overlay.focus({ preventScroll: true });
    }
    timer = setTimeout(settle, (touch ? 0 : motionMs("--motion-base")) + motionMs("--motion-emphasis") + motionMs("--motion-quick"));
  }
  const ahead = () => {
    if (phase === "scan") { settle(); if (phase === "check") finish(); }
    else if (phase === "check") finish();
    else if (phase === "missed" && touch) scan();
  };

  if (touch) alert("Touch ID", glyph, title, node("p", "fid__text", reason), node("div", "fid__actions", button("Cancel", cancel)));
  scan();
  overlay.addEventListener("click", e => { if (!(e.target === overlay && overlay.querySelector(".fid__alert"))) ahead(); });
  overlay.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target === overlay) phase === "missed" && !touch ? scan() : ahead();
    else if (e.key === "Escape") phase === "check" ? ahead() : cancel();
  });
  overlay.focus({ preventScroll: true });
  return close;
}
