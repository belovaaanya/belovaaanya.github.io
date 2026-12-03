// Numeric text transition of an amount, as SwiftUI .contentTransition(.numericText(value:)), ADR-0046 → «Счётчик суммы».
import { h, css } from './core.js';
import { motionMs, motionEase, reducedMotion } from './motion.js';

const SHOWN_WAIT_FRAMES = 10;
// A changed glyph travels this share of its height and blurs by this share of the font size: values of ADR-0046.
const TRAVEL = 0.5, BLUR = 0.12, SHRINK = 0.85;

css('roll', `
.p-roll { position: relative; }
.p-roll__glyph { display: inline-block; white-space: pre; }
.p-roll__gone { position: absolute; left: 0; top: 0; pointer-events: none; }
.p-roll__measure { position: absolute; left: 0; right: 0; top: 0; visibility: hidden; white-space: nowrap; }
`);

// Keys pair the glyphs of the old and the new text: a digit by its place — from the right for a preset, from the left for
// typing, so the typed digit is the one that comes — a comma by the digits after it, so it glides with its group.
function keyed(text, from) {
  const [, prefix, body] = text.match(/^(\D*)(.*)$/s);
  const digits = body.replace(/\D/g, '').length;
  let seen = 0;
  return [...prefix].map((c, i) => ({ c, key: `p${i}` })).concat([...body].map(c => {
    if (!/\d/.test(c)) return { c, key: `c${digits - seen}` };
    const key = `d${from === 'left' ? seen : digits - 1 - seen}`;
    seen++;
    return { c, key };
  }));
}

const value = text => Number(text.replace(/\D/g, ''));
const glyphs = (chars, cls = 'p-roll__glyph') => chars.map(({ c }) => h('span', { class: cls }, c));

// Replaces the text of `node` with glyphs that move from `from` to `to` and puts the plain text back when they settle.
// `align` is 'right' (a preset: places stay) or 'left' (typing: the digits typed before stay). Reduce Motion, another
// prefix or a node that never shows: the new text at once.
export function rollText(node, from, to, align = 'right') {
  if (!from || from === to || reducedMotion() || from.match(/^\D*/)[0] !== to.match(/^\D*/)[0]) return;
  const up = value(to) > value(from);
  const was = keyed(from, align), now = keyed(to, align);
  const oldBy = new Map(was.map((g, i) => [g.key, i]));
  const newEls = glyphs(now), oldEls = glyphs(was);
  const measure = h('span', { class: 'p-roll__measure', 'aria-hidden': 'true' }, oldEls);
  node.classList.add('p-roll');
  node.replaceChildren(...newEls, measure);
  const done = () => { node.classList.remove('p-roll'); node.replaceChildren(to); };

  const start = () => {
    const base = node.getBoundingClientRect();
    // The device frame may be scaled: rects come in screen px, moves go in the node's own px.
    const k = node.offsetWidth / base.width || 1;
    const at = el => { const r = el.getBoundingClientRect(); return { x: (r.left - base.left) * k, y: (r.top - base.top) * k }; };
    const oldAt = oldEls.map(at), newAt = newEls.map(at);
    measure.remove();
    const size = parseFloat(getComputedStyle(node).fontSize);
    const rise = `${(up ? 1 : -1) * TRAVEL * 100}%`, blur = `blur(${BLUR * size}px)`;
    const duration = motionMs('--motion-emphasis'), easing = motionEase('--ease-swift');
    const runs = [];
    const run = (el, frames) => runs.push(el.animate(frames, { duration, easing, fill: 'both' }));
    const away = (dx, y) => `translate(${dx}px, ${y}) scale(${SHRINK})`;
    // A glyph that stays glides from its old place; a new glyph rises from below on the way up and drops in from above on the way down.
    let dxBefore = 0;
    const shift = new Array(now.length);
    for (let i = now.length - 1; i >= 0; i--) {
      const j = oldBy.get(now[i].key);
      shift[i] = j === undefined ? dxBefore : oldAt[j].x - newAt[i].x;
      dxBefore = shift[i];
    }
    now.forEach((g, i) => {
      const j = oldBy.get(g.key), dx = shift[i];
      if (j !== undefined && was[j].c === g.c) {
        if (Math.abs(dx) > 0.5) run(newEls[i], [{ transform: `translateX(${dx}px)` }, { transform: 'none' }]);
        return;
      }
      run(newEls[i], [
        { transform: away(dx, rise), opacity: 0, filter: blur },
        { opacity: 1, filter: 'blur(0px)', offset: 0.7 },
        { transform: 'none', opacity: 1, filter: 'blur(0px)' }]);
    });
    // An old glyph that changed or went leaves the other way, gliding with its place, and is gone by the middle.
    const newBy = new Map(now.map((g, i) => [g.key, i]));
    was.forEach((g, j) => {
      const i = newBy.get(g.key);
      if (i !== undefined && now[i].c === g.c) return;
      const dx = i === undefined ? 0 : newAt[i].x - oldAt[j].x;
      const gone = h('span', { class: 'p-roll__glyph p-roll__gone', 'aria-hidden': 'true' }, g.c);
      gone.style.left = `${oldAt[j].x}px`; gone.style.top = `${oldAt[j].y}px`;
      node.append(gone);
      run(gone, [
        { transform: 'none', opacity: 1, filter: 'blur(0px)' },
        { opacity: 0, filter: blur, offset: 0.5 },
        { transform: away(dx, `${up ? -TRAVEL * 100 : TRAVEL * 100}%`), opacity: 0, filter: blur }]);
    });
    Promise.all(runs.map(a => a.finished)).then(done, () => {});
  };
  let frames = 0;
  const wait = () => {
    if (node.isConnected) start();
    else if (++frames < SHOWN_WAIT_FRAMES) requestAnimationFrame(wait);
    else done();
  };
  requestAnimationFrame(wait);
}
