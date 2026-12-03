import { h, css, component } from '../lib/core.js';

// Icon/<Name> paths at 24, redrawn at the tile's heavier stroke: a mask icon cannot take a stroke override. Stroke is in Figma's 36 px.
const GLYPHS = {
  Check: ['M20 6L9 17L4 12', 5],
  Clock: ['M12 6V12L16 14M22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12Z', 3],
  Percent: ['M6.39699 20.6598L17.622 3.34082M6.13499 11.3578C6.97999 11.3578 7.64899 10.9978 8.14099 10.2768C8.63399 9.56182 8.87999 8.58182 8.87999 7.33682C8.87999 6.07582 8.63199 5.09582 8.13499 4.39782C7.64199 3.69282 6.97599 3.34082 6.13499 3.34082C5.29899 3.34082 4.63299 3.69282 4.13599 4.39782C3.63899 5.09582 3.39099 6.07582 3.39099 7.33682C3.39099 8.59282 3.63699 9.57582 4.12899 10.2848C4.62599 10.9998 5.29499 11.3578 6.13499 11.3578ZM17.979 20.5558C18.824 20.5558 19.493 20.1958 19.985 19.4748C20.478 18.7598 20.724 17.7798 20.724 16.5358C20.724 15.2748 20.475 14.2948 19.978 13.5958C19.486 12.8918 18.82 12.5388 17.979 12.5388C17.143 12.5388 16.477 12.8918 15.98 13.5958C15.483 14.2948 15.235 15.2748 15.235 16.5358C15.235 17.7908 15.481 18.7738 15.973 19.4838C16.47 20.1988 17.139 20.5558 17.979 20.5558Z', 4],
  Close: ['M4.5 4.5L19.5 19.5M19.5 4.5L4.5 19.5', 5],
};

// Figma's progressive blur starts at 63.2% of the tile height and ends at 104.2%.
const BLUR_START = 0.632, BLUR_END = 1.0417;

// Variant → glyph, tone (its Gradient/Glow styles), shield shape. Orange is Gradient/Button gloss with Glow/Icon tile orange.
const TILES = {
  'Green check': { glyph: 'Check', tone: 'green' },
  'Orange check': { glyph: 'Check', tone: 'orange' },
  'Grey clock': { glyph: 'Clock', tone: 'grey' },
  'Coral shield': { glyph: 'Check', tone: 'coral', shield: true },
  'Orange percent': { glyph: 'Percent', tone: 'orange' },
  'Orange cross': { glyph: 'Close', tone: 'orange' },
};

const FILL = { green: 'var(--plata-fill-gradient-icon-tile-green)', orange: 'var(--plata-fill-gradient-button-gloss)', grey: 'var(--plata-fill-gradient-icon-tile-grey)', coral: 'var(--plata-fill-gradient-icon-tile-coral)' };

css('icon-tile', `
.p-icon-tile { position: relative; display: block; isolation: isolate; flex: none; width: 72px; height: var(--tile-h, 72px); color: var(--plata-white); }
.p-icon-tile[data-tone=green] { --tile-fill: ${FILL.green}; --tile-glow: var(--plata-effect-glow-icon-tile-green); --tile-blur: var(--plata-effect-glow-icon-tile-green-filter); }
.p-icon-tile[data-tone=orange] { --tile-fill: ${FILL.orange}; --tile-glow: var(--plata-effect-glow-icon-tile-orange); --tile-blur: var(--plata-effect-glow-icon-tile-orange-filter); }
.p-icon-tile[data-tone=grey] { --tile-fill: ${FILL.grey}; --tile-glow: var(--plata-effect-glow-icon-tile-grey); --tile-blur: var(--plata-effect-glow-icon-tile-grey-filter); }
.p-icon-tile[data-tone=coral] { --tile-fill: ${FILL.coral}; --tile-glow: var(--plata-effect-glow-icon-tile-coral); --tile-blur: var(--plata-effect-glow-icon-tile-coral-filter); }
.p-icon-tile__layer { position: absolute; inset: -15px; z-index: -1; box-sizing: border-box; border: 15px solid transparent; border-radius: 39px;
  background: var(--tile-fill) padding-box; box-shadow: var(--tile-glow); }
.p-icon-tile__layer > svg { display: block; }
.p-icon-tile__layer[data-shape=shield] { border: 0; border-radius: 0; background: none; box-shadow: none; }
.p-icon-tile__layer--blur { filter: var(--tile-blur);
  -webkit-mask: linear-gradient(transparent var(--ramp-a), #000 calc(var(--ramp-a) + 15px)), linear-gradient(90deg, transparent 9px, #000 15px calc(100% - 15px), transparent calc(100% - 9px)); -webkit-mask-composite: source-in;
  mask: linear-gradient(transparent var(--ramp-a), #000 calc(var(--ramp-a) + 15px)), linear-gradient(90deg, transparent 9px, #000 15px calc(100% - 15px), transparent calc(100% - 9px)); mask-composite: intersect; }
.p-icon-tile__layer--sharp { -webkit-mask: linear-gradient(#000 calc(var(--ramp-a) + 15px), transparent calc(var(--ramp-b) + 15px)); mask: linear-gradient(#000 calc(var(--ramp-a) + 15px), transparent calc(var(--ramp-b) + 15px)); }
.p-icon-tile__glyph { position: absolute; left: 18px; top: var(--glyph-top, 18px); width: 36px; height: 36px; }
`);

let shieldIds = 0;
// The shield is SVG: CSS cannot give a shape an inner shadow. Path, gradient and filter are Figma's export; the rim colour is Glow/Icon tile coral.
function shieldLayer(kind) {
  const id = `p-icon-tile-shield-${shieldIds++}`;
  const layer = h('span', { class: ['p-icon-tile__layer', `p-icon-tile__layer--${kind}`], 'data-shape': 'shield' });
  layer.innerHTML = `<svg width="102" height="112" viewBox="-5 -15 102 112" fill="none" aria-hidden="true">
<g filter="url(#${id}-f)"><path d="M42.1725 1.39183C43.5899 0.876392 44.2986 0.618675 45.0266 0.516454C45.6724 0.425776 46.3276 0.425776 46.9734 0.516454C47.7014 0.618675 48.4101 0.876392 49.8275 1.39183L74.6275 10.41C77.2837 11.3759 78.6118 11.8588 79.5913 12.71C80.4566 13.4618 81.124 14.4146 81.5348 15.4847C82 16.6962 82 18.1094 82 20.9357V37.6364C82 56.0907 71.4012 70.2092 50.2037 79.9918C48.804 80.6377 48.1041 80.9607 47.2046 81.1179C46.4891 81.2428 45.5109 81.2428 44.7954 81.1179C43.8959 80.9607 43.196 80.6377 41.7963 79.9918C20.5988 70.2092 10 56.0907 10 37.6364V20.9357C10 18.1094 10 16.6962 10.4652 15.4847C10.876 14.4146 11.5434 13.4618 12.4087 12.71C13.3882 11.8588 14.7163 11.3759 17.3725 10.41L42.1725 1.39183Z" fill="url(#${id}-g)"/></g>
<defs><filter id="${id}-f" x="-5" y="-15" width="102" height="112" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-2" dy="2"/><feGaussianBlur stdDeviation="4"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.855 0 0 0 0 0.815 0 0 0 1 0"/><feBlend mode="normal" in2="shape"/></filter>
<radialGradient id="${id}-g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(14.4722 70.4633 -62.0077 12.777 46.0153 15.4938)"><stop stop-color="#FC7B7D"/><stop offset="0.74" stop-color="#EAC5BD"/></radialGradient></defs></svg>`;
  return layer;
}

const GLYPH_LABEL = { Check: 'Check', Clock: 'Clock', Percent: 'Percent', Close: 'Cross' };

function glyph(name) {
  const [path, stroke] = GLYPHS[name];
  const el = h('span', { class: 'p-icon-tile__glyph', role: 'img', 'aria-label': GLYPH_LABEL[name] });
  el.innerHTML = `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="${stroke * 24 / 36}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return el;
}

// Glossy 72 tile of a result or status screen. Figma's progressive layer blur is a sharp copy fading out over a blurred one; the layers reach 15 past the tile so the blur spills out.
export const IconTile = component('Atoms/Icon tile', {
  variants: Object.keys(TILES).map(Icon => ({ Icon })),
}, ({ icon }) => {
  const { glyph: name, tone, shield } = TILES[icon];
  const height = shield ? 81.82 : 72;
  const layers = shield ? [shieldLayer('blur'), shieldLayer('sharp')]
    : ['blur', 'sharp'].map(kind => h('span', { class: ['p-icon-tile__layer', `p-icon-tile__layer--${kind}`] }));
  return h('span', {
    class: 'p-icon-tile', 'data-tone': tone,
    style: { '--tile-h': `${height}px`, '--ramp-a': `${(BLUR_START * height).toFixed(1)}px`, '--ramp-b': `${(BLUR_END * height).toFixed(1)}px`, '--glyph-top': shield ? '23px' : '18px' },
  }, ...layers, glyph(name));
});
