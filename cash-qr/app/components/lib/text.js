import { h, css, component, product, slug } from './core.js';
import { rollText } from './roll.js';

css('text', `.p-text { margin: 0; overflow-wrap: break-word; }`);

export const TONE = {
  Primary: 'var(--plata-ink)', Secondary: 'var(--plata-gray-600)', Error: 'var(--plata-red-500)',
  'On dark': 'var(--plata-white)', 'On dark secondary': 'var(--plata-on-dark-secondary)',
};

// Atoms/Text/*: a block in a library text style that fills its container and wraps, as a Fill instance; `rolls` adds `rollFrom` and `rollTyped`.
export function textAtom(figmaName, { styles, tones, textStyle, text, toneColor = TONE, rolls = false }) {
  return component(figmaName, {
    variants: product({ Style: styles, Tone: tones }),
    defaults: { text, tag: 'div', align: undefined, color: undefined, ...(rolls && { rollFrom: undefined, rollTyped: false }) },
  }, ({ style, tone, text: content, tag, align, color, rollFrom, rollTyped }) => {
    const node = h(tag, {
      class: ['p-text', `plata-text-${slug(textStyle(style))}`],
      style: { color: color || toneColor[tone], ...(align && { textAlign: align }) },
    }, content);
    if (rollFrom) rollText(node, rollFrom, content, rollTyped ? 'left' : 'right');
    return node;
  });
}
