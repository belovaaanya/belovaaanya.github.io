import { textAtom } from '../lib/text.js';

export const TextAtm = textAtom('Atoms/Text/ATM', {
  styles: ['Amount', 'Instruction', 'Status', 'Body', 'Code', 'Caption'], tones: ['Primary', 'Strong'],
  textStyle: s => `ATM/${s}`, text: '$1,000 · Plata ATM Polanco',
  toneColor: { Primary: 'var(--plata-atm-text)', Strong: 'var(--plata-atm-text-strong)' },
});
