import { AtmScreen } from "../components/index.js";
import { atmViews, countdown } from "./_atm.js";
import { render as atmCode } from "./a5-atm-code.js";

// A14, `Phone offline?` and the ATM-side code; the code window is two minutes, Enter code on ATM opens A5.
export function render(ctx) {
  const views = atmViews(AtmScreen({ step: "Confirm", phone: "Face ID", hint: "Enter your code in the Plata app\nPhone offline?", secondaryLabel: "Enter code on ATM",
    onAction: () => ctx.emit("session.cancelled"),
    onSecondary: () => views.show(atmCode(ctx, { onBack: views.home, onCode: () => ctx.emit("code.entered") })) }), { keep: true });
  const screen = views.host.firstElementChild;
  screen.dataset.atmSession = "";
  countdown(screen.querySelector("[data-part=status]"), 112, ctx);
  return views.host;
}
