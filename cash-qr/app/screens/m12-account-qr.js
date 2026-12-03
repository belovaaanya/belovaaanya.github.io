import { StatusBar, NavBar, ButtonIcon, TextAmount, TextBody, TextCaption, ButtonSecondary, CashWidget, QrCardAtmWindow } from "../components/index.js";
import { el, at, box, homeIndicator, primary } from "./_frame.js";
import { svg, white, divider, tinted, section, actionTile, cardRow, DEPOSIT, TRANSFER, WITHDRAWAL, OXXO, ANA } from "./_account.js";

const CUENTA = 15104.57;
const usd = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
// The caption runs under both name and amount, as in the frame.
const HISTORY_ROW = 72;
const history = rows => el("div", { position: "relative", height: `${HISTORY_ROW * rows.length + 12}px` }, ...rows.flatMap(([avatar, name, kind, amount, color], i) => {
  const top = i * HISTORY_ROW;
  return [
    el("div", box(20, top + 22, 40, 40), svg(avatar)),
    el("div", at(76, top + 20, 266), TextBody({ style: "Headline", tone: "Primary", text: name })),
    el("div", at(76, top + 42, 266), TextCaption({ style: "Footnote", tone: "Secondary", text: kind })),
    el("div", at(226, top + 20, 116), tinted(TextBody({ style: "Headline", tone: "Primary", text: amount, align: "right" }), color)),
    ...(i < rows.length - 1 ? [el("div", { ...box(76, top + 76, 266, 1), background: "var(--plata-gray-100)" })] : []),
  ];
}));

// M12: M40 with a held QR (ADR-0015, ADR-0042, ADR-0045).
export function render(ctx) {
  const amount = ctx.state.amount ?? 1000;
  const card = primary(ctx, onClick => QrCardAtmWindow({ details: "Cuenta · 23 h left", amount: usd(amount), onClick }));
  const content = el("div", { position: "relative", paddingBottom: "31px", boxSizing: "border-box" },
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    NavBar({ leading: "Back", title: "Cuenta", onLeading: () => ctx.back() }),
    el("div", { position: "absolute", left: "338px", top: "68px" }, ButtonIcon({ tone: "Light", icon: "Info", label: "Account details", wouldDo: "Opens the account details" })),
    el("div", { margin: "20px 20px 0" }, TextAmount({ style: "Balance", tone: "Primary", text: cents(CUENTA - amount), align: "center" })),
    el("div", { margin: "3px 20px 0" }, TextBody({ style: "Body", tone: "Secondary", text: `Available · ${usd(amount)} reserved`, align: "center" })),
    el("div", { display: "flex", flexDirection: "column", gap: "var(--plata-space-section)", margin: "30px 20px 0" },
      el("div", { display: "flex", gap: "var(--plata-space-m)" }, actionTile(DEPOSIT, "Deposit"), actionTile(TRANSFER, "Transfer")),
      section("In progress", card),
      section("Cards", el("div", { ...white, padding: "var(--plata-space-s) var(--plata-space-card)", borderRadius: "28px" },
        cardRow("var(--plata-ink)", "Plata Card ·· 5853", "Physical", cents(CUENTA - amount)),
        divider({ left: 56, right: 0 }),
        cardRow("var(--plata-orange-500)", "Virtual card ·· 0937", "Virtual", cents(CUENTA - amount)))),
      section("Today", el("div", { ...white, paddingBottom: "var(--plata-space-card)", borderRadius: "28px" },
        history([
          [WITHDRAWAL, "Withdrawal QR", "Reserved · not charged yet", `–${cents(amount)}`, "var(--plata-orange-500)"],
          [OXXO, "OXXO Masaryk", "Purchase", "–$86.00", "var(--plata-ink)"],
          [ANA, "Ana", "Transfer received", "+$500.00", "var(--plata-green-500)"]]),
        el("div", { padding: "0 var(--plata-space-card)" }, ButtonSecondary({ size: "Medium", label: "See all", wouldDo: "Opens the full history" })))),
      // The Cash card shows the held QR, so it opens the same QR as the card above.
      CashWidget({ state: "Idle", showNew: false, subtitle: `Withdrawal QR · ${usd(amount)}`, onClick: () => ctx.hasNext && ctx.next() })));
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0", overflowY: "auto", scrollbarWidth: "none" }, content),
    homeIndicator());
}
