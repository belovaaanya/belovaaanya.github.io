import { StatusBar, QrCardAtmWindow } from "../components/index.js";
import wallpaper from "./assets/m10-wallpaper.js";
import { motionCss, whenSettled } from "./_motion.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const px = n => `${n}px`;
const box = (left, top, width, height) => ({ position: "absolute", left: px(left), top: px(top), width: px(width), height: px(height) });
const text = (value, style) => el("div", { position: "absolute", whiteSpace: "nowrap", ...style }, value);

const LOCK = '<svg width="17" height="21" viewBox="0 0 17 21" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="9" width="16" height="12" rx="3" fill="white"/><path d="M4.5 9V6A4 4 0 0 1 12.5 6V9" stroke="white" stroke-width="2" stroke-linecap="butt"/></svg>';

const roundKey = left => el("div", { ...box(left, 776, 54, 54), borderRadius: "50%", background: "rgb(255 255 255 / 0.16)",
  backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" });

// M10 from Agent Research 2021:90: the lock screen while walking to the ATM; a tap on the Live Activity opens the QR.
export function render(ctx) {
  const card = QrCardAtmWindow({ onClick: ctx.acts ? () => ctx.emit("qr.opened") : undefined });
  const cardBox = el("div", box(20, 270, 362, 111), card);
  const lock = el("div", box(192.5, 58, 17, 21));
  lock.innerHTML = LOCK;
  if (ctx.acts) card.dataset.primary = "";
  // Wallpaper exported clipped to the frame, so it sits at 0 rather than the node's −43.
  const photo = el("img", { ...box(0, 0, 402, 874), objectFit: "cover" });
  photo.src = wallpaper.photo;
  photo.alt = "";
  const dark = el("div", {});
  const screen = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", color: "var(--plata-white)", background: "var(--plata-dark-bg)" },
    photo,
    dark,
    el("div", { ...box(-200, -314, 849, 1431), borderRadius: "50%", background: "rgb(23 28 38 / 0.2)" }),
    el("div", { position: "relative" }, StatusBar({ theme: "Dark", time: "" })),
    lock,
    text("Thursday, October 22", { left: "0", top: "92px", width: "402px", textAlign: "center", font: "590 20px/normal var(--plata-font-sf)", color: "rgb(255 255 255 / 0.85)" }),
    text("10:31", { left: "0", top: "112px", width: "402px", textAlign: "center", font: "700 104px/normal var(--plata-font-sf)", letterSpacing: "-2px" }),
    cardBox,
    roundKey(46), roundKey(302),
    el("div", { ...box(66, 791, 14, 24), boxSizing: "border-box", border: "2px solid var(--plata-white)", borderRadius: "4px" }),
    el("div", { ...box(317, 795, 24, 17), boxSizing: "border-box", border: "2px solid var(--plata-white)", borderRadius: "4px" }),
    el("div", { ...box(131, 861, 140, 5), borderRadius: "3px", background: "var(--plata-white)" }));
  if (!ctx.preview) {
    motionCss();
    dark.className = "sm-m10-dark";
    whenSettled(screen);
    cardBox.classList.add("sm-m10-card");
  }
  return screen;
}
