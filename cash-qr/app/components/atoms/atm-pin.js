import { h, css, component, product } from '../lib/core.js';
import { Icon } from './icon.js';

css('atm-pin', `
.p-atm-pin { position: relative; display: inline-block; flex: none; width: 44px; height: 44px; }
.p-atm-pin[data-selected=Yes] { width: 56px; height: 56px; }
.p-atm-pin > * { position: absolute; box-sizing: border-box; }
.p-atm-pin__bg { top: 4px; left: 4px; width: 36px; height: 36px; border-radius: 12px; box-shadow: 0 4px 10px rgb(40 48 66 / 0.16); }
.p-atm-pin__shape { position: absolute; inset: 0; border-radius: inherit; display: grid; place-items: center;
  box-sizing: border-box; background: radial-gradient(110% 110% at 20% 100%, #ff5a1f, #ff8a45 70%); color: var(--plata-white); }
.p-atm-pin[data-selected=Yes] .p-atm-pin__bg { top: 5px; left: 5px; width: 46px; height: 46px; border-radius: 15px; box-shadow: 0 5px 13px rgb(0 0 0 / 0.2); }
.p-atm-pin[data-owner=Plata][data-cash=None] .p-atm-pin__shape { background: linear-gradient(#b9c0ca, #a3abb7); }
.p-atm-pin[data-owner=Partner] .p-atm-pin__shape { background: linear-gradient(#fff, #f1f3f7); color: var(--plata-ink); }
.p-atm-pin[data-owner=Partner][data-cash=None] .p-atm-pin__shape { background: linear-gradient(#eef0f4, #e2e5ea); color: var(--plata-gray-400); }
.p-atm-pin__dot { top: 0; left: 31px; width: 13px; height: 13px; border-radius: 50%; background: var(--dot); box-shadow: 0 2px 5px var(--glow, transparent); }
.p-atm-pin[data-selected=Yes] .p-atm-pin__dot { left: 40px; width: 16px; height: 16px; }
.p-atm-pin[data-cash=Available] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #1abe50, #1af175 74%); --glow: rgb(26 200 90 / 0.45); }
.p-atm-pin[data-cash=Low] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #ffb300, #ffd84d 74%); --glow: rgb(240 170 0 / 0.45); }
.p-atm-pin[data-cash=None] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #e5383b, #ff7a73 74%); --glow: rgb(229 56 59 / 0.35); }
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
