import { Backdrop, StatusBar, ButtonIcon, CodeField, TextCaption, ButtonPrimary, ButtonGlass, ButtonText } from "../components/index.js";
import { el, box, at, primary } from "./_frame.js";
import { motionCss, whenSettled } from "./_motion.js";

const MESSAGES_ICON = new URL("./assets/messages-app-icon.svg", import.meta.url).href;
const SENT_S = 22;
const RESEND_S = 30;
// The one SMS code of the session: M53 shows it, A5 takes it on the ATM.
export const CODE = "305718";
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
// Secondary grey is below 4.5:1 on the darker silver patches.
const caption = text => {
  const line = TextCaption({ style: "Footnote", tone: "Secondary", text, align: "center" });
  line.style.color = "var(--plata-gray-700)";
  return line;
};
const column = (gap, ...children) => el("div", { display: "flex", flexDirection: "column", alignItems: "center", gap: `var(--plata-space-${gap})`, width: "100%" }, ...children);

// The iOS SMS banner of the frame: an illustration, no library component.
function smsBanner(ctx, amount) {
  const icon = Object.assign(document.createElement("img"), { src: MESSAGES_ICON, alt: "" });
  Object.assign(icon.style, { width: "38px", height: "38px", flex: "none" });
  const line = (font, color, text) => el("div", { font, color }, text);
  const banner = el("div", { ...at(12, 62, 378), boxSizing: "border-box", display: "flex", gap: "10px", padding: "14px 16px 14px 14px", borderRadius: "24px",
    background: "rgb(245 245 247 / 0.96)", boxShadow: "0 8px 24px rgb(40 48 66 / 0.14)", pointerEvents: "none" },
  icon,
  el("div", { flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "2px" },
    el("div", { display: "flex", justifyContent: "space-between" }, line("590 15px/20px var(--plata-font-sf)", "#000", "Plata"), line("400 13px/17px var(--plata-font-sf)", "#6e6e73", "now")),
    line("400 15px/20px var(--plata-font-sf)", "#000", `Plata: ${CODE} is your code to withdraw ${amount} at Plata ATM Polanco. Don’t share it. Plata never asks for it.`)));
  banner.setAttribute("role", "status");
  if (!ctx.preview) banner.className = "sm-m53-banner";
  return banner;
}

// M53: at zero the countdown line turns into Resend and WhatsApp (mockups.md → M53).
function resendLine(ctx) {
  // The 44 pt buttons overhang the 17 px line, so the text below stays put.
  const row = el("div", { height: "17px", width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: "var(--plata-space-xs)" });
  const fit = button => { Object.assign(button.style, { height: "44px", padding: "0 var(--plata-space-s)" }); return button; };
  let left = SENT_S, timer;
  const show = () => row.replaceChildren(...(left > 0 ? [caption(`Didn’t get it? Resend or use WhatsApp in ${clock(left)}`)] : [
    fit(ButtonText({ tone: "Ink", label: "Resend code", onClick: () => ctx.acts && start(RESEND_S) })),
    fit(ButtonText({ tone: "Ink", label: "Send to WhatsApp instead", wouldDo: "Sends the code to WhatsApp" }))]));
  row.dataset.resendLine = "";
  function start(seconds) {
    left = seconds;
    show();
    clearInterval(timer);
    let seen = false;
    timer = setInterval(() => {
      if (row.isConnected) seen = true;
      else if (seen) return clearInterval(timer);
      if (row.closest("[inert]")) return;
      left -= 1;
      show();
      if (left <= 0) clearInterval(timer);
    }, 1000);
  }
  if (ctx.preview) show();
  else start(SENT_S);
  return { row, start };
}

// M53 and M55 from board 05: code entry only, no plate (ADR-0047), laid out like M61.
export function bankCode(ctx, { error = false } = {}) {
  const amount = `$${(ctx.state.amount ?? 1000).toLocaleString("en-US")}`;
  const confirm = error ? ButtonPrimary({ size: "Large", showIcon: false, label: "Confirm", state: "Disabled" })
    : primary(ctx, onClick => ButtonPrimary({ size: "Large", showIcon: false, label: "Confirm", onClick }));
  // A new code is a new send time in ctx.state: M53 reads it when it resumes.
  const resend = error ? primary(ctx, onClick => ButtonText({ tone: "Ink", label: "Resend code", onClick: () => {
    if (ctx.acts) ctx.state.codeSentAt = Date.now();
    onClick();
  } })) : resendLine(ctx);

  const ask = caption("Enter the code we sent by SMS to •• 47");
  const field = CodeField({ state: error ? "Error" : "Filled", surface: "Light" });
  const root = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-bg)", color: "var(--plata-ink)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Silver" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Light" })),
    el("div", at(20, 68), ButtonIcon({ tone: "Light", icon: "Close", label: "Close", onClick: () => ctx.emit("home.opened") })),
    el("div", at(20, error ? 246 : 274, 362), column("section",
      column("xs", TextCaption({ style: "Footnote strong", tone: "Primary", text: "Plata ATM · Polanco", align: "center" }),
        caption("Av. Presidente Masaryk 123 · ATM PL-0412"), caption(`Fee $0.00 · Total ${amount}.00`)),
      column("s", ask, field, error ? resend : resend.row),
      caption("Plata never asks for this code. Don’t share it, even with someone from Plata."))),
    // Branch chips stack above the frame's actions, which end at 824.
    el("div", { position: "absolute", left: "20px", width: "362px", bottom: "46px", display: "flex", flexDirection: "column", gap: "var(--plata-space-m)" },
      confirm, ButtonGlass({ tone: "Danger", label: "It wasn’t me", wouldDo: "Stops the withdrawal" })),
    ...(error ? [] : [smsBanner(ctx, amount)]));
  if (ctx.preview) return root;
  motionCss();
  whenSettled(root);
  // One code, one entry: accepted on either device, the phone stops asking; Back to the code asks again (ADR-0075).
  const shown = [ask, field, confirm];
  const done = [caption("Confirmed. Take your cash at the ATM"), CodeField({ state: "Filled", surface: "Light" }), ButtonPrimary({ size: "Large", showIcon: false, label: "Confirm", state: "Disabled" })];
  const swap = (from, to, accepted) => {
    from.forEach((node, i) => node.replaceWith(to[i]));
    (error ? resend : resend.row).style.visibility = accepted ? "hidden" : "";
    root.querySelector(".sm-m53-banner")?.style.setProperty("visibility", accepted ? "hidden" : "");
    root.inert = accepted;
  };
  const heard = e => {
    if (!root.isConnected) return document.removeEventListener("app:event", heard);
    if (e.detail.event === "code.entered" && !root.inert) swap(shown, done, true);
  };
  document.addEventListener("app:event", heard);
  root.addEventListener("resume", () => { if (root.inert && ctx.state.request !== "confirmed") swap(done, shown, false); });
  if (!error) {
    let sent = ctx.state.codeSentAt;
    root.addEventListener("resume", () => {
      if (ctx.state.codeSentAt === sent) return;
      sent = ctx.state.codeSentAt;
      resend.start(RESEND_S);
      const banner = root.querySelector(".sm-m53-banner");
      banner.classList.remove("sm-m53-banner");
      void banner.offsetWidth;
      banner.classList.add("sm-m53-banner");
      delete root.dataset.live;
      whenSettled(root);
    });
  }
  return root;
}
