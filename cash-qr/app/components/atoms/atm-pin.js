import { h, css, component, product } from '../lib/core.js';
import { Icon } from './icon.js';

css('atm-pin', `
.p-atm-pin { position: relative; display: inline-block; flex: none; width: 44px; height: 44px; }
.p-atm-pin[data-selected=Yes] { width: 56px; height: 56px; }
.p-atm-pin > * { position: absolute; box-sizing: border-box; }
.p-atm-pin__bg { top: 4px; left: 4px; width: 36px; height: 36px; border-radius: 12px; background: var(--plata-white); box-shadow: var(--plata-effect-shadow-pin); }
.p-atm-pin__shape { position: absolute; top: 3px; left: 3px; width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center;
  box-sizing: border-box; background: var(--plata-orange-400); color: var(--plata-white); }
.p-atm-pin[data-selected=Yes] .p-atm-pin__bg { top: 5px; left: 5px; width: 46px; height: 46px; border-radius: 15px; box-shadow: 0 5px 13px rgb(0 0 0 / 0.2); }
.p-atm-pin[data-selected=Yes] .p-atm-pin__shape { top: 4px; left: 4px; width: 38px; height: 38px; border-radius: 12px; }
.p-atm-pin[data-owner=Plata][data-cash=None] .p-atm-pin__shape { background: var(--plata-gray-400); }
.p-atm-pin[data-owner=Partner] .p-atm-pin__shape { border: 1px solid var(--plata-gray-300); background: var(--plata-white); color: var(--plata-ink); }
.p-atm-pin[data-owner=Partner][data-cash=None] .p-atm-pin__shape { background: var(--plata-gray-200); color: var(--plata-gray-400); }
.p-atm-pin__dot { top: 2px; left: 30px; width: 12px; height: 12px; border-radius: 50%; background: var(--dot); box-shadow: 0 0 0 2px var(--plata-white); }
.p-atm-pin[data-selected=Yes] .p-atm-pin__dot { left: 38px; width: 16px; height: 16px; }
.p-atm-pin[data-cash=Available] { --dot: var(--plata-green-700); }
.p-atm-pin[data-cash=Low] { --dot: var(--plata-amber-700); }
.p-atm-pin[data-cash=None] { --dot: var(--plata-red-700); }
.p-atm-pin[data-owner=Mini] { --dot: var(--plata-gray-500); }
.p-atm-pin[data-owner=Mini] .p-atm-pin__dot { top: 16px; left: 16px; box-shadow: 0 0 0 2px var(--plata-white), var(--plata-effect-shadow-pin); }
`);

const LABEL = { Available: 'cash available', Low: 'low on cash', None: 'no cash' };

export const AtmPin = component('Atoms/ATM pin', {
  variants: [
    ...product({ Owner: ['Plata', 'Partner'], Cash: ['Available', 'Low', 'None'], Selected: ['No', 'Yes'] }),
    { Owner: 'Mini', Cash: 'None', Selected: 'No' },
  ],
}, ({ owner, cash, selected }) => {
  const el = owner === 'Mini'
    ? h('span', { class: 'p-atm-pin' }, h('span', { class: 'p-atm-pin__dot' }))
    : h('span', { class: 'p-atm-pin' },
      h('span', { class: 'p-atm-pin__bg' }, h('span', { class: 'p-atm-pin__shape' }, Icon({ name: 'ATM', size: selected === 'Yes' ? 22 : 18 }))),
      h('span', { class: 'p-atm-pin__dot' }));
  Object.assign(el.dataset, { owner, cash, selected });
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', owner === 'Mini' ? 'ATM · amount unlikely' : `${owner} ATM · ${LABEL[cash]}`);
  return el;
});
