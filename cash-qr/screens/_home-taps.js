import { el } from "./_frame.js";
import { tappable } from "./_entry.js";

// A tile on the gradient also carries the baked tile's soft shadow and rim a few px outside its box, so its patch reaches further.
const PATCH_SOFT = 10;
// A tab-bar tile's patch is exactly its box and sharp: the halo around the active pill stays in the art, only the pill itself sinks.
const patchOf = ({ bgAt }) => (bgAt ? 0 : PATCH_SOFT);
// Home is a flat 1× export (402×874): each tile is a live patch of that photo, so it can take the press bounce (ADR-0063) where the photo has no element.
const SIZE = { w: 402, h: 874, x: 0, y: 0 };
const CARD = 0.98, SMALL = 0.94, TAB = 0.96;
// account: the tile opens that account's screen (M40, entry «From the account»); tab: the tab-bar item switches to that tab; the rest bounce and do nothing.
export const HOME_SPOTS = [
  { id: "profile", x: 38, y: 80, w: 212, h: 60, r: 30, scale: TAB },
  { id: "switch", x: 326, y: 90, w: 38, h: 38, r: 19, scale: SMALL },
  { id: "cashback", x: 20, y: 170, w: 170, h: 115, r: 28, scale: CARD },
  { id: "msi", x: 212, y: 170, w: 170, h: 115, r: 28, scale: CARD },
  { id: "transactions", x: 20, y: 413, w: 362, h: 78, r: 28, scale: CARD },
  { id: "credito", x: 20, y: 518, w: 362, h: 86, r: 28, scale: CARD, account: "Crédito" },
  { id: "cuenta", x: 20, y: 625, w: 362, h: 86, r: 28, scale: CARD, account: "Cuenta" },
  { id: "home", x: 24, y: 796, w: 76, h: 54, r: 27, scale: TAB, bgAt: [16, 823] },
  { id: "pay", x: 106, y: 796, w: 56, h: 54, r: 27, scale: TAB, bgAt: [300, 823], tab: "payments" },
  { id: "invest", x: 168, y: 796, w: 62, h: 54, r: 27, scale: TAB, bgAt: [300, 823] },
  { id: "invite", x: 238, y: 796, w: 64, h: 54, r: 27, scale: TAB, bgAt: [300, 823] },
  { id: "chat", x: 320, y: 792, w: 63, h: 62, r: 31, scale: SMALL },
];

// Payments (M35): only its Home tab and the search icon are live; the tab bar is a crop of the frame laid at its screen point.
// A column of plain tab bar between Invest and Invite, the same on every tab art.
const TAB_GAP_X = 232;
export const HOME_PILL ={ x: 24, y: 796, w: 76, h: 54 };
export const PAYMENTS_PILL = { x: 94, y: 796, w: 75, h: 54 };
export const PAYMENTS_HOME_TAB = [{ id: "home", x: 30, y: 796, w: 64, h: 54, r: 27, scale: TAB, bgAt: [300, 823], tab: "home" }];
export const PAYMENTS_SEARCH = [{ id: "search", x: 338, y: 116, w: 44, h: 44, r: 22, scale: SMALL, go: true }];
export const PAYMENTS_TOP_BOX = { x: 20, y: 116, w: 362, h: 534 };
export const PAYMENTS_TABS_BOX = { x: 0, y: 760, w: 402, h: 114 };

const images = new Map();
const pixels = (photo, size) => {
  if (!images.has(photo)) images.set(photo, new Promise(done => {
    const img = new Image();
    img.onload = () => {
      const canvas = Object.assign(document.createElement("canvas"), { width: size.w, height: size.h });
      const g = canvas.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, size.w, size.h);
      done(g);
    };
    img.onerror = () => done(null);
    img.src = photo;
  }));
  return images.get(photo);
};

// What lies behind a tile, so the shrunk copy leaves the backdrop behind instead of the baked tile's edge. A tile on a tab bar has one flat colour (`bgAt`); any other sits on a gradient, so the patch is a strip that runs row by row from the backdrop on its left to the backdrop on its right.
const MARGIN = PATCH_SOFT + 4;
async function backdrop(photo, size, { x, y, w, h, bgAt }) {
  const reach = patchOf({ bgAt });
  const g = await pixels(photo, size);
  if (!g) return null;
  const clamp = (v, max) => Math.min(Math.max(Math.round(v), 0), max - 1);
  const at = (px, py) => g.getImageData(clamp(px - size.x, size.w), clamp(py - size.y, size.h), 1, 1).data;
  if (bgAt) { const d = at(...bgAt); return `rgb(${d[0]} ${d[1]} ${d[2]})`; }
  const rows = h + 2 * reach;
  const strip = Object.assign(document.createElement("canvas"), { width: 2, height: rows });
  const out = strip.getContext("2d");
  const pixel = out.createImageData(2, rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < 2; i++) pixel.data.set(at(i ? x + w + MARGIN : x - MARGIN, y - reach + j), (j * 2 + i) * 4);
  out.putImageData(pixel, 0, 0);
  return `url("${strip.toDataURL()}") 0 0 / 100% 100%`;
}

const CSS = `.hs-patch { opacity: 0; transition: opacity var(--motion-base) var(--ease-out); }
.hs:has(:is(:active, [data-pressed])) .hs-patch { opacity: 1; transition-duration: var(--motion-instant); }`;

// The layer of press targets over a Home photo; `open(spot)` is called for a tile with an account or a tab, none for a Home that only shows it.
// `active` is the box of the tab pill baked into this art; the shell slides a copy of it when the tab changes (shell/transition.js → slide).
export function homeTaps(photo, open, spots = HOME_SPOTS, size = SIZE, active = spots === HOME_SPOTS ? HOME_PILL : null) {
  const layer = el("div", { position: "absolute", inset: "0", pointerEvents: "none" }, Object.assign(document.createElement("style"), { textContent: CSS }));
  for (const spot of spots) {
    const { id, x, y, w, h, r, scale, account, tab, go } = spot;
    const reach = patchOf(spot);
    const patch = el("div", { position: "absolute", inset: `-${reach}px`, borderRadius: `${r + reach}px`, filter: spot.bgAt ? "none" : "blur(2px)" });
    patch.className = "hs-patch";
    const tap = el("div", { position: "absolute", inset: "0", borderRadius: `${r}px`, backgroundImage: `url("${photo}")`, backgroundRepeat: "no-repeat",
      backgroundSize: `${size.w}px ${size.h}px`, backgroundPosition: `${size.x - x}px ${size.y - y}px`, pointerEvents: "auto", cursor: "pointer" });
    tap.style.setProperty("--p-press-scale", scale);
    tap.dataset.press = "";
    tap.dataset.homeTap = id;
    if ((account || tab || go) && open) tappable(tap, () => open(spot));
    const spotBox = el("div", { position: "absolute", left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` }, patch, tap);
    spotBox.className = "hs";
    backdrop(photo, size, spot).then(color => { if (color) patch.style.background = color; });
    layer.append(spotBox);
  }
  if (active) {
    layer.dataset.tabPill = "";
    layer.tabPill = { photo, size, active, gap: TAB_GAP_X, ink: null };
    pixels(photo, size).then(g => {
      if (!g) return;
      const at = (px, py) => g.getImageData(Math.round(px - size.x), Math.round(py - size.y), 1, 1).data;
      const row = active.y + active.h / 2, pill = at(active.x + 6, row), bar = at(TAB_GAP_X, row);
      // Multiplied over the bar, this ink gives the pill's own grey, and the bar's shading still shows through it.
      const ink = [0, 1, 2].map(i => Math.min(255, Math.round((pill[i] * 255) / bar[i])));
      layer.tabPill.ink = `rgb(${ink.join(" ")})`;
    });
  }
  return layer;
}
