import { h, css, component } from '../lib/core.js';
import { haptic } from '../lib/haptic.js';
import { motionEase, motionMs, reducedMotion } from '../lib/motion.js';

const art = state => new URL(`../assets/qr-plate-${state.toLowerCase()}.svg`, import.meta.url).href;

css('qr-plate', `
.p-qr-plate { position: relative; display: block; box-sizing: border-box; width: 100%; aspect-ratio: 1; overflow: hidden;
  border-radius: var(--plata-radius-card); background: var(--plata-fill-glass-qr-plate); box-shadow: var(--plata-effect-glass-qr-plate);
  -webkit-backdrop-filter: var(--plata-effect-glass-qr-plate-backdrop); backdrop-filter: var(--plata-effect-glass-qr-plate-backdrop); }
.p-qr-plate::after { content: ''; position: absolute; inset: 0; z-index: 1; padding: 1.5px; border-radius: inherit; pointer-events: none;
  background: var(--plata-fill-glass-qr-plate-edge);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.p-qr-plate__art { position: absolute; inset: 0; width: 100%; height: 100%; }
.p-qr-plate__code { position: absolute; top: 33.7%; left: 0; right: 0; margin: 0; text-align: center; white-space: nowrap;
  color: var(--plata-ink); font: var(--plata-text-amount-code); letter-spacing: var(--plata-text-amount-code-tracking); }
.p-qr-plate__bar { position: absolute; top: 57.73%; left: 16.85%; right: 16.85%; height: 6px; border-radius: 3px; background: var(--plata-gray-200); }
.p-qr-plate__bar > span { display: block; width: 70%; height: 100%; border-radius: inherit; background: var(--plata-fill-gradient-button); box-shadow: var(--plata-effect-glow-hour-now); }
.p-qr-plate__dot { position: absolute; top: 57.46%; left: 62.15%; width: 8px; height: 8px; border-radius: 50%; background: var(--plata-white); box-shadow: var(--plata-effect-glow-timer-dot); }
.p-qr-plate__countdown { position: absolute; top: 63.81%; left: 16.85%; right: 16.85%; margin: 0; text-align: center; white-space: nowrap; color: var(--plata-gray-500); font: var(--plata-text-footnote); }
`);

// Plain Words press and Max glow: tilt 7° in perspective 900 px, sink to .975, press 140 ms, return 550 ms, glow — motion.md, scenes 1–2, and ADR-0041.
css('qr-plate-motion', `
.p-qr-plate[data-pressable] { cursor: pointer; touch-action: none; -webkit-user-select: none; user-select: none;
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(var(--sc, 1));
  transition: box-shadow var(--motion-base) var(--ease-out), transform 550ms var(--ease-plate-return); }
.p-qr-plate[data-pressable] .p-qr-plate__art { pointer-events: none; -webkit-user-drag: none; }
.p-qr-plate[data-pressable][data-pressing] { transition: box-shadow var(--motion-base) var(--ease-out), transform 140ms var(--ease-press); }
.p-qr-plate[data-pressable]:focus-visible { outline: 2px solid var(--plata-orange-500); outline-offset: 4px; }
.p-qr-plate[data-lit] { box-shadow: var(--plata-effect-glass-qr-plate), 0 0 90px rgb(255 255 255 / .16); }
@media (prefers-reduced-motion: reduce) {
  .p-qr-plate[data-pressable], .p-qr-plate[data-pressable][data-pressing] { transition: box-shadow var(--motion-base) var(--ease-out); }
}
`);

const TILT_DEG = 7;
const SINK = '.975';
const clamp = n => Math.max(-1, Math.min(1, n));

// Reduce Motion: the tilted plate replaces the flat one with a fade over quick, dimming to 60 % like a pressed button (ADR-0046).
function fadeSwap(plate) {
  if (reducedMotion()) plate.animate({ opacity: [.6, 1] }, { duration: motionMs('--motion-quick'), easing: motionEase('--ease-out') });
}

// The plate tilts toward the finger and follows it; a release on the plate is a tap, a release outside is not.
function makePressable(plate, onTap) {
  let held = null;
  const tilt = e => {
    const r = plate.getBoundingClientRect();
    const nx = clamp((e.clientX - r.left) / r.width * 2 - 1), ny = clamp((e.clientY - r.top) / r.height * 2 - 1);
    plate.style.setProperty('--ry', `${(nx * TILT_DEG).toFixed(2)}deg`);
    plate.style.setProperty('--rx', `${(-ny * TILT_DEG).toFixed(2)}deg`);
    plate.style.setProperty('--sc', SINK);
  };
  const untilt = () => {
    for (const v of ['--rx', '--ry', '--sc']) plate.style.removeProperty(v);
    delete plate.dataset.pressing;
    fadeSwap(plate);
  };
  const tap = () => { haptic('light'); onTap(); };
  plate.dataset.pressable = '';
  plate.setAttribute('role', 'button');
  plate.setAttribute('aria-label', `${plate.getAttribute('aria-label')} · Max brightness`);
  plate.setAttribute('aria-pressed', String(plate.hasAttribute('data-lit')));
  plate.tabIndex = 0;
  plate.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    held = e.pointerId;
    plate.setPointerCapture(e.pointerId);
    plate.dataset.pressing = '';
    fadeSwap(plate);
    tilt(e);
  });
  plate.addEventListener('pointermove', e => { if (held === e.pointerId) tilt(e); });
  plate.addEventListener('pointerup', e => {
    if (held !== e.pointerId) return;
    held = null;
    untilt();
    const r = plate.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) tap();
  });
  plate.addEventListener('pointercancel', () => { held = null; untilt(); });
  // Like a native button: Enter acts on keydown, Space on the keyup of a Space pressed here, a held key does not repeat.
  let spaceDown = false;
  plate.addEventListener('keydown', e => {
    if (e.key === ' ') { e.preventDefault(); spaceDown = true; }
    if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); tap(); }
  });
  plate.addEventListener('keyup', e => { if (e.key === ' ' && spaceDown) { spaceDown = false; tap(); } });
  plate.addEventListener('blur', () => { spaceDown = false; });
}

// Fills its container as a square; the QR art scales with it, the Code type does not, as in Figma.
export const QrPlate = component('Atoms/QR plate', {
  variants: ['Active', 'Dimmed', 'Expired', 'Cancelling', 'Code', 'Loading'].map(State => ({ State })),
  defaults: { code: '482 913', countdown: 'New code in 0:42', lit: false },
}, ({ state, code, countdown, onTap, lit }) => {
  const plate = h('div', { class: 'p-qr-plate', 'data-state': state, 'data-lit': lit, role: 'img', 'aria-label': state === 'Code' ? `Code ${code}` : `Withdrawal QR · ${state}` },
    state === 'Code'
      ? [h('p', { class: 'p-qr-plate__code' }, code), h('span', { class: 'p-qr-plate__bar' }, h('span')), h('span', { class: 'p-qr-plate__dot' }), h('p', { class: 'p-qr-plate__countdown' }, countdown)]
      : h('img', { class: 'p-qr-plate__art', src: art(state), alt: '' }));
  if (onTap) makePressable(plate, onTap);
  return plate;
});
