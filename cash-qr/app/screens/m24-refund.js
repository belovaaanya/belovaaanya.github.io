import { StatusBar, ButtonIcon, TextTitle, TextBody, DetailRow, IconTile, ButtonDark, ButtonText } from "../components/index.js";
import { el, at, screen, homeIndicator, refundGlows, detailsCard, primary, actions, stateIcon, stateTitle, stateBody, startOver } from "./_frame.js";

export function render(ctx) {
  return screen(
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    ...refundGlows(),
    el("div", at(20, 62), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => startOver(ctx) })),
    stateIcon(IconTile({ icon: "Grey clock" })),
    stateTitle(TextTitle({ style: "Large", tone: "Primary", text: "Refund in progress", align: "center" })),
    stateBody(TextBody({ style: "Body", tone: "Secondary", text: "$400 is on its way back to Cuenta", align: "center" })),
    detailsCard(360,
      DetailRow({ label: "Withdrawn", value: "$600.00" }),
      DetailRow({ label: "Refund", value: "$400.00" }),
      DetailRow({ type: "Total", label: "Expected", value: "by Oct 26", showDivider: false })),
    actions(ctx,
      primary(ctx, onClick => ButtonDark({ size: "Large", label: "Done", onClick })),
      ButtonText({ tone: "Ink", label: "Problem with this withdrawal?", wouldDo: "Opens Plata support chat" })),
    homeIndicator());
}
