import { h, css, component } from '../lib/core.js';
import { Icon } from '../atoms/icon.js';
import { ButtonDark } from '../atoms/button-dark.js';
import { motionMs } from '../lib/motion.js';

css('toast', `
.p-toast { display: flex; align-items: flex-start; gap: 16px; box-sizing: border-box; width: 100%; padding: 20px;
  border-radius: var(--plata-radius-card); background: var(--plata-white); box-shadow: var(--plata-effect-shadow-toast); }
.p-toast__icon { display: grid; place-items: center; flex: none; width: 44px; height: 44px; border-radius: var(--plata-radius-tile);
  background: var(--plata-orange-100); color: var(--plata-orange-500); }
.p-toast__text { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; }
.p-toast__title { color: var(--plata-ink); font: var(--plata-text-headline-bold); letter-spacing: var(--plata-text-headline-bold-tracking); }
.p-toast__body { color: var(--plata-gray-700); font: var(--plata-text-footnote); }

@keyframes p-toast-in { from { opacity: 0; transform: translateY(var(--motion-shift)); } }
.p-toast[data-enter] { animation: p-toast-in var(--motion-quick) var(--ease-out) backwards; }
.p-toast { transition: opacity var(--motion-quick) var(--ease-in), transform var(--motion-quick) var(--ease-in); }
.p-toast[data-leaving] { opacity: 0; transform: translateY(var(--motion-shift)); }
`);

// How long a toast stays when it dismisses itself; motion.md has no token for a lifetime.
const LIFETIME = 3000;

// No screen shows it since ADR-0068: a screenshot gets no toast. Props that exist only in code — components/README.md → «Только в коде».
export const Toast = component('Molecules/Toast', {
  defaults: {
    title: 'Cash comes out only after you confirm', body: 'Confirm on this phone when the ATM asks.',
    showBody: true, showAction: true, actionLabel: 'Got it', enter: false, autoHide: false,
  },
}, ({ title, body, showBody, showAction, actionLabel, enter, autoHide, onAction, onDismiss }) => {
  let timer;
  const dismiss = () => {
    clearTimeout(timer);
    if (el.hasAttribute('data-leaving')) return;
    el.setAttribute('data-leaving', '');
    setTimeout(() => {
      const attached = el.isConnected;
      el.remove();
      if (attached) onDismiss?.();
    }, motionMs('--motion-quick'));
  };
  const el = h('div', { class: 'p-toast', role: 'status' },
    h('span', { class: 'p-toast__icon' }, Icon({ name: 'Lock' })),
    h('span', { class: 'p-toast__text' },
      h('span', { class: 'p-toast__title' }, title),
      showBody && h('span', { class: 'p-toast__body' }, body),
      showAction && ButtonDark({ size: 'Small', label: actionLabel, onClick: (onAction || onDismiss) && (() => { onAction?.(); dismiss(); }) })));
  if (enter) el.setAttribute('data-enter', '');
  if (autoHide) timer = setTimeout(dismiss, LIFETIME);
  return el;
});
