import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';
import { Icon } from './icon.js';

css('button-primary', `
.p-btn-primary { color: var(--plata-white); background: var(--plata-fill-gradient-button-gloss); box-shadow: var(--plata-effect-shadow-gloss); }
.p-btn-primary[data-size=Large] { height: 56px; border-radius: var(--plata-radius-card); }
.p-btn-primary[data-size=Small] { height: 36px; padding: 0 18px; border-radius: var(--plata-radius-full); }
.p-btn-primary:disabled, .p-btn-primary[aria-disabled=true] { color: var(--plata-gray-400); background: var(--plata-gray-200); box-shadow: none; }
`);

// Large fills its container (362 on a 402 screen in Figma), Small hugs the label. Icon shows only on Large, as in Figma.
export const ButtonPrimary = component('Atoms/Button/Primary', {
  variants: product({ Size: ['Large', 'Small'], State: ['Default', 'Disabled'] }),
  defaults: { label: 'Create QR', icon: 'Face ID', showIcon: true },
}, ({ size, state, label, icon, showIcon, onClick }) => {
  const el = buttonBase({ className: 'p-btn-primary', state, block: size === 'Large', onClick },
    size === 'Large' && showIcon && Icon({ name: icon, size: 20 }), h('span', {}, label));
  el.dataset.size = size;
  return el;
});
