import { h, css, component } from '../lib/core.js';
import { Icon } from '../atoms/icon.js';
import { pressFeedback } from '../lib/press.js';

css('search-field', `
.p-search-field { display: flex; align-items: center; gap: 8px; box-sizing: border-box; width: 100%; height: 48px; padding: 12px 16px;
  border-radius: var(--plata-radius-card); background: var(--plata-white); box-shadow: var(--plata-effect-shadow-map-control); color: var(--plata-gray-500); }
.p-search-field__input { flex: 1; min-width: 0; margin: 0; border: 0; padding: 0; outline: none; background: none; color: var(--plata-ink);
  font: var(--plata-text-body); letter-spacing: var(--plata-text-body-tracking); }
.p-search-field__input::placeholder { color: var(--plata-gray-500); }
.p-search-field[data-clearable] .p-search-field__input::-webkit-search-cancel-button { display: none; -webkit-appearance: none; }
.p-search-field__clear { display: grid; place-items: center; width: 24px; height: 24px; margin: -2px -4px -2px 0; padding: 0; border: 0;
  border-radius: var(--plata-radius-full); background: none; color: var(--plata-gray-500); cursor: pointer;
  --p-press-scale: 0.9; }
${pressFeedback('.p-search-field__clear')}
.p-search-field__input:placeholder-shown + .p-search-field__clear { opacity: 0; pointer-events: none; }
`);

// A real input: the placeholder is the Figma Placeholder; width fills. `clearable` (code only) adds a × that empties the field and says so by an input event.
export const SearchField = component('Molecules/Search field', {
  defaults: { placeholder: 'Search address or colonia', value: '', clearable: false },
}, ({ placeholder, value, clearable, onInput }) => {
  const input = h('input', { class: 'p-search-field__input', type: 'search', placeholder, value, onInput, 'aria-label': placeholder });
  const clear = clearable && h('button', { type: 'button', class: 'p-search-field__clear', 'aria-label': 'Clear search', onClick: e => {
    e.preventDefault();
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  } }, Icon({ name: 'Close', size: 16 }));
  const field = h('label', { class: 'p-search-field' }, Icon({ name: 'Search' }), input, clear);
  if (clearable) field.dataset.clearable = '';
  return field;
});
