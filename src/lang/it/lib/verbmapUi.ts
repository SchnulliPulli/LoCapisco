import type { Mood, TenseDef } from '../content/tenses';
import { verbByInf, type Verb } from '../content/verbs';

/** markiert einen Oberflächentext */
const mark = (s: string) => s;
export type Branch = Mood | 'Perifrasi';
export const COLORS: Record<Branch, string> = { Indicativo: '#3d7be0', Condizionale: '#2a9fb8', Congiuntivo: '#8b4fd6', Imperativo: '#e2603f', 'Forme implicite': '#1f9d74', 'Perifrasi': '#d99a1e' };
export const BRANCH_DE: Record<Branch, string> = { Indicativo: 'Wirklichkeit', Condizionale: 'Möglichkeit, Höflichkeit', Congiuntivo: 'Wunsch, Zweifel, Meinung', Imperativo: 'Aufforderung', 'Forme implicite': 'Infinite Formen', 'Perifrasi': 'Umschreibungen' };
export const label = (t: TenseDef) => t.label.replace(/ \(.*\)$/, '').replace(/^Congiuntivo /, 'Cong. ').replace(/^Condizionale /, 'Cond. ');

const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
/** regelmäßige Musterverben je Konjugation */
const MODEL: Record<string, string> = { are: 'parlare', ere: 'credere', ire: 'dormire' };
/** true, wenn die Form vom regelmäßigen Muster abweicht (eigener Stamm, -isc-, Rechtschreibänderung, essere statt avere zählt nicht) */
export function irregular(v: Verb, t: TenseDef, i: number, form: string): boolean {
  const end = /rre$/.test(v.base) ? 'ere' : v.base.slice(-3);
  const model = verbByInf(MODEL[end] ?? 'parlare')!;
  const same: Verb = { ...model, base: model.base, pron: v.pron, aux: v.aux };
  const mStem = model.base.slice(0, -3), vStem = v.base.slice(0, -3);
  const plain = strip(form);
  const expected = t.forms(same)[i].map((f) => strip(f).replace(mStem, strip(vStem)));
  return !expected.includes(plain);
}
export const PERI: Branch = 'Perifrasi';
/** Kurzname eines Zweigs im Spaltenkopf */
export const shortBranch = (b: Branch): string => b;
/** „So hängt alles zusammen“ */
export const LINKS = [
  mark('Zusammengesetzte Zeiten = avere oder essere + Partizip: Wer Hilfsverb und unregelmäßige Partizipien kann, kann alle zusammengesetzten Zeiten. Mit essere richtet sich das Partizip nach dem Subjekt (è andata, sono andati).'),
  mark('Futur und Konditional teilen sich dieselben unregelmäßigen Stämme (avr-, sar-, andr-, verr-, vorr- …).'),
  mark('Congiuntivo presente kommt von der io-Form des Präsens (vengo → venga), Congiuntivo imperfetto vom Stamm des Imperfetto (facevo → facessi, dicevo → dicessi).'),
  mark('Die Lei-Form des Imperativs ist Congiuntivo (Venga! Mi dica!); verneint man tu, steht der Infinitiv (Non parlare!).'),
];
