import { h, css, component, product } from '../lib/core.js';

css('status-pill', `
.p-status-pill { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; white-space: nowrap;
  border-radius: var(--plata-radius-full); font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); }
.p-status-pill[data-size=Small] { height: 22px; padding: 3px 8px; }
.p-status-pill[data-size=Large] { height: 30px; padding: 7px 12px; }
.p-status-pill__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dot); }
.p-status-pill[data-status="Cash available"] { --dot: var(--plata-green-500); color: var(--plata-green-800); background: var(--plata-green-100); }
.p-status-pill[data-status="Low on cash"] { --dot: var(--plata-amber-500); color: var(--plata-amber-700); background: var(--plata-amber-100); }
.p-status-pill[data-status="Out of cash"] { --dot: var(--plata-red-500); color: var(--plata-red-700); background: var(--plata-red-100); }
.p-status-pill[data-status="Opens at 8:00"] { --dot: var(--plata-gray-400); color: var(--plata-gray-650); background: var(--plata-gray-100); }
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
