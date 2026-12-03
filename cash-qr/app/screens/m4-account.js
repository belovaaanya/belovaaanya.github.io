import { Sheet } from "../components/index.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
export const over = "m6-amount";

// M4 from board 05: the account sheet over M6, opened only by the account pill (ADR-0054). Crédito asks for consent at Create QR (C-10); loans stay disabled.
export function render(ctx) {
  const sheet = Sheet({ type: "List", listTitle: "Withdraw from", scrim: true, enter: !ctx.preview, onClose: () => ctx.back() });
  const rows = [...sheet.querySelectorAll(`[data-figma="Molecules/Account row"]:not([disabled])`)];
  const row = account => rows.find(r => r.textContent.startsWith(account));
  const [cuenta, credito, ahorro] = ["Cuenta", "Crédito", "Ahorro Flexible"].map(row);
  const pick = (row, account) => row?.addEventListener("click", () => ctx.emit("account.picked", { account }));
  pick(cuenta, "Cuenta");
  pick(ahorro, "Ahorro Flexible");
  pick(credito, "Crédito");
  if (ctx.acts && cuenta) cuenta.dataset.primary = "";

  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", color: "var(--plata-ink)" },
    sheet);
}
