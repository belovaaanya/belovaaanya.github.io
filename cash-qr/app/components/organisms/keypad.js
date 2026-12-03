import { h, css, component } from '../lib/core.js';
import { KeypadKey } from '../atoms/keypad-key.js';

css('keypad', `
.p-keypad { display: flex; flex-direction: column; gap: var(--plata-space-l); box-sizing: border-box; width: 100%; }
.p-keypad__row { display: grid; grid-template-columns: repeat(3, 1fr); }
`);

const ROWS = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], ['00', '0', 'Backspace']];

// onKey gets '0'–'9', '00' or 'Backspace'; pressed shows that key as State=Pressed (M7).
export const Keypad = component('Organisms/Keypad', {
  defaults: { pressed: undefined },
}, ({ onKey, pressed }) => h('div', { class: 'p-keypad' }, ROWS.map(row => h('div', { class: 'p-keypad__row' }, row.map(key => {
  const onClick = onKey && (() => onKey(key));
  if (key === 'Backspace') return KeypadKey({ type: 'Backspace', onClick });
  if (key === '00') return KeypadKey({ type: 'Double zero', onClick });
  return KeypadKey({ type: 'Digit', state: key === pressed ? 'Pressed' : 'Default', digit: key, onClick });
})))));
