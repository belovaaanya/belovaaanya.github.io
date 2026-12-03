import { h, css, component } from '../lib/core.js';

css('badge', `
.p-badge { display: inline-flex; align-items: center; box-sizing: border-box; white-space: nowrap; border-radius: var(--plata-radius-full);
  font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); }
.p-badge[data-tone=Brand] { height: 20px; padding: 2px 7px; color: var(--plata-white);
  background: var(--plata-fill-gradient-button-gloss); box-shadow: var(--plata-effect-shadow-gloss); }
.p-badge[data-tone=Soft] { color: var(--plata-orange-700); background: var(--plata-orange-100); }
.p-badge[data-tone=Soft][data-size=Small] { height: 22px; padding: 3px 8px; }
.p-badge[data-tone=Soft][data-size=Large] { height: 28px; padding: 6px 12px; }
`);

const TEXT = { 'Brand Small': 'New', 'Soft Small': 'Fee applies', 'Soft Large': '0:52 to confirm' };

// In Figma the variant sets the text; `text` exists in code only, for a live countdown in Soft Large.
export const Badge = component('Atoms/Badge', {
  variants: [{ Tone: 'Brand', Size: 'Small' }, { Tone: 'Soft', Size: 'Small' }, { Tone: 'Soft', Size: 'Large' }],
}, ({ tone, size, text }) => {
  const el = h('span', { class: 'p-badge' }, text ?? TEXT[`${tone} ${size}`]);
  Object.assign(el.dataset, { tone, size });
  return el;
});
