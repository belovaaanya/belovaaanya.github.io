import { Icon, TextBody, ButtonText } from "../components/index.js";
import { el, box, screen } from "./_frame.js";
import { CASH_ENTRY, tappable } from "./_entry.js";
import { homeTaps, HOME_SPOTS } from "./_home-taps.js";
import home from "./assets/home-m1b.js";

// M1b from Agent Research 2218:5126: the Home illustration (2218:5127) is the backdrop, only its Get cash row is live.
export function render(ctx) {
  const open = () => ctx.emit("cash.opened", CASH_ENTRY);
  // The row takes the tap: the button inside only looks like one.
  const getCash = ButtonText({ tone: "Ink", label: "Get cash", onClick: () => {} });
  getCash.tabIndex = -1;
  const row = el("div", { ...box(40, 598, 322, 48), display: "flex", alignItems: "center", gap: "10px", boxSizing: "border-box", padding: "0 0 0 16px",
    borderRadius: "16px", background: "var(--plata-bg)" },
    Icon({ name: "Cash", size: 24, color: "var(--plata-orange-500)" }),
    el("div", { flex: "1", minWidth: "0" }, TextBody({ style: "Body", tone: "Primary", text: "Plata ATM · 350 m" })),
    getCash);
  if (ctx.acts) {
    tappable(row, open);
    row.dataset.primary = "";
  }
  return screen(
    Object.assign(el("img", { position: "absolute", inset: "0", width: "100%", height: "100%" }), { src: home.photo, alt: "" }),
    ...(ctx.acts ? [homeTaps(home.photo, ({ tab }) => ctx.emit("tab.opened", { tab }), HOME_SPOTS.filter(s => s.id === "pay"))] : []),
    row);
}
