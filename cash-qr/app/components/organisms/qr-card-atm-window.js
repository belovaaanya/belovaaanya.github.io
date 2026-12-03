import { h, css, component, pressable } from '../lib/core.js';
import { pressFeedback } from '../lib/press.js';

// Fill, edge and the warm streaks are redesign gradients without a style (ADR-0042); the streaks are Figma's vectors in the card's and the screen's own coordinates.
css('qr-card-atm-window', `
.p-atm-window { position: relative; display: flex; gap: var(--plata-space-m); box-sizing: border-box; width: 100%; padding: 14px 14px 14px var(--plata-space-card);
  overflow: hidden; border-radius: var(--plata-radius-card); color: var(--plata-white);
  background: linear-gradient(358deg, #1b1c20 5%, #0b0b0c 95%);
  -webkit-backdrop-filter: var(--plata-effect-glass-card-backdrop); backdrop-filter: var(--plata-effect-glass-card-backdrop); }
.p-atm-window[role=button] { cursor: pointer; --p-press-scale: 0.98; }
${pressFeedback('.p-atm-window[role=button]')}
.p-atm-window::after { content: ''; position: absolute; inset: 0; z-index: 2; padding: 1px; border-radius: inherit; pointer-events: none;
  background: linear-gradient(49.7deg, #ff7a2f -32%, rgb(255 255 255 / 0) 5%, rgb(255 255 255 / 0) 84%, #f3a979 126%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.p-atm-window__warm { position: absolute; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.p-atm-window[data-glow=Gold] .p-atm-window__glow, .p-atm-window[data-glow=Coral] .p-atm-window__glow { left: -18.7px; top: 66px; height: 60px; background: #5373C0; }
.p-atm-window__streak { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
.p-atm-window__text { position: relative; flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; padding-top: 4px; overflow: hidden; }
.p-atm-window__head { display: flex; flex-direction: column; gap: var(--plata-space-xs); }
.p-atm-window__status { color: var(--plata-on-dark-muted); font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); }
.p-atm-window__title { font: var(--plata-text-headline-bold); letter-spacing: var(--plata-text-headline-bold-tracking); }
.p-atm-window__details { color: var(--plata-on-dark-secondary); font: var(--plata-text-footnote); letter-spacing: var(--plata-text-footnote-tracking); }
.p-atm-window__screen { position: relative; flex: none; width: 118px; height: 83px; overflow: hidden; border-radius: 16px; background: var(--plata-atm-bg); font-family: var(--plata-font-inter); }
.p-atm-window__screen::after { content: ''; position: absolute; inset: 0; z-index: 2; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--plata-glass-white-14); }
.p-atm-window__glow { position: absolute; left: -17.7px; top: 67px; width: 153.4px; height: 60px; border-radius: 50%; background: var(--plata-atm-glow); filter: blur(13px); }
.p-atm-window__greeting { position: absolute; left: 12px; top: 14px; color: var(--plata-atm-text); font-size: 10px; line-height: 12px; white-space: nowrap; }
.p-atm-window__amount { position: absolute; left: 12px; top: 48px; color: var(--plata-atm-text-strong); font-size: 20px; line-height: 24px; font-weight: 700; white-space: nowrap; }
`);

// Gold and Coral glows (M37, the two cards of the carousel): Figma's streak vectors, placed and rotated as in the component; the ATM glow turns blue.
const GLOWS = { Gold: '#FFD83E', Coral: '#E65F59' };
const WARM = {
  card: { box: [464.611, 345.588, -130.79, -97.59], rotate: 165, inner: [414.924, 246.601], svg: [514.924, 346.601], blur: 25,
    path: 'M50 50H302.563L244.881 135.141L464.924 284.028L183.165 187.196L156.105 296.601L50 50Z', from: [121.449, 38.3096], to: [387.441, 305.285] },
  screen: { box: [205.242, 190.222, -12, -53], rotate: -33.87, inner: [170, 115], svg: [230, 175], blur: 15,
    path: 'M30 30H133.478L109.846 69.7048L200 139.137L84.5595 93.9803L73.4725 145L30 30Z', from: [59.2735, 24.5483], to: [182.343, 133.073] },
};

let ids = 0;
const svgNode = markup => {
  const t = document.createElement('template');
  t.innerHTML = markup.trim();
  return t.content.firstChild;
};
// A blurred gradient vector: `path` in the box's own coordinates, `blur` the Gaussian deviation, `region` the filter box.
const streak = ({ className, width, height, path, blur, region, from, to }) => {
  const id = `p-atm-window-${ids++}`;
  return svgNode(`<svg class="${className}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" aria-hidden="true">
<g filter="url(#${id}-f)"><path d="${path}" fill="url(#${id}-g)"/></g>
<defs><filter id="${id}-f" x="${region[0]}" y="${region[1]}" width="${region[2]}" height="${region[3]}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${blur}"/></filter>
<linearGradient id="${id}-g" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" gradientUnits="userSpaceOnUse"><stop stop-color="#FF6528"/><stop offset="1" stop-color="#FF5B1A" stop-opacity="0"/></linearGradient></defs></svg>`);
};

// A glow variant's streak: the svg sits 50 (30 on the ATM screen) around the vector, in a box that is flipped, then rotated.
const warmStreak = (kind, end) => {
  const { box, rotate, inner, svg, blur, path, from, to } = WARM[kind];
  const id = `p-atm-window-${ids++}`;
  const margin = (svg[0] - inner[0]) / 2;
  const node = svgNode(`<div class="p-atm-window__warm" style="width:${box[0]}px;height:${box[1]}px;right:${kind === 'card' ? `${box[2]}px` : 'auto'};left:${kind === 'card' ? 'auto' : `${box[2]}px`};top:${box[3]}px">
<div style="position:relative;flex:none;width:${inner[0]}px;height:${inner[1]}px;rotate:${rotate}deg;scale:1 -1">
<svg style="position:absolute;left:${-margin}px;top:${-margin}px;overflow:visible" width="${svg[0]}" height="${svg[1]}" viewBox="0 0 ${svg[0]} ${svg[1]}" fill="none" aria-hidden="true">
<g filter="url(#${id}-f)"><path d="${path}" fill="url(#${id}-g)"/></g>
<defs><filter id="${id}-f" x="0" y="0" width="${svg[0]}" height="${svg[1]}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${blur}"/></filter>
<linearGradient id="${id}-g" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}" gradientUnits="userSpaceOnUse"><stop stop-color="#617CCB"/><stop offset="1" stop-color="${end}"/></linearGradient></defs></svg></div></div>`);
  return node;
};

// «Window to the ATM»: the card of an active QR on Home, in the Cash hub carousel, on the account and on Live Activity (ADR-0042). Width fills the container (362, 300 in the carousel); the ATM screen stays on the right.
export const QrCardAtmWindow = component('Organisms/QR card/ATM window', {
  defaults: { status: 'Waiting for you', title: 'Any Plata ATM', details: 'Cuenta · 23 h left', greeting: 'Hola, Santiago', amount: '$1,000', glow: 'Orange' },
}, ({ status, title, details, greeting, amount, glow, onClick }) => h('div', { class: 'p-atm-window', 'data-glow': glow, ...pressable(onClick) },
  GLOWS[glow] ? warmStreak('card', GLOWS[glow]) : streak({ className: 'p-atm-window__streak', width: 362, height: 111, blur: 25, region: [0, -146.588, 500, 433.443], from: [355.921, -89.3877], to: [168.091, 237.335],
    path: 'M427.961 -96.5879L184.004 -31.2199L261.756 36.0913L87.746 236.856L334.843 70.3994L389.297 169.072L427.961 -96.5879Z' }),
  h('div', { class: 'p-atm-window__text' },
    h('div', { class: 'p-atm-window__head' }, h('span', { class: 'p-atm-window__status' }, status), h('span', { class: 'p-atm-window__title' }, title)),
    h('span', { class: 'p-atm-window__details' }, details)),
  h('div', { class: 'p-atm-window__screen' },
    h('span', { class: 'p-atm-window__glow' }),
    GLOWS[glow] ? warmStreak('screen', GLOWS[glow]) : streak({ className: 'p-atm-window__streak', width: 118, height: 83, blur: 15, region: [-4.90277, -77.1309, 173.909, 245.354], from: [80.4288, 126.437], to: [122.143, -32.2565],
      path: 'M53.0837 138.223L139.006 80.5594L97.2576 60.76L133.426 -47.131L62.7339 54.6936L25.0972 18.5079L53.0837 138.223Z' }),
    h('span', { class: 'p-atm-window__greeting' }, greeting),
    h('span', { class: 'p-atm-window__amount' }, amount))));
