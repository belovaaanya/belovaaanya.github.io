import { css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';
import { Icon } from './icon.js';

css('button-icon', `
.p-btn-icon { width: 44px; height: 44px; padding: 0; border-radius: var(--plata-radius-full); --p-press-scale: 0.94; }
.p-btn-icon[data-tone=Light] { color: var(--plata-ink); background: var(--plata-white); box-shadow: var(--plata-effect-shadow-icon-button); }
.p-btn-icon[data-tone=Map] { width: 48px; height: 48px; color: var(--plata-ink); background: var(--plata-white); box-shadow: var(--plata-effect-shadow-map-control); }
.p-btn-icon:disabled .p-icon { opacity: 0.35; }
`);

export const ButtonIcon = component('Atoms/Button/Icon', {
  variants: product({ Tone: ['Light', 'Map'], State: ['Default', 'Disabled'] }),
  defaults: { icon: 'Chevron left', label: undefined },
}, ({ tone, state, icon, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-icon', state, onClick }, Icon({ name: icon }));
  el.dataset.tone = tone;
  el.setAttribute('aria-label', label || icon);
  return el;
});
