import { StatusBar, ButtonIcon, IconTile, TextTitle, TextBody, DetailRow, TextCaption, ButtonSecondary, ButtonText } from "../components/index.js";
import { el, at, screen, homeIndicator, refundGlows, detailsCard, stateIcon, stateTitle, stateBody, startOver } from "./_frame.js";
import { whenSettled } from "./_motion.js";

const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// M23 from Agent Research 2163:2326: the payout result is unknown, so no refund promise and no retry (C-39); the shell's Next brings the check's answer.
export function render(ctx) {
  const clock = stateIcon(IconTile({ icon: "Grey clock" }));

  const root = screen(
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    ...refundGlows(),
    el("div", at(20, 62), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => startOver(ctx) })),
    clock,
    stateTitle(TextTitle({ style: "Large", text: "Checking your withdrawal", align: "center" })),
    stateBody(TextBody({ style: "Body", tone: "Secondary", text: "The ATM didn’t confirm how much cash came out. We’re asking it now.", align: "center" })),
    detailsCard(380,
      DetailRow({ label: "ATM", value: "Plata ATM · Polanco" }),
      DetailRow({ label: "Time", value: "Oct 22, 10:42" }),
      DetailRow({ type: "Total", label: "Charged", value: cents(ctx.state.amount ?? 1000), showDivider: false })),
    el("div", at(20, 542, 362), TextCaption({ tone: "Secondary", text: "We’ll update you here and send a push", align: "center" })),
    el("div", at(20, 704, 362), ButtonSecondary({ size: "Large", label: "Withdrawal details", wouldDo: "Opens the withdrawal details" })),
    el("div", { position: "absolute", left: "0", right: "0", top: "772px", display: "flex", justifyContent: "center" }, ButtonText({ tone: "Ink", label: "Problem with this withdrawal?", wouldDo: "Opens Plata support chat" })),
    homeIndicator());
  if (!ctx.preview) whenSettled(root);
  return root;
}
