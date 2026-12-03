import { h, css, component, slug } from '../lib/core.js';
import IMAGES from '../assets/account-icons.js';

css('account-icon', `
.p-account-icon { display: inline-block; flex: none; width: 40px; height: 40px; background: var(--image) center / 100% 100%; }
`);

// The 2× Figma export already carries Plata's squircle and its 10 % edge stroke.
export const AccountIcon = component('Atoms/Account icon', {
  variants: [{ Account: 'Cuenta' }, { Account: 'Crédito' }, { Account: 'Ahorro Flexible' }, { Account: 'Walmart loan' }, { Account: 'Préstamo' }],
}, ({ account }) => h('span', {
  class: 'p-account-icon', role: 'img', 'aria-label': account,
  style: { '--image': `url("${IMAGES[slug(account)]}")` },
}));
