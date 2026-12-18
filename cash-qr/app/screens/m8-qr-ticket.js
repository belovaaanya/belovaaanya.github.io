import { Backdrop, StatusBar, ButtonIcon, PlainWords, QrPlate, ButtonGlass, notice } from "../components/index.js";
import { dimmer } from "./_plain-words-overlays.js";
import { shareSheet } from "./_share-sheet.js";
import { whenSettled } from "./_motion.js";
import { at, QR_PLACE } from "./_frame.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children.filter(Boolean));
  return node;
};

const READY = "Show it to the scanner on any Plata ATM";
// The ATM reads the QR on S9a (manifest), so the status line says so there.
const SCANNED_STEP = "S9a";
const SCANNED = "Got it. Face ID, please";
const QR_LIFE_S = 23 * 3600 + 41 * 60 + 7;
const money = n => `$${n.toLocaleString("en-US")}`;
const clock = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

// The status line reads the step, so the ATM's scan draws M76 again even though the phone did not move (ADR-0064).
export const follows = true;

// M76 from the Plain Words pair of M8 (ADR-0031, ADR-0032); close is the step's primary action, Cancel QR says `qr.cancel` on every step and marks the `cancel` fork where the step has one.
// The plate switches brightness Max ↔ Auto and says so in the shell above the phone (ADR-0071), share opens M75; steps on this same screen hand over the status line and brightness (ADR-0046).
const brightnessLine = max => `Brightness: ${max ? "Max" : "Auto"} · tap the QR to switch`;

export function render(ctx) {
  const acts = ctx.acts;
  const close = ButtonIcon({ tone: "Light", icon: "Close", onClick: () => !ctx.preview && ctx.emit("ticket.closed") });
  if (acts) close.dataset.primary = "";
  const cancelFork = acts && ctx.forks.find(fork => fork.to === "cancel");
  const cancel = ButtonGlass({ label: "Cancel QR", wouldDo: "Cancels this QR", onClick: () => !ctx.preview && ctx.emit("qr.cancel") });
  if (cancelFork) cancel.dataset.screenFork = "cancel";

  const past = ctx.state.qrScreen;
  const stayed = !!ctx.from && past?.step === ctx.from.step;
  const status = ctx.step.id === SCANNED_STEP ? SCANNED : READY;
  let max = stayed ? past.max : true;
  if (!ctx.preview) {
    ctx.state.qrExpiresAt ??= Date.now() + QR_LIFE_S * 1000;
    ctx.state.qrScreen = { step: ctx.step.id, max, status };
  }
  const account = ctx.state.account ?? "Cuenta";
  const left = Math.max(0, Math.round(((ctx.state.qrExpiresAt ?? Date.now() + QR_LIFE_S * 1000) - Date.now()) / 1000));

  let setAuto;
  const plate = QrPlate({ state: "Active", lit: max, onTap: () => {
    max = !max;
    if (!ctx.preview) ctx.state.qrScreen.max = max;
    screen.dataset.brightness = max ? "Max" : "Auto";
    plate.toggleAttribute("data-lit", max);
    plate.setAttribute("aria-pressed", String(max));
    setAuto(!max);
    notice(screen, brightnessLine(max));
  } });
  plate.dataset.shared = "qr-plate";
  const plateBox = el("div", QR_PLACE, plate);
  const shareButton = ButtonIcon({ tone: "Light", icon: "Share", label: "Share QR", onClick: () => share() });
  const screen = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Silver" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 68), close),
    el("div", at(338, 68), shareButton),
    PlainWords({ lead: "time", amount: money(ctx.state.amount ?? 1000), account, time: clock(left), status, statusFrom: stayed && !ctx.preview ? past.status : undefined, ticking: !ctx.preview }),
    plateBox,
    el("div", { position: "absolute", left: "20px", right: "20px", bottom: "46px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" },
      ButtonGlass({ label: "Find a Plata ATM", wouldDo: "Opens the Plata ATM map" }), cancel));
  screen.dataset.brightness = max ? "Max" : "Auto";
  screen.dataset.notice = brightnessLine(max);
  screen.dataset.qrTicket = "";
  const share = shareSheet(screen, shareButton, `${money(ctx.state.amount ?? 1000)} cash QR`);
  setAuto = dimmer(screen);
  setAuto(!max);
  if (!ctx.preview) whenSettled(screen);
  return screen;
}
