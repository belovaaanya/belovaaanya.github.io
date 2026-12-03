import { AtmScreen, ButtonAtmGlass, ATM_PORTRAIT, deadEnd } from "../components/index.js";
import { atmViews } from "./_atm.js";
import card from "./assets/a1-card.js";

const asset = name => new URL(`./assets/${name}`, import.meta.url).href;
const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const GLASS = { backgroundColor: "transparent", backgroundImage: "var(--plata-fill-glass-surface)", boxShadow: "inset 0 0 0 0.25px rgb(255 255 255 / 0.4)", backdropFilter: "var(--plata-effect-glass-blur-backdrop)", webkitBackdropFilter: "var(--plata-effect-glass-blur-backdrop)" };

const pressed = button => { button.dataset.press = ""; return button; };
const tile = (label, icon, top = 0, left = 0) => pressed(Object.assign(el("button", {
  ...GLASS, position: "relative", flex: "1 1 0", minWidth: "0", height: "115px", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between",
  padding: "25px 16px", margin: "0", border: "0", borderRadius: "39px 39px 39px 37.5px", color: "var(--plata-atm-text)", cursor: "pointer",
  font: "var(--plata-text-atm-status)", letterSpacing: "var(--plata-text-atm-status-tracking)" },
  el("img", { width: "32px", height: "32px", transform: "rotate(90deg)" }), label), { type: "button" }));

// A1 from board 05: the portrait fades into the ATM's black; Deposit leads nowhere and says so, Withdraw and `No card? Use QR` start the scan whenever a live QR waits (manifest `by`); with none the ATM opens its scan and waits, an assumption of ADR-0058.
export function render(ctx) {
  const portrait = el("div", { position: "absolute", left: "0", top: "0", width: "540px", height: "771px", backgroundImage: `url("${ATM_PORTRAIT}")`, backgroundSize: "100% 100%",
    maskImage: "linear-gradient(#000 308.6px, transparent 649px)", webkitMaskImage: "linear-gradient(#000 308.6px, transparent 649px)" });
  const chips = el("div", { position: "absolute", left: "30px", top: "585px", display: "flex", gap: "10px", height: "28px" },
    ...["ENG", "Support"].map(label => el("span", { ...GLASS, display: "flex", alignItems: "center", boxSizing: "border-box", padding: "7px 10px", borderRadius: "250px", color: "var(--plata-atm-text)",
      font: "var(--plata-text-atm-button-small)", fontSize: "10px", lineHeight: "12px" }, label)));
  let views;
  const scan = () => {
    if (ctx.emit("scan.started")) return;
    const waiting = AtmScreen({ step: "Scan", onAction: views.home });
    waiting.dataset.atmScan = "";
    views.show(waiting);
  };
  const deposit = deadEnd(tile("Deposit"), "Opens Deposit"), withdraw = tile("Withdraw");
  withdraw.addEventListener("click", scan);
  deposit.firstChild.src = asset("a1-deposit.svg");
  withdraw.firstChild.src = asset("a1-withdraw.svg");
  deposit.firstChild.alt = withdraw.firstChild.alt = "";
  const actions = el("div", { position: "absolute", left: "30px", top: "771px", width: "480px", display: "flex", gap: "12.5px" }, deposit, withdraw);
  const nfc = el("img", { position: "absolute", left: "86px", top: "634px", width: "356px", height: "130px" });
  nfc.src = card.nfc;
  nfc.alt = "";
  const noCard = ButtonAtmGlass({ size: "Small", label: "No card? Use QR", onClick: scan });
  noCard.style.font = "var(--plata-text-atm-button-small)";
  Object.assign(noCard.style, { position: "absolute", left: "344px", top: "894px" });
  if (ctx.acts) noCard.dataset.primary = "";
  views = atmViews(el("div", { position: "relative", width: "540px", height: "960px", overflow: "hidden", background: "var(--plata-atm-bg)", color: "var(--plata-atm-text)" },
    portrait, chips, nfc, actions, noCard));
  return views.host;
}
