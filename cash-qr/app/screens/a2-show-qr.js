import { AtmScreen, haptic, motionMs, reducedMotion } from "../components/index.js";

// A2 from board 05: the scan has no control on the frame, so the phone drawing is the main action — a tap holds the QR to the scanner, a flash, then A3.
export function render(ctx) {
  const el = AtmScreen({ step: "Scan", still: ctx.preview, onAction: () => ctx.back() });
  const phone = el.querySelector("[data-part=phone]");
  el.dataset.atmScan = "";
  if (!ctx.acts) return el;
  phone.dataset.primary = "";
  phone.dataset.scanner = "";
  phone.setAttribute("role", "button");
  phone.setAttribute("aria-label", "Hold your QR to the scanner");
  phone.tabIndex = 0;
  phone.style.cursor = "pointer";
  phone.dataset.press = "";
  phone.style.setProperty("--p-press-scale", "0.96");
  let scanned = false;
  const scan = () => {
    if (scanned) return;
    scanned = true;
    haptic("success");
    phone.dataset.hit = "";
    setTimeout(() => ctx.emit("qr.scanned"), reducedMotion() ? 0 : motionMs("--motion-emphasis"));
  };
  // Back to A2: the QR can be held to the scanner again (ADR-0055).
  el.addEventListener("resume", () => { scanned = false; delete phone.dataset.hit; });
  phone.addEventListener("click", scan);
  phone.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); scan(); } });
  return el;
}
