import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';

css('button-secondary', `
.p-btn-secondary { color: var(--plata-ink); background: var(--plata-gray-150); border-radius: var(--plata-radius-card); }
.p-btn-secondary[data-size=Large] { height: 56px; }
.p-btn-secondary[data-size=Medium] { height: 48px; }
.p-btn-secondary[data-size=Small] { height: 44px; padding: 0 16px; }
.p-btn-secondary:disabled { color: var(--plata-gray-400); }
`);

// Large and Medium fill the container, Small hugs the label.
export const ButtonSecondary = component('Atoms/Button/Secondary', {
  variants: product({ Size: ['Large', 'Medium', 'Small'], State: ['Default', 'Disabled'] }),
  defaults: { label: 'Route' },
}, ({ size, state, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-secondary', state, block: size !== 'Small', onClick }, h('span', {}, label));
  el.dataset.size = size;
  return el;
});
