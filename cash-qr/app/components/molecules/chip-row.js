import { h, css, component } from '../lib/core.js';
import { Chip } from '../atoms/chip.js';

css('chip-row', `.p-chip-row { display: flex; align-items: center; gap: 8px; }`);

// Figma sets: amounts on M6 with $1,000 selected, filters on M2.
const CHIPS = { Amounts: ['$500', '$1,000', '$2,000', '$5,000'], Filters: ['Open now', '24/7', 'Small bills'] };

export const ChipRow = component('Molecules/Chip row', {
  variants: [{ Type: 'Amounts' }, { Type: 'Filters' }],
  defaults: { chips: undefined, selected: undefined, onSelect: undefined },
}, ({ type, chips, selected, onSelect }) => {
  const labels = chips ?? CHIPS[type];
  const picked = selected ?? (type === 'Amounts' ? '$1,000' : undefined);
  const el = h('div', { class: 'p-chip-row' }, labels.map(label => Chip({
    type: type === 'Amounts' ? 'Amount' : 'Filter',
    state: type === 'Amounts' && label === picked ? 'Selected' : 'Default',
    label, onClick: onSelect && (() => onSelect(label)),
  })));
  el.dataset.type = type;
  return el;
});
