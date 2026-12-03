import { StatusBar, QrCardAtmWindow } from "../components/index.js";
import { el, overBakedCopy } from "./_frame.js";
import { homeTaps, HOME_SPOTS } from "./_home-taps.js";
import home from "./assets/home-m36.js";

// With two QRs the account tiles sit lower than on M9, as in the frame.
const LOWER = { transactions: { y: 437, h: 86 }, credito: { y: 543 }, cuenta: { y: 649 } };
const SPOTS = HOME_SPOTS.map(spot => ({ ...spot, ...LOWER[spot.id], account: undefined, tab: undefined }));

// M36 from Agent Research 2361:6549 (ADR-0016, ADR-0042): the Home copy is the 1× export of the frame; the stack card is live over its baked copy, the second card's edge under it is redrawn.
export function render(ctx) {
  const card = QrCardAtmWindow({ title: "2 withdrawal QRs", details: "Cuenta QR expires first", amount: "$1,000", onClick: () => ctx.emit("qr.list.opened") });
  if (ctx.acts) card.dataset.primary = "";
  const behind = el("div", { position: "absolute", left: "12px", top: "10px", width: "338px", height: "109px", borderRadius: "28px",
    background: "linear-gradient(90deg, rgb(125 130 134), rgb(143 150 162))" });
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)" },
    Object.assign(el("img", { position: "absolute", inset: "0", width: "100%", height: "100%" }), { src: HOME, alt: "" }),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    homeTaps(HOME, undefined, SPOTS),
    overBakedCopy({ position: "absolute", left: "20px", top: "306px", width: "362px" }, el("div", { position: "relative" }, behind, el("div", { position: "relative" }, card))));
}

const HOME = home.photo;
