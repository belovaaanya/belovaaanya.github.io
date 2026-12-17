// M75, the light iOS 26 share sheet: sizes come from Apple's own shot in the Human Interface Guidelines (Activity views), scaled to the 402 pt screen.
import { airdrop, messages, whatsapp, telegram, mail, copy, saveImage, print, more } from "./_share-sheet-icons.js";

const STYLE = `
.ss-scrim { position: absolute; inset: 0; z-index: 20; pointer-events: none; }
.ss-scrim[data-open] { pointer-events: auto; }
.ss { position: absolute; left: 9px; top: 60px; width: 384px; height: 543px; overflow: hidden; outline: none; border-radius: 36px; color: #000; background: rgb(246 246 247 / .84);
  -webkit-backdrop-filter: blur(40px) saturate(1.8); backdrop-filter: blur(40px) saturate(1.8); font: 400 13px/18px var(--plata-font-sf);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .9), inset 0 4px 10px rgb(255 255 255 / .8), 0 0 0 .5px rgb(0 0 0 / .3), 0 12px 50px rgb(0 0 0 / .18);
  transform-origin: 351px 30px; transform: scale(.12); opacity: 0; transition: transform 380ms var(--ease-swift), opacity 180ms var(--ease-out); }
.ss-scrim[data-open] .ss { transform: none; opacity: 1; }
.ss__head { position: absolute; left: 26px; top: 25px; display: flex; align-items: center; gap: 16px; }
.ss__thumb { box-sizing: border-box; width: 64px; height: 64px; padding: 5px; border-radius: 14px; background: #fff; box-shadow: 0 0 0 .5px rgb(0 0 0 / .08); }
.ss__thumb img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.24); }
.ss__head b { display: block; font: 590 15px/20px var(--plata-font-sf); }
.ss__head span { color: rgb(60 60 67 / .75); }
.ss hr { position: absolute; left: 25px; right: 25px; height: 1px; margin: 0; border: 0; background: rgb(0 0 0 / .08); }
.ss__row { position: absolute; left: 0; width: 100%; box-sizing: border-box; padding: 0 16px; display: flex; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }
.ss__row::-webkit-scrollbar { display: none; }
.ss__item { flex: none; display: flex; flex-direction: column; align-items: center; width: 88.3px; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: center; cursor: pointer; }
.ss__item:active { opacity: .5; }
.ss__item:focus-visible { outline: 2px solid var(--plata-orange-500); outline-offset: -2px; border-radius: 16px; }
.ss__item :is(svg, img) { display: block; width: 100%; height: 100%; }
.ss__app { width: 68px; height: 68px; margin-bottom: 8px; }
.ss__who { position: relative; width: 70px; height: 70px; margin-bottom: 6px; border-radius: 50%; background: linear-gradient(#a6bfe0, #7680bb); color: #fff; font: 600 30px/70px var(--plata-font-sf); }
.ss__item .ss__who img { position: absolute; right: 0; bottom: 0; width: 23px; height: 23px; }
.ss__action { width: 70px; height: 70px; margin-bottom: 6px; border-radius: 50%; background: rgb(0 0 0 / .07); }
@media (prefers-reduced-motion: reduce) { .ss { transform: none; transition: opacity var(--motion-quick) var(--ease-out); } }
`;

// The people are the recipients of the Payments screen.
const PEOPLE = [["M", "Mamá"], ["E", "Esposa cariña"], ["A", "Ana"], ["SP", "Santiago Pérez"]];
const APPS = [["AirDrop", airdrop], ["Messages", messages], ["WhatsApp", whatsapp], ["Telegram", telegram], ["Mail", mail]];
const ACTIONS = [["Copy", copy], ["Save Image", saveImage], ["Print", print], ["More", more]];

const item = (icon, label) => `<button type="button" class="ss__item">${icon}<span>${label}</span></button>`;
const row = (top, label, items) => `<div class="ss__row" role="group" aria-label="${label}" style="top:${top}px">${items.join("")}</div>`;

function ensureStyle() {
  if (document.querySelector("style[data-share-sheet-style]")) return;
  const style = document.createElement("style");
  style.dataset.shareSheetStyle = "";
  style.textContent = STYLE;
  document.head.append(style);
}

// As in iOS there is no close button: a tap outside, any choice or Escape closes the sheet and gives focus back to `opener`.
export function shareSheet(root, opener, title) {
  ensureStyle();
  const scrim = document.createElement("div");
  scrim.className = "ss-scrim";
  scrim.dataset.shareSheet = "";
  const qr = new URL("../components/assets/qr-plate-active.svg", import.meta.url).href;
  scrim.innerHTML = `<div class="ss" role="dialog" aria-modal="true" aria-label="Share QR" tabindex="-1">
    <div class="ss__head"><span class="ss__thumb"><img src="${qr}" alt=""></span><div><b></b><span>PNG Image</span></div></div>
    <hr style="top:122px">${row(138, "People", PEOPLE.map(([initials, name]) => item(`<span class="ss__who" aria-hidden="true">${initials}${messages}</span>`, name)))}
    <hr style="top:262px">${row(283, "Apps", APPS.map(([name, icon]) => item(`<span class="ss__app">${icon}</span>`, name)))}
    <hr style="top:393px">${row(411, "Actions", ACTIONS.map(([name, icon]) => item(`<span class="ss__action">${icon}</span>`, name)))}</div>`;
  scrim.querySelector("b").textContent = title;
  scrim.inert = true;
  root.append(scrim);
  const close = () => {
    scrim.removeAttribute("data-open");
    scrim.inert = true;
    opener.focus({ preventScroll: true });
  };
  scrim.addEventListener("click", e => { if (e.target === scrim || e.target.closest(".ss__item")) close(); });
  scrim.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  return () => {
    scrim.inert = false;
    scrim.setAttribute("data-open", "");
    scrim.firstElementChild.focus({ preventScroll: true });
  };
}
