import { h, css, component } from '../lib/core.js';
import { ButtonAtmGlass } from '../atoms/button-atm-glass.js';
import { TextAtm } from '../atoms/text-atm.js';
import { CodeField } from '../molecules/code-field.js';
import banners from '../assets/atm-banner.js';

const asset = name => new URL(`../assets/${name}`, import.meta.url).href;

// The one portrait of the ATM UI: A1 draws it full-bleed, the other steps crop it into the banner.
export const ATM_PORTRAIT = banners.portrait;

css('atm-screen', `
.p-atm-screen { position: relative; display: flex; flex-direction: column; align-items: center; gap: var(--plata-space-side); box-sizing: border-box;
  width: 540px; height: 960px; padding: 30px; overflow: hidden; background: var(--plata-atm-bg); color: var(--plata-atm-text); }
.p-atm-screen__glow { position: absolute; inset: 0; width: 540px; height: 960px; pointer-events: none; }
.p-atm-screen__banner { position: relative; flex: none; width: 480px; height: 525px; overflow: hidden; border-radius: 30px; background: var(--plata-ink); }
.p-atm-screen__banner::before { content: ''; position: absolute; left: 0; top: 0; width: 480px; height: 685px; background: var(--portrait) 0 0 / 100% 100% no-repeat; }
.p-atm-screen__chips { position: relative; display: flex; flex: none; gap: 10px; width: 100%; height: 26px; }
.p-atm-screen__chip { display: flex; align-items: center; justify-content: center; box-sizing: border-box; height: 100%; padding: 7px 10px; border-radius: 250px;
  background: var(--plata-fill-glass-surface); box-shadow: inset 0 0 0 0.25px rgb(255 255 255 / 0.4);
  -webkit-backdrop-filter: var(--plata-effect-glass-blur-backdrop); backdrop-filter: var(--plata-effect-glass-blur-backdrop);
  color: var(--plata-atm-text); font: var(--plata-text-atm-button-small); font-size: 10px; line-height: 12px; letter-spacing: 0; }
.p-atm-screen__zone { position: relative; display: flex; flex: 1 1 0; flex-direction: column; align-items: center; justify-content: center; gap: var(--plata-space-m);
  width: 100%; min-height: 0; overflow: hidden; text-align: center; }
.p-atm-screen__zone > * { flex: none; }
/* Take cash and Notice share one top: the title stands where A4's centred block puts it on the frame, so A4, A8 and A15 swap words, not places. */
.p-atm-screen:is([data-step='Take cash'], [data-step=Notice]) > .p-atm-screen__zone { justify-content: flex-start; padding-top: 53px; }
.p-atm-screen__title { position: relative; margin: 0; width: 100%; white-space: pre-line; }
.p-atm-screen__request { display: flex; align-items: center; gap: var(--plata-space-xl); }
.p-atm-screen__phone { position: relative; flex: none; box-sizing: border-box; width: 90px; height: 116px; border: 1px solid rgb(255 255 255 / 0.4); border-radius: 18px;
  background: linear-gradient(234.4deg, rgb(255 255 255 / 0.04) 19.6%, rgb(255 255 255 / 0.12) 87.2%);
  -webkit-backdrop-filter: var(--plata-effect-glass-blur-backdrop); backdrop-filter: var(--plata-effect-glass-blur-backdrop); }
.p-atm-screen__phone[data-tall] { height: 148px; }
.p-atm-screen__phone::before { content: ''; position: absolute; left: 32px; top: 5px; width: 24px; height: 6px; border-radius: 3px; background: var(--plata-white); }
.p-atm-screen__phone-qr { position: absolute; left: 14px; top: 23px; width: 60px; height: 60px; border-radius: 8px; background: var(--plata-fill-glass-qr-plate); }
.p-atm-screen__phone-qr img { position: absolute; left: 4px; top: 4px; display: block; }
.p-atm-screen__phone-amount { position: absolute; left: 44px; top: 89px; width: 90px; margin: 0; transform: translateX(-50%); text-align: center; color: var(--plata-white);
  font: var(--plata-text-footnote-strong); letter-spacing: var(--plata-text-footnote-strong-tracking); }
.p-atm-screen__tile { position: relative; flex: none; width: var(--s); height: var(--s); }
.p-atm-screen__tile::before { content: ''; position: absolute; inset: 0; border-radius: calc(var(--s) * 0.3333); filter: blur(5px); pointer-events: none;
  background: radial-gradient(circle calc(var(--s) * 0.79) at 49% 49%, #ff3d17, #ff5c23 37%, #ff7a2f 74%); box-shadow: inset -2px 2px 8px #ff9f6e; }
.p-atm-screen__tile > img { position: absolute; display: block; }
.p-atm-screen__phone > .p-atm-screen__tile { position: absolute; left: 20px; top: 49px; }
.p-atm-screen__phone > .p-atm-screen__tile > img { left: 10px; top: 10px; }
.p-atm-screen__details { display: flex; flex-direction: column; align-items: flex-start; gap: var(--plata-space-s); }
.p-atm-screen__status { box-sizing: border-box; padding: 6px 14px; border-radius: var(--plata-radius-full); background: var(--plata-atm-glow);
  color: var(--plata-white); font: var(--plata-text-atm-status); letter-spacing: var(--plata-text-atm-status-tracking); white-space: nowrap; font-variant-numeric: tabular-nums; }
[data-live] > .p-atm-screen__zone > .p-atm-screen__arrows { animation: p-atm-pulse 1000ms var(--ease-in-out) infinite; }
.p-atm-screen__arrows > img { left: 8px; top: 8px; }
.p-atm-screen__bar { width: 240px; height: 4px; border-radius: 2px; background: linear-gradient(180deg, var(--plata-orange-400), var(--plata-orange-600));
  box-shadow: 0 0 18px rgb(255 92 26 / 0.45); transform-origin: left center; }
[data-live] > .p-atm-screen__zone > .p-atm-screen__bar { animation: p-atm-drain var(--bar-s, 30s) linear forwards; }
.p-atm-screen__hint { margin: 0; white-space: pre-line; }
.p-atm-screen__actions { display: flex; flex: none; gap: var(--plata-space-m); }
.p-atm-screen__actions .p-btn-atm-glass__tile { display: none; }
.p-atm-screen__actions .p-btn-atm-glass { white-space: nowrap; }
.p-atm-screen__phone::after { content: ''; position: absolute; inset: -1px; border-radius: inherit; background: rgb(255 122 47 / 0.9); opacity: 0; pointer-events: none; }
.p-atm-screen__phone[data-hit]::after { animation: p-atm-hit var(--motion-emphasis) var(--ease-out); }
.p-atm-screen[data-still] *, .p-atm-screen[data-still] *::after { animation: none !important; }
@keyframes p-atm-hit { from { opacity: 1; } to { opacity: 0; } }
@keyframes p-atm-pulse { 0%, 100% { opacity: 0.35; transform: translateY(-3px); } 50% { opacity: 1; transform: translateY(3px); } }
@keyframes p-atm-drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) {
  [data-live] > .p-atm-screen__zone > .p-atm-screen__arrows, .p-atm-screen__phone[data-hit]::after { animation: none; }
  .p-atm-screen__arrows { opacity: 1; }
}
`);

const text = (style, tone, content, extra = {}) => TextAtm({ style, tone, text: content, ...extra });
const tile = (size, icon, className) => h('span', { class: ['p-atm-screen__tile', className], style: { '--s': `${size}px` } }, h('img', { src: asset(icon), alt: '' }));
const phoneIllustration = (kind, amount) => {
  const phone = h('div', { class: 'p-atm-screen__phone', 'data-part': 'phone', 'data-tall': kind === 'QR' ? undefined : '' });
  if (kind === 'QR') phone.append(
    h('div', { class: 'p-atm-screen__phone-qr' }, h('img', { src: asset('atm-phone-qr.svg'), alt: '', width: 52, height: 52 })),
    h('p', { class: 'p-atm-screen__phone-amount' }, amount));
  if (kind === 'Face ID') phone.append(tile(48, 'atm-face-id.svg'));
  return phone;
};

// Steps after the main screen A1 (design-system.md → «Organisms»): Scan A2, Confirm A3 and A14, Take cash A4, Notice A8 and A15, Code A16. Every step is the same banner, ENG / Support and glass action; the bottom zone differs.
export const AtmScreen = component('Organisms/ATM screen', {
  variants: [{ Step: 'Scan' }, { Step: 'Confirm' }, { Step: 'Take cash' }, { Step: 'Notice' }, { Step: 'Code' }],
  defaults: {
    language: 'ESP', title: undefined, amount: '$1,000', place: 'Plata ATM · Polanco', status: 'Waiting · 0:52', phone: 'Face ID',
    hint: undefined, barSeconds: 30, still: false, content: undefined, actionLabel: undefined, secondaryLabel: undefined, actionWouldDo: undefined, secondaryWouldDo: undefined,
  },
}, ({ step, language, title, amount, place, status, phone, hint, barSeconds, still, content, actionLabel, secondaryLabel, actionWouldDo, secondaryWouldDo, onAction, onSecondary }) => {
  const copy = {
    Scan: { title: 'Show your QR to the scanner', hint: 'Scanner is right below the screen', action: 'Back' },
    Confirm: { title: 'Confirm on your phone', hint: 'Phone offline?', action: 'Cancel' },
    'Take cash': { title: 'Take your cash', hint: 'Take your cash within 30 seconds', action: 'Done' },
    Notice: { title: 'We’re checking\nyour withdrawal', hint: 'See the Plata app for updates', action: 'Exit' },
    Code: { title: 'Enter the code on the ATM', hint: undefined, action: 'Cancel' },
  }[step];
  const heading = text('Instruction', 'Strong', title ?? copy.title, { tag: 'p' });
  heading.classList.add('p-atm-screen__title');
  const line = hint ?? copy.hint;
  const hintEl = line && text(step === 'Notice' ? 'Status' : 'Body', 'Primary', line, { tag: 'p' });
  hintEl?.classList.add('p-atm-screen__hint');

  const zone = {
    Scan: () => [heading, phoneIllustration('QR', amount), tile(36, 'atm-scanner-arrow.svg', 'p-atm-screen__arrows'), hintEl],
    Confirm: () => [heading,
      h('div', { class: 'p-atm-screen__request' }, phoneIllustration(phone),
        h('div', { class: 'p-atm-screen__details' }, text('Amount', 'Strong', amount, { tag: 'p' }), text('Body', 'Primary', place, { tag: 'p' }),
          h('span', { class: 'p-atm-screen__status', 'data-part': 'status' }, status))),
      hintEl],
    'Take cash': () => [heading, text('Amount', 'Strong', amount, { tag: 'p' }),
      h('div', { class: 'p-atm-screen__bar', 'data-part': 'bar', style: { '--bar-s': `${barSeconds}s` } }), hintEl],
    Notice: () => [heading, hintEl],
    Code: () => [heading, content ?? CodeField({ state: 'Empty', surface: 'ATM' }), hintEl],
  }[step]();

  const actions = h('div', { class: 'p-atm-screen__actions' },
    secondaryLabel && ButtonAtmGlass({ size: 'Large', label: secondaryLabel, wouldDo: secondaryWouldDo, onClick: onSecondary }),
    ButtonAtmGlass({ size: 'Large', label: actionLabel ?? copy.action, wouldDo: actionWouldDo, onClick: onAction }));
  actions.firstChild.dataset.part = secondaryLabel ? 'secondary' : 'action';
  actions.lastChild.dataset.part = 'action';

  const banner = h('div', { class: 'p-atm-screen__banner', role: 'img', 'aria-label': 'Plata ATM banner' });
  banner.style.setProperty('--portrait', `url("${ATM_PORTRAIT}")`);
  const el = h('div', { class: 'p-atm-screen' },
    h('img', { class: 'p-atm-screen__glow', src: asset('atm-glow.svg'), alt: '' }),
    banner,
    h('div', { class: 'p-atm-screen__chips' }, h('span', { class: 'p-atm-screen__chip' }, language), h('span', { class: 'p-atm-screen__chip' }, 'Support')),
    h('div', { class: 'p-atm-screen__zone' }, zone),
    actions);
  el.dataset.step = step;
  if (still) el.dataset.still = '';
  else requestAnimationFrame(() => Promise.allSettled(document.getAnimations().filter(a => a.effect?.target?.contains(el)).map(a => a.finished)).then(() => { el.dataset.live = ''; }));
  return el;
});
