import { AtmScreen } from "../components/index.js";
import { countdown } from "./_atm.js";

// A3 from board 05 with the lines of ADR-0027: `Phone offline?` and a code by SMS instead of the frame's "connect and scan again" (docs/reviews/prototype-findings.md); the code goes to bank-code, M53 and A14 (ADR-0058).
export function render(ctx) {
  const el = AtmScreen({ step: "Confirm", phone: "Face ID", secondaryLabel: "Text me a code", onAction: () => ctx.emit("session.cancelled"), onSecondary: () => ctx.emit("code.requested") });
  el.dataset.atmSession = "";
  countdown(el.querySelector("[data-part=status]"), 52, ctx);
  return el;
}
