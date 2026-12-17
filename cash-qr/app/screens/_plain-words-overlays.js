// Auto dimming of the Plain Words QR screen (ADR-0041, ADR-0046); the brightness word lives in the shell above the phone (ADR-0071). The 14 % is the light look's own.

const STYLE = `
.pw-dimmer { position: absolute; inset: 0; z-index: 40; pointer-events: none; background: var(--plata-dark-bg); opacity: 0;
  transition: opacity var(--motion-base) var(--ease-out); }
.pw-dimmer[data-on] { opacity: .14; }
`;

function ensureStyle() {
  if (document.querySelector("style[data-plain-words-overlays]")) return;
  const style = document.createElement("style");
  style.dataset.plainWordsOverlays = "";
  style.textContent = STYLE;
  document.head.append(style);
}

// Auto brightness as a dark veil over the whole screen, M74.
export function dimmer(root) {
  ensureStyle();
  const node = document.createElement("div");
  node.className = "pw-dimmer";
  node.dataset.dimmer = "";
  root.append(node);
  return auto => node.toggleAttribute("data-on", auto);
}
