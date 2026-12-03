import { AtmScreen, TextAtm } from "../components/index.js";
import { el, px } from "./_frame.js";
import { tappable } from "./_entry.js";
import { CODE } from "./_bank-code.js";

// Three digits typed, as many as on the frame.
const TYPED = CODE.slice(0, 3);
const SEND_MS = 400;
const GLOW_HALF = "color-mix(in srgb, var(--plata-atm-glow) 50%, transparent)";

const line = (style, color, text, top) => {
  const node = TextAtm({ style, tone: "Primary", text, tag: "p", color });
  Object.assign(node.style, { margin: `${px(top)} 0 0`, width: "540px" });
  return node;
};

// The frame draws its cells as plain shapes, not Molecules/Code field: 46 × 58, a wider gap after the third, the row 3 px right of centre.
function cells(typed) {
  const cell = i => el("span", {
    display: "grid", placeItems: "center", boxSizing: "border-box", width: "46px", height: "58px", marginLeft: px(i === 0 ? 0 : i === 3 ? 22 : 10),
    borderRadius: "12px", background: "var(--plata-glass-white-10)", font: "var(--plata-text-atm-code)", color: "var(--plata-white)",
    ...(i === typed.length && { border: "2px solid var(--plata-atm-glow)", boxShadow: `0 0 12px ${GLOW_HALF}`,
      // Figma draws the glow under the translucent fill too.
      background: `linear-gradient(var(--plata-glass-white-10), var(--plata-glass-white-10)), ${GLOW_HALF}` }),
  }, typed[i] ?? "");
  return Array.from({ length: CODE.length }, (_, i) => cell(i));
}

// A5, the offline code out of MVP, over A14 in the prototype, taking the SMS code (ADR-0074, ADR-0075); a tap on the cells stands for the keypad under the screen.
export function render(ctx, { onBack, onCode } = {}) {
  let typed = TYPED;
  const row = el("div", { display: "flex", margin: "25px 0 0 6px" }, ...cells(typed));
  tappable(row, () => {
    if (typed.length === CODE.length) return;
    typed = CODE.slice(0, typed.length + 1);
    row.replaceChildren(...cells(typed));
    if (typed.length < CODE.length) return;
    row.setAttribute("aria-disabled", "true");
    setTimeout(() => { if (row.isConnected && !row.closest("[inert]")) onCode?.(); }, SEND_MS);
  });
  row.setAttribute("aria-label", "Type the next digit");
  row.dataset.part = "code";
  const content = el("div", { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" },
    row,
    line("Body", "var(--plata-white)", "$1,000 · Plata ATM Polanco", 20),
    line("Caption", "var(--plata-on-dark-muted)", "Use the keypad below the screen", 8),
    line("Caption", "var(--plata-orange-300)", "3 wrong codes block this QR", 34));
  const screen = AtmScreen({ step: "Code", title: "Enter the code we texted you", content, actionLabel: "Back", onAction: () => onBack?.() });
  screen.querySelector(".p-atm-screen__title").style.font = "var(--plata-text-atm-status)";
  // The frame's block starts at 641, below the organism's zone.
  Object.assign(screen.querySelector(".p-atm-screen__zone").style, { justifyContent: "flex-start", gap: "0", paddingTop: "20px" });
  screen.dataset.atmSession = "";
  return screen;
}
