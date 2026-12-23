import type { Exercise, ProgressState } from '../types';

/**
 * Übersetzt zwischen dem gespeicherten Stand und den gemeinsamen Namen im Code.
 * Gespeichert (Browser, Sync, Export) wird weiter wie in den Einzel-Apps @App@: Richtung `de-@l2@`, Prüfungsteile in der Zielsprache.
 * So bleiben alte Stände und Sicherungen in beide Richtungen lesbar.
 */
const DIR_IN: Record<string, 'de-l2' | 'l2-de'> = { 'de-@l2@': 'de-l2', '@l2@-de': 'l2-de' };
const DIR_OUT: Record<string, string> = { 'de-l2': 'de-@l2@', 'l2-de': '@l2@-de' };
const PARTS_OUT: Record<string, string> = '@l2@' === ('es' as string)
  ? { read: 'leer', listen: 'escuchar', write: 'escribir', speak: 'hablar' }
  : { read: 'leggere', listen: 'ascoltare', write: 'scrivere', speak: 'parlare' };
const PARTS_IN = Object.fromEntries(Object.entries(PARTS_OUT).map(([a, b]) => [b, a]));

function convert<S extends Partial<ProgressState>>(s: S, dir: Record<string, string>, parts: Record<string, string>): S {
  const out = { ...s };
  if (s.mistakes) out.mistakes = Object.fromEntries(Object.entries(s.mistakes).map(([k, m]) => {
    const d = (m.ex as { direction?: string } | undefined)?.direction;
    return [k, d && dir[d] ? { ...m, ex: { ...m.ex, direction: dir[d] } as Exercise } : m];
  }));
  if (s.exams) out.exams = s.exams.map((e) => ({ ...e, parts: e.parts.map((p) => ({ ...p, key: parts[p.key] ?? p.key })) }));
  return out;
}
export const fromStored = <S extends Partial<ProgressState>>(s: S): S => convert(s, DIR_IN, PARTS_IN);
export const toStored = <S extends Partial<ProgressState>>(s: S): S => convert(s, DIR_OUT, PARTS_OUT);

const rename = <V>(o: Record<string, V> | undefined) => Object.fromEntries(Object.entries(o ?? {}).map(([k, v]) => [PARTS_IN[k] ?? k, v]));
/** Laufende Probeprüfung aus der Einzel-App weiterführen */
export function attemptFromStored<A extends { keys: string[]; rate: object; sec: object }>(a: A | null): A | null {
  return a && { ...a, keys: a.keys.map((k) => PARTS_IN[k] ?? k), rate: rename(a.rate as Record<string, unknown>), sec: rename(a.sec as Record<string, unknown>) };
}
