import { Backdrop, StatusBar, ButtonIcon, PlainWords, QrPlate, IconTile, ButtonPrimary, ButtonGlass, DetailRow, motionMs } from "../components/index.js";
import { biometrics } from "./_biometrics.js";
import { whenSettled } from "./_motion.js";
import { at, box, detailsCard, platePlace, bottomActions } from "./_frame.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children.filter(Boolean));
  return node;
};

// The phone sets the method (ADR-0020): Face ID on the board's iPhone, Touch ID on an iPhone with the sensor (C-43).
const METHODS = { face: { name: "Face ID", icon: "Face ID" }, touch: { name: "Touch ID", icon: "Fingerprint" } };
const ASKING = "Is it you at the ATM?";
const DONE = "Confirmed";
const STATE_TOP = 392;
const CONFIRM_WINDOW_S = 52;
const money = n => `$${n.toLocaleString("en-US")}`;
const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// M77 from the Plain Words pair of M13 (ADR-0031, ADR-0032, ADR-0020); It wasn't me is the app's own button on every confirm step: `withdrawal.declined` leads to `not-me`.
// The scanned QR is spent, so it stands small and pale; the view follows `ctx.state.request` of the steps' `given`: `new` opens it, `open` asks for biometrics, `confirmed` shows Done.
// `ctx.state.biometry` picks the method, the step's own `given.biometricsMiss` opens the dialog on arrival with a miss first (C-45): read from the step, not the state, so it never outlives the step.
export function render(ctx) {
  const acts = ctx.acts;
  const method = ctx.state.biometry === "touch" ? "touch" : "face";
  const { name, icon } = METHODS[method];
  const confirmed = () => ctx.state.request === "confirmed";
  const past = ctx.state.confirmScreen;
  const stayed = !!ctx.from && past?.step === ctx.from.step;
  if (!ctx.preview) ctx.state.confirmScreen = { step: ctx.step.id, until: stayed ? past.until : Date.now() + CONFIRM_WINDOW_S * 1000 };
  const until = ctx.state.confirmScreen?.until ?? Date.now() + CONFIRM_WINDOW_S * 1000;
  const left = () => Math.max(0, Math.round((until - Date.now()) / 1000));
  const amount = ctx.state.amount ?? 1000;
  const words = () => ({ lead: "status", top: STATE_TOP, amount: money(amount), account: ctx.state.account ?? "Cuenta", time: clock(left()), timeTail: "to confirm" });
  const doneWords = () => ({ ...words(), showTimeLine: false, status: DONE, note: "Take your cash at the ATM" });

  let cancelBiometrics = () => {};
  const showDone = onShown => {
    screen.inert = true;
    const done = PlainWords({ ...doneWords(), ...(onShown && { statusFrom: ASKING, onStatusShown: onShown }) });
    plainWords.replaceWith(done);
    plainWords = done;
    showAs(true);
  };
  // The dialog gives the success haptic on its check; Done holds for emphasis, and nothing on the screen answers taps until the next step.
  const confirmWithBiometrics = (fail = false) => {
    cancelBiometrics = biometrics(screen, { method, fail, preview: ctx.preview, reason: `Confirm ${money(amount)} at Plata ATM · Polanco`, onCancel: () => confirm.focus({ preventScroll: true }), onDone: () => {
      if (screen.isConnected) showDone(() => setTimeout(() => ctx.emit("withdrawal.confirmed"), motionMs("--motion-emphasis")));
    } });
  };
  // Confirmed without a tap here, as by the presenter's Next: the phone still shows Done, at once, as the shell takes it away (ADR-0055 → events).
  const heard = e => {
    if (!screen.isConnected) return document.removeEventListener("app:event", heard);
    if (e.detail.event === "withdrawal.confirmed" && !screen.inert) { cancelBiometrics(); showDone(); }
  };
  if (!ctx.preview) document.addEventListener("app:event", heard);
  // Back to M77 after biometrics: the request stands again, Confirm asks once more (ADR-0055 → resume).
  const ask = () => {
    if (!screen.inert || confirmed()) return;
    screen.inert = false;
    const asking = PlainWords({ ...words(), status: ASKING, ticking: !ctx.preview });
    plainWords.replaceWith(asking);
    plainWords = asking;
    showAs(false);
  };
  const confirm = ButtonPrimary({ size: "Large", label: `Confirm with ${name}`, icon,
    onClick: () => ctx.state.request === "new" ? ctx.emit("confirm.opened") : confirmWithBiometrics() });
  if (acts) confirm.dataset.primary = "";
  const notMe = ButtonGlass({ tone: "Danger", label: "It wasn’t me", wouldDo: "Stops the withdrawal", onClick: acts ? () => { cancelBiometrics(); ctx.emit("withdrawal.declined"); } : undefined });
  if (acts) notMe.dataset.screenFork = "not-me";
  const plate = QrPlate({ state: "Active" });
  plate.dataset.used = "";
  plate.setAttribute("aria-label", "Withdrawal QR · Scanned");
  plate.dataset.shared = "qr-plate";
  const plateBox = el("div", platePlace(147, 308), plate);
  const check = el("div", box(165, 272, 72, 72), IconTile({ icon: "Green check" }));
  const row = (label, value, type = "Default") => DetailRow({ type, label, value, showDivider: type !== "Total" });
  const rest = [detailsCard(482, row("ATM", "Plata ATM · Polanco"), row("Address", "Av. Presidente Masaryk 123"), row("Fee", "$0.00"), row("Total", cents(amount), "Total")), bottomActions(confirm, notMe)];
  // Confirmed leaves only the check and the next step, the request's details and buttons go.
  const showAs = done => {
    plateBox.hidden = done;
    check.hidden = !done;
    for (const part of rest) part.style.visibility = done ? "hidden" : "";
  };
  let plainWords = PlainWords(confirmed() ? doneWords() : { ...words(), status: ASKING, ticking: !ctx.preview });
  const screen = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Silver" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 68), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => { cancelBiometrics(); ctx.emit("confirm.collapsed"); } })),
    plainWords, plateBox, check, ...rest);
  showAs(confirmed());
  screen.inert = confirmed();
  screen.addEventListener("resume", ask);
  if (ctx.step.given?.biometricsMiss && ctx.state.request === "open" && !ctx.preview) whenSettled(screen).then(live => { if (live && !screen.inert) confirmWithBiometrics(true); });
  return screen;
}
