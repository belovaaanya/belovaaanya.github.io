export const HINT_EVENT = 'proto:hint';

const labelOf = el => el.getAttribute('aria-label') || el.textContent.trim();

// Asks the stage for a prototype hint over `el` (ADR-0057).
export function hint(el, line) {
  el.dispatchEvent(new CustomEvent(HINT_EVENT, { bubbles: true, detail: { line } }));
}

// A button that leads nowhere asks the stage for a prototype hint (ADR-0057): the line says what it would do, `data-would-do` or the label.
export function deadEnd(el, line) {
  if (line) el.dataset.wouldDo = line;
  el.dataset.inert = '';
  el.addEventListener('click', () => hint(el, el.dataset.wouldDo || labelOf(el)));
  return el;
}

export const NOTICE_EVENT = 'proto:notice';

// A live screen tells the presenter what it can do or just did, above the phone (ADR-0071): `data-notice` on its root, refreshed by `proto:notice`.
export function notice(root, line) {
  root.dataset.notice = line;
  root.dispatchEvent(new Event(NOTICE_EVENT, { bubbles: true }));
}
