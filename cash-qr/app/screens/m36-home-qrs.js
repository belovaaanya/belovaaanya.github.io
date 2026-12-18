import { StatusBar, QrCardAtmWindow } from "../components/index.js";
import { el, overBakedCopy } from "./_frame.js";
import { homeTaps, HOME_SPOTS } from "./_home-taps.js";
import home from "./assets/home-m36.js";

const SPOTS = HOME_SPOTS.map(spot => ({ ...spot, account: undefined, tab: undefined }));

// M36 from Agent Research 2361:6549 (ADR-0016, ADR-0042): the Home copy is M1's with the account cards of the frame; the second card's edge under the live one is redrawn.
export function render(ctx) {
  const card = QrCardAtmWindow({ title: "2 cash QRs", details: "Cuenta QR expires first", onClick: () => ctx.emit("qr.list.opened") });
  if (ctx.acts) card.dataset.primary = "";
  const behind = el("div", { position: "absolute", left: "12px", top: "10px", width: "338px", height: "84px", borderRadius: "26px",
    background: "rgb(255 255 255 / 0.6)" });
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)" },
    Object.assign(el("img", { position: "absolute", inset: "0", width: "100%", height: "100%" }), { src: HOME, alt: "" }),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    homeTaps(HOME, undefined, SPOTS),
    overBakedCopy({ position: "absolute", left: "20px", top: "306px", width: "362px" }, el("div", { position: "relative" }, behind, el("div", { position: "relative" }, card))));
}

const HOME = home.photo;
