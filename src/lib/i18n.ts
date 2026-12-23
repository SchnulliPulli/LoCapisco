/**
 * Oberflächensprache. Der deutsche Text ist der Schlüssel; L2 liefert die
 * Fassung in der Kurssprache. Platzhalter: {n}. Ein Test prüft, dass jeder t('…')-Text
 * im Quellcode eine Übersetzung hat.
 */
import { L2 } from '@lang/lib/i18n-l2';
import { NOTES, PROMPTS } from '@lang/lib/prompts';

export type UiLang = 'de' | '@l2@';
let current: UiLang = 'de';
export const setUiLang = (l: UiLang) => { current = l; if (typeof document !== 'undefined') { document.documentElement.lang = l; document.documentElement.setAttribute('translate', 'no'); } };
export const uiLang = () => current;

export function tr(s: string, v?: Record<string, string | number>, lang: UiLang = current): string {
  let out = lang === '@l2@' ? L2[s] ?? s : s;
  if (v) out = out.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));
  return out;
}
export type T = typeof tr;
/** Datumsformat passend zur Sprache */
export const locale = () => (current === '@l2@' ? '@locale@' : 'de-DE');

/** Umform-Aufgabe mit festen Wörtern: „Verwende „por““ → Schlüssel „Verwende „{a}““ (zweites Wort {b}) */
export const taskKey = (s: string): [string, Record<string, string>] => { const v: Record<string, string> = {}; let n = 0; return [s.replace(/„([^“]+)“/g, (_, w: string) => { const k = 'abc'[n++]; v[k] = w; return `„{${k}}“`; }), v]; };
export const taskText = (s: string) => tr(...taskKey(s));

export function tp(s: string, lang: UiLang = current): string {
  if (lang !== '@l2@' || !s) return s;
  const t = s.trim();
  for (const [re, out] of PROMPTS) if (re.test(t)) return t.replace(re, out);
  let o = s;
  for (const [re, out] of NOTES) o = o.replace(re, out);
  return L2[o] ?? o;
}
