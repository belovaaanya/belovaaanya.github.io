import { h, css, component } from '../lib/core.js';

const asset = name => new URL(`../assets/${name}.svg`, import.meta.url).href;

css('backdrop', `
.p-backdrop { position: absolute; inset: 0; overflow: hidden; background: var(--plata-dark-bg); pointer-events: none; }
.p-backdrop > * { position: absolute; }
.p-backdrop > span { border-radius: 50%; }
.p-backdrop__top { background: radial-gradient(closest-side, rgb(255 91 26 / var(--top-a)), rgb(255 61 23 / var(--top-mid)) 55%, rgb(255 61 23 / 0)); }
.p-backdrop__bottom { background: radial-gradient(closest-side, rgb(255 91 26 / 0.25), rgb(255 91 26 / 0)); }
.p-backdrop__check { background: radial-gradient(closest-side, rgb(255 91 26 / 0.7), rgb(255 61 23 / 0.16) 55%, rgb(255 61 23 / 0)); }
.p-backdrop__streak { background: radial-gradient(closest-side, #ff401a, rgb(255 91 26 / 0)); filter: blur(50px); }
.p-backdrop__light { background: radial-gradient(closest-side, rgb(255 255 255 / 0.9), rgb(255 255 255 / 0)); filter: blur(50px); mix-blend-mode: overlay; }

/* Shimmer: Figma vectors. A box is the vector's own frame; the picture overhangs it by the blur margin and turns about the box centre. */
.p-backdrop > div > img { position: absolute; }
.p-backdrop__hues > img { left: -11.93%; top: -17.67%; width: 123.87%; height: 135.34%; transform: rotate(165deg) scaleY(-1); }
.p-backdrop__hues > img:not(:first-child) { opacity: 0; }
.p-backdrop__glow { mix-blend-mode: overlay; }
.p-backdrop__glow > img { transform: rotate(147.69deg) scaleY(-1); }
.p-backdrop__ray { mix-blend-mode: overlay; }
.p-backdrop__ray > img { inset: 0; width: 100%; height: 100%; opacity: 0.4; }

/* Drift, docs/02-solution/motion.md → ambient: a cycle is one study per hue; --shimmer-at shifts the whole cycle to the screen's clock. */
.p-backdrop--drift { --shimmer-cycle: calc(var(--motion-ambient) * 5); }
.p-backdrop--drift .p-backdrop__hues { animation: p-shimmer-sway var(--shimmer-cycle) var(--ease-in-out) var(--shimmer-at) infinite paused; }
.p-backdrop--drift .p-backdrop__hues > img { animation: p-shimmer-hue var(--shimmer-cycle) linear calc(var(--shimmer-at) - var(--motion-ambient) * var(--hue)) infinite paused; }
.p-backdrop--drift .p-backdrop__glow--light { animation: p-shimmer-breathe-half calc(var(--shimmer-cycle) / 2) linear var(--shimmer-at) infinite paused; }
.p-backdrop--drift .p-backdrop__glow--soft { animation: p-shimmer-breathe var(--shimmer-cycle) linear var(--shimmer-at) infinite paused; }
.p-backdrop--drift .p-backdrop__ray { animation: p-shimmer-ray-slide var(--shimmer-cycle) linear calc(var(--shimmer-at) + var(--shimmer-cycle) * var(--ray)) infinite paused; }
.p-backdrop--drift .p-backdrop__ray > img { animation: p-shimmer-ray-glow var(--shimmer-cycle) linear calc(var(--shimmer-at) + var(--shimmer-cycle) * var(--ray)) infinite paused; }
/* Paused until the screen is live (after the main object); stands while the page is covered or held. */
[data-live] .p-backdrop--drift:not([data-held], [data-covered] *) .p-drift { animation-play-state: running; }

@keyframes p-shimmer-sway { 50% { rotate: 3deg; translate: 16px 0; } }
/* A hue burns up over 2/3 of a study, holds, then dies out while the next one burns up. */
@keyframes p-shimmer-hue {
  0% { opacity: 0; animation-timing-function: var(--ease-sine); }
  13.333% { opacity: 1; }
  26.667% { opacity: 1; animation-timing-function: var(--ease-sine); }
  40%, 100% { opacity: 0; }
}
/* A breath lasts 4 s: twice a cycle for the light glow, once for the soft one. */
@keyframes p-shimmer-breathe-half {
  0%, 27.778% { opacity: 1; translate: 0 0; animation-timing-function: var(--ease-sine); }
  50% { opacity: 0.6; translate: -5.242px 10.795px; animation-timing-function: var(--ease-sine); }
  72.222%, 100% { opacity: 1; translate: 0 0; }
}
@keyframes p-shimmer-breathe {
  0%, 38.889% { opacity: 1; translate: 0 0; animation-timing-function: var(--ease-sine); }
  50% { opacity: 0.6; translate: -5.242px 10.795px; animation-timing-function: var(--ease-sine); }
  61.111%, 100% { opacity: 1; translate: 0 0; }
}
/* A ray slides out along itself, jumps back unseen and flies in, burning 2.5 times brighter than at rest halfway. */
@keyframes p-shimmer-ray-slide {
  0% { translate: 0 0; animation-timing-function: var(--ease-in-out); }
  7.778% { translate: calc(var(--dx) * -1) var(--dy); animation-timing-function: step-end; }
  8.611%, 9.444% { translate: var(--dx) calc(var(--dy) * -1); animation-timing-function: var(--ease-out); }
  22.778%, 100% { translate: 0 0; }
}
@keyframes p-shimmer-ray-glow {
  0% { opacity: 0.4; animation-timing-function: var(--ease-sine); }
  7.778%, 9.444% { opacity: 0; animation-timing-function: var(--ease-sine); }
  16.111% { opacity: 1; animation-timing-function: var(--ease-sine); }
  22.778%, 100% { opacity: 0.4; }
}
@media (prefers-reduced-motion: reduce) {
  .p-backdrop.p-backdrop--drift .p-drift { animation: none; }
}
`);

// Layers and their Figma boxes on a 402×874 screen; the Ticket and Success streaks are approximated by blurred ellipses, Shimmer has Figma's vectors.
const LAYERS = {
  Ticket: [
    ['top', -200, -330, 800, 760], ['bottom', -100, 640, 600, 420],
    ['streak', 40, -300, 600, 720], ['light', 120, -260, 520, 560],
  ],
  Success: [
    ['top', -29, -358, 800, 760], ['check', 77, 428, 251, 238],
    ['streak', 40, -300, 600, 720], ['light', 120, -260, 520, 560],
  ],
  // Rest frame of the shimmer: Success without check glow, orange hue, two white glows and four white rays (ADR-0030, ADR-0038).
  Shimmer: [
    ['top', -29, -358, 800, 760], ['hues', -258.03, -60.92, 838, 566],
    ['glow--light', -88.02, -18.81, 709, 456], ['glow--soft', -47.83, -73.97, 689.875, 443.699],
    ['ray--top', -171.9, -193, 739, 745], ['ray--left', -183.6, -171.7, 786, 972],
    ['ray--wide', -200, -200, 802, 1025], ['ray--right', -178, -200, 779, 691],
  ],
};
// Order on the colour wheel; a hue's place is how many studies it runs behind orange's burn-up.
const HUES = ['orange', 'light-orange', 'gold', 'teal', 'blue'];
const HUE_LAG = { orange: 1, 'light-orange': 0, gold: 4, teal: 3, blue: 2 };
// When each ray leaves within the cycle, and its slide in screen points (Figma 3181:18450…18453).
const RAYS = {
  top: [0.01667, 69.966, 71.447], left: [0.26667, 54.024, 84.151],
  right: [0.51667, 80.073, 59.902], wide: [0.76667, 57.928, 81.513],
};
const GLOW_PICTURE = { light: [-14.1, -21.93], soft: [-7.25, -11.27] };
const pct = (value, of) => `${(value / of * 100).toFixed(2)}%`;

function layer([name, x, y, w, hgt]) {
  const [kind, which] = name.split('--');
  const box = { left: pct(x, 402), top: pct(y, 874), width: pct(w, 402), height: pct(hgt, 874) };
  if (kind === 'hues') return h('div', { class: 'p-backdrop__hues p-drift', style: box },
    HUES.map(hue => h('img', { class: 'p-drift', src: asset(`shimmer-hue-${hue}`), alt: '', style: { '--hue': HUE_LAG[hue] } })));
  if (kind === 'glow') {
    const [dx, dy] = GLOW_PICTURE[which];
    const img = h('img', { src: asset(`shimmer-glow-${which}`), alt: '', style: { inset: `${dy}% ${dx}%` } });
    return h('div', { class: `p-backdrop__glow p-backdrop__glow--${which} p-drift`, style: box }, img);
  }
  if (kind === 'ray') {
    const [at, dx, dy] = RAYS[which];
    return h('div', { class: `p-backdrop__ray p-backdrop__ray--${which} p-drift`, style: { ...box, '--ray': at, '--dx': `${dx}px`, '--dy': `${dy}px` } },
      h('img', { class: 'p-drift', src: asset(`shimmer-ray-${which}`), alt: '' }));
  }
  return h('span', { class: `p-backdrop__${name}`, style: box });
}

// The first layer of a dark screen: fills its positioned parent.
// Shimmer with `drift` plays the shimmer once a [data-live] ancestor allows it, `driftAt` ms into the cycle; `held` keeps it on that frame.
export const Backdrop = component('Atoms/Backdrop', {
  variants: [{ Type: 'Ticket' }, { Type: 'Success' }, { Type: 'Shimmer' }],
}, ({ type, drift, driftAt = 0, held }) => h('div', {
  class: ['p-backdrop', type === 'Shimmer' && drift && 'p-backdrop--drift'], 'aria-hidden': 'true', 'data-held': held || undefined,
  style: { '--top-a': type === 'Ticket' ? 0.75 : 0.7, '--top-mid': type === 'Ticket' ? 0.18 : 0.16, '--shimmer-at': drift ? `${-driftAt}ms` : undefined },
}, LAYERS[type].map(layer)));
