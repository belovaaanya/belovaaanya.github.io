// Shoots the real metric card of the synthetic VOC dashboard demo in each state and theme into assets/alfa/states/*.webp.
// Usage: serve the demo's releases/ folder, then `node tools/shoot-metric-states.mjs [demo-url]` (needs Google Chrome and cwebp).
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const BASE = process.argv[2] || "http://127.0.0.1:5603/dashboard/";
const OUT = fileURLToPath(new URL("../assets/alfa/states/", import.meta.url));
const SCALE = 4; // the card is shown up to ~2x its size on 2x screens
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// [file, channel, from, to, segment]: only states that really occur in the demo data
const SHOTS = [
  ["in", "АБМ", "2026-05-01", "2026-05-31", "VOC ММБ"],
  ["below", "АБМ", "2026-05-01", "2026-05-31", "VOC СБ"],
  ["above", "АБМ", "2026-04-01", "2026-04-30", "VOC СБ"],
  ["few", "АБМ", "2026-05-01", "2026-05-31", "VOC КИБ"],
];

const tmp = mkdtempSync(join(tmpdir(), "shoot-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=9333", `--user-data-dir=${tmp}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 40 && !targets; i++) {
  try { targets = await (await fetch("http://127.0.0.1:9333/json")).json(); } catch { await sleep(250); }
}
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); pending.get(d.id)?.(d); pending.delete(d.id); };
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.result.value;

await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: SCALE, mobile: false });
for (const theme of ["dark", "light"]) {
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: theme }, { name: "prefers-reduced-motion", value: "reduce" }] });
  await send("Page.navigate", { url: BASE });
  await sleep(1500);
  await evaluate(theme === "light" ? "localStorage.setItem('voc.theme', 'light')" : "localStorage.removeItem('voc.theme')");
  for (const [file, channel, from, to, segment] of SHOTS) {
    await send("Page.navigate", { url: `${BASE}?channel=${encodeURIComponent(channel)}&preset=custom&from=${from}&to=${to}` });
    await sleep(3500);
    const card = JSON.parse(await evaluate(`(() => {
      const c = [...document.querySelectorAll('.card--metric-segment')].find((el) => el.innerText.split('\\n')[0].trim() === ${JSON.stringify(segment)});
      if (!c) return 'null';
      document.querySelectorAll('.card').forEach((o) => { if (o !== c && !o.contains(c) && !c.contains(o)) o.style.visibility = 'hidden'; });
      c.scrollIntoView({ block: 'center' });
      const r = c.getBoundingClientRect();
      return JSON.stringify({ x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height, glow: c.dataset.planGlow || 'none', text: c.innerText.replace(/\\n+/g, ' | ') });
    })()`));
    if (!card) { console.error(theme, file, "card not found"); process.exitCode = 1; continue; }
    await sleep(400);
    const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: card.x, y: card.y, width: card.w, height: card.h, scale: 1 } });
    const png = join(tmp, `${file}-${theme}.png`);
    writeFileSync(png, Buffer.from(shot.result.data, "base64"));
    const webp = spawnSync("cwebp", ["-quiet", "-q", "88", "-m", "6", png, "-o", join(OUT, `${file}-${theme}.webp`)], { stdio: "inherit" });
    if (webp.status !== 0) process.exitCode = 1;
    console.log(theme, file, card.glow, `${Math.round(card.w)}x${Math.round(card.h)}`, card.text.slice(0, 90));
  }
}
ws.close();
chrome.kill();
rmSync(tmp, { recursive: true, force: true });
