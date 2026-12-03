import { textAtom } from '../lib/text.js';

export const TextTitle = textAtom('Atoms/Text/Title', {
  styles: ['Large', 'Widget'], tones: ['Primary', 'On dark'], textStyle: s => `Title/${s}`, text: 'QR cancelled',
});
