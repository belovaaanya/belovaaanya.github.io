import { StatusBar, NavBar, ButtonIcon, TextAmount, TextBody, TextCaption, ButtonSecondary, CashWidget } from "../components/index.js";
import { el, homeIndicator } from "./_frame.js";
import { CASH_ENTRY, BALANCE } from "./_entry.js";
import { svg, white, divider, tinted, section, actionTile, cardRow, OXXO, ANA } from "./_account.js";

// M40's own Deposit and Transfer vectors: 24 px, grey, unlike M12's frame.
const DEPOSIT = '<svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.0001 6.66675V25.3334M6.66675 16.0001H25.3334" stroke="#3C4146" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TRANSFER = '<svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.6665 8L14.6665 16L6.6665 24" stroke="#3C4146" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 8L24 16L16 24" stroke="#3C4146" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const historyRow = (avatar, name, kind, amount, color) => el("div", { display: "flex", gap: "var(--plata-space-l)", padding: "20px 20px 12px" },
  svg(avatar, { marginTop: "2px" }),
  el("div", { flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" },
    TextBody({ style: "Headline", tone: "Primary", text: name }), TextCaption({ style: "Footnote", tone: "Secondary", text: kind })),
  el("div", { flex: "none" }, tinted(TextBody({ style: "Headline", tone: "Primary", text: amount, align: "right" }), color)));

// M40 from Agent Research 2373:6047: the account with nothing in progress; Cash QR withdrawal at the bottom opens the amount with that account (route B).
// The frame exists for Cuenta only: another account (ctx.state.account from Home) changes the title and balance, the rest is the Cuenta frame.
export function render(ctx) {
  const account = ctx.state.account ?? "Cuenta";
  const cash = CashWidget({ state: "Idle", showNew: true, onClick: ctx.acts ? () => ctx.emit("cash.opened", { ...CASH_ENTRY, account }) : undefined });
  if (ctx.acts) cash.dataset.primary = "";
  const content = el("div", { position: "relative", minHeight: "994px", paddingBottom: "44px", boxSizing: "border-box" },
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    NavBar({ leading: "Back", title: account, onLeading: () => ctx.back() }),
    el("div", { position: "absolute", left: "338px", top: "68px" }, ButtonIcon({ tone: "Light", icon: "Info", label: "Account details", wouldDo: "Opens the account details" })),
    el("div", { margin: "20px 20px 0" }, TextAmount({ style: "Balance", tone: "Primary", text: BALANCE[account], align: "center" })),
    el("div", { margin: "3px 20px 0" }, TextBody({ style: "Body", tone: "Secondary", text: "Available", align: "center" })),
    el("div", { display: "flex", flexDirection: "column", gap: "var(--plata-space-section)", margin: "30px 20px 0" },
      el("div", { display: "flex", gap: "var(--plata-space-m)" }, actionTile(DEPOSIT, "Deposit"), actionTile(TRANSFER, "Transfer")),
      section("Cards", el("div", { ...white, padding: "var(--plata-space-s) var(--plata-space-card)", borderRadius: "28px" },
        cardRow("var(--plata-ink)", "Plata Card ·· 5853", "Physical", "$15,104.57"),
        divider({ left: 56, right: 0 }),
        cardRow("var(--plata-orange-500)", "Virtual card ·· 0937", "Virtual", "$15,104.57"))),
      section("Today", el("div", { ...white, paddingBottom: "var(--plata-space-card)", borderRadius: "28px" },
        historyRow(OXXO, "OXXO Masaryk", "Purchase", "–$86.00", "var(--plata-ink)"),
        divider({ left: 76, right: 20 }),
        historyRow(ANA, "Ana", "Transfer received", "+$500.00", "var(--plata-green-500)"),
        el("div", { padding: "8px var(--plata-space-card) 0" }, ButtonSecondary({ size: "Medium", label: "See all" })))),
      cash));
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0", overflowY: "auto", scrollbarWidth: "none" }, content),
    homeIndicator());
}
