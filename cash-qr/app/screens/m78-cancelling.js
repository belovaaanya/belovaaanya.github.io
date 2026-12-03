import { Backdrop, StatusBar, ButtonIcon, PlainWords, QrPlate, TextCaption, reducedMotion } from "../components/index.js";
import { motionCss, whenSettled } from "./_motion.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const px = n => `${n}px`;
const money = n => `$${n.toLocaleString("en-US")}`;
const box = (left, top, width, height) => ({ position: "absolute", left: px(left), top: px(top), width: px(width), height: px(height) });

const ANSWER_MS = 3000;
const BANDS = 40;
const TEAR_TIMES = [0.13, 0.41, 0.73, 1.07];
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
// The sketch's tear (drTV): a sine wave over the rows, with a whole group of rows thrown aside now and then.
const tear = (band, t) => {
  const y = band * 6;
  return Math.sin(y * 0.37 + t * 9) * Math.sin(y * 0.11 - t * 5.3) + (hash(Math.floor(y / 18) + Math.floor(t * 6)) > 0.84 ? 1.6 : 0);
};

const grain = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext("2d"), image = ctx.createImageData(96, 96);
  for (let i = 0; i < image.data.length; i += 4) image.data.fill(Math.random() * 255, i, i + 3), image.data[i + 3] = 255;
  ctx.putImageData(image, 0, 0);
  canvas.className = "sm-m78-snow";
  return canvas;
};

// K5 off air (ADR-0024, docs/ideas/inactive-qr.html): thin bands of the art tear sideways, an orange and a cyan copy split away, grain builds; the same picture, cut up.
function glitchArt(plate) {
  const art = plate.querySelector(".p-qr-plate__art");
  const copy = className => { const img = art.cloneNode(); img.className = className; return img; };
  const tint = (name, dir) => {
    const layer = el("div", {}, copy("sm-m78-tint-art"));
    layer.className = `sm-m78-tint sm-m78-tint--${name}`;
    layer.style.setProperty("--dir", dir);
    return layer;
  };
  const bands = Array.from({ length: BANDS }, (_, i) => {
    const row = el("div", { top: `${i * 100 / BANDS}%` }, copy("sm-m78-art"));
    row.className = "sm-m78-row";
    row.firstChild.style.top = `${-i * 100}%`;
    TEAR_TIMES.forEach((t, k) => row.style.setProperty(`--f${k}`, tear(i, t).toFixed(2)));
    return row;
  });
  const pic = el("div", {}, tint("orange", 1), tint("cyan", -1), ...bands, grain());
  pic.className = "sm-m78-pic";
  pic.style.setProperty("--bands", BANDS);
  const dark = el("div", {}), beam = el("div", {});
  dark.className = "sm-m78-dark";
  beam.className = "sm-m78-beam";
  art.replaceWith(dark, pic, beam);
}

// M78 from Agent Research 3242:610: the QR goes off air while Plata confirms the cancel, the plate runs K5 until the server answers, a tap or ANSWER_MS after the screen settles, then collapses to a line and a dot (ADR-0024); the frame's loose plate is Atoms/QR plate Cancelling.
export function render(ctx) {
  const plate = el("div", { width: "100%" }, QrPlate({ state: "Cancelling" }));
  let answer = null;
  const close = ButtonIcon({ tone: "Glass", icon: "Close", label: "Close", onClick: () => { clearTimeout(answer); ctx.emit("home.opened", { qrExpiresAt: undefined, qrScreen: undefined, qrShimmerSince: undefined }); } });
  const screen = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-dark-bg)", color: "var(--plata-white)" },
    Backdrop({ type: "Shimmer", drift: ctx.state.qrShimmerSince != null, driftAt: Date.now() - ctx.state.qrShimmerSince, held: true }),
    el("div", { position: "relative" }, StatusBar({ theme: "Dark" })),
    el("div", { position: "absolute", left: "20px", top: "62px" }, close),
    el("div", { position: "absolute", left: "20px", top: "126px", width: "362px", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--plata-space-section)" },
      PlainWords({ timeLine: "Countdown", amount: money(ctx.state.amount ?? 1000), account: `${ctx.state.account ?? "Cuenta"}.`, time: "23:40:12", status: "Cancelling…" }),
      plate,
      TextCaption({ style: "Footnote", tone: "On dark secondary", text: "Not cancelled until Plata confirms. We’ll keep trying" })),
    el("div", { ...box(134, 861, 134, 5), borderRadius: "3px", background: "var(--plata-white)" }));
  let settled = null;
  if (!ctx.preview) {
    motionCss();
    plate.classList.add("sm-m78-plate");
    if (!reducedMotion()) glitchArt(plate.firstChild);
    settled = whenSettled(screen);
  }
  if (ctx.acts) {
    screen.dataset.primary = "";
    let left = false;
    const leave = () => { if (!left) { left = true; ctx.next(); } };
    const answered = () => {
      clearTimeout(answer);
      if (reducedMotion() || !screen.hasAttribute("data-live") || plate.classList.contains("sm-m78-collapsing")) return leave();
      plate.classList.add("sm-m78-collapsing");
      plate.addEventListener("animationend", event => event.animationName === "sm-collapse" && leave());
    };
    const wait = () => {
      clearTimeout(answer);
      if (!ctx.hasNext) return;
      answer = setTimeout(() => { if (screen.isConnected && !screen.closest("[inert], [data-leaving], [data-covered]")) answered(); }, ANSWER_MS);
    };
    screen.addEventListener("click", event => { if (!close.contains(event.target) && ctx.hasNext) answered(); });
    // Back on this page: the answer is still to come, so the plate runs K5 and the wait starts over (ADR-0055).
    screen.addEventListener("resume", () => { left = false; plate.classList.remove("sm-m78-collapsing"); wait(); });
    if (!ctx.preview) settled.then(alive => alive && wait());
  }
  return screen;
}
