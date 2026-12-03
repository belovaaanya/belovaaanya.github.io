import { h, css, component } from '../lib/core.js';

css('detail-row', `
.p-detail-row { display: flex; flex-direction: column; width: 100%; }
.p-detail-row__line { display: flex; align-items: center; gap: 16px; padding: 12px 0; }
.p-detail-row__label { flex: none; color: var(--plata-gray-600); font: var(--plata-text-body); letter-spacing: var(--plata-text-body-tracking); }
.p-detail-row__value { flex: 1; min-width: 0; text-align: right; color: var(--plata-ink); font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-detail-row[data-type=Total] .p-detail-row__label, .p-detail-row[data-type=Total] .p-detail-row__value {
  color: var(--plata-ink); font: var(--plata-text-headline-bold); letter-spacing: var(--plata-text-headline-bold-tracking); }
.p-detail-row__divider { height: 1px; background: var(--plata-gray-100); }
`);

// The Fee value is an assumption until the business answers (design-system.md → Molecules).
export const DetailRow = component('Molecules/Detail row', {
  variants: [{ Type: 'Default' }, { Type: 'Total' }],
  defaults: { label: 'Fee', value: '$0.00', showDivider: true },
}, ({ type, label, value, showDivider }) => {
  const el = h('div', { class: 'p-detail-row' },
    h('div', { class: 'p-detail-row__line' }, h('span', { class: 'p-detail-row__label' }, label), h('span', { class: 'p-detail-row__value' }, value)),
    showDivider && h('div', { class: 'p-detail-row__divider' }));
  el.dataset.type = type;
  return el;
});
