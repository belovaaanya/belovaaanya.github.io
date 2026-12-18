// Shoot the statement case screens and tile covers from statement/app, at 2x, into assets/statement/:
//   python3 serve.py 5555 &   then   node tools/capture-statement-shots.mjs [http://localhost:5555]
// Rerun after changing the prototype. Needs Google Chrome and cwebp.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// name: [query, elements the callouts on the case page point at, in the order of those callouts]
const SCREENS = {
  home: ["", ["[data-key=q-doc]"]],
  hub: ["at=setup", [".past h2", ".form > h2"]],
  accounts: ["at=accounts", ["[data-key=a-closed]"]],
  several: ["at=several", ["[data-key=acc]"]],
  setup: ["at=both", [".formats", ".include ~ section .chips--wrap"]],
  preview: ["at=preview", [".paper-note"]],
  send: ["at=send", [".file", ".send input"]],
  ready: ["at=saved", ["[data-act=open]"]],
  "closed-empty": ["at=closedEmpty", ["[data-key=acc]", "[data-key=near]"]],
  "closed-preview": ["at=closedPreview", [".turnover__end"]],
  offline: ["scenario=offline&at=offline", [".foot__note"]],
  back: ["at=back", [".unsent", ".toast"]],
  empty: ["scenario=empty", [".notice"]],
  calendar: ["at=calendar", [".day--ops[data-v^='2026-12']"]],
  busy: ["scenario=busy&at=busy", [".past__busy"]],
  "ready-toast": ["at=readyToast", [".toast"]],
};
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
async function shoot(path, name, width, height, selector, points = []) {
  await page("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 2, mobile: false });
  await page("Page.navigate", { url: base + path });
  await wait(300);
  while ((await evaluate("document.readyState")) !== "complete") await wait(100);
  await evaluate("document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode())))");
  await wait(900);
  const clip = await evaluate(`(() => { const r = document.querySelector("${selector}").getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, scale: 1 }; })()`);
  const places = await evaluate(`(() => { const p = document.querySelector("${selector}").getBoundingClientRect(); return ${JSON.stringify(points)}.map((q) => { const r = document.querySelector("${selector} " + q)?.getBoundingClientRect(); return r && r.height ? +(((r.y + r.height / 2 - p.y) / p.height) * 100).toFixed(1) : q; }); })()`);
  const lost = places.filter((y) => !(y > 0 && y < 100));
  if (lost.length) throw new Error(`${name}: nothing to point at for ${lost}`);
  const { data } = await page("Page.captureScreenshot", { format: "png", clip });
  const png = join(profile, "shot.png");
  writeFileSync(png, Buffer.from(data, "base64"));
  execFileSync("cwebp", ["-quiet", "-q", "84", png, "-o", join(dir, `${name}.webp`)]);
  console.log("wrote", name);
  return places;
}

const marks = {};
for (const lang of ["ru", "en"]) {
  for (const [name, [query, points]] of Object.entries(SCREENS)) marks[`${name}-${lang}`] = await shoot(`/statement/app/?shot&lang=${lang}&${query}`, `${name}-${lang}`, 375, 812, "#device", points);
  for (const [name, [w, h]] of Object.entries(COVERS)) await shoot(`/tools/statement-cover.html?lang=${lang}&size=${name}`, `cover-${name}-${lang}`, w, h, "body");
}
writeFileSync(fileURLToPath(new URL("../statement/marks.js", import.meta.url)), `// Written by tools/capture-statement-shots.mjs: heights the callouts point at, in % of the screen\nexport const MARKS = ${JSON.stringify(marks, null, 1).replace(/\[\s+|\s+(?=[\d\]])/g, (m) => (m[0] === "[" ? "[" : ""))};\n`);

browser.close();
proc.kill();
await wait(300);
rmSync(profile, { recursive: true, force: true });
