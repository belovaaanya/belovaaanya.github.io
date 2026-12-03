import { AtmScreen } from "../components/index.js";

// A4 from board 05 with T-13 of the text review: the line says what happens, not the title again. The 30 s bar is the timer, linear; no bills in the slot, the frame has none.
export function render(ctx) {
  const el = AtmScreen({ step: "Take cash", amount: "$1,000 · 5 × $200", hint: "Bills go back in 30 s", still: ctx.preview, onAction: () => ctx.emit("cash.taken") });
  if (!ctx.acts) return el;
  el.querySelector("[data-part=action]").dataset.primary = "";
  return el;
}
