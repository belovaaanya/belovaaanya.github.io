import { h, css, component } from '../lib/core.js';
import { buttonBase, glassSurface } from '../lib/button.js';
import { Icon } from './icon.js';

css('button-glass', `
.p-btn-glass { height: 56px; gap: 12px; padding: 0 20px 0 16px; justify-content: flex-start; border-radius: var(--plata-radius-full); --p-press-scale: 0.98; color: var(--plata-white); }
${glassSurface('.p-btn-glass')}
.p-btn-glass__label { flex: 1; text-align: left; }
.p-btn-glass__chevron { color: var(--plata-on-dark-muted); }
`);

// Full-width row button on a dark screen (Find a Plata ATM, M70–M75): the glass of Button/Icon Tone=Glass, as in the Plain Words artifact.
export const ButtonGlass = component('Atoms/Button/Glass', {
  defaults: { label: 'Find a Plata ATM', icon: 'Pin', showIcon: true, showChevron: true },
}, ({ label, icon, showIcon, showChevron, onClick }) => buttonBase({ className: 'p-btn-glass', block: true, onClick },
  showIcon && Icon({ name: icon }),
  h('span', { class: 'p-btn-glass__label' }, label),
  showChevron && h('span', { class: 'p-btn-glass__chevron' }, Icon({ name: 'Chevron right', size: 20 }))));
