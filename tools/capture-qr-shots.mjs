// Shoot the cash QR case screens straight from the hosted prototype (cash-qr/app), at 2x, into assets/cash-qr/:
//   python3 serve.py 5555 &   then   node tools/capture-qr-shots.mjs [http://localhost:5555] [name …]
// Every shot is `name: [prototype step, device, buttons to press first, wait in ms]`; DRAWN and the island are made for the page only. Rerun after the prototype's screens change. Needs Google Chrome and cwebp.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const SHOTS = {
  // entry points
  "home": ["happy/S1", "phone"],
  "payments": ["payments-card/E3", "phone"],
  // creating the QR
  "amount": ["happy/S5", "phone"],
  "creating-clear": ["happy/S6", "phone", [], 1500],
  "qr": ["happy/S7", "phone"],
  "qr-clear": ["happy/S7", "phone"],
  // finding it later
  "home-qr": ["happy/S8", "phone"],
  "qr-list": ["several-qrs/V2", "phone"],
  "lock-screen": ["lock-screen/S8a", "phone"],
  // finding an ATM
  "map": ["atm-map/S2", "phone"],
  "atm-card": ["atm-map/S3", "phone"],
  // at the ATM
  "atm-home": ["happy/S9", "atm"],
  "atm-scan": ["happy/S9a", "atm"],
  "atm-code": ["bank-code/K1", "atm", ["Enter code on ATM"]],
  "atm-confirm": ["happy/S11", "atm"],
  "confirm": ["happy/S11", "phone"],
  "confirm-clear": ["happy/S11", "phone"],
  "confirmed-clear": ["happy/S12", "phone"],
  "atm-cash": ["happy/S12", "atm"],
  "receipt": ["happy/S13", "phone"],
  // when something goes wrong
  "not-me": ["not-me/W1", "phone"],
  "atm-locked": ["code-locked/Z1", "atm"],
  "amount-over": ["happy/S5", "phone", ["From Cuenta", "Crédito", "0"]],
  "amount-limit": ["happy/S5", "phone", ["0"]],
  "atm-checking": ["not-taken/T1", "atm"],
  "refunded": ["not-taken/T3", "phone"],
};

// The case page puts its own moving silver under these screens; the home page uses the ones with a background.
const isClear = (name) => name.endsWith("-clear");

// States the prototype does not have: [prototype step, prototype parts to hide, markup laid over the phone in its 402 px coordinates].
const box = (style, html = "") => `<div style="position:absolute;box-sizing:border-box;${style}">${html}</div>`;
export const DRAWN = {
  "draft-offline": ["happy/S5", ".plata-text-footnote, .p-chip, .p-btn-primary",
    box("left:286px;top:20px;width:56px;height:26px;background:#f5f6fa") +
    box("left:20px;top:322px;width:362px;height:102px;padding:18px 24px;border-radius:24px;background:#e6e8ee;color:#111",
      `<b style="display:block;font-size:17px;line-height:22px;font-weight:600">No internet</b><span style="display:block;margin-top:6px;font-size:14px;line-height:19px">Your amount and account are saved.<br>Create the QR when you’re back online</span>`) +
    box("left:20px;top:706px;width:362px;height:50px;padding-top:14px;color:#6b6e76;font-size:13px;line-height:18px;text-align:center", "Nothing is on hold yet") +
    box("left:20px;top:765px;width:362px;height:56px;border-radius:28px;background:#e2e3e6;color:#9b9da3;font-size:17px;font-weight:600;line-height:56px;text-align:center", "Create QR")],
  "draft-home": ["happy/S1", ".p-cash-widget > *",
    box("left:20px;top:306px;width:362px;height:86px;padding:19px 20px;border-radius:26px;background:#fff;color:#111",
      `<b style="display:block;font-size:19px;line-height:24px;font-weight:600">Finish your cash QR</b><span style="display:block;margin-top:3px;font-size:15px;line-height:20px">Draft · $1,000 from Cuenta</span>
      <span style="position:absolute;right:18px;top:25px;padding:0 15px;border-radius:19px;background:#111;color:#fff;font-size:14px;font-weight:600;line-height:38px">Continue</span>`)],
};

const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [base = "http://localhost:5555", ...only] = process.argv.slice(2);
const out = (name) => fileURLToPath(new URL(`../assets/cash-qr/${name}.webp`, import.meta.url));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), "qr-shots-"));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((resolve, reject) => {
  proc.stderr.on("data", (d) => { const m = String(d).match(/ws:\/\/\S+/); if (m) resolve(m[0]); });
  proc.on("exit", () => reject(new Error("Chrome exited before DevTools came up")));
});

const browser = new WebSocket(wsUrl);
await new Promise((r) => browser.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
browser.addEventListener("message", ({ data }) => {
  const msg = JSON.parse(data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
  const n = ++id;
  pending.set(n, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  browser.send(JSON.stringify({ id: n, method, params, sessionId }));
});

const { targetId } = await send("Target.createTarget", { url: "about:blank" });
const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
const page = (method, params) => send(method, params, sessionId);
const evaluate = async (expression) => (await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;

// A tall viewport keeps both devices at 1:1, so a 2x clip gives crisp 804 px phones.
await page("Emulation.setDeviceMetricsOverride", { width: 1400, height: 1200, deviceScaleFactor: 2, mobile: false });
await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
// Every screen gets a fresh prototype: a device page left over from the previous step hides the phone's status bar.
const open = async (step, ms = 4000) => {
  await page("Page.navigate", { url: "about:blank" });
  await page("Page.navigate", { url: `${base}/cash-qr/app/?embed#/${step}` });
  await wait(ms);
  // Focus rings belong to the keyboard, not to the shots.
  await evaluate(`document.head.append(Object.assign(document.createElement("style"), { textContent: "*, *::before, *::after { outline: none !important; } .device--phone { opacity: 1 !important; } .device--phone > .device__screen { opacity: 1 !important; }" }))`);
};

// Everything behind the screen's own words goes: the silver, the pages under it, the shell.
async function clear() {
  await evaluate(`(() => {
    document.head.append(Object.assign(document.createElement("style"), { textContent: ".p-backdrop, .device__page[data-covered] { visibility: hidden !important; }" }));
    for (let x = document.querySelector(".p-backdrop:not([data-covered] *)"); x; x = x.parentElement) { x.style.setProperty("background", "none", "important"); x.style.setProperty("box-shadow", "none", "important"); }
  })()`);
  await page("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
}

const png = join(profile, "shot.png");
async function shoot(name, selector, designWidth) {
  const rect = await evaluate(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`);
  const { data } = await page("Page.captureScreenshot", { format: "png", clip: { ...rect, scale: designWidth / rect.width }, captureBeyondViewport: true });
  writeFileSync(png, Buffer.from(data, "base64"));
  execFileSync("cwebp", ["-quiet", "-q", "82", png, "-o", out(name)]);
  console.log("wrote", name);
}

for (const [name, [step, device, press, ms]] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(name)) continue;
  await open(step, ms);
  for (const label of press ?? []) {
    const pressed = await evaluate(`(() => { const all = [...document.querySelectorAll(".device--${device} :is(button, [role=button])")].filter((x) => !x.closest("[inert]")), want = ${JSON.stringify(label)}, text = (x) => x.textContent.trim(); const b = all.find((x) => text(x) === want) ?? all.find((x) => text(x).startsWith(want)); b?.click(); return Boolean(b); })()`);
    if (!pressed) throw new Error(`${name}: no button "${label}" on ${step}`);
    await wait(1500);
  }
  if (isClear(name)) await clear();
  await shoot(name, `.device--${device}`, device === "atm" ? 540 : 402);
  await page("Emulation.setDefaultBackgroundColorOverride", {});
}
for (const [name, [step, hide, markup]] of Object.entries(DRAWN)) {
  if (only.length && !only.includes(name)) continue;
  await open(step);
  await evaluate(`document.head.append(Object.assign(document.createElement("style"), { textContent: ${JSON.stringify(`:is(${hide}) { visibility: hidden !important; }`)} }))`);
  await evaluate(`document.querySelector(".device--phone").insertAdjacentHTML("beforeend", ${JSON.stringify(`<div style="position:absolute;inset:0;z-index:99;font-family:-apple-system,system-ui,sans-serif">${markup}</div>`)})`);
  await shoot(name, ".device--phone", 402);
}
// The island over another app is the only screen the prototype has no step for.
if (!only.length || only.includes("island")) {
  await page("Page.navigate", { url: `${base}/tools/qr-screens/` });
  await wait(1500);
  await shoot("island", "#phone", 402);
}

browser.close();
proc.kill();
await wait(300);
rmSync(profile, { recursive: true, force: true });
process.exit(0);
