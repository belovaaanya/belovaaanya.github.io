import { Sheet, AtmRow, QrCardAtmWindow, TextCaption, ButtonPrimary } from "../components/index.js";
import { ATMS, atmEvent } from "./_atms.js";
import { CASH_ENTRY } from "./_entry.js";
import { el } from "./_frame.js";

const ROWS = ["polanco", "antara"];
const CARD_STEP = 338;

const CSS = `
.m37-carousel { display: flex; gap: 12px; align-self: flex-start; width: 402px; margin: -16px -20px -20px; padding: 16px 20px 20px; scroll-padding-left: 20px; box-sizing: border-box; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.m37-carousel::-webkit-scrollbar { display: none; }
.m37-carousel > * { flex: none; width: 326px; filter: drop-shadow(0 4px 12px rgb(40 48 66 / 0.1)); scroll-snap-align: start; }
.m37-dot { height: 6px; border-radius: 3px; background: var(--plata-gray-300); transition: width var(--motion-quick) var(--ease-out), background var(--motion-quick) var(--ease-out); }
.m37-dot[data-on] { background: var(--plata-ink); }
.m37-row[role=button] { cursor: pointer; }
@media (prefers-reduced-motion: reduce) { .m37-dot { transition: none; } }
`;

const detailsOf = atm => [atm.distance, atm.hours, atm.extra].filter(Boolean).join(" · ");

// The page this sheet step stands over: Home with the stacked card (ADR-0055).
export const over = "m36-home-qrs";

// M37 from Agent Research 2828:7988 (ADR-0016, ADR-0025, ADR-0042) as a bottom sheet over Home M36: the carousel of live QRs, the first to expire first, and the Plata ATMs below it; a card opens its ticket, a row opens the ATM card.
export function render(ctx) {
  if (!document.querySelector("style[data-m37]")) {
    const style = Object.assign(document.createElement("style"), { textContent: CSS });
    style.dataset.m37 = "";
    document.head.append(style);
  }
  const open = account => () => !ctx.preview && ctx.emit("qr.opened", { account, amount: 1000 });
  const cards = [["Cuenta", true], ["Crédito", false]].map(([account, first]) => {
    const card = QrCardAtmWindow({ details: `${account} · 23 h left`, amount: "$1,000", onClick: ctx.acts ? open(account) : undefined });
    if (ctx.acts && first) card.dataset.primary = "";
    return card;
  });
  const carousel = el("div", {}, ...cards);
  carousel.className = "m37-carousel";
  const dots = cards.map((_, i) => { const dot = el("div", { width: i ? "6px" : "18px" }); dot.className = "m37-dot"; if (!i) dot.dataset.on = ""; return dot; });
  carousel.addEventListener("scroll", () => {
    const now = Math.round(carousel.scrollLeft / CARD_STEP);
    dots.forEach((dot, i) => { dot.toggleAttribute("data-on", i === now); dot.style.width = i === now ? "18px" : "6px"; });
  });

  const rows = ROWS.map((id, i) => {
    const atm = ATMS.find(a => a.id === id);
    const row = el("div", {}, AtmRow({ status: atm.status, muted: "No", name: atm.name, details: detailsOf(atm), icon: "ATM pin", pin: { owner: atm.owner, cash: atm.cash, selected: "No" } }));
    row.className = "m37-row";
    if (ctx.acts) {
      const pick = () => !ctx.preview && ctx.emit("atm.selected", { atm: atmEvent(atm), account: "Cuenta", amount: null });
      Object.assign(row, { tabIndex: 0, onclick: pick, onkeydown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } } });
      row.setAttribute("role", "button");
      row.dataset.press = "";
      row.setAttribute("aria-label", `${atm.name}, ${atm.status}`);
    }
    return row;
  });
  const content = [
    el("div", { display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }, carousel, el("div", { display: "flex", gap: "4px" }, ...dots)),
    TextCaption({ style: "Footnote", tone: "Secondary", text: "Plata ATMs nearby · only they accept QR", align: "center" }),
    el("div", { display: "flex", flexDirection: "column" }, ...rows),
    ButtonPrimary({ size: "Large", label: "Create cash QR", showIcon: false, onClick: () => !ctx.preview && ctx.emit("amount.opened", CASH_ENTRY) }),
  ];
  const sheet = Sheet({ type: "List", listTitle: "Your withdrawal QRs", content, scrim: true, enter: !ctx.preview, onClose: () => ctx.back() });
  return el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", color: "var(--plata-ink)" }, sheet);
}
