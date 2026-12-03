import { h, css, component } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';
import { AccountIcon } from '../atoms/account-icon.js';
import { Badge } from '../atoms/badge.js';
import { Icon } from '../atoms/icon.js';

css('account-row', `
.p-account-row { display: flex; align-items: center; gap: 16px; box-sizing: border-box; width: 100%; height: 56px; padding: 0 20px;
  margin: 0; border: 0; background: none; text-align: left; cursor: pointer; --p-press-scale: 0.98; }
${pressFeedback('.p-account-row')}
.p-account-row[data-state=Disabled] { opacity: 0.45; cursor: default; }
.p-account-row__text { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.p-account-row__name { color: var(--plata-ink); font: var(--plata-text-home-cell-title); letter-spacing: var(--plata-text-home-cell-title-tracking); }
.p-account-row__description { color: var(--plata-gray-600); font: var(--plata-text-footnote); }
.p-account-row__chevron { color: var(--plata-gray-400); }
`);

// The avatar of each state in Figma.
const ICON = { Default: 'Cuenta', 'Fee applies': 'Crédito', Disabled: 'Walmart loan' };

export const AccountRow = component('Molecules/Account row', {
  variants: [{ State: 'Default' }, { State: 'Fee applies' }, { State: 'Disabled' }],
  defaults: { account: 'Cuenta', description: '$15,104.57 available', icon: undefined },
}, ({ state, account, description, icon, onClick }) => {
  const el = h('button', { type: 'button', class: 'p-account-row', disabled: state === 'Disabled', onClick },
    AccountIcon({ account: icon ?? ICON[state] }),
    h('span', { class: 'p-account-row__text' },
      h('span', { class: 'p-account-row__name' }, account),
      h('span', { class: 'p-account-row__description' }, description)),
    state === 'Fee applies' && Badge({ tone: 'Soft', size: 'Small' }),
    state !== 'Disabled' && h('span', { class: 'p-account-row__chevron' }, Icon({ name: 'Chevron right', size: 16 })));
  el.dataset.state = state;
  return el;
});
