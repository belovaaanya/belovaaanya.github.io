import { h, css, component, pressable } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';

const sign = new URL('../assets/cash-qr.svg', import.meta.url).href;

css('qr-card-atm-window', `
.p-atm-window { position: relative; display: flex; align-items: center; gap: var(--plata-space-m); box-sizing: border-box; width: 100%; height: 86px; padding: 0 var(--plata-space-card);
  border-radius: var(--plata-radius-card); background: var(--plata-white); color: var(--plata-ink); }
.p-atm-window[role=button] { cursor: pointer; --p-press-scale: 0.98; }
${pressFeedback('.p-atm-window[role=button]')}
.p-atm-window__text { flex: 1; min-width: 0; display: grid; gap: 3px; white-space: nowrap; }
.p-atm-window__title { font: var(--plata-text-title-widget); letter-spacing: var(--plata-text-title-widget-tracking); }
.p-atm-window__details { font: var(--plata-text-subhead); }
.p-atm-window__sign { flex: none; width: 56px; height: 56px; }
`);

// The card of a live QR on Home, in the Cash hub carousel, on the account and on the lock screen: the same white card as the entry, the QR and a coin are one sign.
export const QrCardAtmWindow = component('Organisms/QR card/ATM window', {
  defaults: { title: undefined, details: 'Cuenta · 23 h left', amount: '$1,000' },
}, ({ title, details, amount, onClick }) => h('div', { class: 'p-atm-window', ...pressable(onClick) },
  h('span', { class: 'p-atm-window__text' }, h('b', { class: 'p-atm-window__title' }, title ?? `${amount} cash QR`), h('span', { class: 'p-atm-window__details' }, details)),
  h('img', { class: 'p-atm-window__sign', src: sign, alt: '' })));
