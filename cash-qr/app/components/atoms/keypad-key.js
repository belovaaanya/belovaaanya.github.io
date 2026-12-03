import { h, css, component } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';
import { Icon } from './icon.js';

css('keypad-key', `
.p-key { display: flex; align-items: center; justify-content: center; box-sizing: border-box; width: 100%; height: 56px;
  margin: 0; border: 0; padding: 0; background: transparent; color: var(--plata-ink); border-radius: var(--plata-radius-key);
  cursor: pointer; font: var(--plata-text-keypad); letter-spacing: var(--plata-text-keypad-tracking); -webkit-tap-highlight-color: transparent;
  --p-press-scale: 0.95; }
${pressFeedback('.p-key')}
.p-key[data-state=Pressed], .p-key:active { background: var(--plata-overlay-pressed); color: var(--plata-orange-500); }
`);

// Fills its keypad cell (118 wide in Figma); :active shows State=Pressed on a real tap.
export const KeypadKey = component('Atoms/Keypad key', {
  variants: [
    { Type: 'Digit', State: 'Default' }, { Type: 'Digit', State: 'Pressed' },
    { Type: 'Double zero', State: 'Default' }, { Type: 'Backspace', State: 'Default' },
  ],
  defaults: { digit: '1', icon: 'Backspace' },
}, ({ type, state, digit, icon, onClick }) => {
  const content = type === 'Backspace' ? Icon({ name: icon, size: 28 }) : type === 'Double zero' ? '00' : digit;
  const el = h('button', { type: 'button', class: 'p-key', 'aria-label': type === 'Backspace' ? 'Delete' : undefined, onClick }, content);
  Object.assign(el.dataset, { type, state });
  return el;
});
