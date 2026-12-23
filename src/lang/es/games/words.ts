import type { Level, VocabItem } from '@/types';

/** Bestimmte Artikel im Singular (Artikel-Spiel) */
export const ARTS = ['el', 'la'] as const;
export type Art = (typeof ARTS)[number];
/** Ein spielbares Wort: bereinigt, mit Artikel (falls erkennbar). */
export interface W { id: string; l2: string; de: string; art?: Art; level: Level }
/** Wort mit Artikel; ohne Artikel unverändert */
export const withArt = (w: Pick<W, 'l2' | 'art'>) => (w.art ? `${w.art} ${w.l2}` : w.l2);
export const SINGLE = /^[a-zñáéíóúü]+$/;
/** zwei Sätze in einem Beispiel (für das Satzbau-Spiel ungeeignet) */
export const TWO_SENTENCES = /\. [A-ZÁÉÍÓÚ¿¡]/;
export const ABC = 'abcdefghijklmnñopqrstuvwxyz'.split('');
/** Buchstaben für das Kategorienspiel */
export const LETTERS = 'ABCDEFGHIJLMNOPRSTUVÑ';
/** Zeiten je Niveau im Konjugations-Sprint */
export const SPRINT = [['pres', 'perf'], ['indef', 'impf'], ['fut', 'cond', 'spres'], ['simpf', 'plus'], ['futperf', 'condperf', 'sperf'], ['splus']];
const cleanDe = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

export function parse(v: VocabItem): W | null {
  if (/^\d/.test(v.l2)) return null;
  let s = v.l2.replace(/\([^)]*\)/g, ' ').split(/\s+\/\s+/)[0].replace(/\s+/g, ' ').trim();
  let art: Art | undefined;
  let m = /^(.*?),\s*(el|la)$/.exec(s);
  if (m) { s = m[1]; art = m[2] as Art; }
  else if ((m = /^(el|la) (.+)$/.exec(s))) { art = m[1] as Art; s = m[2]; }
  s = s.replace(/,\s*-\w+$/, '').replace(/\/-\w+$/, '').replace(/^(el|la)\/(el|la) /, '').trim();
  if (!s || /[,/…[\]-]|\.\.\./.test(s)) return null;
  return { id: v.id, l2: s, de: cleanDe(v.de), art, level: v.level };
}

// ---------- Zahlen ----------
const U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const T = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const H = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function under100(n: number) { return n < 30 ? U[n] : T[Math.floor(n / 10)] + (n % 10 ? ` y ${U[n % 10]}` : ''); }
function under1000(n: number) { if (n === 100) return 'cien'; const h = Math.floor(n / 100), r = n % 100; return [h ? H[h] : '', r || !h ? under100(r) : ''].filter(Boolean).join(' '); }
/** Zahl als spanisches Wort (0 … 999 999) */
export function numL2(n: number): string {
  if (n < 1000) return under1000(n);
  const th = Math.floor(n / 1000), r = n % 1000;
  return [(th === 1 ? '' : under1000(th).replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un') + ' ') + 'mil', r ? under1000(r) : ''].filter(Boolean).join(' ').trim();
}
/** Alle gültigen Schreibungen */
export const numAll = (n: number): string[] => [numL2(n)];
