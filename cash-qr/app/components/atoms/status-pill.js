import { h, css, component, product } from '../lib/core.js';

css('status-pill', `
.p-status-pill { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; white-space: nowrap;
  border-radius: var(--plata-radius-full); background: radial-gradient(90% 180% at 100% 100%, color-mix(in srgb, var(--tint) 42%, #fff), color-mix(in srgb, var(--tint) 22%, #fff) 80%); font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); }
.p-status-pill[data-size=Small] { height: 22px; padding: 3px 8px; }
.p-status-pill[data-size=Large] { height: 30px; padding: 7px 12px; }
.p-status-pill__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dot); }
.p-status-pill[data-status="Cash available"] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #1abe50, #1af175 74%); --tint: #1af175; color: var(--plata-green-800); }
.p-status-pill[data-status="Low on cash"] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #ffb300, #ffd84d 74%); --tint: #ffc93d; color: #8a4e00; }
.p-status-pill[data-status="Out of cash"] { --dot: radial-gradient(88.6% 88.6% at 50% 25%, #e5383b, #ff7a73 74%); --tint: #ff7a73; color: #a01d1f; }
.p-status-pill[data-status="Opens at 8:00"] { --dot: var(--plata-gray-400); --tint: #a9b1bd; color: var(--plata-gray-650); }
`);

// The status sets the text, as in Figma; Out of cash (ADR-0033 level words) exists only in code.
export const StatusPill = component('Atoms/Status pill', {
  variants: product({ Status: ['Cash available', 'Low on cash', 'Opens at 8:00', 'Out of cash'], Size: ['Small', 'Large'] }),
  defaults: { showDot: true },
}, ({ status, size, showDot }) => {
  const el = h('span', { class: 'p-status-pill' }, showDot && h('span', { class: 'p-status-pill__dot' }), status);
  Object.assign(el.dataset, { status, size });
  return el;
});
