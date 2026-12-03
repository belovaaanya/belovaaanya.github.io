import { StatusBar, ButtonIcon, TextTitle, TextBody, DetailRow, IconTile, ButtonPrimary, ButtonSecondary } from "../components/index.js";
import { el, at, screen, homeIndicator, refundGlows, detailsCard, actions, stateIcon, stateTitle, stateBody } from "./_frame.js";

const BALANCE = { Cuenta: "$15,104.57", "Crédito": "$5,289.39", "Ahorro Flexible": "$8,483.91" };
const money = n => `$${n.toLocaleString("en-US")}`;

// M22 from Agent Research 2162:2145: Plata confirmed the cancel; Create a new QR opens the amount (ADR-0054), Done and the close go Home.
export function render(ctx) {
  const account = ctx.state.account ?? "Cuenta";
  const amount = ctx.state.amount ?? 1000;
  // The next QR starts its own clock: M76 keeps the cancelled one's in ctx.state.
  const fresh = { qrExpiresAt: undefined, qrScreen: undefined, qrShimmerSince: undefined };
  const home = () => ctx.emit("home.opened", fresh);
  const create = ButtonPrimary({ size: "Large", state: "Default", showIcon: false, label: "Create a new QR", onClick: () => ctx.emit("amount.opened", fresh) });
  create.dataset.primary = "";
  return screen(
    ...refundGlows(),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 62), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: home })),
    stateIcon(IconTile({ icon: "Green check" })),
    stateTitle(TextTitle({ style: "Large", tone: "Primary", text: "QR cancelled", align: "center" })),
    stateBody(TextBody({ style: "Body", tone: "Secondary", text: `Hold released · ${money(amount)} is available again`, align: "center" })),
    detailsCard(360,
      DetailRow({ label: "From", value: account }),
      DetailRow({ type: "Total", label: "Available now", value: BALANCE[account], showDivider: false })),
    actions(ctx, create, ButtonSecondary({ size: "Large", label: "Done", onClick: home })),
    homeIndicator());
}
