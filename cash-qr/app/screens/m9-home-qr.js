import { StatusBar, QrCardAtmWindow } from "../components/index.js";
import { overBakedCopy } from "./_frame.js";
import { homeTaps } from "./_home-taps.js";
import home from "./assets/home-m9.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};

// M9 from board 05 (ADR-0042): the Home copy is the 1× export of node 2828:7836, its card under the live one; the card opens the ticket (ADR-0020).
export function render(ctx) {
  const card = QrCardAtmWindow({ details: `${ctx.state.account ?? "Cuenta"} · 23 h left`, amount: `$${(ctx.state.amount ?? 1000).toLocaleString("en-US")}`, onClick: () => ctx.emit("qr.opened") });
  if (ctx.acts) card.dataset.primary = "";
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)" },
    Object.assign(el("img", { position: "absolute", inset: "0", width: "100%", height: "100%" }), { src: HOME, alt: "" }),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    homeTaps(HOME, ctx.acts ? ({ account, tab }) => (tab ? ctx.emit("tab.opened", { tab }) : account === "Cuenta" ? ctx.emit("account.qr.opened", { account }) : ctx.emit("account.opened", { account })) : undefined),
    overBakedCopy({ position: "absolute", left: "20px", top: "306px", width: "362px" }, card));
}

const HOME = home.photo;
