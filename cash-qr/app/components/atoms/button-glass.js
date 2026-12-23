import { h, css, component } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';

css('button-glass', `
.p-btn-glass { height: 56px; padding: 0 16px; border-radius: var(--plata-radius-full); --p-press-scale: 0.98; background: var(--plata-white); box-shadow: 0 6px 20px rgb(40 48 66 / 0.09); color: var(--plata-ink); }
.p-btn-glass[data-tone=Danger] { color: var(--plata-red-700); }
`);

// The white control of the light QR screens: no glass, no rim.
export const ButtonGlass = component('Atoms/Button/Glass', {
  variants: [{ Tone: 'Default' }, { Tone: 'Danger' }],
  defaults: { label: 'Find a Plata ATM' },
}, ({ label, tone, onClick }) => {
  const el = buttonBase({ className: 'p-btn-glass', block: true, onClick }, h('span', {}, label));
  el.dataset.tone = tone;
  return el;
});
