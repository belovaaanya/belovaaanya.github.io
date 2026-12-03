import { h, css, component } from '../lib/core.js';
import { TextTitle } from './text-title.js';
import { TextBody } from './text-body.js';

css('text-heading', `
.p-heading { display: flex; flex-direction: column; }
.p-heading[data-type=Result] { gap: 8px; text-align: center; }
.p-heading[data-type=Screen] { gap: 6px; }
.p-heading[data-type="On dark"] { gap: 9px; text-align: center; }
`);

// Title in Title/Large and Subtitle in Body; Result and On dark are centered.
export const TextHeading = component('Atoms/Text/Heading', {
  variants: [{ Type: 'Result' }, { Type: 'Screen' }, { Type: 'On dark' }],
  defaults: { title: 'QR cancelled', subtitle: 'Hold released · $1,000 is available again in Cuenta', showSubtitle: true },
}, ({ type, title, subtitle, showSubtitle }) => {
  const dark = type === 'On dark';
  const el = h('div', { class: 'p-heading' },
    TextTitle({ style: 'Large', tone: dark ? 'On dark' : 'Primary', text: title, tag: 'h1' }),
    showSubtitle && TextBody({ style: 'Body', tone: dark ? 'On dark secondary' : 'Secondary', text: subtitle, tag: 'p' }));
  el.dataset.type = type;
  return el;
});
