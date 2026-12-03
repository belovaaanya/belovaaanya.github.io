import { h, css, component } from '../lib/core.js';
import { Icon } from './icon.js';

css('cash-tile', `
.p-cash-tile { display: inline-grid; place-items: center; flex: none; color: var(--plata-white); background: var(--plata-fill-gradient-button); }
`);

// Size → [side, radius, icon]; only M has a radius token (radius/tile).
const SIZE = { S: [44, 12, 22], M: [48, 14, 24], L: [56, 18, 30] };

export const CashTile = component('Atoms/Cash tile', {
  variants: [{ Size: 'S' }, { Size: 'M' }, { Size: 'L' }],
}, ({ size }) => {
  const [side, radius, icon] = SIZE[size];
  return h('span', { class: 'p-cash-tile', style: { width: `${side}px`, height: `${side}px`, borderRadius: `${radius}px` } }, Icon({ name: 'Cash', size: icon }));
});
