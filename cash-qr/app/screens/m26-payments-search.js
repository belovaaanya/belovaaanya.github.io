import { StatusBar, SearchField, ButtonText, TextCaption, TextBody, CashTile, AtmRow, Icon } from "../components/index.js";
import { el, at, box, screen } from "./_frame.js";
import { CASH_ENTRY, tappable } from "./_entry.js";
import { homeTaps, PAYMENTS_HOME_TAB, PAYMENTS_TABS_BOX } from "./_home-taps.js";
import payments from "./assets/payments.js";

const card = (style, onClick, ...children) => {
  const node = el("div", { display: "flex", alignItems: "center", boxSizing: "border-box", width: "100%", borderRadius: "var(--plata-radius-card)", background: "var(--plata-white)",
    color: "var(--plata-ink)", overflow: "hidden", ...style }, ...children);
  return onClick ? tappable(node, onClick) : node;
};
const chevron = () => el("div", { flex: "none", lineHeight: "0" }, Icon({ name: "Chevron right", size: 24 }));
const section = (title, ...children) => el("div", { display: "flex", flexDirection: "column", gap: "var(--plata-space-m)", width: "100%" },
  TextCaption({ style: "Overline", tone: "Secondary", text: title }), ...children);

// M26 from Agent Research 2221:5142: the query is typed already; the Cash result opens the amount, the ATM result opens its card on the map branch; Cancel closes the search onto M35, the Payments tab.
export function render(ctx) {
  const cashFor = ctx.acts ? () => ctx.emit("cash.opened", CASH_ENTRY) : undefined;
  const atmFor = ctx.acts ? () => ctx.emit("atm.selected", { atm: { name: "Polanco", distance: "350 m" } }) : undefined;
  const cash = card({ gap: "var(--plata-space-l)", padding: "var(--plata-space-card)" }, cashFor,
    CashTile({ size: "M" }),
    el("div", { flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "var(--plata-space-xs)" },
      TextBody({ style: "Headline", tone: "Primary", text: "Cash QR withdrawal" }),
      TextCaption({ style: "Footnote", tone: "Secondary", text: "Withdraw at a Plata ATM with a QR" })),
    chevron());
  if (ctx.acts) cash.dataset.primary = "";
  const atm = card({ gap: "var(--plata-space-m)", padding: "var(--plata-space-s) var(--plata-space-card)" }, atmFor,
    el("div", { flex: "1", minWidth: "0" }, AtmRow({ status: "Cash available", muted: "No" })),
    chevron());
  const root = screen(
    el("div", { ...box(20, 74, 362, 48), display: "flex", alignItems: "center", gap: "var(--plata-space-m)" },
      el("div", { flex: "1", minWidth: "0" }, SearchField({ value: "efectivo" })),
      ButtonText({ tone: "Ink", label: "Cancel", wouldDo: "Closes the search, back to Payments", onClick: ctx.acts ? () => ctx.emit("search.cancelled") : undefined })),
    el("div", { ...at(20, 142, 362), display: "flex", flexDirection: "column", gap: "var(--plata-space-section)" },
      section("Features", cash),
      section("Plata ATMs nearby", atm)),
    Object.assign(el("img", { ...box(0, 760, 402, 114), display: "block" }), { src: payments.tabbar, alt: "" }),
    ...(ctx.acts ? [homeTaps(payments.tabbar, ({ tab }) => ctx.emit("tab.opened", { tab }), PAYMENTS_HOME_TAB, PAYMENTS_TABS_BOX)] : []),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })));
  // Back from the ATM card: the ATM that result 2 told is not chosen until Get cash here does.
  root.addEventListener("resume", () => { ctx.state.atm = null; });
  return root;
}
