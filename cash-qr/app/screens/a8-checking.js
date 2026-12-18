import { AtmScreen } from "../components/index.js";
import { atmViews } from "./_atm.js";
import { render as home } from "./a1-home.js";

// A8: the ATM does not know the payout result yet and says so in words, with no loader, as on the frame; nothing promises a refund; Exit takes the ATM back to its A1 while the phone keeps checking.
export function render(ctx) {
  const views = atmViews(AtmScreen({ step: "Notice", still: ctx.preview, onAction: () => views.show(home(ctx)) }));
  views.host.firstElementChild.dataset.atmSession = "";
  return views.host;
}
