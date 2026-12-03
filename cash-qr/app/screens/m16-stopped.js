import { StatusBar, TextTitle, TextBody, TextCaption, Icon, IconTile, ButtonDark, ButtonSecondary } from "../components/index.js";
import { el, box, at, screen, homeIndicator, glow, primary, actions, stateIcon, stateTitle, stateBody } from "./_frame.js";

const DONE_ITEMS = ["ATM session cancelled", "QR blocked for good", "Hold released · $1,000 is available again"];

// Chat with security is the step's primary action; Create a new QR starts over from Home, as on M22.
export function render(ctx) {
  // The next QR starts its own clock, as on M22.
  const fresh = { qrExpiresAt: undefined, qrScreen: undefined, qrShimmerSince: undefined };
  const shield = stateIcon(IconTile({ icon: "Coral shield" }), 82);
  const items = DONE_ITEMS.flatMap((text, i) => [
    el("div", { ...box(40, 416 + i * 50, 26, 26), display: "grid", placeItems: "center", borderRadius: "8px",
      background: "color-mix(in srgb, var(--plata-green-700) 15%, transparent)" }, Icon({ name: "Check", size: 12, color: "var(--plata-green-700)" })),
    el("div", { ...at(82, 419 + i * 50, i === 2 ? 266 : 280), textWrap: "pretty" }, TextBody({ style: "Headline", tone: "Primary", text })),
    ...(i < 2 ? [el("div", { ...box(82, 454 + i * 50, 280, 1), background: "var(--plata-gray-100)" })] : []),
  ]);
  return screen(
    glow(200, 50, 700, 620, "color-mix(in srgb, var(--plata-red-500) 18%, transparent)"),
    glow(266, 209, 709, 456, "rgb(255 255 255 / 0.9)", { rotate: 147.69, blur: 50, blend: "overlay" }),
    glow(-33, 569, 450, 585, "rgb(204 211 220 / 0.4)", { rotate: 115.18, blur: 25 }),
    el("div", { position: "relative" }, StatusBar({ theme: "Light" })),
    shield,
    stateTitle(TextTitle({ style: "Large", tone: "Primary", text: "We stopped it", align: "center" })),
    stateBody(TextBody({ style: "Body", tone: "Primary", color: "var(--plata-gray-700)", align: "center",
      text: "Someone scanned your QR at Plata ATM · Polanco. Nothing was withdrawn." }), 36, 330),
    el("div", { ...box(20, 396, 362, 179), borderRadius: "var(--plata-radius-card)", background: "var(--plata-white)" }),
    ...items,
    el("div", { ...box(20, 595, 362, 80), borderRadius: "24px", background: "#fff4ee" }),
    el("div", at(40, 615), TextBody({ style: "Headline bold", tone: "Primary", text: "What’s next" })),
    el("div", at(40, 639, 322), TextCaption({ style: "Footnote", tone: "Primary", color: "var(--plata-gray-700)", text: "Security will message you in the chat." })),
    actions(ctx,
      primary(ctx, onClick => ButtonDark({ size: "Large", label: "Chat with security", onClick })),
      ButtonSecondary({ size: "Medium", label: "Create a new QR", onClick: () => ctx.emit("amount.opened", fresh) })),
    homeIndicator());
}
