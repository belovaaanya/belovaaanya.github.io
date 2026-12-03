import { StatusBar, Chip, AtmPin, Sheet, AtmRow, StatusPill, TextBody, TextCaption, ButtonPrimary, ButtonSecondary, ButtonDark } from "../components/index.js";
import { ATMS, atmOf, atmEvent, givesCash } from "./_atms.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children.filter(Boolean));
  return node;
};

const MAP = new URL("./assets/atm-map.svg", import.meta.url).href;

// In the app M3 is only its card, from the bottom up: the map under it is M2's own, which frames the ATM (m2-map.js). An off-screen preview has no M2, so it draws the map 90 px higher with the chosen pin as the larger Selected tile, its label 6 px lower.
const MAP_SHIFT = 90;
const SELECTED_GROWTH = 6;

const BUSY = [[0, 10], [18, 16, true], [36, 24], [54, 30], [72, 22], [90, 14], [108, 8], [126, 12]];
const BETTER_BET = ATMS.find(atm => atm.id === "polanco");

const ROUTE_LINE = "Opens the route in Maps";

// The page this sheet step stands over in the phone's stack (ADR-0055).
export const over = "m2-map";

// M3 from board 05 (ADR-0033, ADR-0036) for the ATM in ctx.state.atm, M3b for a partner's; Get cash here is the step's primary action where the ATM gives cash.
export function render(ctx) {
  const atm = atmOf(ctx.state?.atm);
  const partner = atm.owner === "Partner";
  const arrived = ctx.preview || ctx.way === "back";
  const at = ([left, top], node) => el("div", { position: "absolute", left: `${left}px`, top: `${top}px` }, node);
  const backdrop = () => [
    Object.assign(el("img", { position: "absolute", left: "0", top: `-${MAP_SHIFT}px`, width: "402px", height: "874px" }), { src: MAP, alt: "" }),
    ...ATMS.flatMap(other => {
      const chosen = other.id === atm.id, grow = chosen ? SELECTED_GROWTH : 0;
      return [at([other.pin[0] - grow, other.pin[1] - MAP_SHIFT - grow], AtmPin({ owner: other.owner, cash: other.cash, selected: chosen ? "Yes" : "No" })),
        at([other.tag[0], other.tag[1] - MAP_SHIFT + grow], Chip({ type: "Map label", label: other.label }))];
    }),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
  ];
  const pair = (title, note) => el("div", { display: "flex", flexDirection: "column", gap: "var(--plata-space-xs)" },
    TextBody({ style: "Headline", tone: "Primary", text: title }), TextCaption({ style: "Footnote", tone: "Secondary", text: note }));
  const chart = el("div", { position: "relative", width: "138px", height: "30px", flex: "none" },
    ...BUSY.map(([left, height, now]) => el("span", { position: "absolute", left: `${left}px`, top: `${30 - height}px`, width: "12px", height: `${height}px`,
      borderRadius: "3px", background: now ? "var(--plata-ink)" : "var(--plata-gray-250)" })));
  const facts = [atm.hours, partner ? atm.extra : atm.bills].filter(Boolean).map(label => Chip({ type: "Context", label }));

  // Plata with cash: Route and Get cash here; empty or closed: Get cash here looks disabled and its tap says why (an assumption, ADR-0057); a partner: Route alone, Dark (M3b).
  let actions;
  if (partner) {
    actions = ButtonDark({ size: "Large", label: "Route", wouldDo: ROUTE_LINE });
  } else {
    const gives = givesCash(atm);
    const getCash = ButtonPrimary({ size: "Large", label: "Get cash here", showIcon: false, state: gives ? "Default" : "Disabled",
      wouldDo: gives ? undefined : `${atm.open ? "Out of cash here" : atm.status}, try ${BETTER_BET.place}`,
      onClick: gives ? () => ctx.emit("atm.picked", { atm: atmEvent(atm), account: "Cuenta", amount: null }) : undefined });
    getCash.style.flex = "1";
    if (ctx.acts && gives) getCash.dataset.primary = "";
    if (!gives) {
      getCash.disabled = false;
      getCash.setAttribute("aria-disabled", "true");
    }
    const route = ButtonSecondary({ size: "Large", label: "Route", wouldDo: ROUTE_LINE });
    route.style.width = "120px";
    actions = el("div", { display: "flex", gap: "var(--plata-space-m)" }, route, getCash);
  }
  const card = Sheet({ type: "List", listTitle: atm.name, enter: !arrived, wait: !!document.querySelector(`.device--${ctx.device} .device__page:not([data-covered]) .m2-root:not([data-focus])`), onClose: () => ctx.back(), content: [
    TextCaption({ style: "Footnote", tone: "Secondary", text: atm.address, align: "center" }),
    el("div", { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--plata-space-s)" }, StatusPill({ status: atm.status, size: "Large" }), ...facts),
    el("div", { display: "flex", flexDirection: "column", gap: "var(--plata-space-m)", padding: "var(--plata-space-card)", borderRadius: "20px", background: "var(--plata-bg)" },
      pair(`${atm.distance} · ${atm.walk}`, atm.where),
      el("div", { height: "1px", background: "var(--plata-gray-100)" }),
      el("div", { display: "flex", alignItems: "flex-end", justifyContent: "space-between" }, pair(...atm.busy), chart)),
    ...(!partner && atm.cash !== "Available" ? [
      TextCaption({ style: "Footnote", tone: "Secondary", text: "Better bet nearby" }),
      AtmRow({ name: BETTER_BET.name, details: `${BETTER_BET.distance} · ${BETTER_BET.hours}`, status: BETTER_BET.status, muted: "No", icon: "ATM pin", pin: { owner: "Plata", cash: "Available", selected: "No" } }),
    ] : []),
    actions,
    TextCaption({ style: "Footnote", tone: "Secondary", text: partner ? "QR won’t work here · Plata card only, fee may apply" : "Your QR works at any Plata ATM", align: "center" }),
  ].filter(Boolean) });
  card.dataset.atm = atm.id;
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: ctx.preview ? "var(--plata-gray-150)" : "transparent", color: "var(--plata-ink)" },
    ...(ctx.preview ? backdrop() : []),
    el("div", { position: "absolute", left: "0", bottom: "0", width: "100%" }, card));
}
