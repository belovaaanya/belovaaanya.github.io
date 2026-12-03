import { h, css, component } from '../lib/core.js';
import { Chip } from '../atoms/chip.js';

css('limit-row', `
.p-limit-row { box-sizing: border-box; width: 100%; }
.p-limit-row[data-state=Default] { color: var(--plata-gray-600); text-align: center; font: var(--plata-text-footnote); }
.p-limit-row[data-state=Error] { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px 24px;
  border-radius: var(--plata-radius-card); background: var(--plata-red-100); }
.p-limit-row__title { color: var(--plata-red-700); font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-limit-row__details { color: var(--plata-red-800); font: var(--plata-text-footnote); }
.p-limit-row__actions { display: flex; gap: 8px; }
`);

// Default — the line under the keypad; Error — the M7 card.
export const LimitRow = component('Molecules/Limit row', {
  variants: [{ State: 'Default' }, { State: 'Error' }],
  defaults: {
    limit: '$8,000 cash limit left today', title: 'More than you can withdraw today', details: 'Daily cash limit: $8,000 left',
    showChangeLimit: true, withdrawLabel: 'Withdraw $8,000',
  },
}, ({ state, limit, title, details, showChangeLimit, withdrawLabel, onWithdraw, onChangeLimit }) => {
  const el = state === 'Default'
    ? h('div', { class: 'p-limit-row' }, limit)
    : h('div', { class: 'p-limit-row', role: 'alert' },
      h('span', { class: 'p-limit-row__title' }, title),
      h('span', { class: 'p-limit-row__details' }, details),
      h('span', { class: 'p-limit-row__actions' },
        withdrawLabel && Chip({ type: 'Context', label: withdrawLabel, onClick: onWithdraw }),
        showChangeLimit && Chip({ type: 'Context', label: 'Change limit', onClick: onChangeLimit })));
  el.dataset.state = state;
  return el;
});
