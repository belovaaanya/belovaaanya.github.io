// Helpers for ATM screens laid out from board 05. No library imports here: a screen imports its components itself, the component map reads them.
import { motionCss } from "./_motion.js";

export const clock = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// Where each countdown last ran, by key: a screen that stays on the next step keeps its time (ADR-0046 → «Переходы»); a jump or another screen between starts it over.
const runs = new Map();

// Counts `el` down from `seconds` as `Waiting · 0:52`; stops at zero or when the screen leaves the page. A still render (ctx.preview) keeps the first value.
export function countdown(el, seconds, ctx, { label = "Waiting" } = {}) {
  const show = left => { el.textContent = `${label} · ${clock(left)}`; };
  const key = `${label}/${seconds}`;
  const here = { scenario: ctx.scenario?.id, step: ctx.step?.id };
  if (ctx.preview) return show(seconds);
  const last = runs.get(key);
  const continues = last && ctx.way !== "jump" && ctx.from?.scenario === last.at.scenario && ctx.from?.step === last.at.step;
  const run = continues ? last : { startedAt: Date.now() };
  runs.set(key, Object.assign(run, { at: here }));
  const left = () => Math.max(0, seconds - Math.floor((Date.now() - run.startedAt) / 1000));
  show(left());
  let seen = false;
  const timer = setInterval(() => {
    if (el.isConnected) seen = true;
    else if (seen) return clearInterval(timer);
    show(left());
    if (!left()) clearInterval(timer);
  }, 1000);
}

// The ATM's own view over its screen, beside the flow (ADR-0058): `show` fades it in over the view it replaces, which goes once the fade is over, and with `keep` the screen stays under it, inert, so its countdown runs on (ADR-0074); `home` or `resume` brings the screen back; a move of the phone leaves the view as it is (ADR-0064), a point that draws the screen again starts it anew.
export function atmViews(screen, { keep = false } = {}) {
  const host = document.createElement("div");
  Object.assign(host.style, { display: "grid", width: "100%", height: "100%" });
  host.append(screen);
  const show = view => {
    motionCss();
    const under = [...host.children].filter(old => old !== view);
    for (const old of under) old.inert = true;
    view.inert = false;
    view.style.gridArea = "1 / 1";
    view.style.animation = "none";
    host.append(view);
    // A view shown again restarts its fade.
    view.getBoundingClientRect();
    view.style.animation = "sm-fade var(--motion-quick) var(--ease-out)";
    const faded = e => {
      if (e.target !== view || e.animationName !== "sm-fade") return;
      view.removeEventListener("animationend", faded);
      for (const old of under) if (old !== host.lastElementChild && !(keep && old === screen)) old.remove();
    };
    view.addEventListener("animationend", faded);
  };
  screen.style.gridArea = "1 / 1";
  const home = () => { if (host.lastElementChild !== screen) show(screen); };
  host.addEventListener("resume", home);
  return { host, show, home };
}
