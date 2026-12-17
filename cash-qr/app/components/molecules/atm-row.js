import { h, css, component } from '../lib/core.js';
import { CashTile } from '../atoms/cash-tile.js';
import { AtmPin } from '../atoms/atm-pin.js';
import { StatusPill } from '../atoms/status-pill.js';
import { ButtonPrimary } from '../atoms/button-primary.js';

css('atm-row', `
.p-atm-row { display: flex; align-items: center; gap: 16px; box-sizing: border-box; width: 100%; padding: 12px 0; }
.p-atm-row[data-muted=Yes] .p-atm-row__icon { opacity: 0.4; }
.p-atm-row__icon { display: flex; flex: none; }
.p-atm-row__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.p-atm-row__name { color: var(--plata-ink); font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-atm-row__details, .p-atm-row__note { color: var(--plata-gray-600); font: var(--plata-text-footnote); }
/* The pin already carries the status dot. */
.p-atm-row:has(.p-atm-pin) .p-status-pill__dot { display: none; }
.p-atm-row__status { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
`);

const ICONS = { 'Cash tile': () => CashTile({ size: 'M' }), 'ATM pin': pin => AtmPin(pin) };

// Icon: 'Cash tile' (Atoms/Cash tile M, the Figma default) or 'ATM pin' with `pin` — its props, the tile of the map pin (ADR-0033); a long note wraps under the status.
export const AtmRow = component('Molecules/ATM row', {
  variants: [
    { Status: 'Cash available', Muted: 'No' }, { Status: 'Low on cash', Muted: 'No' }, { Status: 'Opens at 8:00', Muted: 'No' }, { Status: 'Out of cash', Muted: 'No' },
    { Status: 'Low on cash', Muted: 'Yes' }, { Status: 'Opens at 8:00', Muted: 'Yes' }, { Status: 'Out of cash', Muted: 'Yes' },
  ],
  defaults: {
    name: 'Plata ATM · Polanco', details: '350 m · Open 24/7 · Small bills', note: 'May not have $1,000',
    showNote: false, showRoute: false, icon: 'Cash tile', pin: {}, routeLabel: 'Route',
  },
}, ({ status, muted, name, details, note, showNote, showRoute, icon, pin, routeLabel, onRoute }) => {
  if (!ICONS[icon]) throw new Error(`Molecules/ATM row: icon ${icon} is none of ${Object.keys(ICONS).join(', ')}`);
  const el = h('div', { class: 'p-atm-row' },
    h('span', { class: 'p-atm-row__icon' }, ICONS[icon](pin)),
    h('span', { class: 'p-atm-row__text' },
      h('span', { class: 'p-atm-row__name' }, name),
      h('span', { class: 'p-atm-row__details' }, details),
      h('span', { class: 'p-atm-row__status' }, StatusPill({ status, size: 'Small' }), showNote && h('span', { class: 'p-atm-row__note' }, note))),
    showRoute && ButtonPrimary({ size: 'Small', label: routeLabel, onClick: onRoute }));
  Object.assign(el.dataset, { status, muted });
  return el;
});
