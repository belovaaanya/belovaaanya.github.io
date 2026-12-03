import { h, css, component } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';

css('chip', `
.p-chip { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; margin: 0; border: 0; white-space: nowrap;
  border-radius: var(--plata-radius-full); background: var(--plata-white); color: var(--plata-ink); cursor: pointer;
  font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); --p-press-scale: 0.94; }
${pressFeedback('button.p-chip')}
.p-chip[data-type=Amount] { height: 40px; padding: 10px 13px; font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-chip[data-type=Amount][data-state=Selected] { background: var(--plata-ink); color: var(--plata-white); }
.p-chip[data-type=Filter] { height: 30px; padding: 7px 12px; box-shadow: var(--plata-effect-shadow-chip); }
.p-chip[data-type=Filter][data-state=Selected] { background: var(--plata-ink); color: var(--plata-white); }
.p-chip[data-type=Context] { height: 28px; padding: 6px 12px; }
.p-chip[data-type="Map label"] { height: 24px; padding: 4px 8px; box-shadow: var(--plata-effect-shadow-chip); cursor: default; }
.p-chip[data-type="On dark"] { height: 40px; padding: 12px 16px; background: var(--plata-glass-white-14); color: var(--plata-white); }
`);

// Filter · Selected exists only in code: Figma shows an on filter as Amount Selected (design-system.md), the fill is the same at Filter's 30 px, so the row keeps its height.
export const Chip = component('Atoms/Chip', {
  variants: [
    { Type: 'Amount', State: 'Default' }, { Type: 'Amount', State: 'Selected' }, { Type: 'Filter', State: 'Default' }, { Type: 'Filter', State: 'Selected' },
    { Type: 'Context', State: 'Default' }, { Type: 'Map label', State: 'Default' }, { Type: 'On dark', State: 'Default' },
  ],
  defaults: { label: '$500' },
}, ({ type, state, label, onClick }) => {
  const el = h(type === 'Map label' ? 'span' : 'button', { class: 'p-chip', type: type === 'Map label' ? undefined : 'button', onClick }, label);
  Object.assign(el.dataset, { type, state });
  if (type === 'Amount' || type === 'Filter') el.setAttribute('aria-pressed', state === 'Selected');
  return el;
});
