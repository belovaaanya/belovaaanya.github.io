import { textAtom } from '../lib/text.js';

export const TextCaption = textAtom('Atoms/Text/Caption', {
  styles: ['Footnote', 'Footnote strong', 'Overline'], tones: ['Primary', 'Secondary', 'On dark', 'On dark secondary'],
  textStyle: s => (s === 'Footnote strong' ? 'Footnote/Strong' : s), text: 'Updated 5 min ago',
});
