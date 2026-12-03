// Layers of the Plain Words QR screen that have no library component: Auto dimming and share sheet M75 (ADR-0041, ADR-0046); the brightness word lives in the shell above the phone (ADR-0071).
// Values outside the motion tokens — 24 % dim, scrim 250 ms, sheet from 110 % over 380 ms with blur 40 px — are the artifact's, ADR-0041.

const STYLE = `
.pw-dimmer { position: absolute; inset: 0; z-index: 40; pointer-events: none; background: var(--plata-dark-bg); opacity: 0;
  transition: opacity var(--motion-base) var(--ease-out); }
.pw-dimmer[data-on] { opacity: .24; }
.pw-scrim { position: absolute; inset: 0; z-index: 20; background: var(--plata-scrim); opacity: 0; pointer-events: none;
  transition: opacity 250ms var(--ease-in); }
.pw-scrim[data-open] { opacity: 1; pointer-events: auto; transition-timing-function: var(--ease-out); }
.pw-sheet { position: absolute; left: 8px; bottom: 8px; width: 386px; height: 346px; transform: translateY(110%);
  border-radius: 40px; -webkit-backdrop-filter: blur(40px) saturate(1.6); backdrop-filter: blur(40px) saturate(1.6); box-shadow: 0 -20px 60px rgb(0 0 0 / .4);
  transition: transform 380ms var(--ease-swift); }
.pw-scrim[data-open] .pw-sheet { transform: none; }
.pw-sheet img { display: block; width: 100%; height: 100%; }
.pw-hit { position: absolute; padding: 0; border: 0; background: transparent; cursor: pointer; border-radius: 16px; }
.pw-hit:active { background: var(--plata-glass-white-8); }
.pw-hit:focus-visible { outline: 2px solid var(--plata-orange-500); }
@media (prefers-reduced-motion: reduce) {
  .pw-scrim { transition-duration: var(--motion-quick); }
  .pw-sheet { transform: none; transition: none; }
}
`;

function ensureStyle() {
  if (document.querySelector("style[data-plain-words-overlays]")) return;
  const style = document.createElement("style");
  style.dataset.plainWordsOverlays = "";
  style.textContent = STYLE;
  document.head.append(style);
}

const layer = (className, attrs = {}) => {
  ensureStyle();
  const node = document.createElement("div");
  node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

// Auto brightness as a dark veil over the whole screen, M74.
export function dimmer(root) {
  const node = layer("pw-dimmer", { "data-dimmer": "" });
  root.append(node);
  return auto => node.toggleAttribute("data-on", auto);
}

import { homeTaps } from "./_home-taps.js";

// Hit areas over the M75 illustration, in its 386 × 346 frame: close, four apps, two actions.
const HITS = [
  { kind: "close", label: "Close", x: 333, y: 46, w: 32, h: 32 },
  ...["Messages", "WhatsApp", "Telegram", "More"].map((label, i) => ({ kind: "app", label, x: 21 + i * 94.67, y: 110, w: 60, h: 83 })),
  { kind: "action", label: "Save Image", x: 21, y: 213, w: 344, h: 52 },
  { kind: "action", label: "Copy", x: 21, y: 265, w: 344, h: 52 },
];

// The system share sheet of M75, drawn as the frame's illustration; scrim, close, an app or an action closes it and gives focus back to `opener`.
export function shareSheet(root, opener) {
  const scrim = layer("pw-scrim", { "data-share-sheet": "", "data-share-scrim": "" });
  const sheet = layer("pw-sheet", { role: "dialog", "aria-modal": "true", "aria-label": "Share QR" });
  const art = document.createElement("img");
  const artUrl = new URL("./assets/m75-share-sheet.svg", import.meta.url).href;
  art.src = artUrl;
  art.alt = "";
  sheet.append(art);
  for (const hit of HITS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pw-hit";
    button.setAttribute("aria-label", hit.label);
    button.setAttribute(`data-share-${hit.kind}`, "");
    Object.assign(button.style, { left: `${hit.x}px`, top: `${hit.y}px`, width: `${hit.w}px`, height: `${hit.h}px` });
    sheet.append(button);
  }
  const scale = { close: 0.9, app: 0.94, action: 0.98 };
  sheet.append(homeTaps(artUrl, undefined, HITS.map(h => ({ id: h.label, x: h.x, y: h.y, w: h.w, h: h.h, r: 16, scale: scale[h.kind] })), { w: 386, h: 346, x: 0, y: 0 }));
  scrim.append(sheet);
  scrim.inert = true;
  root.append(scrim);
  const close = () => {
    scrim.removeAttribute("data-open");
    scrim.inert = true;
    opener.focus({ preventScroll: true });
  };
  scrim.addEventListener("click", e => { if (e.target === scrim || e.target.closest(".pw-hit, [data-home-tap]")) close(); });
  scrim.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  return () => {
    scrim.inert = false;
    scrim.setAttribute("data-open", "");
    sheet.querySelector("[data-share-close]").focus({ preventScroll: true });
  };
}
