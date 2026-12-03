import { h, css, component } from '../lib/core.js';
import { Icon } from '../atoms/icon.js';
import { IconTile } from '../atoms/icon-tile.js';
import { ButtonText } from '../atoms/button-text.js';
import { DetailRow } from '../molecules/detail-row.js';
import { pressFeedback } from '../lib/press.js';

css('receipt', `
.p-receipt { display: flex; flex-direction: column; align-items: center; gap: var(--plata-space-card); box-sizing: border-box; width: 100%; }
.p-receipt__hero { display: flex; flex-direction: column; align-items: center; gap: var(--plata-space-s); text-align: center; }
.p-receipt__hero > .p-icon-tile { margin-bottom: 12px; }
.p-receipt__title { color: var(--plata-ink); font: var(--plata-text-title-large); letter-spacing: var(--plata-text-title-large-tracking); }
.p-receipt__subtitle { color: var(--plata-gray-600); font: var(--plata-text-body); letter-spacing: var(--plata-text-body-tracking); }
.p-receipt__details { box-sizing: border-box; width: 100%; padding: var(--plata-space-s) var(--plata-space-card); border-radius: var(--plata-radius-card); background: var(--plata-white); }
.p-receipt__rating { display: flex; align-items: center; justify-content: space-between; gap: var(--plata-space-s); width: 100%; height: 44px; }
.p-receipt__question { display: flex; flex-direction: column; gap: var(--plata-space-xs); white-space: nowrap; }
.p-receipt__question > b { color: var(--plata-ink); font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-receipt__question > span { color: var(--plata-gray-500); font: var(--plata-text-footnote); }
.p-receipt__stars { display: flex; gap: var(--plata-space-s); }
.p-receipt__stars > button { margin: 0; padding: 0; border: 0; background: none; cursor: pointer; color: var(--plata-gray-300); --p-press-scale: 0.9; }
${pressFeedback('.p-receipt__stars > button')}
.p-receipt__stars > button[aria-pressed=true] { color: var(--plata-orange-500); }
@keyframes p-receipt-pop { from { scale: 0.6; } }
@keyframes p-receipt-fade { from { opacity: 0; } }
.p-receipt__stars > .p-receipt__star--pop { animation: p-receipt-pop var(--motion-settle) var(--ease-settle) calc(var(--motion-stagger) * var(--i)) backwards; }
.p-receipt__question > .p-receipt__thanks { animation: p-receipt-fade var(--motion-quick) var(--ease-out); }
@media (prefers-reduced-motion: reduce) { .p-receipt__stars > .p-receipt__star--pop, .p-receipt__question > .p-receipt__thanks { animation: none; } }
`);

const ROWS = [['From', 'Cuenta'], ['ATM', 'Plata ATM · Polanco'], ['Time', 'Oct 22, 10:42'], ['Bills', '5 × $200'], ['Fee', '$0.00']];

// Success receipt (M14): Fee and Total always; the rating has no preselected stars (corner case C-58).
// The check is Atoms/Icon tile, Green check by default as on M14 and M25.
export const Receipt = component('Organisms/Receipt', {
  defaults: { title: '$1,000 withdrawn', subtitle: 'Your receipt is ready.', showSubtitle: true, showRating: true, rows: ROWS, total: '$1,000.00', rating: 0, tile: 'Green check' },
}, ({ title, subtitle, showSubtitle, showRating, rows, total, rating, tile, onProblem, onRate }) => h('div', { class: 'p-receipt' },
  h('div', { class: 'p-receipt__hero' },
    IconTile({ icon: tile }),
    h('span', { class: 'p-receipt__title' }, title),
    showSubtitle && h('span', { class: 'p-receipt__subtitle' }, subtitle)),
  h('div', { class: 'p-receipt__details' },
    rows.map(([label, value]) => DetailRow({ label, value })),
    DetailRow({ type: 'Total', label: 'Total', value: total, showDivider: false })),
  ButtonText({ tone: 'Ink', label: 'Problem with this withdrawal?', onClick: onProblem, wouldDo: 'Opens Plata support chat' }),
  showRating && Rating(rating, onRate)));

// The stars light up to the tapped one and pop in turn; the tag under the question thanks in place of Optional.
function Rating(rating, onRate) {
  const tag = h('span', {}, rating ? 'Thanks!' : 'Optional');
  const stars = [1, 2, 3, 4, 5].map(n => h('button', {
    type: 'button', 'aria-label': `${n} of 5`, 'aria-pressed': String(n <= rating), style: { '--i': n - 1 }, onClick: () => rate(n),
  }, Icon({ name: 'Star', size: 32 })));
  function rate(n) {
    stars.forEach((star, i) => {
      star.setAttribute('aria-pressed', String(i < n));
      star.classList.remove('p-receipt__star--pop');
      if (i < n) { void star.offsetWidth; star.classList.add('p-receipt__star--pop'); }
    });
    if (!tag.classList.contains('p-receipt__thanks')) { tag.textContent = 'Thanks!'; tag.classList.add('p-receipt__thanks'); }
    onRate?.(n);
  }
  return h('div', { class: 'p-receipt__rating' },
    h('span', { class: 'p-receipt__question' }, h('b', {}, 'How was it?'), tag),
    h('span', { class: 'p-receipt__stars' }, stars));
}
