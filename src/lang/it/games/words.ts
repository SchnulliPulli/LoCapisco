import type { Level, VocabItem } from '@/types';

/** Bestimmte Artikel im Singular (Artikel-Spiel) */
export const ARTS = ['il', 'lo', "l'", 'la'] as const;
export type Art = (typeof ARTS)[number];
/** Ein spielbares Wort: bereinigt, mit Artikel (falls erkennbar). */
export interface W { id: string; l2: string; de: string; art?: Art; level: Level }
/** Wort mit Artikel: il pane, l'acqua; ohne Artikel unverändert */
export const withArt = (w: Pick<W, 'l2' | 'art'>) => (w.art ? `${w.art}${w.art === "l'" ? '' : ' '}${w.l2}` : w.l2);

export const SINGLE = /^[a-zàèéìòù]+$/;
/** zwei Sätze in einem Beispiel (für das Satzbau-Spiel ungeeignet) */
export const TWO_SENTENCES = /\. [A-ZÀÈÉÌÒÙ]/;
export const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
/** Buchstaben für das Kategorienspiel */
export const LETTERS = 'AABCDEEFGHIILMNOOPQRSTUVZ';
/** Zeiten je Niveau im Konjugations-Sprint */
export const SPRINT = [['pres', 'perf'], ['impf', 'fut'], ['cond', 'spres', 'plus'], ['simpf', 'indef'], ['futperf', 'condperf', 'sperf'], ['splus']];
const cleanDe = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

/** Vokabelschreibweise zerlegen: `il pane`, `l'acqua (f.)`, `il maestro / la maestra`, `il/la collega`, `rosso/-a`, `capire (-isco)`; Pluralwörter behalten ihren Artikel. */
export function parse(v: VocabItem): W | null {
  if (/^\d/.test(v.l2)) return null;
  let s = v.l2.replace(/\([^)]*\)/g, ' ').replace(/’/g, "'").split(/\s+\/\s+/)[0].replace(/\s+/g, ' ').trim();
  let art: Art | undefined;
  const m = /^(?:(il|lo|la) |(l'))(.+)$/.exec(s);
  if (m) { art = (m[1] ?? m[2]) as Art; s = m[3]; }
  s = s.replace(/\/-[\wàèéìòù]+$/, '').replace(/^(il|lo|la)\/(il|lo|la) /, '').trim();
  if (!s || /[,/…[\]-]|\.\.\./.test(s)) return null;
  return { id: v.id, l2: s, de: cleanDe(v.de), art, level: v.level };
}

// ---------- Zahlen ----------
const U = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove'];
const T = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
/** ventuno, ventotto: vor uno/otto fällt der Endvokal des Zehners weg */
function under100(n: number) { if (n < 20) return U[n]; const t = T[Math.floor(n / 10)], u = n % 10; return !u ? t : (u === 1 || u === 8 ? t.slice(0, -1) : t) + U[u]; }
/** elide: centotto/centottanta statt centootto/centoottanta */
function under1000(n: number, elide = true) {
  const h = Math.floor(n / 100), r = n % 100;
  if (!h) return under100(r);
  const c = (h > 1 ? U[h] : '') + 'cento';
  return (elide && (r === 8 || (r >= 80 && r < 90)) ? c.slice(0, -1) : c) + (r ? under100(r) : '');
}
function numWord(n: number, elide: boolean): string {
  const th = Math.floor(n / 1000), r = n % 1000;
  const s = (th ? (th === 1 ? 'mille' : `${under1000(th, elide)}mila`) : '') + (r || !th ? under1000(r, elide) : '');
  return n > 3 && n % 10 === 3 && n % 100 !== 13 ? s.replace(/tre$/, 'tré') : s;
}
/** Zahl als italienisches Wort (0 … 999 999) */
export const numL2 = (n: number): string => numWord(n, true);
/** Alle gültigen Schreibungen (centotto/centootto, centouno/centuno) */
export const numAll = (n: number): string[] => [...new Set([numWord(n, true), numWord(n, false), numWord(n, true).replace(/centouno$/, 'centuno')])];
