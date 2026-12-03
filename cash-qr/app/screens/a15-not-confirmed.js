import { AtmScreen } from "../components/index.js";
import { atmViews } from "./_atm.js";
import { render as home } from "./a1-home.js";

// A15 from board 05: three wrong codes close the session, the QR stays live. Exit takes the ATM back to its A1, the phone stays (ADR-0058).
export function render(ctx) {
  const views = atmViews(AtmScreen({ step: "Notice", title: "We couldn’t confirm it", hint: "No cash was dispensed · Open the Plata app for details", onAction: () => views.show(home(ctx)) }));
  views.host.firstElementChild.dataset.atmSession = "";
  return views.host;
}
