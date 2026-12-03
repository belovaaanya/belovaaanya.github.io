import { h, css, component } from '../lib/core.js';

const levels = new URL('../icons/status-bar-levels.svg', import.meta.url).href;

css('status-bar', `
.p-status-bar { display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; width: 100%; height: 62px;
  padding: 21px 16px 19px; color: var(--plata-ink); }
.p-status-bar[data-theme=Dark] { color: var(--plata-white); }
.p-status-bar__time { width: 108px; padding-top: 2px; text-align: center; font: var(--plata-text-status-bar); letter-spacing: var(--plata-text-status-bar-tracking); }
.p-status-bar__levels { width: 108px; height: 22px; background-color: currentColor;
  -webkit-mask: var(--levels) center / contain no-repeat; mask: var(--levels) center / contain no-repeat; }
`);

// Copy of the Home status bar: time, then signal, Wi-Fi and battery (exported from Figma as one mask).
export const StatusBar = component('Molecules/Status bar', {
  variants: [{ Theme: 'Light' }, { Theme: 'Dark' }],
  defaults: { time: '9:41' },
}, ({ theme, time }) => {
  const el = h('div', { class: 'p-status-bar' },
    h('span', { class: 'p-status-bar__time' }, time),
    h('span', { class: 'p-status-bar__levels', style: { '--levels': `url("${levels}")` }, 'aria-hidden': 'true' }));
  el.dataset.theme = theme;
  return el;
});
