import { Backdrop, StatusBar, ButtonIcon, PlainWords, QrPlate, ButtonPrimary } from "../components/index.js";
import { el, at, primary, QR_PLACE, bottomActions } from "./_frame.js";

// M56 from board 05: M76's QR after the third wrong code.
export function render(ctx) {
  const show = primary(ctx, onClick => ButtonPrimary({ size: "Large", showIcon: false, label: "Show my QR", onClick }));
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Silver" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 68), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => ctx.emit("home.opened") })),
    PlainWords({ lead: "status", showTimeLine: false, amount: `$${(ctx.state.amount ?? 1000).toLocaleString("en-US")}`, account: ctx.state.account ?? "Cuenta", status: "Too many wrong codes",
      note: "We couldn’t confirm it. No cash was dispensed.\nYour QR is still active" }),
    el("div", QR_PLACE, QrPlate({ state: "Active" })),
    bottomActions(show));
}
