import { StatusBar, CashWidget } from "../components/index.js";
import { el, at, box, screen } from "./_frame.js";
import { CASH_ENTRY } from "./_entry.js";
import { homeTaps, PAYMENTS_HOME_TAB, PAYMENTS_PILL, PAYMENTS_TABS_BOX, PAYMENTS_SEARCH, PAYMENTS_TOP_BOX } from "./_home-taps.js";
import payments from "./assets/payments.js";

const picture = (src, style) => Object.assign(el("img", { position: "absolute", display: "block", ...style }), { src, alt: "" });

// M35 from Agent Research 2355:3560: the Payments cards are an illustration, the Cash card is the library widget; the bottom crop of the frame holds the Bill payments top under the tab bar.
export function render(ctx) {
  const cash = CashWidget({ state: "Idle", showNew: true, onClick: ctx.acts ? () => ctx.emit("cash.opened", CASH_ENTRY) : undefined });
  if (ctx.acts) cash.dataset.primary = "";
  return screen(
    picture(payments.top, box(20, 116, 362, 534)),
    el("div", at(20, 670, 362), cash),
    picture(payments["tabbar-bill"], box(0, 760, 402, 114)),
    homeTaps(payments.top, ctx.acts ? () => ctx.emit("search.opened") : undefined, PAYMENTS_SEARCH, PAYMENTS_TOP_BOX),
    homeTaps(payments["tabbar-bill"], ctx.acts ? ({ tab }) => ctx.emit("tab.opened", { tab }) : undefined, PAYMENTS_HOME_TAB, PAYMENTS_TABS_BOX, PAYMENTS_PILL),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })));
}
