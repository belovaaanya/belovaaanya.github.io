import { Backdrop, StatusBar, ButtonIcon, PlainWords, QrPlate, TextCaption, ButtonPrimary } from "../components/index.js";
import { el, box, at, primary } from "./_frame.js";

// M56 from board 05: M76's plate after the third wrong code.
export function render(ctx) {
  const show = primary(ctx, onClick => ButtonPrimary({ size: "Large", showIcon: false, label: "Show my QR", onClick }));
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-dark-bg)", color: "var(--plata-white)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Shimmer" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Dark" })),
    el("div", at(20, 62), ButtonIcon({ tone: "On dark", icon: "Close", label: "Close", onClick: () => ctx.emit("home.opened") })),
    el("div", { ...at(20, 126, 362), display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--plata-space-xl)" },
      PlainWords({ timeLine: "Plain", amount: `$${(ctx.state.amount ?? 1000).toLocaleString("en-US")}`, time: "Too many wrong codes.", status: "We couldn’t confirm it." }),
      el("div", { position: "relative", width: "330px" }, QrPlate({ state: "Active" })),
      el("div", { display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--plata-space-m)", width: "100%" },
        TextCaption({ style: "Footnote", tone: "On dark secondary", text: "No cash was dispensed. Your QR is still active." }), show)),
    el("div", { ...box(134, 861, 134, 5), borderRadius: "3px", background: "var(--plata-white)" }));
}
