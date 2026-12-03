import { css } from './core.js';
import { motionMs } from './motion.js';

const selectors = new Set();

// Press response of a control (ADR-0063): sinks to --p-press-scale over instant, springs back over base with one overshoot; under Reduce Motion it dims instead.
export function pressFeedback(selector) {
  selectors.add(selector);
  return `
${selector} { transition: transform var(--motion-base) var(--ease-bounce), opacity var(--motion-quick) var(--ease-out); }
${selector}:is(:active, [data-pressed]):not(:disabled, [aria-disabled=true]) { transition: transform var(--motion-instant) var(--ease-out), opacity var(--motion-quick) var(--ease-out); transform: scale(var(--p-press-scale)); }
@media (prefers-reduced-motion: reduce) { ${selector}:is(:active, [data-pressed]):not(:disabled, [aria-disabled=true]) { transform: none; opacity: 0.6; } }`;
}

// A control that is not a library one asks for the same response with data-press.
css('press', `[data-press] { --p-press-scale: 0.97; }${pressFeedback('[data-press]')}`);

// A tap shorter than `instant` still sinks all the way: the control keeps data-pressed until the press has lasted that long.
let held = null;
function release() {
  if (!held) return;
  const { el, since } = held;
  held = null;
  setTimeout(() => el.removeAttribute('data-pressed'), Math.max(0, motionMs('--motion-instant') - (performance.now() - since)));
}
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest?.([...selectors].join(','));
    if (!el || el.disabled) return;
    release();
    el.setAttribute('data-pressed', '');
    held = { el, since: performance.now() };
  }, true);
  for (const type of ['pointerup', 'pointercancel']) window.addEventListener(type, release, true);
}
