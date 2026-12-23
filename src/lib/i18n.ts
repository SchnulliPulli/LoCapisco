/**
 * Oberflächensprache. Der deutsche Text ist der Schlüssel; IT liefert die
 * italienische Fassung. Platzhalter: {n}. Ein Test prüft, dass jeder t('…')-Text
 * im Quellcode eine Übersetzung hat.
 */
import { IT } from './i18n-it';

export type UiLang = 'de' | 'it';
let current: UiLang = 'de';
export const setUiLang = (l: UiLang) => { current = l; if (typeof document !== 'undefined') { document.documentElement.lang = l; document.documentElement.setAttribute('translate', 'no'); } };
export const uiLang = () => current;

export function tr(s: string, v?: Record<string, string | number>, lang: UiLang = current): string {
  let out = lang === 'it' ? IT[s] ?? s : s;
  if (v) out = out.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));
  return out;
}
export type T = typeof tr;
/** Datumsformat passend zur Sprache */
export const locale = () => (current === 'it' ? 'it-IT' : 'de-DE');

/** Aufgabenstellungen aus den Inhalten: häufige deutsche Formeln auf Italienisch */
const PROMPTS: [RegExp, string][] = [
  [/^Ordne zu\.?$/, 'Abbina.'], [/^Ordne Ausdruck und Bedeutung zu\.?$/, 'Abbina ogni espressione al suo significato.'],
  [/^Ordne (.+) zu\.?$/, 'Abbina: $1.'],
  [/^Sprich nach\.?$/, 'Ripeti.'], [/^Sprich den Satz nach\.?$/, 'Ripeti la frase.'], [/^Sprich den Satz nach \(Shadowing\)\.?$/, 'Ripeti la frase (shadowing).'],
  [/^Sprich frei nach und achte auf den Rhythmus\.?$/, 'Ripeti liberamente e fai attenzione al ritmo.'],
  [/^„(.+)“ bedeutet …$/, '«$1» significa…'], [/^„(.+)“ bedeutet hier …$/, '«$1» qui significa…'], [/^„(.+)“ ist …$/, '«$1» è…'],
  [/^„(.+)“ drückt aus …$/, '«$1» esprime…'], [/^„(.+)“ entspricht …$/, '«$1» equivale a…'], [/^„(.+)“ leitet ein …$/, '«$1» introduce…'],
  [/^„(.+)“ – Welche Technik wird verwendet\?$/, '«$1» – Quale tecnica si usa?'],
  [/^Welches Wort ist das Gegenteil von „(.+)“\?$/, 'Qual è il contrario di «$1»?'],
  [/^Welcher Satz ist (normgerecht|stilistisch korrekt|richtig|korrekt)\?$/, 'Quale frase è corretta?'], [/^Welcher Ausdruck ist formeller\?$/, 'Quale espressione è più formale?'],
  [/^Wie sagst du „(.+)“\?$/, 'Come si dice «$1»?'],
  [/^Wo liegt die Betonung bei „(.+)“\?$/, 'Dove cade l\'accento in «$1»?'], [/^Imperativ von „(.+)“ \((.+)\):$/, 'Imperativo di «$1» ($2):'],
  [/^Wähle: (.+)$/, 'Scegli: $1'], [/^Ergänze[: ]*(.*)$/, 'Completa: $1'], [/^Setze ein[: ]*(.*)$/, 'Completa: $1'],
  [/^Welche Zeit\?$/, 'Quale tempo verbale?'], [/^Richtig oder falsch\?$/, 'Vero o falso?'],
];
const NOTES: [RegExp, string][] = [
  [/\(Vermutung\)/g, '(supposizione)'], [/\(Tatsache\)/g, '(fatto)'], [/\(positiv\)/g, '(affermativo)'], [/\(negativ\)/g, '(negativo)'],
  [/\(Konzession, Unsicherheit\)/g, '(concessione, dubbio)'], [/\(Pronomen hinten\)/g, '(pronome in fondo)'], [/\(Wunsch\)/g, '(desiderio)'],
  [/\(Plural\)/g, '(plurale)'], [/\(Singular\)/g, '(singolare)'], [/\(Vergangenheit\)/g, '(passato)'], [/\(Zukunft\)/g, '(futuro)'],
];
/** Umform-Aufgabe mit festen Wörtern: „Verwende „por““ → Schlüssel „Verwende „{a}““ (zweites Wort {b}) */
export const taskKey = (s: string): [string, Record<string, string>] => { const v: Record<string, string> = {}; let n = 0; return [s.replace(/„([^“]+)“/g, (_, w: string) => { const k = 'abc'[n++]; v[k] = w; return `„{${k}}“`; }), v]; };
export const taskText = (s: string) => tr(...taskKey(s));

export function tp(s: string, lang: UiLang = current): string {
  if (lang !== 'it' || !s) return s;
  const t = s.trim();
  for (const [re, out] of PROMPTS) if (re.test(t)) return t.replace(re, out);
  let o = s;
  for (const [re, out] of NOTES) o = o.replace(re, out);
  return IT[o] ?? o;
}
