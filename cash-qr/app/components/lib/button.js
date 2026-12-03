import { h, css } from './core.js';
import { deadEnd } from './hint.js';
import { pressFeedback } from './press.js';

// Glass of the Plain Words artifact, styles Glass/Button (ADR-0066); Figma has no saturate, the code adds the artifact's 1.6.
export const glassSurface = selector => `
${selector} { background: var(--plata-fill-glass-button); box-shadow: var(--plata-effect-glass-button);
  -webkit-backdrop-filter: var(--plata-effect-glass-button-backdrop) saturate(1.6); backdrop-filter: var(--plata-effect-glass-button-backdrop) saturate(1.6); }`;

css('button-base', `
.p-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; box-sizing: border-box;
  margin: 0; border: 0; padding: 0 20px; background: none; color: inherit; cursor: pointer; white-space: nowrap;
  font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking);
  -webkit-tap-highlight-color: transparent; --p-press-scale: 0.97; }
.p-btn:disabled, .p-btn[aria-disabled=true] { cursor: default; }
.p-btn--block { display: flex; width: 100%; }
${pressFeedback('.p-btn')}
`);

// Base for Atoms/Button/*: a <button> with the label in Headline; `disabled` mirrors State=Disabled; without onClick it is a dead end with a hint.
export function buttonBase({ className, state, block, onClick }, ...children) {
  const el = h('button', { type: 'button', class: ['p-btn', block && 'p-btn--block', className], disabled: state === 'Disabled', onClick }, ...children);
  return onClick ? el : deadEnd(el);
}
