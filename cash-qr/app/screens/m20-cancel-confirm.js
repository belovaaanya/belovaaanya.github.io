import { Sheet, DetailRow } from "../components/index.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const money = n => `$${n.toLocaleString("en-US")}`;
const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const over = "m8-qr-ticket";

// M20 from Agent Research 3438:20708: Cancel QR on M76 asks once more, there is no undo (mockups.md → M20); Keep QR and the scrim leave the QR as it was.
export function render(ctx) {
  const amount = ctx.state.amount ?? 1000;
  const keep = () => ctx.back();
  const sheet = Sheet({
    type: "Modal", icon: "Orange cross", scrim: true, enter: !ctx.preview && ctx.way !== "back", onClose: keep,
    modalTitle: "Cancel this QR?", modalBody: `The ${money(amount)} hold will be released. You can’t undo this.`,
    primaryLabel: "Cancel QR", secondaryLabel: "Keep QR", onPrimary: () => ctx.emit("cancel.confirmed"), onSecondary: keep,
    content: [
      DetailRow({ label: "From", value: ctx.state.account ?? "Cuenta" }),
      DetailRow({ type: "Total", label: "Hold to release", value: cents(amount), showDivider: false }),
    ],
  });
  const primary = sheet.querySelector(`[data-figma="Atoms/Button/Dark"]`);
  if (ctx.acts && primary) primary.dataset.primary = "";
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", color: "var(--plata-ink)" }, sheet);
}
