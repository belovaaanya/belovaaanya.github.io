import { h, css, component, product } from '../lib/core.js';
import { buttonBase } from '../lib/button.js';

css('button-on-dark', `
.p-btn-on-dark { height: 52px; color: var(--plata-white); border-radius: var(--plata-radius-card); }
.p-btn-on-dark[data-surface=Solid] { background: var(--plata-glass-white-12); }
.p-btn-on-dark[data-surface=Glass] { background: var(--plata-fill-glass-surface);
  box-shadow: inset 0 0 0 0.5px rgb(255 255 255 / 0.4);
  -webkit-backdrop-filter: var(--plata-effect-glass-blur-backdrop); backdrop-filter: var(--plata-effect-glass-blur-backdrop); }
.p-btn-on-dark[data-tone=Danger] { color: var(--plata-red-300); }
.p-btn-on-dark:disabled { color: var(--plata-on-dark-tertiary); }
`);

// Glass edge: the Figma stroke is the Glass/Edge gradient at 0.25 px; CSS approximates it with a thin inset line.
export const ButtonOnDark = component('Atoms/Button/On dark', {
  variants: product({ Tone: ['Default', 'Danger'], State: ['Default', 'Disabled'], Surface: ['Solid', 'Glass'] }),
  defaults: { label: 'Route · 5 min' },
}, ({ tone, state, surface, label, onClick }) => {
  const el = buttonBase({ className: 'p-btn-on-dark', state, onClick }, h('span', {}, label));
  Object.assign(el.dataset, { tone, surface });
  return el;
});
