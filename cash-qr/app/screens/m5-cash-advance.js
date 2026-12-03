import { Sheet, DetailRow, TextCaption } from "../components/index.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
// The fee is an assumption: the card cash-advance tariff from the FAQ, not confirmed for QR (mockups.md → M5).
const FEE = 230.84;

export const over = "m6-amount";

// M5 from board 05: the cash advance sheet for Crédito over M6, at the Create QR tap (ADR-0054). Both answers go on to the QR; the hold is amount plus fee.
export function render(ctx) {
  const amount = ctx.state.amount ?? 1000;
  const choose = account => () => ctx.emit("consent.answered", { account });
  const sheet = Sheet({
    type: "Modal", scrim: true, scrimStays: true, enter: !ctx.preview && ctx.way !== "back", onClose: () => ctx.back(), modalTitle: "Cash from Crédito is a cash advance", modalBody: "It works like a short loan with a fee.",
    primaryLabel: "Use Cuenta instead", secondaryLabel: "Continue with Crédito", onPrimary: choose("Cuenta"), onSecondary: choose("Crédito"),
    content: [
      el("div", { display: "flex", flexDirection: "column", padding: "var(--plata-space-s) var(--plata-space-card)", borderRadius: "var(--plata-radius-card)", background: "var(--plata-white)" },
        DetailRow({ label: "Amount", value: cents(amount) }),
        DetailRow({ label: "Fee $199 + IVA", value: cents(FEE) }),
        DetailRow({ label: "Interest", value: "from the day you withdraw" }),
        DetailRow({ type: "Total", label: "You’ll pay back", value: `${cents(amount + FEE)} + interest`, showDivider: false })),
      TextCaption({ tone: "Secondary", text: `We’ll hold ${cents(amount + FEE)} while your QR is active`, align: "center" }),
    ],
  });
  const buttons = sheet.querySelectorAll(`[data-figma="Atoms/Button/Secondary"]`);
  if (ctx.acts && buttons.length) buttons[buttons.length - 1].dataset.primary = "";

  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", color: "var(--plata-ink)" },
    sheet);
}
