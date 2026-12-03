import { textAtom } from '../lib/text.js';

export const TextBody = textAtom('Atoms/Text/Body', {
  styles: ['Headline', 'Body', 'Headline bold', 'Subhead'], tones: ['Primary', 'Secondary', 'On dark', 'On dark secondary'],
  textStyle: s => (s === 'Headline bold' ? 'Headline/Bold' : s), text: 'Your QR works at any Plata ATM',
});
