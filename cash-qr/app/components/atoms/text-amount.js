import { textAtom } from '../lib/text.js';

export const TextAmount = textAtom('Atoms/Text/Amount', {
  styles: ['Entry', 'Confirm', 'Ticket', 'Balance', 'Code', 'Hero'], tones: ['Primary', 'Error', 'On dark'],
  textStyle: s => `Amount/${s}`, text: '$1,000', rolls: true,
});
