import { h, css, component } from '../lib/core.js';
import { Icon } from '../atoms/icon.js';
import { IconTile } from '../atoms/icon-tile.js';
import { ButtonDark } from '../atoms/button-dark.js';
import { ButtonSecondary } from '../atoms/button-secondary.js';
import { AccountRow } from '../molecules/account-row.js';
import { DetailRow } from '../molecules/detail-row.js';
import { motionMs, reducedMotion } from '../lib/motion.js';
import { pressFeedback } from '../lib/press.js';

css('sheet', `
.p-sheet { display: flex; flex-direction: column; align-items: center; box-sizing: border-box; width: 100%; overflow: hidden;
  border-radius: var(--plata-radius-sheet) var(--plata-radius-sheet) 0 0; background: var(--plata-bg); box-shadow: var(--plata-effect-shadow-sheet); }
.p-sheet__grabber { width: 36px; height: 5px; margin-top: var(--plata-space-s); border-radius: var(--plata-radius-full); background: var(--plata-gray-300); }
.p-sheet__head { display: flex; align-items: center; box-sizing: border-box; width: 100%; padding: var(--plata-space-m) var(--plata-space-side) var(--plata-space-card); }
.p-sheet__head > b { flex: 1; text-align: center; color: var(--plata-ink); font: var(--plata-text-title-widget); letter-spacing: var(--plata-text-title-widget-tracking); }
.p-sheet__head > span { width: 24px; }
.p-sheet__close { display: grid; place-items: center; width: 24px; height: 24px; margin: 0; padding: 0; border: 0; background: none; color: var(--plata-ink); cursor: pointer; --p-press-scale: 0.9; }
${pressFeedback('.p-sheet__close')}
.p-sheet__modal-head { display: flex; flex-direction: column; align-items: center; gap: var(--plata-space-m); box-sizing: border-box; width: 100%;
  padding: var(--plata-space-xl) var(--plata-space-side) var(--plata-space-card); text-align: center; }
.p-sheet__icon { display: flex; padding-bottom: var(--plata-space-card); }
.p-sheet__title { color: var(--plata-ink); font: var(--plata-text-title-large); letter-spacing: var(--plata-text-title-large-tracking); }
.p-sheet__body { color: var(--plata-gray-700); font: var(--plata-text-body); letter-spacing: var(--plata-text-body-tracking); }
.p-sheet__content, .p-sheet__actions { display: flex; flex-direction: column; box-sizing: border-box; width: 100%; padding: 0 var(--plata-space-side) var(--plata-space-side); }
.p-sheet[data-type=List] .p-sheet__content { gap: var(--plata-space-card); }
.p-sheet[data-type=Modal] .p-sheet__content { gap: var(--plata-space-m); }
.p-sheet__actions { gap: var(--plata-space-m); padding-bottom: var(--plata-space-card); }
.p-sheet__home { display: flex; align-items: center; justify-content: center; width: 100%; height: 34px; }
.p-sheet__home::before { content: ''; width: 140px; height: 5px; border-radius: var(--plata-radius-full); background: var(--plata-ink); }
.p-sheet__card { display: flex; flex-direction: column; overflow: hidden; border-radius: var(--plata-radius-card); background: var(--plata-white); }
.p-sheet__card--rows { padding: var(--plata-space-m) 0; }
.p-sheet__card--details { padding: var(--plata-space-s) var(--plata-space-card); }
.p-sheet__group { display: flex; flex-direction: column; gap: var(--plata-space-m); }
.p-sheet__overline { color: var(--plata-gray-500); font: var(--plata-text-overline); letter-spacing: var(--plata-text-overline-tracking); text-transform: uppercase; }
.p-sheet__note { margin: 0; text-align: center; color: var(--plata-gray-600); font: var(--plata-text-footnote); }

.p-sheet-host { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; }
.p-sheet__scrim { position: absolute; inset: 0; background: var(--plata-scrim); }
.p-sheet-host > .p-sheet { position: relative; flex: none; }
.p-sheet__grabber { position: relative; touch-action: none; }
.p-sheet[data-draggable] .p-sheet__head { touch-action: none; }
.p-sheet[data-draggable] .p-sheet__grabber { cursor: grab; }
.p-sheet[data-draggable] .p-sheet__grabber::before { content: ''; position: absolute; inset: calc(-1 * var(--plata-space-s)) -60px -28px; }

@keyframes p-sheet-up { from { transform: translateY(110%); } }
@keyframes p-sheet-fade { from { opacity: 0; } }
@keyframes p-sheet-item { from { opacity: 0; transform: translateY(var(--motion-shift)); } }
.p-sheet[data-rise] { animation: p-sheet-up var(--motion-base) var(--ease-swift) var(--sheet-wait, 0ms) backwards; }
.p-sheet__scrim[data-enter] { animation: p-sheet-fade var(--motion-quick) var(--ease-out) backwards; }
.p-sheet[data-enter] .p-sheet__item { animation: p-sheet-item var(--motion-base) var(--ease-out) calc(var(--sheet-wait, 0ms) + var(--motion-instant) + var(--i) * var(--motion-stagger)) backwards; }

.p-sheet { transition: translate var(--motion-base-exit) var(--ease-in), opacity var(--motion-base-exit) var(--ease-in); }
.p-sheet__scrim { transition: opacity var(--motion-base-exit) var(--ease-in); }
.p-sheet[data-leaving] { translate: 0 110%; }
.p-sheet__scrim[data-leaving] { opacity: 0; }
/* The shell lowers a sheet step's screen that leaves onto its backdrop ("all") or under the next sheet, which keeps the scrim ("sheet"). */
[data-lowering] .p-sheet { translate: 0 110%; }
[data-lowering="all"] .p-sheet__scrim { opacity: 0; }
/* A sheet the shell brought back from under another one rises again by its own transition. */
[data-raising] .p-sheet { transition: translate var(--motion-base) var(--ease-swift), opacity var(--motion-base) var(--ease-swift); }
[data-raising] .p-sheet__scrim { transition: opacity var(--motion-quick) var(--ease-out); }
.p-sheet[data-settling], .p-sheet__scrim[data-settling] { transition: translate var(--motion-quick) var(--ease-out), opacity var(--motion-quick) var(--ease-out); }
.p-sheet[data-dragging], .p-sheet__scrim[data-dragging] { transition: none; }

@media (prefers-reduced-motion: reduce) {
  .p-sheet[data-rise] { animation-name: p-sheet-fade; animation-timing-function: var(--ease-out); }
  .p-sheet[data-leaving], [data-lowering] .p-sheet { translate: none; opacity: 0; }
}
`);

// Sample Content slots from Figma: the account list of M4 and the Crédito cash advance of M5 (the fee is an assumption, Q-24).
const SAMPLE = {
  List: () => [
    h('div', { class: 'p-sheet__card p-sheet__card--rows' },
      AccountRow({}),
      AccountRow({ state: 'Fee applies', account: 'Crédito', description: '$5,289.39 available' }),
      AccountRow({ account: 'Ahorro Flexible', description: '$8,483.91 available', icon: 'Ahorro Flexible' })),
    h('div', { class: 'p-sheet__group' },
      h('span', { class: 'p-sheet__overline' }, 'Not available for cash'),
      h('div', { class: 'p-sheet__card p-sheet__card--rows' },
        AccountRow({ state: 'Disabled', account: 'Walmart loan', description: '–$5,000 · loans can’t be withdrawn' }),
        AccountRow({ state: 'Disabled', account: 'Préstamo', description: '–$10,000 · loans can’t be withdrawn', icon: 'Préstamo' }))),
    h('p', { class: 'p-sheet__note' }, 'The QR is tied to this account and amount'),
  ],
  Modal: () => [h('div', { class: 'p-sheet__card p-sheet__card--details' },
    DetailRow({ label: 'Amount', value: '$1,000.00' }),
    DetailRow({ label: 'Fee $199 + IVA', value: '$230.84' }),
    DetailRow({ label: 'Interest', value: 'from the day you withdraw' }),
    DetailRow({ type: 'Total', label: 'You’ll pay back', value: '$1,230.84 + interest', showDivider: false }))],
};

const MAX_STAGGERED = 5;
// Swipe-down close: past this share of the sheet's height, or faster than FLICK (px per ms), the sheet leaves; otherwise it settles back.
const CLOSE_SHARE = 1 / 3;
const FLICK = 0.5;

const stagger = nodes => nodes.forEach((node, i) => {
  node.classList.add('p-sheet__item');
  node.style.setProperty('--i', Math.min(i, MAX_STAGGERED));
});

// The sheet slides out over base-exit, the scrim fades with it; `onClose` runs once the exit is over.
function leave(sheet, scrim, onClose, scrimStays) {
  if (sheet.hasAttribute('data-leaving')) return;
  for (const node of [sheet, scrim]) node?.removeAttribute('data-dragging');
  sheet.setAttribute('data-leaving', '');
  if (scrim && !scrimStays) {
    scrim.setAttribute('data-leaving', '');
    scrim.style.opacity = '0';
  } else if (scrim) scrim.style.opacity = '';
  if (!reducedMotion()) sheet.style.translate = '0 110%';
  setTimeout(onClose, motionMs('--motion-base-exit'));
}

// Drag the sheet down by its grabber or title bar (not the close button); the pointer delta is divided by the device scale, the sheet lives inside a scaled frame.
// Under Reduce Motion the sheet does not follow the pointer: a long pull just closes it.
function swipeToClose(sheet, handles, scrim, close) {
  let drag = null;
  const place = dy => {
    sheet.style.translate = `0 ${dy}px`;
    if (scrim) scrim.style.opacity = String(1 - dy / drag.height);
  };
  const down = e => {
    if (e.button !== 0 || sheet.hasAttribute('data-leaving') || e.target.closest('.p-sheet__close')) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone: the gesture ends on its own */ }
    drag = { y: e.clientY, at: e.timeStamp, height: sheet.offsetHeight, scale: sheet.getBoundingClientRect().height / sheet.offsetHeight || 1, dy: 0 };
    for (const node of [sheet, scrim]) node?.setAttribute('data-dragging', '');
  };
  const move = e => {
    if (!drag || sheet.hasAttribute('data-leaving')) return;
    drag.dy = Math.max(0, (e.clientY - drag.y) / drag.scale);
    if (!reducedMotion()) place(drag.dy);
  };
  const release = (e, cancelled) => {
    if (!drag) return;
    const { dy, height, at } = drag;
    drag = null;
    if (!cancelled && (dy > height * CLOSE_SHARE || (dy > 0 && dy / (e.timeStamp - at) > FLICK))) return close();
    for (const node of [sheet, scrim]) {
      node?.removeAttribute('data-dragging');
      node?.setAttribute('data-settling', '');
    }
    sheet.style.translate = '';
    if (scrim) scrim.style.opacity = '';
    setTimeout(() => { for (const node of [sheet, scrim]) node?.removeAttribute('data-settling'); }, motionMs('--motion-quick'));
  };
  for (const handle of handles) {
    handle.addEventListener('pointerdown', down);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', release);
    handle.addEventListener('pointercancel', e => release(e, true));
  }
}

// With a scrim the sheet is modal: focus goes into it and the screen behind it goes inert, except the presenter's fork buttons.
// Runs a frame after creation, when the screen is attached; an off-screen render never gets here.
function modalFocus(host, sheet) {
  if (!host.isConnected) return;
  for (const node of host.parentElement.children) {
    if (node !== host && !node.querySelector('[data-screen-fork]')) node.inert = true;
  }
  sheet.tabIndex = -1;
  sheet.focus({ preventScroll: true });
}

// Bottom sheet over Overlay/Scrim; `content` fills the Content slot. Props that exist only in code — components/README.md → «Только в коде».
export const Sheet = component('Organisms/Sheet', {
  variants: [{ Type: 'List' }, { Type: 'Modal' }],
  defaults: {
    listTitle: 'Withdraw from', modalTitle: 'Cash from Crédito is a cash advance', icon: 'Orange percent',
    modalBody: 'It works like a short loan: there is a fee, and interest starts on the day you withdraw.',
    showSecondaryAction: true, content: undefined, primaryLabel: 'Use Cuenta instead', secondaryLabel: 'Continue with Crédito',
    enter: false, wait: false, scrim: false, scrimHeld: false, scrimStays: false,
  },
}, ({ type, listTitle, modalTitle, icon, modalBody, showSecondaryAction, content, primaryLabel, secondaryLabel, enter, wait, scrim, scrimHeld, scrimStays, onClose, onPrimary, onSecondary }) => {
  const slot = h('div', { class: 'p-sheet__content' }, content ?? SAMPLE[type]());
  let sheet;
  const close = () => leave(sheet, scrimEl, onClose, scrimStays);
  const scrimEl = scrim ? h('div', { class: 'p-sheet__scrim', 'aria-hidden': 'true', onClick: onClose && close }) : null;
  if (type === 'List') {
    sheet = h('div', { class: 'p-sheet', role: 'dialog', 'aria-modal': scrim ? 'true' : null, 'aria-label': listTitle },
      h('span', { class: 'p-sheet__grabber' }),
      h('div', { class: 'p-sheet__head' }, h('span'), h('b', {}, listTitle),
        h('button', { type: 'button', class: 'p-sheet__close', 'aria-label': 'Close', onClick: onClose && close }, Icon({ name: 'Close' }))),
      slot, h('span', { class: 'p-sheet__home' }));
    stagger([...slot.children]);
    if (onClose) {
      sheet.dataset.draggable = '';
      swipeToClose(sheet, sheet.querySelectorAll('.p-sheet__grabber, .p-sheet__head'), scrimEl, close);
    }
  } else {
    const modalHead = h('div', { class: 'p-sheet__modal-head' },
      h('span', { class: 'p-sheet__icon' }, IconTile({ icon })), h('span', { class: 'p-sheet__title' }, modalTitle), h('span', { class: 'p-sheet__body' }, modalBody));
    const actions = h('div', { class: 'p-sheet__actions' },
      ButtonDark({ label: primaryLabel, onClick: onPrimary }),
      showSecondaryAction && ButtonSecondary({ label: secondaryLabel, onClick: onSecondary }));
    sheet = h('div', { class: 'p-sheet', role: 'dialog', 'aria-modal': scrim ? 'true' : null, 'aria-label': modalTitle }, modalHead, slot, actions, h('span', { class: 'p-sheet__home' }));
    stagger([modalHead, ...slot.children, actions]);
  }
  sheet.dataset.type = type;
  if (enter) for (const node of [sheet, scrimHeld ? null : scrimEl]) node?.setAttribute('data-enter', '');
  if (enter) sheet.setAttribute('data-rise', '');
  // `wait`: the sheet rises after another one, which goes down under it, is out of the way.
  if (enter && wait) sheet.style.setProperty('--sheet-wait', 'var(--motion-base-exit)');
  if (!scrimEl) return sheet;
  const host = h('div', { class: 'p-sheet-host' }, scrimEl, sheet);
  if (onClose) sheet.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  requestAnimationFrame(() => modalFocus(host, sheet));
  return host;
});
