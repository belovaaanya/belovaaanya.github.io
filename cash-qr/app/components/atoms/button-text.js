import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';

css('button-text', `
.p-btn-text { height: 48px; padding: 0 16px; }
.p-btn-text[data-tone=Danger] { color: var(--plata-red-500); }
.p-btn-text[data-tone=Brand] { color: var(--plata-orange-500); }
.p-btn-text[data-tone=Ink] { color: var(--plata-ink); }
.p-btn-text[data-tone="On dark"] { color: var(--plata-white); }
.p-btn-text:disabled { color: var(--plata-gray-400); }
.p-btn-text[data-tone="On dark"]:disabled { color: var(--plata-on-dark-tertiary); }
`);

export const ButtonText = component('Atoms/Button/Text', {
  variants: product({ Tone: ['Danger', 'Brand', 'Ink', 'On dark'], State: ['Default', 'Disabled'] }),
  defaults: { label: 'It wasn’t me' },
}, ({ tone, state, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-text', state, onClick }, h('span', {}, label));
  el.dataset.tone = tone;
  return el;
});
