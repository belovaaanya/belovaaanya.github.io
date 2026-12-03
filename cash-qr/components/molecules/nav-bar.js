import { h, css, component } from '../lib/core.js';
import { ButtonIcon } from '../atoms/button-icon.js';

css('nav-bar', `
.p-nav-bar { display: flex; align-items: center; box-sizing: border-box; width: 100%; height: 56px; padding: 0 20px; }
.p-nav-bar__title { flex: 1; min-width: 0; text-align: center; color: var(--plata-ink);
  font: var(--plata-text-headline); letter-spacing: var(--plata-text-headline-tracking); }
.p-nav-bar__balance { flex: none; width: 44px; height: 44px; }
`);

// The empty 44 on the right balances the button, so the title stays centered.
export const NavBar = component('Molecules/Nav bar', {
  variants: [{ Leading: 'Back' }, { Leading: 'Close' }],
  defaults: { title: 'Withdraw cash' },
}, ({ leading, title, onLeading }) => {
  const el = h('div', { class: 'p-nav-bar' },
    ButtonIcon({ tone: 'Light', icon: leading === 'Back' ? 'Chevron left' : 'Close', label: leading, onClick: onLeading }),
    h('span', { class: 'p-nav-bar__title' }, title),
    h('span', { class: 'p-nav-bar__balance' }));
  el.dataset.leading = leading;
  return el;
});
