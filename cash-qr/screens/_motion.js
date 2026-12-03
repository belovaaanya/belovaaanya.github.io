// Per-screen micro-motion of M1, M6, M14, M78, M10 and M53 (ADR-0046): keyframes on motion tokens, injected once; transform and opacity only. No library imports here.
const CSS = `
@keyframes sm-fade { from { opacity: 0; } }
@keyframes sm-rise { from { opacity: 0; translate: 0 var(--motion-shift); } }
@keyframes sm-fade-out { to { opacity: 0; } }

/* M1: the coins rise out of the Cash widget once. */
@keyframes sm-coins-out { from { opacity: 0; translate: 0 calc(var(--motion-shift) * 2); } }
.sm-m1-coins { animation: sm-coins-out var(--motion-base) var(--ease-out) backwards paused; }

/* M6: the amount chips swap their fill over instant, a layer of the old fill fades out under the label. */
.sm-m6-chip-on, .sm-m6-chip-off { position: relative; isolation: isolate; }
.sm-m6-chip-on::before, .sm-m6-chip-off::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none;
  animation: sm-fade-out var(--motion-instant) var(--ease-out) forwards; }
.sm-m6-chip-on::before { background: var(--plata-white); }
.sm-m6-chip-off::before { background: var(--plata-ink); }

/* M14: the receipt lands once the shell has finished moving (Plata/Pop · success). */
@keyframes sm-pop { from { scale: 0.6; } }
.sm-m14-receipt { transform-origin: 50% 25%;
  animation: sm-fade var(--motion-quick) var(--ease-out) backwards paused, sm-pop var(--motion-settle) var(--ease-settle) backwards paused; }

/* M78 (ceremony, K5 off air): bands tear sideways in steps and tear harder, tinted copies split, grain builds, then the picture snaps back and starts again. A tap is the server's answer: the picture squashes to a glowing line, then a dot, on a darkening plate. */
@keyframes sm-tear {
  0% { translate: 0 0; }
  8% { translate: calc(var(--f0) * 2px) 0; }
  16% { translate: calc(var(--f1) * 4px) 0; }
  24% { translate: calc(var(--f2) * 6px) 0; }
  32% { translate: calc(var(--f3) * 8px) 0; }
  40% { translate: calc(var(--f0) * 10px) 0; }
  48% { translate: calc(var(--f1) * 12px) 0; }
  56% { translate: 0 0; }
  62% { translate: calc(var(--f2) * 14px) 0; }
  70% { translate: calc(var(--f3) * 16px) 0; }
  78% { translate: calc(var(--f0) * 18px) 0; }
  86% { translate: calc(var(--f1) * 20px) 0; }
  94% { translate: calc(var(--f2) * 18px) 0; }
}
@keyframes sm-split { 0% { translate: 0 0; opacity: 0; } 90%, 100% { translate: calc(var(--dir) * 8px) 0; opacity: 0.55; } }
@keyframes sm-snow-grow { 0% { opacity: 0; } 90%, 100% { opacity: 0.18; } }
@keyframes sm-snow-jitter { 0% { translate: 0 0; } 17% { translate: -23px 9px; } 33% { translate: 11px -14px; } 50% { translate: -6px -21px; } 67% { translate: 19px 16px; } 83% { translate: -14px 5px; } }
@keyframes sm-collapse { 0% { scale: 1 1; opacity: 1; } 45% { scale: 1 0.02; opacity: 1; } 50%, 100% { scale: 1 0.02; opacity: 0; } }
@keyframes sm-collapse-dark { 0% { opacity: 0; } 45%, 100% { opacity: 1; } }
@keyframes sm-collapse-beam { 0%, 40% { scale: 1 1; opacity: 0; } 45% { scale: 1 1; opacity: 1; } 80% { scale: 0.02 1; opacity: 1; } 100% { scale: 0.02 1; opacity: 0; } }
.sm-m78-pic, .sm-m78-dark { position: absolute; inset: 0; }
.sm-m78-dark { background: var(--plata-ink); opacity: 0; }
.sm-m78-beam { position: absolute; left: 0; top: calc(50% - 3px); width: 100%; height: 6px; border-radius: 3px; background: var(--plata-white); box-shadow: 0 0 14px rgb(255 255 255 / 0.9); opacity: 0; }
.sm-m78-row { position: absolute; left: 0; width: 100%; height: calc(100% / var(--bands)); overflow: hidden; animation: sm-tear calc(var(--motion-emphasis) * 6) steps(1, end) infinite paused; }
.sm-m78-art { position: absolute; left: 0; width: 100%; height: calc(100% * var(--bands)); }
.sm-m78-tint { position: absolute; inset: 0; overflow: hidden; opacity: 0; animation: sm-split calc(var(--motion-emphasis) * 6) linear infinite paused; }
.sm-m78-tint-art { position: absolute; left: -400px; top: 0; width: 100%; height: 100%; }
.sm-m78-tint--orange .sm-m78-tint-art { filter: drop-shadow(400px 0 0 var(--plata-orange-500)); }
.sm-m78-tint--cyan .sm-m78-tint-art { filter: drop-shadow(400px 0 0 #32d3f5); }
.sm-m78-snow { position: absolute; left: -16px; top: -16px; width: calc(100% + 32px); height: calc(100% + 32px); image-rendering: pixelated; pointer-events: none; opacity: 0;
  animation: sm-snow-grow calc(var(--motion-emphasis) * 6) linear infinite paused, sm-snow-jitter var(--motion-instant) steps(1, end) infinite paused; }
.sm-m78-collapsing .sm-m78-pic { animation: sm-collapse calc(var(--motion-emphasis) * 2) var(--ease-in) forwards; }
.sm-m78-collapsing .sm-m78-dark { animation: sm-collapse-dark calc(var(--motion-emphasis) * 2) var(--ease-in) forwards; }
.sm-m78-collapsing .sm-m78-beam { animation: sm-collapse-beam calc(var(--motion-emphasis) * 2) linear forwards; }

/* M10: a black layer over the wallpaper lifts (the shell fades the screen), the Live Activity rises after it (lockIn). */
@keyframes sm-lift { from { opacity: 1; } }
.sm-m10-dark { position: absolute; inset: 0; background: #000; opacity: 0; pointer-events: none;
  animation: sm-lift var(--motion-emphasis) var(--ease-out) paused; }
.sm-m10-card { animation: sm-rise var(--motion-base) var(--ease-out) var(--motion-quick) backwards paused; }

/* M53: the SMS banner drops in from above the status bar once the screen has settled. */
@keyframes sm-drop { from { opacity: 0; translate: 0 -110%; } }
.sm-m53-banner { animation: sm-drop var(--motion-base) var(--ease-out) backwards paused; }

/* Everything above waits for [data-live], set on the screen root once the shell's own move is over. */
[data-live] :is(.sm-m1-coins, .sm-m14-receipt, .sm-m78-row, .sm-m78-tint, .sm-m78-snow, .sm-m10-dark, .sm-m10-card, .sm-m53-banner) { animation-play-state: running; }

/* Reduce Motion (principle 5): fades only, loops stand still. */
@media (prefers-reduced-motion: reduce) {
  .sm-m1-coins, .sm-m78-row, .sm-m78-tint, .sm-m78-snow, .sm-m10-dark { animation: none; }
  .sm-m14-receipt { animation: sm-fade var(--motion-quick) var(--ease-out) backwards paused; }
  .sm-m10-card, .sm-m53-banner { animation: sm-fade var(--motion-quick) var(--ease-out) backwards paused; }
  .sm-m6-chip-on::before, .sm-m6-chip-off::before { animation: none; opacity: 0; }
}
`;

// Releases the paused entrance animations of a screen once every animation on its root and ancestors (the shell's move) has finished.
export const whenSettled = root => new Promise(resolve => requestAnimationFrame(() => resolve(Promise.allSettled(
  document.getAnimations().filter(a => a.effect?.target?.contains(root)).map(a => a.finished)))))
  .then(() => { if (root.isConnected) root.dataset.live = ""; return root.isConnected; });

export function motionCss() {
  if (document.querySelector("style[data-screen-motion]")) return;
  const style = document.createElement("style");
  style.dataset.screenMotion = "";
  style.textContent = CSS;
  document.head.append(style);
}
