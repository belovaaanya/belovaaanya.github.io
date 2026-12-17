import { h, css, component } from '../lib/core.js';

const CYCLE_MS = 32000;

// The light backdrop of the portfolio copy: silver patches larger than the screen drift slowly under the QR screens.
css('backdrop', `
.p-backdrop { position: absolute; inset: 0; overflow: hidden; background: #f4f5f8; pointer-events: none; }
.p-backdrop > span { position: absolute; border-radius: 50%; background: radial-gradient(closest-side, var(--tint), transparent);
  animation: p-silver ${CYCLE_MS / 2}ms var(--ease-in-out) var(--silver-at) infinite alternate; }
@keyframes p-silver { from { transform: translate(calc(var(--dx) * -1), calc(var(--dy) * -1)); } to { transform: translate(var(--dx), var(--dy)); } }
@media (prefers-reduced-motion: reduce) { .p-backdrop > span { animation: none; } }
`);

const PATCHES = [
  ['#c6ccd6', -20, -210, 760, 820, -70, 50],
  ['#ccd1da', -340, 170, 780, 820, 80, -50],
  ['#d3d7df', -10, 500, 760, 720, -80, -40],
];

// Every QR screen reads the same clock, so the patches do not jump when one screen replaces another.
export const Backdrop = component('Atoms/Backdrop', { variants: [{ Type: 'Silver' }] }, () => h('div', {
  class: 'p-backdrop', 'aria-hidden': 'true', style: { '--silver-at': `${-(Date.now() % CYCLE_MS)}ms` },
}, PATCHES.map(([tint, x, y, w, hgt, dx, dy]) => h('span', {
  style: { '--tint': tint, '--dx': `${dx}px`, '--dy': `${dy}px`, left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${hgt}px` },
}))));
