import { Backdrop, StatusBar, PlainWords, QrPlate, TextBody, TextCaption, haptic, motionMs, reducedMotion } from "../components/index.js";
import { whenSettled } from "./_motion.js";

const el = (tag, style, ...children) => {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  node.append(...children);
  return node;
};
const money = n => `$${n.toLocaleString("en-US")}`;

// Lands while the first modules pop in, the oldest of them already fading: the whole QR first stands at the answer.
const ANSWER_MS = 2500;
const ART = Object.assign(new Image(), { src: new URL("../components/assets/qr-plate-active.svg", import.meta.url).href });
// Geometry of qr-plate-active.svg: viewBox 60 30 362 362, 29 modules of 9.5 from 103.25, 73.25.
const VIEW_X = 60, VIEW_Y = 30, ART_SIZE = 362, ORIGIN_X = 103.25, ORIGIN_Y = 73.25, MODULE = 9.5, COUNT = 29;
const FINDER = 7, BLEED = 1;
const isFinder = (col, row) => (col < FINDER || col >= COUNT - FINDER) && row < FINDER || col < FINDER && row >= COUNT - FINDER;
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

// The dark cells of the final QR, sampled at the module centres of the preloaded art: a fetch of it would be a second request after the start.
const cellsOf = img => {
  const canvas = Object.assign(document.createElement("canvas"), { width: ART_SIZE, height: ART_SIZE });
  const g = canvas.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, 0, 0, ART_SIZE, ART_SIZE);
  const { data } = g.getImageData(0, 0, ART_SIZE, ART_SIZE);
  const cells = [];
  for (let row = 0; row < COUNT; row++) for (let col = 0; col < COUNT; col++) {
    const x = Math.floor(ORIGIN_X - VIEW_X + (col + 0.5) * MODULE), y = Math.floor(ORIGIN_Y - VIEW_Y + (row + 0.5) * MODULE);
    if (data[(y * ART_SIZE + x) * 4 + 3] > 127) cells.push([col, row]);
  }
  return cells;
};

const CSS = `
.sm-m19-wave { position: absolute; inset: 0; }
.sm-m19-mod { position: absolute; background: var(--plata-ink); }
/* Popcorn: a module pops in half-transparent, darkens to ink, then fades again. */
@keyframes sm-m19-wave { 0% { opacity: 0; scale: 0.5; } 4% { opacity: 0.4; scale: 0.9; } 10% { opacity: 1; scale: 1; } 40% { opacity: 1; scale: 1; animation-timing-function: var(--ease-in); } 50%, 100% { opacity: 0; scale: 0.85; } }
.sm-m19-wave .sm-m19-data { animation: sm-m19-wave var(--motion-wave) var(--ease-out) calc(var(--motion-wave) * var(--d)) infinite both paused; }
[data-live] .sm-m19-wave .sm-m19-data { animation-play-state: running; }
/* The server's answer: every module lands from where the popcorn left it, in the same order. */
@keyframes sm-m19-land { from { opacity: var(--o); scale: var(--s); } to { opacity: 1; scale: 1; } }
.sm-m19-wave[data-landing] .sm-m19-data { animation: sm-m19-land var(--motion-emphasis) var(--ease-out) calc(var(--motion-emphasis) * var(--d)) both; }
`;
function waveCss() {
  if (document.querySelector("style[data-m19-wave]")) return;
  const style = document.createElement("style");
  style.dataset.m19Wave = "";
  style.textContent = CSS;
  document.head.append(style);
}

// Finders stand drawn, as on the Loading art; every data module carries its start in --d.
function buildWave(cells) {
  const pct = n => `${n / ART_SIZE * 100}%`;
  const size = pct(MODULE);
  const reach = 2 * (COUNT - 1);
  // Mostly scattered with a pull to the top left; ranked, so after the first build the plate keeps about half the QR, never all of it.
  const data = cells.filter(([col, row]) => !isFinder(col, row)).map(([col, row]) => [col, row, 0.35 * (col + row) / reach + 0.65 * hash(col * COUNT + row)])
    .sort((a, b) => a[2] - b[2]).map(([col, row], rank, all) => [col, row, rank / all.length]);
  const dark = new Set(cells.map(([col, row]) => row * COUNT + col));
  // Touching spans leave an anti-aliased hairline: a module overlaps its right and lower dark neighbours, the QR's outline stays the art's.
  const mod = (col, row) => {
    const right = col + 1 < COUNT && dark.has(row * COUNT + col + 1), below = dark.has((row + 1) * COUNT + col);
    const node = el("span", {
      left: pct(ORIGIN_X - VIEW_X + col * MODULE), top: pct(ORIGIN_Y - VIEW_Y + row * MODULE),
      width: right ? `calc(${size} + ${BLEED}px)` : size, height: below ? `calc(${size} + ${BLEED}px)` : size,
      transformOrigin: `${right ? `calc(50% - ${BLEED / 2}px)` : "50%"} ${below ? `calc(50% - ${BLEED / 2}px)` : "50%"}`,
    });
    node.className = "sm-m19-mod";
    return node;
  };
  return el("div", {},
    ...cells.filter(([col, row]) => isFinder(col, row)).map(([col, row]) => mod(col, row)),
    ...data.map(([col, row, d]) => {
      const node = mod(col, row);
      node.classList.add("sm-m19-data");
      node.style.setProperty("--d", d.toFixed(3));
      return node;
    }));
}

// M19 from Agent Research 2828:8085: the answer to Create QR is late (ADR-0049, C-12). Modules of the QR pop in and fade over the plate without a percent until the server answers,
// ANSWER_MS after the screen settles or at a tap. The time line of the ready ticket (M8) is reserved, hidden, so the plate does not move at the hand-off.
export function render(ctx) {
  const amount = ctx.state.amount ?? 1000;
  const plate = QrPlate({ state: "Loading" });
  const plateBox = el("div", { position: "relative", width: "330px" }, plate);
  let answer = null, wait = () => {};
  const words = PlainWords({ timeLine: "Countdown", amount: money(amount), account: `${ctx.state.account ?? "Cuenta"}.`, status: "Creating your QR…" });
  const timeRow = words.querySelector(".p-plain-words__lines").children[1];
  timeRow.style.visibility = "hidden";
  timeRow.setAttribute("aria-hidden", "true");
  const screen = el("div", { position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "var(--plata-dark-bg)", color: "var(--plata-white)" },
    el("div", { position: "absolute", inset: "0" }, Backdrop({ type: "Shimmer" })),
    el("div", { position: "absolute", left: "0", top: "0", width: "100%" }, StatusBar({ theme: "Dark" })),
    el("div", { position: "absolute", left: "20px", top: "126px", width: "362px", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--plata-space-xl)" },
      words,
      plateBox,
      el("div", { width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--plata-space-s)" },
        TextBody({ style: "Body", tone: "On dark secondary", text: "Taking longer than usual", align: "center" }),
        TextCaption({ style: "Footnote", tone: "On dark secondary", text: `Your ${money(amount)} will only be held once`, align: "center" }))),
    el("div", { position: "absolute", left: "131px", top: "861px", width: "140px", height: "5px", borderRadius: "3px", background: "var(--plata-white)" }));
  if (ctx.preview) return screen;

  waveCss();
  let wave = null;
  // Reduce Motion keeps the static Loading art; the answer changes the screen at once.
  if (!reducedMotion()) ART.decode().then(() => {
    const art = plate.querySelector(".p-qr-plate__art");
    if (!art) return;
    wave = buildWave(cellsOf(ART));
    wave.className = "sm-m19-wave";
    art.replaceWith(wave);
  });
  const settled = whenSettled(screen);
  if (!ctx.acts) return screen;

  screen.dataset.primary = "";
  let left = false;
  const leave = () => { if (!left) { left = true; ctx.emit("qr.created", { amount }); } };
  const answered = () => {
    clearTimeout(answer);
    if (wave?.hasAttribute("data-landing")) return;
    haptic("success");
    if (!wave || reducedMotion() || !screen.hasAttribute("data-live")) return leave();
    for (const mod of wave.querySelectorAll(".sm-m19-data")) {
      const now = getComputedStyle(mod);
      mod.style.setProperty("--o", now.opacity);
      mod.style.setProperty("--s", now.scale === "none" ? "1" : now.scale);
    }
    wave.dataset.landing = "";
    answer = setTimeout(leave, motionMs("--motion-emphasis") * 2 + motionMs("--motion-base"));
  };
  wait = () => {
    clearTimeout(answer);
    if (!ctx.hasNext || wave?.hasAttribute("data-landing")) return;
    answer = setTimeout(() => { if (screen.isConnected && !screen.closest("[inert], [data-leaving], [data-covered]")) answered(); }, ANSWER_MS);
  };
  ctx.onNext(answered);
  screen.addEventListener("click", event => { if (ctx.hasNext) answered(); });
  // Back on this page from M76: the request is open again, the wave restarts and so does the wait.
  screen.addEventListener("resume", () => {
    left = false;
    clearTimeout(answer);
    if (wave) delete wave.dataset.landing;
    wait();
  });
  settled.then(alive => alive && wait());
  return screen;
}
