import type { Level } from '../types';
import { compound, condizionale, congImpf, congPres, futuro, gerundio, gerundioPassato, impAffermativo, impNegativo, passatoRemoto, simple } from './conjugate';
import { PRONS, type Verb } from './verbs';

/** Alle Modi und Zeiten für den Verbentrainer. forms() liefert pro Person (0–5) die akzeptierten Lösungen; [] = gibt es nicht. */
export type Mood = 'Indicativo' | 'Condizionale' | 'Congiuntivo' | 'Imperativo' | 'Forme implicite';
export interface TenseDef { id: string; label: string; short: string; mood: Mood; level: Level; single?: boolean; forms: (v: Verb) => string[][] }
const only = (fs: string[]) => [fs, [], [], [], [], []];

export const TENSES: TenseDef[] = [
  // Indicativo
  { id: 'pres', label: 'Presente', short: 'Pres.', mood: 'Indicativo', level: 'A1', forms: (v) => simple(v, v.pres) },
  { id: 'perf', label: 'Passato prossimo', short: 'P. pross.', mood: 'Indicativo', level: 'A1', forms: (v) => compound(v, 'pres') },
  { id: 'impf', label: 'Imperfetto', short: 'Impf.', mood: 'Indicativo', level: 'A2', forms: (v) => simple(v, v.impf) },
  { id: 'indef', label: 'Passato remoto', short: 'P. rem.', mood: 'Indicativo', level: 'B1', forms: (v) => passatoRemoto(v).map((fs, i) => fs.map((f) => (v.pron ? `${PRONS[v.pron][i]} ${f}` : f))) },
  { id: 'plus', label: 'Trapassato prossimo', short: 'Trap. pross.', mood: 'Indicativo', level: 'B1', forms: (v) => compound(v, 'impf') },
  { id: 'ant', label: 'Trapassato remoto (literarisch)', short: 'Trap. rem.', mood: 'Indicativo', level: 'C2', forms: (v) => compound(v, 'rem') },
  { id: 'fut', label: 'Futuro semplice', short: 'Fut. I', mood: 'Indicativo', level: 'A2', forms: (v) => simple(v, futuro(v)) },
  { id: 'futperf', label: 'Futuro anteriore', short: 'Fut. II', mood: 'Indicativo', level: 'B2', forms: (v) => compound(v, 'fut') },
  // Condizionale
  { id: 'cond', label: 'Condizionale presente', short: 'Kond. I', mood: 'Condizionale', level: 'B1', forms: (v) => simple(v, condizionale(v)) },
  { id: 'condperf', label: 'Condizionale passato', short: 'Kond. II', mood: 'Condizionale', level: 'B2', forms: (v) => compound(v, 'cond') },
  // Congiuntivo
  { id: 'spres', label: 'Congiuntivo presente', short: 'Cong. Pres.', mood: 'Congiuntivo', level: 'B1', forms: (v) => simple(v, congPres(v)) },
  { id: 'sperf', label: 'Congiuntivo passato', short: 'Cong. Pass.', mood: 'Congiuntivo', level: 'B2', forms: (v) => compound(v, 'cong') },
  { id: 'simpf', label: 'Congiuntivo imperfetto', short: 'Cong. Impf.', mood: 'Congiuntivo', level: 'B2', forms: (v) => simple(v, congImpf(v)) },
  { id: 'splus', label: 'Congiuntivo trapassato', short: 'Cong. Trap.', mood: 'Congiuntivo', level: 'B2', forms: (v) => compound(v, 'congi') },
  // Imperativo
  { id: 'impa', label: 'Imperativo affermativo', short: 'Imp. +', mood: 'Imperativo', level: 'A2', forms: impAffermativo },
  { id: 'impn', label: 'Imperativo negativo', short: 'Imp. –', mood: 'Imperativo', level: 'B1', forms: impNegativo },
  // Forme implicite
  { id: 'ger', label: 'Gerundio presente', short: 'Ger.', mood: 'Forme implicite', level: 'A2', single: true, forms: (v) => only([gerundio(v)]) },
  { id: 'gerp', label: 'Gerundio passato', short: 'Ger. pass.', mood: 'Forme implicite', level: 'C1', single: true, forms: (v) => only(gerundioPassato(v)) },
  { id: 'part', label: 'Participio passato', short: 'Part.', mood: 'Forme implicite', level: 'A2', single: true, forms: (v) => only([v.part]) },
];
export const MOODS: Mood[] = ['Indicativo', 'Condizionale', 'Congiuntivo', 'Imperativo', 'Forme implicite'];
export const tenseById = (id: string) => TENSES.find((t) => t.id === id);
export const IMP_PERSONS = ['', 'tu', 'Lei', 'noi', 'voi', 'Loro'];
