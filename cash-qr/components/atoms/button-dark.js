import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';

css('button-dark', `
.p-btn-dark { color: var(--plata-white); background: var(--plata-ink); border-radius: var(--plata-radius-card); }
.p-btn-dark[data-size=Large] { height: 56px; }
.p-btn-dark[data-size=Small] { height: 44px; padding: 0 16px; }
.p-btn-dark:disabled { color: var(--plata-gray-400); background: var(--plata-gray-200); }
`);

export const ButtonDark = component('Atoms/Button/Dark', {
  variants: product({ Size: ['Large', 'Small'], State: ['Default', 'Disabled'] }),
  defaults: { label: 'Done' },
}, ({ size, state, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-dark', state, block: size === 'Large', onClick }, h('span', {}, label));
  el.dataset.size = size;
  return el;
});
