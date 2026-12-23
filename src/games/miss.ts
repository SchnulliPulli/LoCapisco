import { actions } from '../store';
import { ARTS, withArt, type Art, type W } from '@lang/games/words';
import type { Exercise } from '../types';

/** Falsche Antworten aus Spielen landen automatisch im Fehlertraining (Üben → Fehlertraining) */
const log = (ex: Exercise, src: string) => actions.logMistake(ex, src);

export const missWord = (w: W) =>
  log({ id: `vocab:${w.id}`, type: 'translate', direction: 'de-l2', prompt: w.de, answers: w.art ? [withArt(w), w.l2] : [w.l2] } as Exercise, 'Vokabeln');
export const missGender = (art: Art, l2: string, de: string) =>
  log({ id: `gender:${l2}`, type: 'choice', prompt: `___ ${l2} (${de})`, options: [...ARTS], answer: ARTS.indexOf(art as never) }, 'Vokabeln');
export const missForm = (inf: string, tense: string, who: string, ans: string) =>
  log({ id: `verb:${inf}|${tense}|${who}`, type: 'gap', text: `${who} ___ (${inf} · ${tense})`, answers: [[ans]] }, 'Verben');
export const missChoice = (id: string, prompt: string, options: string[], answer: number, why?: string, src = 'Grammatik') =>
  log({ id, type: 'choice', prompt, options, answer, explanation: why }, src);
export const missGap = (id: string, text: string, ans: string, why?: string, src = 'Rechtschreibung') =>
  log({ id, type: 'gap', text, answers: [[ans]], explanation: why }, src);
