import { h, css, component, product } from '../lib/core.js';

css('code-field', `
.p-code-field { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.p-code-field__cells { display: flex; gap: var(--gap); }
.p-code-field__cell { display: grid; place-items: center; box-sizing: border-box; width: var(--cell-w); height: var(--cell-h);
  border-radius: var(--plata-radius-tile); background: var(--cell-empty); color: var(--digit); }
.p-code-field__cell--done { background: var(--cell-done); }
.p-code-field__cell--active { width: var(--active-w); background: var(--cell-done); box-shadow: inset 0 0 0 2px var(--active); }
.p-code-field[data-state=Error] .p-code-field__cell { background: var(--cell-done); color: var(--plata-red-300); box-shadow: inset 0 0 0 2px var(--plata-red-500); }
.p-code-field__caret { width: 2px; height: 28px; background: var(--plata-white); animation: p-caret 1s steps(1) infinite; }
@keyframes p-caret { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .p-code-field__caret { animation: none; } }
.p-code-field__message { color: var(--plata-red-300); }
.p-code-field[data-surface=Dark] { --gap: 8px; --cell-w: 42px; --cell-h: 56px; --active-w: 46px; --cell-empty: var(--plata-glass-white-5);
  --cell-done: var(--plata-glass-white-10); --active: var(--plata-white); --digit: var(--plata-white);
  font: var(--plata-text-title-large); letter-spacing: var(--plata-text-title-large-tracking); }
.p-code-field[data-surface=Dark] .p-code-field__message { font: var(--plata-text-footnote); letter-spacing: 0; }
.p-code-field[data-surface=Light] { --gap: 8px; --cell-w: 42px; --cell-h: 56px; --active-w: 46px; --cell-empty: rgb(255 255 255 / 0.5);
  --cell-done: var(--plata-white); --active: var(--plata-ink); --digit: var(--plata-ink);
  font: var(--plata-text-title-large); letter-spacing: var(--plata-text-title-large-tracking); }
.p-code-field[data-surface=Light][data-state=Error] .p-code-field__cell, .p-code-field[data-surface=Light] .p-code-field__message { color: var(--plata-red-700); }
.p-code-field[data-surface=Light] .p-code-field__message { font: var(--plata-text-footnote); letter-spacing: 0; }
.p-code-field[data-surface=ATM] { --gap: 12px; --cell-w: 52px; --cell-h: 64px; --active-w: 52px; --cell-empty: var(--plata-glass-white-8);
  --cell-done: var(--plata-glass-white-12); --active: var(--plata-atm-glow); --digit: var(--plata-atm-text-strong);
  font: var(--plata-text-atm-code); letter-spacing: var(--plata-text-atm-code-tracking); }
.p-code-field[data-surface=ATM] .p-code-field__message { font: var(--plata-text-atm-body); }
`);

// Digits per state, as in Figma; the caret blinks in the active cell.
const DIGITS = { Empty: '', Typing: '305', Filled: '305718', Error: '305781' };
const LENGTH = 6;

export const CodeField = component('Molecules/Code field', {
  variants: product({ State: ['Empty', 'Typing', 'Filled', 'Error'], Surface: ['Dark', 'Light', 'ATM'] }),
  defaults: { message: 'That code doesn’t match · 2 attempts left', code: undefined },
}, ({ state, surface, message, code }) => {
  const digits = (code ?? DIGITS[state]).slice(0, LENGTH);
  const active = state === 'Empty' || state === 'Typing' ? digits.length : -1;
  const cells = Array.from({ length: LENGTH }, (_, i) => h('span', {
    class: ['p-code-field__cell', i < digits.length && 'p-code-field__cell--done', i === active && 'p-code-field__cell--active'],
  }, i === active ? h('span', { class: 'p-code-field__caret' }) : digits[i]));
  const el = h('div', { class: 'p-code-field', role: 'group', 'aria-label': 'Code' },
    h('div', { class: 'p-code-field__cells' }, cells),
    state === 'Error' && h('span', { class: 'p-code-field__message', role: 'alert' }, message));
  Object.assign(el.dataset, { state, surface });
  return el;
});
