import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';
import { Icon } from './icon.js';

css('button-atm-glass', `
.p-btn-atm-glass { height: 48px; gap: 10px; padding: 12px 18px; color: var(--plata-white); border-radius: var(--plata-radius-full);
  background: var(--plata-fill-glass-surface); box-shadow: inset 0 0 0 0.5px rgb(255 255 255 / 0.4);
  -webkit-backdrop-filter: var(--plata-effect-glass-blur-backdrop); backdrop-filter: var(--plata-effect-glass-blur-backdrop);
  font: var(--plata-text-atm-status); letter-spacing: var(--plata-text-atm-status-tracking); }
.p-btn-atm-glass[data-size=Small] { gap: 15px; padding: 16px; }
.p-btn-atm-glass:disabled { color: var(--plata-on-dark-tertiary); }
.p-btn-atm-glass__tile { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 4px;
  background: var(--plata-white); color: var(--plata-ink); }
`);

export const ButtonAtmGlass = component('Atoms/Button/ATM glass', {
  variants: product({ State: ['Default', 'Disabled'], Size: ['Large', 'Small'] }),
  defaults: { label: 'No card? Withdraw with QR' },
}, ({ state, size, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-atm-glass', state, onClick },
    h('span', { class: 'p-btn-atm-glass__tile' }, Icon({ name: 'QR', size: 16 })), h('span', {}, label));
  el.dataset.size = size;
  return el;
});
