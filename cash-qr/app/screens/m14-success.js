import { StatusBar, Receipt, ButtonDark, haptic } from "../components/index.js";
import { el, at, screen, homeIndicator, refundGlows, actions } from "./_frame.js";
import { motionCss, whenSettled } from "./_motion.js";

// M14 from Agent Research 2022:257: the green tile and the refund backdrop; the receipt lands on settle with a success haptic.
// Done starts the scenario over: Home with nothing of this withdrawal left in ctx.state.
export function render(ctx) {
  const startOver = () => ctx.emit("home.opened", Object.fromEntries(Object.keys(ctx.state).map(key => [key, undefined])));
  const done = ButtonDark({ size: "Large", label: "Done", onClick: startOver });
  done.dataset.primary = "";
  ctx.onNext(startOver);
  const receipt = el("div", at(20, 82, 362), Receipt({ showSubtitle: false }));
  const root = screen(
    ...refundGlows(),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    receipt,
    // One action under the receipt: Share receipt (PDF) is not in mockups.md → M14 (Plata feedback P3, 02.11.2026).
    actions(ctx, done),
    homeIndicator());
  if (!ctx.preview) {
    motionCss();
    receipt.classList.add("sm-m14-receipt");
    whenSettled(root).then(alive => alive && haptic("success"));
    root.addEventListener("click", () => receipt.getAnimations().forEach(animation => animation.finish()));
  }
  return root;
}
