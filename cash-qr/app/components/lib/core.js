// Shared helpers for library components: DOM builder, one-time CSS injection, component metadata.

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') el.className = Array.isArray(value) ? value.filter(Boolean).join(' ') : value;
    else if (key === 'style' && typeof value === 'object') {
      for (const [prop, v] of Object.entries(value)) {
        if (v === undefined || v === null) continue;
        if (prop.startsWith('--')) el.style.setProperty(prop, v);
        else el.style[prop] = v;
      }
    }
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child === undefined || child === null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

const injected = new Set();
export function css(id, text) {
  if (injected.has(id) || typeof document === 'undefined') return;
  injected.add(id);
  document.head.append(h('style', { 'data-component-css': id }, text));
}

// Every combination of variant options: product({ Size: ['Large', 'Small'] }) → [{ Size: 'Large' }, …].
export function product(options) {
  return Object.entries(options).reduce(
    (combos, [prop, values]) => combos.flatMap(combo => values.map(value => ({ ...combo, [prop]: value }))),
    [{}],
  );
}

// Contract of figmaName, variants and defaults — prototype/app/components/README.md → «Метаданные».
export function component(figmaName, { variants = [{}], defaults = {} }, render) {
  const propsOf = variant => Object.fromEntries(Object.entries(variant).map(([k, v]) => [camel(k), v]));
  const make = (props = {}) => {
    const given = Object.fromEntries(Object.entries(props).filter(([, v]) => v != null));
    const exact = { ...propsOf(variants[0]), ...defaults, ...given };
    // A variant prop left out takes its value from the first variant with the given ones, as Figma resolves a swap.
    const variant = variants.find(v => Object.entries(v).every(([k, val]) => exact[camel(k)] === val))
      ?? variants.find(v => Object.entries(v).every(([k, val]) => !Object.hasOwn(given, camel(k)) || given[camel(k)] === val));
    if (!variant) throw new Error(`${figmaName}: no variant ${JSON.stringify(props)}`);
    const full = { ...propsOf(variant), ...defaults, ...given };
    const el = render(full);
    if (given.wouldDo) el.dataset.wouldDo = given.wouldDo;
    el.dataset.figma = figmaName;
    if (Object.keys(variant).length) el.dataset.variant = variantName(variant);
    return el;
  };
  make.figmaName = figmaName;
  make.variants = variants;
  make.defaults = defaults;
  make.propsOf = propsOf;
  return make;
}

export function camel(figmaProp) {
  return figmaProp.toLowerCase().replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase());
}

export function variantName(variant) {
  return Object.entries(variant).map(([k, v]) => `${k}=${v}`).join(', ');
}

export function slug(value) {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// A tappable card that is not a <button>: role, focus and Enter/Space; nothing without a handler.
export function pressable(onClick) {
  if (!onClick) return {};
  return { role: 'button', tabindex: 0, onClick, onKeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } } };
}
