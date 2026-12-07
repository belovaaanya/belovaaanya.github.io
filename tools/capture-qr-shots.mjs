// Shoot the cash QR case screens straight from the hosted prototype (cash-qr/app), at 2x, into assets/cash-qr/:
//   python3 serve.py 5555 &   then   node tools/capture-qr-shots.mjs [http://localhost:5555] [name …]
// Every shot is `name: [prototype step, device]`; rerun after copying a new prototype build. Needs Google Chrome and cwebp.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const SHOTS = {
  // entry points
  "home": ["happy/S1", "phone"],
  "home-launch": ["home-after-launch/E2", "phone"],
  "account": ["from-account/E1", "phone"],
  "payments": ["payments-card/E3", "phone"],
  // creating the QR
  "amount": ["happy/S5", "phone"],
  "creating": ["happy/S6", "phone"],
  "qr": ["happy/S7", "phone"],
  // finding the QR later
  "home-qr": ["happy/S8", "phone"],
  "lock-screen": ["lock-screen/S8a", "phone"],
  "qr-list": ["several-qrs/V2", "phone"],
  // finding an ATM
  "map": ["atm-map/S2", "phone"],
  "atm-card": ["atm-map/S3", "phone"],
  // at the ATM
  "atm-home": ["happy/S9", "atm"],
  "atm-scan": ["happy/S9a", "atm"],
  "confirm": ["happy/S11", "phone"],
  "atm-cash": ["happy/S12", "atm"],
  "receipt": ["happy/S13", "phone"],
  // when something goes wrong
  "no-internet": ["bank-code/K1", "phone"],
  "atm-code": ["bank-code/K1", "atm"],
  "not-me": ["not-me/W1", "phone"],
  "atm-checking": ["not-taken/T1", "atm"],
  "refunded": ["not-taken/T3", "phone"],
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
await page("Page.navigate", { url: `${base}/cash-qr/app/?embed` });
await wait(4000);

const png = join(profile, "shot.png");
for (const [name, [step, device]] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(name)) continue;
  await evaluate(`location.hash = "#/${step}"`);
  await wait(1800);
  const rect = await evaluate(`(() => { const r = document.querySelector(".device--${device}").getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`);
  const scale = (device === "atm" ? 540 : 402) / rect.width;
  const { data } = await page("Page.captureScreenshot", { format: "png", clip: { ...rect, scale }, captureBeyondViewport: true });
  writeFileSync(png, Buffer.from(data, "base64"));
  execFileSync("cwebp", ["-quiet", "-q", "82", png, "-o", out(name)]);
  console.log("wrote", name, step, device);
}

browser.close();
proc.kill();
await wait(300);
rmSync(profile, { recursive: true, force: true });
