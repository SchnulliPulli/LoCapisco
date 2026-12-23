import type { Verb } from '../content/verbs';

/** Infinitiv eines Vokabeleintrags */
export const INFINITIVE = /^[a-zàèéìòù]+([aei]re|rre|rsi|rsene|rsela|rcela)$/;
export const isIrregular = (v: Verb) => v.group === 'irregular';
export const TOKEN = /[A-Za-zÀ-ÿ]+(?:-[A-Za-zÀ-ÿ]+)*/g;
export const STOP_L2 = new Set('il lo la l i gli le un uno una e ed o di a da in con su per tra fra del dello della dell dei degli delle al allo alla all ai agli alle dal dallo dalla dall dai dagli dalle nel nello nella nell nei negli nelle sul sullo sulla sull sui sugli sulle che non mi ti si ci vi ne me te se ce ve li mio tuo suo c d gia molto piu ma'.split(' '));
