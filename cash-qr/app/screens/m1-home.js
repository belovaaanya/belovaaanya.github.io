import { StatusBar, CashWidget } from "../components/index.js";
import { motionCss, whenSettled } from "./_motion.js";
import { overBakedCopy } from "./_frame.js";
import { homeTaps } from "./_home-taps.js";
import home from "./assets/home-m1.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};

let banknoteShown = false;

// M1 from board 05: the Home copy is an illustration with no library component, the 1× export of node 2051:550.
export function render(ctx) {
  const widget = CashWidget({ state: "Idle", onClick: () => ctx.emit("cash.opened", { atm: null, account: "Cuenta", amount: null }) });
  if (ctx.acts) widget.dataset.primary = "";
  const coinsRise = !ctx.preview && !banknoteShown;
  if (coinsRise) {
    banknoteShown = true;
    motionCss();
    widget.querySelector(".p-cash-widget__coins")?.classList.add("sm-m1-coins");
  }
  const root = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)" },
    Object.assign(el("img", { position: "absolute", inset: "0", width: "100%", height: "100%" }), { src: HOME, alt: "" }),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    homeTaps(HOME, ctx.acts ? ({ account, tab }) => (tab ? ctx.emit("tab.opened", { tab }) : ctx.emit("account.opened", { account })) : undefined),
    overBakedCopy({ position: "absolute", left: "20px", top: "306px", width: "362px" }, widget));
  if (coinsRise) whenSettled(root);
  return root;
}

const HOME = home.photo;
