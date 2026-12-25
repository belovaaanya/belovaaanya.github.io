// Takes the role page of the public synthetic VOC demo as it renders (markup, the CSS rules it uses, its pictures)
// into assets/dash/ for the home card:   node tools/capture-dash.mjs [demo url]
// With --screen it shoots the same page for the week of the outage into assets/alfa/path.webp, the screen of the VOC case (needs cwebp).
// Rerun after the demo changes. Needs Google Chrome. Prints the visible texts that js/dash.js has no English for.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DEMO = "https://belovaaanya.github.io/voc-dashboard-releases/dashboard/";
const SCREEN = process.argv.includes("--screen");
const PERIOD = SCREEN ? "preset=custom&from=2026-05-18&to=2026-05-24" : "preset=month&from=2026-05-01&to=2026-05-31";
const url = process.argv.slice(2).find((a) => a.startsWith("http")) || `${DEMO}?page=role-owner&channel=%D0%90%D0%91%D0%9C&${PERIOD}`;
const KEEP_ROWS = 6, COVER_WIDTH = 1680;
// The funnel is a backdrop of its numbers: on the case and on the home card it is quieter than in the demo.
const FUNNEL_SHARE = 0.6; // of the opacity it has in the demo
// The demo has no survey audience yet, so its funnel waits for data; the card shows it built by the demo's own code on synthetic counts.
const FUNNEL = SCREEN ? { mau: 1184000, sent: 9600, rated: 935, negative: 81, feedback: 68 } : { mau: 1184000, sent: 41300, rated: 4025, negative: 112, feedback: 70 };
// The demo deals its synthetic reviews at random; under the first problem the case needs reviews about that problem: [text, stars].
const REVIEWS = [["Выписка снова без НДС, вписываю руками", 2], ["Бухгалтер вернула файл, в нём нет строки с НДС", 3], ["Скачал выписку за неделю, а НДС отдельно не выделен", 2], ["Хочу НДС сразу в выписке, а не в отдельной справке", 3], ["Экспорт есть, но без НДС он бесполезен", 1]];
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const dir = fileURLToPath(new URL("../assets/dash/", import.meta.url));
mkdirSync(join(dir, "img"), { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = mkdtempSync(join(tmpdir(), "dash-capture-"));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((resolve, reject) => {
  proc.on("error", () => reject(new Error(`no Chrome at ${chrome}, set CHROME`)));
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
const evaluate = async (expression) => {
  const { result, exceptionDetails } = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text);
  return result.value;
};

try {
  await page("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }, { name: "prefers-color-scheme", value: "dark" }] });
  await page("Emulation.setDeviceMetricsOverride", { width: 1440, height: SCREEN ? 2760 : 1100, deviceScaleFactor: SCREEN ? 1.5 : 1, mobile: false });
  await page("Page.navigate", { url });
  for (let i = 0; i < 120 && !(await evaluate("document.querySelectorAll('.card--antidrivers .segmented__tab').length > 0 && document.querySelectorAll('#metrics .card').length > 0 && !!document.querySelector('.card--conversion .funnel')")); i++) await wait(250);
  await evaluate("document.fonts.ready");
  await wait(1500);
  if (!(await evaluate("!!document.querySelector('.card--conversion .funnel')"))) throw new Error("the demo did not render the role page in time, run again");
  await evaluate(`(${fillFunnel})(${JSON.stringify(FUNNEL)}, ${FUNNEL_SHARE})`);
  await wait(300);
  if (SCREEN) await shoot(); else {
  const out = await evaluate(`(${capture})(${KEEP_ROWS})`);
  for (const [name, src] of Object.entries(out.files)) {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`${src}: ${res.status}`);
    writeFileSync(join(dir, "img", name), Buffer.from(await res.arrayBuffer()));
  }
  writeFileSync(join(dir, "role.html"), out.html);
  writeFileSync(join(dir, "role.css"), out.css);
  const known = new Set([...readFileSync(fileURLToPath(new URL("../js/dash.js", import.meta.url)), "utf8").matchAll(/"([^"]+)": "/g)].map((m) => m[1]));
  const missing = out.texts.filter((t) => !known.has(t.replace(/\u00a0/g, " ")));
  if (missing.length) console.log("no English in js/dash.js for", missing);
  console.log(`wrote role.html ${out.html.length} B, role.css ${out.css.length} B, ${Object.keys(out.files).length} pictures, ${out.height}px tall`);
  }
} finally {
  browser.close();
  proc.kill();
  await wait(300);
  rmSync(profile, { recursive: true, force: true });
}

async function shoot() {
  const places = await evaluate(`(${tellReviews})(${JSON.stringify(REVIEWS)})`);
  await wait(300);
  const save = async (name, clip) => {
    const png = join(profile, `${name}.png`), { data } = await page("Page.captureScreenshot", { format: "png", ...(clip && { clip: { ...clip, scale: 1 } }) });
    writeFileSync(png, Buffer.from(data, "base64"));
    execFileSync("cwebp", ["-quiet", "-q", "82", png, "-o", fileURLToPath(new URL(`../assets/alfa/${name}.webp`, import.meta.url))]);
  };
  await save("path");
  // The cover takes a wider window: more of the page in the same height, down to the end of the chart
  await page("Emulation.setDeviceMetricsOverride", { width: COVER_WIDTH, height: 1600, deviceScaleFactor: 1.5, mobile: false });
  await wait(1500);
  // The switch of the cover is live: the cover is shot with it off, and a cut of the same place with it on lies over it in the case.
  // Setting `checked` alone repaints the switch and does not recount the page.
  const [height, spot, top] = await evaluate(`(() => { const box = (n) => n.getBoundingClientRect(), t = box(document.querySelector('[data-action="cashback"]').closest("label")), panel = box(document.querySelector(".dashboard-surface")); return [2 * Math.ceil(box(document.querySelector(".card--dynamics")).bottom / 2) + 8, { x: Math.floor(t.left) - 4, y: Math.floor(t.top) - 4, width: Math.ceil(t.width) + 8, height: Math.ceil(t.height) + 8 }, Math.round(panel.top - (innerWidth - panel.right))]; })()`);
  const cashback = async (on) => { await evaluate(`document.querySelector('[data-action="cashback"]').checked = ${on}`); await wait(600); };
  await cashback(true);
  await save("cover-cashback", spot);
  await cashback(false);
  // The panel stands as far from the top of the picture as from its right side: the corners of the cover are nested by that gap.
  await save("cover", { x: 0, y: top, width: COVER_WIDTH, height: height - top });
  const share = (v, of) => `${(v / of * 100).toFixed(2)}%`;
  console.log(`wrote assets/alfa/cover.webp ${COVER_WIDTH * 1.5} × ${(height - top) * 1.5} and cover-cashback.webp, its place: left ${share(spot.x, COVER_WIDTH)}, top ${share(spot.y - top, height - top)}, width ${share(spot.width, COVER_WIDTH)}, height ${share(spot.height, height - top)}`);
  console.log("wrote assets/alfa/path.webp, blocks in its pixels [x, y, w, h]:", places);
}

// Runs in the demo page: writes the reviews of the case and measures the blocks the case points at.
function tellReviews(reviews) {
  document.querySelectorAll("canvas, [class*='snow']").forEach((n) => n.remove());
  const items = [...document.querySelectorAll(".verbatim-feed__item")];
  items.slice(reviews.length).forEach((n) => n.remove());
  reviews.forEach(([text, stars], i) => {
    if (!items[i]) return;
    items[i].querySelector(".verbatim-feed__quote").textContent = `«${text}»`;
    items[i].querySelectorAll(".verbatim-card__star").forEach((n, k) => n.classList.toggle("verbatim-card__star--filled", k < stars));
  });
  return Object.fromEntries([...document.querySelectorAll(".card, .problem-spotlight, .card--verbatim table, .card--antidrivers table")].filter((n) => n.getClientRects().length).map((n) => {
    const b = n.getBoundingClientRect();
    return [String(n.className).trim() + " " + (n.querySelector("h2, h3")?.textContent ?? ""), [b.left, b.top, b.width, b.height].map((v) => Math.round(v * 1.5)).join(",")];
  }));
}

// Runs in the demo page: keeps the analysis part of the page, drops what is hidden or interactive-only, and keeps only CSS rules that match.
async function capture(keepRows) {
  const drop = (sel) => document.querySelectorAll(sel).forEach((n) => n.remove());
  drop("script, noscript, template, .snow, [class*='snow'], .card--verbatim, .problem-spotlight, [hidden], .chart-tooltip, .hover-tooltip");
  document.querySelectorAll("section, aside, dialog").forEach((n) => { if (!n.getClientRects().length) n.remove(); });
  document.querySelectorAll(".card--antidrivers tbody, .card--antidrivers [role='rowgroup']").forEach((body) => [...body.children].slice(keepRows).forEach((r) => r.remove()));

  const files = {};
  const local = (src) => {
    const abs = new URL(src, location.href).href;
    if (abs.startsWith("data:")) return src;
    const name = abs.split("/").pop().split("?")[0];
    files[name] = abs;
    return `img/${name}`;
  };
  document.querySelectorAll("img").forEach((img) => { img.setAttribute("src", local(img.getAttribute("src"))); img.removeAttribute("srcset"); img.setAttribute("loading", "lazy"); });
  document.querySelectorAll("[style*='url(']").forEach((n) => n.setAttribute("style", n.getAttribute("style").replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => (u.startsWith("data:") || u.startsWith("#") ? m : `url("${local(u)}")`))));

  const html = document.documentElement, body = document.body;
  const height = Math.ceil(body.scrollHeight);
  const matches = (sel) => sel.split(",").some((part) => {
    const plain = part.replace(/::?[a-z-]+(\((?:[^()]|\([^()]*\))*\))?/gi, "").trim() || "*";
    try { return plain === "*" || !!document.querySelector(plain); } catch { return false; }
  });
  const scope = (sel) => sel.replace(/:root/g, ".dash-html").replace(/(^|[\s,>+~(])html(?=[\s.#\[:,>+~)]|$)/g, "$1.dash-html").replace(/(^|[\s,>+~(])body(?=[\s.#\[:,>+~)]|$)/g, "$1.dash-body");
  // Filtered from the source text: Chrome serializes a shorthand with var() followed by its own longhand as empty.
  const blocks = (src) => {
    const out = [], quote = (k) => { const q = src[k++]; while (k < src.length && src[k] !== q) k += src[k] === "\\" ? 2 : 1; return k; };
    for (let i = 0; i < src.length;) {
      let j = i;
      while (j < src.length && src[j] !== "{" && src[j] !== ";") j = (src[j] === '"' || src[j] === "'" ? quote(j) : j) + 1;
      const prelude = src.slice(i, j).trim();
      if (src[j] !== "{") { if (prelude.startsWith("@layer")) out.push(prelude + ";"); i = j + 1; continue; }
      let k = j + 1;
      for (let depth = 1; k < src.length && depth; k++) { if (src[k] === '"' || src[k] === "'") k = quote(k); else if (src[k] === "{") depth++; else if (src[k] === "}") depth--; }
      out.push([prelude, src.slice(j + 1, k - 1)]);
      i = k;
    }
    return out;
  };
  const urls = (text, base) => text.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => (u.startsWith("data:") || u.startsWith("#") ? m : `url("${local(new URL(u, base).href)}")`));
  const keep = (src, base) => blocks(src).map((r) => {
    if (typeof r === "string") return r;
    const [prelude, body] = r;
    if (/^@(media|supports|container|layer)\b/.test(prelude)) { const inner = keep(body, base); return inner ? `${prelude}{${inner}}` : ""; }
    if (prelude.startsWith("@font-face")) return /url\(/.test(body) ? "" : `${prelude}{${body}}`;
    if (/^@(keyframes|-webkit-keyframes|property)\b/.test(prelude)) return `${prelude}{${body}}`;
    if (prelude.startsWith("@")) return "";
    return matches(prelude) ? `${scope(prelude)}{${urls(body, base)}}` : "";
  }).join("");
  const sources = await Promise.all([...document.styleSheets].map(async (s) => [s.href ? await (await fetch(s.href)).text() : s.ownerNode.textContent, s.href || location.href]));
  const css = sources.map(([src, base]) => keep(src.replace(/\/\*[\s\S]*?\*\//g, ""), base)).join("\n");

  const texts = new Set();
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) { const t = n.nodeValue.trim(); if (t && /[А-Яа-яЁё]/.test(t) && n.parentElement.checkVisibility({ visibilityProperty: true })) texts.add(t); }
  body.querySelectorAll("*").forEach((n) => ["aria-label", "aria-labelledby", "aria-description", "title", "tabindex"].forEach((a) => n.removeAttribute(a)));

  const attrs = (el) => [...el.attributes].filter((a) => a.name !== "style" || el === html).map((a) => ` ${a.name === "class" ? "data-class" : a.name}="${a.value.replace(/"/g, "&quot;")}"`).join("");
  const markup = `<div class="dash-html ${html.className}"${attrs(html)}><div class="dash-body ${body.className}"${attrs(body)}>${body.innerHTML}</div></div>`;
  return { html: markup.replace(/\s+data-class="[^"]*"/g, ""), css, files, texts: [...texts], height };
}

// Runs in the demo page: replaces the waiting funnel with the one the demo draws for real counts (share of MAU, as in its conversion block).
async function fillFunnel(counts, share) {
  const loaded = performance.getEntriesByType("resource").map((e) => e.name); // the same versioned URLs, so the page modules are not run twice
  const [{ funnelLayout, funnelStep, funnelShare }, { beamNode }, { SURVEY_STEPS }, { formatCount }, { element }] = await Promise.all(
    ["components/funnel-flow.js", "blocks/conversion.js", "core/conversion.js", "core/format.js", "ui/dom.js"].map((f) => import(loaded.find((u) => u.includes(`/js/${f}`)) ?? new URL(`js/${f}`, location.href).href)));
  const steps = SURVEY_STEPS.map((s) => ({ ...s, count: counts[s.key], share: (counts[s.key] / counts.mau) * 100 }));
  const card = document.querySelector(".card--conversion");
  card.classList.remove("card--conversion-pending");
  card.querySelectorAll(".card__head .card__note, .card__status").forEach((n) => n.remove());
  const layout = funnelLayout({
    flow: beamNode(steps, false, { base: counts.mau }),
    steps: steps.map((s) => funnelStep({ name: s.label, figure: [element("span", "conversion__value", funnelShare(s.share)), element("span", "conversion__count", formatCount(s.count))], caption: s.short })),
    className: "conversion",
  });
  card.querySelector(".funnel").replaceWith(layout);
  const flow = layout.querySelector(".funnel-flow");
  flow.style.opacity = getComputedStyle(flow).opacity * share;
}
