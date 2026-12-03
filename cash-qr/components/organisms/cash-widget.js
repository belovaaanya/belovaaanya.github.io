import { h, css, component, pressable } from '../lib/core.js';
import { Badge } from '../atoms/badge.js';
import { pressFeedback } from '../lib/press.js';

const coins = new URL('../assets/cash-widget-coins.svg', import.meta.url).href;

css('cash-widget', `
.p-cash-widget { position: relative; display: flex; align-items: center; gap: var(--plata-space-m); box-sizing: border-box; width: 100%; padding: var(--plata-space-card);
  border-radius: var(--plata-radius-card); background: var(--plata-white); color: var(--plata-ink); cursor: pointer; --p-press-scale: 0.98; }
${pressFeedback('.p-cash-widget[role=button]')}
.p-cash-widget > :not(.p-cash-widget__coins) { position: relative; }
.p-cash-widget__coins { position: absolute; right: 6px; top: -17px; width: 114px; height: 103px; pointer-events: none; }
.p-cash-widget__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: var(--plata-space-xs); }
.p-cash-widget__head { display: flex; align-items: center; justify-content: space-between; gap: var(--plata-space-s); }
.p-cash-widget__head > b { font: var(--plata-text-title-widget); letter-spacing: var(--plata-text-title-widget-tracking); white-space: nowrap; }
.p-cash-widget__atm { font: var(--plata-text-subhead); white-space: nowrap; }
`);

// Home entry «Cash QR withdrawal» (M1, M40). The active QR is Organisms/QR card/ATM window (ADR-0042); the coins reach 17 above the card, which does not clip them.
export const CashWidget = component('Organisms/Cash widget', {
  variants: [{ State: 'Idle' }],
  defaults: { showNew: true, subtitle: 'Plata ATM · 350 m · Polanco' },
}, ({ showNew, subtitle, onClick }) => h('div', { class: 'p-cash-widget', ...pressable(onClick) },
  h('img', { class: 'p-cash-widget__coins', src: coins, alt: '' }),
  h('span', { class: 'p-cash-widget__text' },
    h('span', { class: 'p-cash-widget__head' }, h('b', {}, 'Cash QR withdrawal'), showNew && Badge({ tone: 'Brand', size: 'Small' })),
    h('span', { class: 'p-cash-widget__atm' }, subtitle))));
