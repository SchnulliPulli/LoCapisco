import type { Mood, TenseDef } from '../content/tenses';
import { verbByInf, type Verb } from '../content/verbs';

/** markiert einen Oberflächentext */
const mark = (s: string) => s;
export type Branch = Mood | 'Perífrasis';
export const COLORS: Record<Branch, string> = { Indicativo: '#3d7be0', Subjuntivo: '#8b4fd6', Imperativo: '#e2603f', 'Formas no personales': '#1f9d74', 'Perífrasis': '#d99a1e' };
export const BRANCH_DE: Record<Branch, string> = { Indicativo: 'Wirklichkeit', Subjuntivo: 'Wunsch, Zweifel, Gefühl', Imperativo: 'Aufforderung', 'Formas no personales': 'Infinite Formen', 'Perífrasis': 'Umschreibungen' };
export const label = (t: TenseDef) => t.label.replace(/ \(.*\)$/, '').replace(/^Pretérito /, 'P. ').replace(' de subjuntivo', '');

const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const MODEL: Record<string, string> = { ar: 'hablar', er: 'comer', ir: 'vivir', arse: 'llamarse' };
/** true, wenn die Form vom regelmäßigen Muster abweicht (Stammwechsel, eigener Stamm, Rechtschreibänderung) */
export function irregular(v: Verb, t: TenseDef, i: number, form: string): boolean {
  const end = v.inf.endsWith('arse') ? 'arse' : v.inf.replace(/se$/, '').slice(-2);
  const model = verbByInf(MODEL[end] ?? 'hablar')!;
  const mStem = strip(model.inf.replace(/se$/, '').slice(0, -2)), vStem = strip(v.inf.replace(/se$/, '').slice(0, -2));
  const expected = t.forms(model)[i].map((f) => strip(f).replace(mStem, vStem));
  return !expected.includes(strip(form));
}
export const PERI: Branch = 'Perífrasis';
/** Kurzname eines Zweigs im Spaltenkopf */
export const shortBranch = (b: Branch): string => b === 'Formas no personales' ? 'No personales' : b;
/** „So hängt alles zusammen“ */
export const LINKS = [
  mark('Zusammengesetzte Zeiten = haber + Partizip: Wer die unregelmäßigen Partizipien kann, kann alle sieben zusammengesetzten Zeiten.'),
  mark('Futur und Konditional teilen sich dieselben 12 unregelmäßigen Stämme (tendr-, har-, dir- …).'),
  mark('Subjuntivo presente kommt von der yo-Form des Präsens (tengo → tenga), Subjuntivo imperfecto von der 3. Person Plural des Indefinido (tuvieron → tuviera).'),
  mark('Der verneinte Imperativ und die usted-Formen sind Subjuntivo.'),
];
