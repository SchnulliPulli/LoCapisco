import { actions } from '../store';
import { ARTS, withArt, type Art, type W } from './pool';
import type { Exercise } from '../types';

/** Falsche Antworten aus Spielen landen automatisch im Fehlertraining (Üben → Fehlertraining) */
const log = (ex: Exercise, src: string) => actions.logMistake(ex, src);

export const missWord = (w: W) =>
  log({ id: `vocab:${w.id}`, type: 'translate', direction: 'de-it', prompt: w.de, answers: w.art ? [withArt(w), w.it] : [w.it] } as Exercise, 'Vokabeln');
export const missGender = (art: Art, ita: string, de: string) =>
  log({ id: `gender:${ita}`, type: 'choice', prompt: `___ ${ita} (${de})`, options: [...ARTS], answer: ARTS.indexOf(art) }, 'Vokabeln');
export const missForm = (inf: string, tense: string, who: string, ans: string) =>
  log({ id: `verb:${inf}|${tense}|${who}`, type: 'gap', text: `${who} ___ (${inf} · ${tense})`, answers: [[ans]] }, 'Verben');
export const missChoice = (id: string, prompt: string, options: string[], answer: number, why?: string, src = 'Grammatik') =>
  log({ id, type: 'choice', prompt, options, answer, explanation: why }, src);
export const missTilde = (word: string, prompt: string, options: string[], answer: number, why?: string) =>
  missChoice(`tilde:${word}`, prompt, options, answer, why, 'Rechtschreibung');
