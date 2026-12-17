// Shoot the statement case screens and tile covers from statement/app, at 2x, into assets/statement/:
//   python3 serve.py 5555 &   then   node tools/capture-statement-shots.mjs [http://localhost:5555]
// Rerun after changing the prototype. Needs Google Chrome and cwebp.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SCREENS = { home: "", hub: "at=setup", setup: "at=both", busy: "scenario=busy&at=busy", accounts: "at=accounts", calendar: "at=calendar", preview: "at=preview", send: "at=send", ready: "at=saved", empty: "scenario=empty", error: "at=error", slow: "at=slow" };
const COVERS = { wide: [666, 376], narrow: [327, 376] };

const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const base = process.argv[2] || "http://localhost:5555";
const dir = fileURLToPath(new URL("../assets/statement/", import.meta.url));
mkdirSync(dir, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), "statement-shots-"));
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

await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }, { name: "prefers-color-scheme", value: "light" }] });
async function shoot(path, name, width, height, selector) {
  await page("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: false });
  await page("Page.navigate", { url: base + path });
  await wait(300);
  while ((await evaluate("document.readyState")) !== "complete") await wait(100);
  await evaluate("document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode())))");
  await wait(900);
  const clip = await evaluate(`(() => { const r = document.querySelector("${selector}").getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, scale: 1 }; })()`);
  const { data } = await page("Page.captureScreenshot", { format: "png", clip });
  const png = join(profile, "shot.png");
  writeFileSync(png, Buffer.from(data, "base64"));
  execFileSync("cwebp", ["-quiet", "-q", "84", png, "-o", join(dir, `${name}.webp`)]);
  console.log("wrote", name);
}

for (const lang of ["ru", "en"]) {
  for (const [name, query] of Object.entries(SCREENS)) await shoot(`/statement/app/?shot&lang=${lang}&${query}`, `${name}-${lang}`, 1440, 900, "#device");
  for (const [name, [w, h]] of Object.entries(COVERS)) await shoot(`/tools/statement-cover.html?lang=${lang}&size=${name}`, `cover-${name}-${lang}`, w, h, "body");
}

browser.close();
proc.kill();
await wait(300);
rmSync(profile, { recursive: true, force: true });
