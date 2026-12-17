// Helpers for phone screens laid out from a Figma frame. No library imports here: a screen imports its components itself, the component map reads them.
export const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
export const px = n => `${n}px`;
export const box = (left, top, width, height) => ({ position: "absolute", left: px(left), top: px(top), width: px(width), height: px(height) });
export const at = (left, top, width) => ({ position: "absolute", left: px(left), top: px(top), ...(width !== undefined && { width: px(width) }) });

export const screen = (...children) => el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" }, ...children);
// A Home export has the live card baked in: a patch of the backdrop's grey under the live one hides the copy, so a pressed card shows no second edge.
export const overBakedCopy = (style, card) => el("div", { ...style, isolation: "isolate" },
  el("div", { position: "absolute", inset: "-10px", zIndex: "-1", borderRadius: "36px", background: "rgb(205 210 217)", filter: "blur(6px)" }), card);

// Figma glow vectors as blurred ellipses around the vector's centre, as Atoms/Backdrop approximates them.
export const glow = (cx, cy, width, height, color, { rotate = 0, blur = 0, blend = "normal" } = {}) => el("div", {
  ...box(cx - width / 2, cy - height / 2, width, height), borderRadius: "50%", pointerEvents: "none",
  background: `radial-gradient(closest-side, ${color}, transparent)`, transform: `rotate(${rotate}deg)`, filter: `blur(${blur}px)`, mixBlendMode: blend,
});

// The QR screens: the plate is centred at `cy`, its art leaves 12 % of air around the modules; the bottom actions end at 828.
export const platePlace = (size, cy) => ({ position: "absolute", left: px((402 - size) / 2), top: px(cy - size / 2), width: px(size) });
export const QR_PLACE = platePlace(289, 382);
export const bottomActions = (...buttons) => el("div", { position: "absolute", left: "20px", right: "20px", bottom: "46px", display: "grid", gap: "10px" }, ...buttons);

// The refund frames' backdrop: a white light from the top right, grey haze at the bottom corners.
export const refundGlows = () => [
  glow(237, 229, 690, 444, "rgb(255 255 255 / 0.6)", { rotate: 147.69, blur: 25, blend: "overlay" }),
  glow(-33, 569, 450, 585, "rgb(204 211 220 / 0.4)", { rotate: 115.18, blur: 25 }),
  glow(545, 971, 450, 651, "rgb(204 211 220 / 0.4)", { rotate: -32.83, blur: 25 }),
];

export const detailsCard = (top, ...rows) => el("div", { ...at(20, top, 362), boxSizing: "border-box", padding: "var(--plata-space-s) var(--plata-space-card)",
  borderRadius: "var(--plata-radius-card)", background: "var(--plata-white)" }, ...rows);

// Waiting and result screens (M16, M22–M25) share one grid, so the icon stays put when one replaces another.
export const STATE_TOP = { icon: 140, title: 264, body: 310 };
export const stateIcon = (tile, height = 72) => el("div", box(165, STATE_TOP.icon, 72, height), tile);
export const stateTitle = title => el("div", at(20, STATE_TOP.title, 362), title);
export const stateBody = (body, left = 40, width = 322) => el("div", at(left, STATE_TOP.body, width), body);

// The step's primary action; inert where the scenario ends.
export function primary(ctx, make) {
  const button = make(() => ctx.hasNext && ctx.next());
  button.dataset.primary = "";
  if (!ctx.hasNext) button.setAttribute("aria-disabled", "true");
  return button;
}

// The close of a finished flow: Home as the start of the scenario, nothing of the flow left in the state.
export const startOver = ctx => ctx.emit("home.opened", Object.fromEntries(Object.keys(ctx.state).map(key => [key, undefined])));

// Bottom actions end where the frame's do, at 820.
export const actions = (ctx, ...buttons) => el("div", {
  position: "absolute", left: "20px", right: "20px", bottom: "54px", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
}, ...(ctx.acts ? buttons : []));
