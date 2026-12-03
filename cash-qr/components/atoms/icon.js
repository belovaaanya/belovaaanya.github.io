import { h, css, component, slug } from '../lib/core.js';

// IconPack order as on page Components; a file per icon in ../icons/<slug>.svg, exported from Figma.
export const ICON_NAMES = [
  'Cash', 'Face ID', 'Fingerprint', 'Check', 'Close', 'Chevron left', 'Chevron right', 'Lock',
  'Search', 'Route', 'Backspace', 'QR', 'Star', 'Info', 'Pin', 'Clock', 'ATM', 'Percent', 'Share',
];

export const iconUrl = name => new URL(`../icons/${slug(name)}.svg`, import.meta.url).href;

css('icon', `
.p-icon { display: inline-block; flex: none; width: var(--icon-size, 24px); height: var(--icon-size, 24px);
  background-color: currentColor;
  -webkit-mask: var(--icon-url) center / contain no-repeat; mask: var(--icon-url) center / contain no-repeat; }
`);

// Mask in currentColor; how icons take their color — README.md → «Иконки».
export function Icon({ name, size, color } = {}) {
  name ??= 'Cash';
  size ??= 24;
  if (!ICON_NAMES.includes(name)) throw new Error(`Icon/${name}: not in IconPack`);
  return h('span', {
    class: 'p-icon', role: 'img', 'aria-label': name, 'data-figma': `Icon/${name}`,
    style: { '--icon-url': `url("${iconUrl(name)}")`, '--icon-size': `${size}px`, ...(color && { color }) },
  });
}

export const icons = Object.fromEntries(
  ICON_NAMES.map(name => [`Icon/${name}`, Object.assign(component(`Icon/${name}`, { defaults: { size: 24 } }, props => Icon({ ...props, name })), { exportName: 'Icon' })]),
);
