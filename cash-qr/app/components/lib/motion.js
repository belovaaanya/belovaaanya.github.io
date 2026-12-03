// Motion tokens of tokens.css for JS timers and Web Animations (ADR-0046): code holds token names, not milliseconds.
const reduceQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// motionMs('--motion-base') → 300, or 200 under Reduce Motion: tokens.css swaps the value.
export function motionMs(name) {
  const m = token(name).match(/^(-?[\d.]+)(ms|s)$/);
  if (!m) throw new Error(`motionMs: ${name} is not a duration token in tokens.css`);
  return m[2] === 'ms' ? +m[1] : m[1] * 1000;
}

// motionEase('--ease-swift') → its CSS timing function, ready for element.animate().
export function motionEase(name) {
  const value = token(name);
  if (!value) throw new Error(`motionEase: no easing token ${name} in tokens.css`);
  return value;
}

// True when moves must become a fade: motion.md, principle 5.
export const reducedMotion = () => !!reduceQuery?.matches;
