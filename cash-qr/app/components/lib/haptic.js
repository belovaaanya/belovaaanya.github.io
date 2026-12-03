// Haptic stand-in: iOS feedback kinds as navigator.vibrate patterns; silent where the browser has no vibration (desktop, iOS Safari).
const PATTERNS = { light: 15, success: [10, 40, 10], error: [30, 50, 30] };

// Call it in the frame of the event, not at the end of an animation (motion.md, principle 6). Reduce Motion keeps it.
export function haptic(kind = 'light') {
  const pattern = PATTERNS[kind];
  if (pattern === undefined) throw new Error(`haptic: unknown kind "${kind}", one of ${Object.keys(PATTERNS).join(', ')}`);
  try { navigator.vibrate?.(pattern); } catch { /* blocked before a user gesture or in a frame */ }
}
