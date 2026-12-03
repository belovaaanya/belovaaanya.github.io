import { h, css, component } from '../lib/core.js';
import { motionMs, reducedMotion } from '../lib/motion.js';

css('plain-words', `
.p-plain-words { display: flex; flex-direction: column; align-items: flex-start; gap: var(--plata-space-s); width: 100%; color: var(--plata-white); }
.p-plain-words__amount { white-space: nowrap; font: var(--plata-text-amount-entry); letter-spacing: var(--plata-text-amount-entry-tracking); }
.p-plain-words__lines { display: flex; flex-direction: column; align-items: flex-start; width: 100%; overflow: hidden;
  font: var(--plata-text-title-large); letter-spacing: var(--plata-text-title-large-tracking); }
.p-plain-words__row { display: flex; gap: var(--plata-space-s); white-space: nowrap; overflow: hidden; }
.p-plain-words__dim { color: var(--plata-on-dark-tertiary); }
.p-plain-words[data-time-line=Countdown] .p-plain-words__time { color: var(--plata-orange-500); }
`);

// Status line change of Plain Words: the old line leaves 6 px up with blur 4, the new one enters from 6 px below 130 ms later; shift and blur 320 ms — motion.md, scene 3.
css('plain-words-motion', `
.p-plain-words__time { font-variant-numeric: tabular-nums; }
.p-plain-words__status { display: grid; }
.p-plain-words__status > span { grid-area: 1 / 1; white-space: nowrap;
  transition: opacity var(--motion-quick) var(--ease-out), transform 320ms var(--ease-swift), filter 320ms var(--ease-out); }
.p-plain-words__status > [data-leaving] { opacity: 0; transform: translateY(-6px); filter: blur(4px); transition-timing-function: var(--ease-in), var(--ease-swift), var(--ease-out); }
.p-plain-words__status > [data-waiting] { opacity: 0; transform: translateY(6px); filter: blur(4px); }
@media (prefers-reduced-motion: reduce) {
  .p-plain-words__status > span { transition: opacity var(--motion-quick) var(--ease-out); }
  .p-plain-words__status > [data-leaving], .p-plain-words__status > [data-waiting] { transform: none; filter: none; }
}
`);

const ENTER_DELAY_MS = 130;
const SHIFT_MS = 320;
const SHOWN_WAIT_FRAMES = 10;

// Runs `start` two frames after `node` is on the page, so the first state is painted and the change transitions; a node that never shows gives up.
function whenShown(node, start) {
  let frames = 0;
  const wait = () => {
    if (node.isConnected) requestAnimationFrame(() => requestAnimationFrame(start));
    else if (++frames < SHOWN_WAIT_FRAMES) requestAnimationFrame(wait);
  };
  requestAnimationFrame(wait);
}

function changeStatus(leaving, entering, onShown) {
  delete leaving.dataset.current;
  leaving.dataset.leaving = '';
  leaving.setAttribute('aria-hidden', 'true');
  leaving.addEventListener('transitionend', () => leaving.remove(), { once: true });
  const enter = () => { delete entering.dataset.waiting; entering.dataset.current = ''; entering.removeAttribute('aria-hidden'); };
  const reduced = reducedMotion();
  if (reduced) enter();
  else setTimeout(enter, ENTER_DELAY_MS);
  if (onShown) setTimeout(onShown, reduced ? motionMs('--motion-quick') : ENTER_DELAY_MS + SHIFT_MS);
}

const toSeconds = time => time.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
function formatLike(time, seconds) {
  const pad = n => String(n).padStart(2, '0');
  const [hours, minutes, secs] = [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60];
  return time.split(':').length === 3 ? `${hours}:${pad(minutes)}:${pad(secs)}` : `${Math.floor(seconds / 60)}:${pad(secs)}`;
}

// Counts the time down once a second; stops at zero or once the words leave the page.
function tick(node, timeEl) {
  let left = toSeconds(timeEl.textContent);
  let shown = false, waits = 0;
  const step = () => {
    if (node.isConnected) shown = true;
    else if (shown || ++waits > 3) return;
    if (shown && left > 0) timeEl.textContent = formatLike(timeEl.textContent, --left);
    if (left > 0) setTimeout(step, 1000);
  };
  setTimeout(step, 1000);
}

export const PlainWords = component('Molecules/Plain words', {
  variants: [{ 'Time line': 'Countdown' }, { 'Time line': 'Plain' }],
  defaults: {
    amount: '$1,000', lead: 'from', account: 'Cuenta.', time: '23:41:07', timeTail: 'left.', status: 'Ready when you are.',
    showTimeLine: true, showStatus: true, ticking: false,
  },
}, ({ timeLine, amount, lead, account, time, timeTail, status, showTimeLine, showStatus, statusFrom, onStatusShown, ticking }) => {
  const timeEl = h('span', { class: 'p-plain-words__time' }, time);
  const changing = statusFrom && statusFrom !== status;
  const current = h('span', { 'data-current': !changing, 'data-waiting': changing, 'aria-hidden': changing && 'true' }, status);
  const before = changing && h('span', { 'data-current': true }, statusFrom);
  const node = h('div', { class: 'p-plain-words', 'data-time-line': timeLine },
    h('span', { class: 'p-plain-words__amount' }, amount),
    h('span', { class: 'p-plain-words__lines' },
      h('span', { class: 'p-plain-words__row' }, h('span', { class: 'p-plain-words__dim' }, lead), h('span', {}, account)),
      showTimeLine && h('span', { class: 'p-plain-words__row' },
        timeEl,
        timeLine === 'Countdown' && h('span', { class: 'p-plain-words__dim' }, timeTail)),
      showStatus && h('span', { class: 'p-plain-words__status' }, before, current)));
  if (changing && showStatus) whenShown(node, () => changeStatus(before, current, onStatusShown));
  if (ticking && showTimeLine) tick(node, timeEl);
  return node;
});
