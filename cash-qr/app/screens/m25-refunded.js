import { StatusBar, ButtonIcon, TextTitle, TextBody, DetailRow, IconTile, ButtonDark, ButtonText } from "../components/index.js";
import { el, at, screen, homeIndicator, refundGlows, detailsCard, actions, stateIcon, stateTitle, stateBody, startOver } from "./_frame.js";

export function render(ctx) {
  const done = ButtonDark({ size: "Large", label: "Done", onClick: () => startOver(ctx) });
  done.dataset.primary = "";
  return screen(
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 62), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => startOver(ctx) })),
    ...refundGlows(),
    stateTitle(TextTitle({ style: "Large", tone: "Primary", text: "Refunded to Cuenta", align: "center" })),
    stateBody(TextBody({ style: "Body", tone: "Secondary", text: "$400 is back in Cuenta", align: "center" })),
    detailsCard(360,
      DetailRow({ label: "Withdrawn", value: "$600.00" }),
      DetailRow({ label: "Refunded", value: "$400.00" }),
      DetailRow({ label: "Fee", value: "$0.00" }),
      DetailRow({ type: "Total", label: "Total", value: "$600.00", showDivider: false })),
    actions(ctx,
      done,
      ButtonText({ tone: "Ink", label: "Share receipt (PDF)", wouldDo: "Shares the receipt as a PDF" })),
    homeIndicator(),
    stateIcon(IconTile({ icon: "Green check" })));
}
