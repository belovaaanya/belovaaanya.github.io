import { StatusBar, NavBar, Chip, TextAmount, AccountPill, LimitRow, TextCaption, ChipRow, Keypad, ButtonPrimary, haptic, motionMs, motionEase, reducedMotion } from "../components/index.js";
import { motionCss } from "./_motion.js";
import { BALANCE } from "./_entry.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const at = (left, top, width, ...children) => el("div", { position: "absolute", left: `${left}px`, top: `${top}px`, width: width && `${width}px` }, ...children);
const money = n => `$${n.toLocaleString("en-US")}`;
const cents = n => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const FEE = { "Crédito": 230.84 };
const ANSWER_MS = 1000;
const LIMIT_LEFT = 8000;
const MAX_DIGITS = 9;
const FIELD_WIDTH = 362;
// Typing $1,500 passes $1, $15 and $150: the hundreds error waits for a pause in typing (C-08).
const PAUSE_MS = 800;

// Rows of the screen on the spacing ladder (docs/design/spacing-ladder.md, Plata feedback P2, 02.11.2026):
// inside a group — related lines 4, a caption under the pill 8, elements 12; between groups without fill — 20;
// the keypad steps 12 as on M52, so the total stays above Create QR without a scroll.
// Groups: amount · pill · limit and hundreds | presets · keypad | fee · hold | Create QR.
const Y = { pill: 277, card: 325, limit: 321, hint: 341, chips: 377, keypad: 429, fee: 709, hold: 729, create: 765 };

// The most the account covers with its fee, in hundreds: Crédito $5,289.39 − $230.84 → $5,000 (M7a).
const coverable = account => Math.floor((Number(BALANCE[account].replace(/[^\d.]/g, "")) - (FEE[account] ?? 0)) / 100) * 100;

// The stricter cap speaks first: balance on M7a, the daily limit on M7b, then hundreds on M63.
function problem(amount, account, strict) {
  const cap = coverable(account);
  if (amount > cap && cap <= LIMIT_LEFT) return { kind: "balance", cap };
  if (amount > LIMIT_LEFT) return { kind: "limit", cap: LIMIT_LEFT };
  if (amount % 100 && strict) return { kind: "hundreds" };
  return null;
}

// The chips are rebuilt on every edit; the one that lost or won the selection fades its fill over instant.
function swapChips(host, was, now) {
  if (was === null || was === now) return;
  for (const chip of host.querySelectorAll(".p-chip[data-type=Amount]")) {
    const label = chip.textContent.trim();
    if (label === now && chip.dataset.state === "Selected") chip.classList.add("sm-m6-chip-on");
    else if (label === was) chip.classList.add("sm-m6-chip-off");
  }
}

// Create QR waits for the server inside the button: the label gives way to a spinner, the button stays put (ADR-0049).
function showBusy(button) {
  const label = button.querySelector("span");
  const ring = el("span", { display: "block", width: "100%", height: "100%", boxSizing: "border-box", borderRadius: "50%",
    border: "2.5px solid rgb(255 255 255 / 0.3)", borderTopColor: "var(--plata-white)" });
  const spinner = el("span", { position: "absolute", left: "50%", top: "50%", width: "22px", height: "22px", margin: "-11px 0 0 -11px" }, ring);
  button.style.position = "relative";
  button.setAttribute("aria-busy", "true");
  button.append(spinner);
  const fade = (node, to, easing) => node.animate([{ opacity: 1 - to }, { opacity: to }], { duration: motionMs("--motion-quick"), easing: motionEase(easing), fill: "both" });
  fade(label, 0, "--ease-in");
  fade(spinner, 1, "--ease-out");
  // Linear: the spinner is progress (motion.md, principle 7); Reduce Motion pulses instead of turning.
  ring.animate(reducedMotion() ? [{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }] : [{ transform: "rotate(0turn)" }, { transform: "rotate(1turn)" }],
    { duration: motionMs("--motion-spin"), iterations: Infinity, easing: "linear" });
}

// M6 from board 05: the keypad sets the amount, and its errors show in place as it changes — M7a, M7b, M63 (C-08, C-09);
// a valid amount waits in Create QR and opens M76.
export function render(ctx) {
  let account = ctx.state.account ?? "Cuenta";
  let digits = String(ctx.state.amount ?? 1000);
  const root = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" });
  const live = el("div", {});
  // Unsafe centring lets a wide amount overflow both sides evenly, so the scale-to-fit stays centred.
  const amountBox = el("div", { position: "absolute", left: "0", right: "0", top: "178px", display: "flex", justifyContent: "center" });
  let busy = false;
  let answer = null;
  let picked = null;
  let create = null;
  let strict = false;
  let pause = null;
  let shown = null;
  let scale = 1;
  let fitted = false;
  motionCss();

  // The amount shrinks to the field width by transform, so nothing below it moves.
  const fit = (node, frames = 0) => {
    if (!node.isConnected) return frames < 10 && requestAnimationFrame(() => fit(node, frames + 1));
    const next = Math.min(1, FIELD_WIDTH / node.offsetWidth);
    amountBox.style.transition = fitted && !reducedMotion() ? `transform ${motionMs("--motion-emphasis")}ms ${motionEase("--ease-swift")}` : "none";
    fitted = true;
    if (Math.abs(next - scale) < 0.001) return;
    scale = next;
    amountBox.style.transform = `scale(${scale})`;
  };
  const createQr = button => {
    if (busy) return;
    const amount = Number(digits);
    ctx.state.amount = amount;
    if (problem(amount, account, true)) {
      strict = true;
      paint();
      return;
    }
    // Crédito is a cash advance: the consent comes once the amount is known (ADR-0054).
    if (account === "Crédito") return ctx.emit("consent.needed", { amount });
    busy = true;
    showBusy(button);
    answer = setTimeout(() => {
      if (!root.isConnected || root.closest("[inert]")) return;
      haptic("success");
      ctx.emit("qr.requested", { amount });
    }, ANSWER_MS);
  };
  // Presets and keypad change the amount with the numeric text transition, typing pairs digits from the left (ADR-0046).
  const pick = label => { if (busy) return; edit(label.replace(/\D/g, "")); };
  // The state under the pill: M6 hint, presets and fee lines; M63 red hint and nearest amounts; M7a and M7b the limit card.
  const panelFor = (amount, fee, error) => {
    if (error?.kind === "balance" || error?.kind === "limit") {
      const balance = error.kind === "balance";
      return [at(20, Y.card, 362, LimitRow({ state: "Error",
        title: balance ? `More than you have on ${account}` : "Over your daily cash limit",
        details: balance ? `Up to ${money(error.cap)}${fee ? " with the fee" : ""}` : `${money(error.cap)} left today`,
        withdrawLabel: balance ? `Use ${money(error.cap)}` : "", onWithdraw: () => pick(String(error.cap)), showChangeLimit: !balance }))];
    }
    const limit = at(20, Y.limit, 362, LimitRow({ state: "Default", limit: `${money(LIMIT_LEFT)} cash limit left today` }));
    const hint = TextCaption({ tone: "Secondary", text: "Amounts in multiples of $100", align: "center" });
    if (error) {
      // The Figma instance keeps Tone=Secondary and overrides the fill with red/700, as on M63.
      hint.style.color = "var(--plata-red-700)";
      const nearest = [Math.floor(amount / 100) * 100, Math.ceil(amount / 100) * 100].filter(n => n && !problem(n, account, true));
      return [limit, at(20, Y.hint, 362, hint),
        el("div", { position: "absolute", left: "0", right: "0", top: `${Y.chips}px`, display: "flex", justifyContent: "center" },
          ChipRow({ type: "Amounts", chips: nearest.map(money), selected: "", onSelect: pick }))];
    }
    return [limit, at(20, Y.hint, 362, hint),
      at(37, Y.chips, 351, ChipRow({ type: "Amounts", selected: money(amount), onSelect: pick })),
      at(20, Y.fee, 362, TextCaption({ tone: "Secondary", text: `Fee ${cents(fee)} · Total ${cents(amount + fee)}`, align: "center" })),
      at(20, Y.hold, 362, TextCaption({ tone: "Secondary", text: `We’ll hold ${fee ? cents(amount + fee) : money(amount)} while your QR is active`, align: "center" }))];
  };
  const paint = (rollFrom, rollTyped) => {
    const amount = Number(digits);
    const fee = FEE[account] ?? 0;
    const error = problem(amount, account, strict);
    const ok = amount && !error;
    create = ButtonPrimary({ size: "Large", state: ok ? "Default" : "Disabled", showIcon: false, label: "Create QR", onClick: () => ok && createQr(create) });
    if (ctx.acts) create.dataset.primary = "";
    const text = TextAmount({ style: "Entry", tone: error ? "Error" : "Primary", text: money(amount), rollFrom: !ctx.preview && rollFrom, rollTyped });
    Object.assign(text.style, { whiteSpace: "nowrap", flexShrink: "0" });
    amountBox.replaceChildren(text);
    fit(text);
    const panel = el("div", {}, ...panelFor(amount, fee, error));
    const was = picked;
    live.replaceChildren(panel, at(20, Y.create, 362, create));
    picked = error ? null : money(amount);
    const kind = error?.kind ?? null;
    if (ctx.preview) return;
    if (kind === shown) return void (error || swapChips(live, was, picked));
    // A new state fades in over the old one's place: opacity only, nothing under Reduce Motion (ADR-0046).
    if (!reducedMotion()) panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: motionMs("--motion-quick"), easing: motionEase("--ease-out") });
    shown = kind;
  };
  // Every edit goes to ctx.state, so the page reads the same amount when it resumes.
  const edit = (next, typed = false) => {
    const was = money(Number(digits));
    digits = next;
    ctx.state.amount = Number(digits);
    strict = false;
    clearTimeout(pause);
    if (Number(digits) % 100) pause = setTimeout(() => { if (root.isConnected && !busy) { strict = true; paint(); } }, PAUSE_MS);
    paint(was, typed);
  };
  const onKey = key => {
    if (busy) return;
    if (key === "Backspace") edit(digits.slice(0, -1) || "0", true);
    else if (digits === "0") edit(key.replace(/^0+/, "") || "0", true);
    else if ((digits + key).length <= MAX_DIGITS) edit(digits + key, true);
  };
  const keypad = at(24, Y.keypad, 354, Keypad({ onKey }));
  keypad.firstChild.style.gap = "var(--plata-space-m)";
  const pill = el("div", { position: "absolute", left: "0", right: "0", top: `${Y.pill}px`, display: "flex", justifyContent: "center" });
  const paintPill = () => pill.replaceChildren(AccountPill({ label: `From ${account} · ${BALANCE[account]}`, onClick: () => ctx.emit("account.change") }));
  paint();
  paintPill();
  // The presenter's Next is a tap on Create QR, so an error and Crédito hold for it; during the wait it is the answer coming early.
  if (ctx.acts) ctx.onNext(() => busy ? ctx.emit("qr.requested", { amount: Number(digits) }) : Number(digits) && createQr(create));
  // Back on this page, or the account sheet over it goes down: the wait is over and the account may have changed (ADR-0055).
  root.addEventListener("resume", () => {
    clearTimeout(answer);
    busy = false;
    account = ctx.state.account ?? "Cuenta";
    digits = String(ctx.state.amount ?? digits);
    paintPill();
    paint();
  });


  root.append(
    StatusBar({ theme: "Light" }),
    at(0, 62, 402, NavBar({ leading: "Back", title: "Withdraw cash", onLeading: () => ctx.back() })),
    // The ATM chip only on the way from the map: from Home no ATM is chosen yet (ADR-0054).
    ...(ctx.state.atm ? [el("div", { position: "absolute", left: "0", right: "0", top: "138px", display: "flex", justifyContent: "center" }, Chip({ type: "Context", label: `Plata ATM · ${ctx.state.atm.name} · ${ctx.state.atm.distance}` }))] : []),
    pill,
    amountBox,
    keypad,
    live,
    el("div", { position: "absolute", left: "131px", top: "861px", width: "140px", height: "5px", borderRadius: "3px", background: "var(--plata-ink)" }));
  return root;
}
