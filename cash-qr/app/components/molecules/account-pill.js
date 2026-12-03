import { h, css, component } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';
import { Icon } from '../atoms/icon.js';

css('account-pill', `
.p-account-pill { display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; height: 36px; padding: 8px 12px 8px 16px;
  margin: 0; border: 0; border-radius: var(--plata-radius-full); background: var(--plata-white); color: var(--plata-ink); cursor: pointer;
  white-space: nowrap; font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); --p-press-scale: 0.96; }
${pressFeedback('.p-account-pill')}
.p-account-pill .p-icon { color: var(--plata-gray-500); }
`);

// The «From …» pill under the amount.
export const AccountPill = component('Molecules/Account pill', {
  defaults: { label: 'From Cuenta · $15,104.57' },
}, ({ label, onClick }) => h('button', { type: 'button', class: 'p-account-pill', onClick }, label, Icon({ name: 'Chevron right', size: 16 })));
