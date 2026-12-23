import { GRAMMAR } from '../content/grammar';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/normalize';
import { LEVELS, type ChoiceEx, type Level, type VocabItem } from '../types';

/** Bestimmte Artikel im Singular (Artikel-Spiel) */
export const ARTS = ['il', 'lo', "l'", 'la'] as const;
export type Art = (typeof ARTS)[number];
/** Ein spielbares Wort: bereinigt, mit Artikel (falls erkennbar). */
export interface W { id: string; it: string; de: string; art?: Art; level: Level }
/** Wort mit Artikel: il pane, l'acqua; ohne Artikel unverändert */
export const withArt = (w: Pick<W, 'it' | 'art'>) => (w.art ? `${w.art}${w.art === "l'" ? '' : ' '}${w.it}` : w.it);

const rank = (l: Level) => LEVELS.indexOf(l);
const cleanDe = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

/** Vokabelschreibweise zerlegen: `il pane`, `l'acqua (f.)`, `il maestro / la maestra`, `il/la collega`, `rosso/-a`, `capire (-isco)`; Pluralwörter (`i pantaloni (pl.)`) behalten ihren Artikel. */
export function parse(v: VocabItem): W | null {
  if (/^\d/.test(v.it)) return null;
  let s = v.it.replace(/\([^)]*\)/g, ' ').replace(/’/g, "'").split(/\s+\/\s+/)[0].replace(/\s+/g, ' ').trim();
  let art: Art | undefined;
  const m = /^(?:(il|lo|la) |(l'))(.+)$/.exec(s);
  if (m) { art = (m[1] ?? m[2]) as Art; s = m[3]; }
  s = s.replace(/\/-[\wàèéìòù]+$/, '').replace(/^(il|lo|la)\/(il|lo|la) /, '').trim();
  if (!s || /[,/…[\]-]|\.\.\./.test(s)) return null;
  return { id: v.id, it: s, de: cleanDe(v.de), art, level: v.level };
}

let cache: W[] | null = null;
const all = () => (cache ??= VOCAB.map(parse).filter((w): w is W => !!w));

/** Wörter bis zum Niveau; die aktuellen beiden Niveaus werden bevorzugt. */
export function words(level: Level, opt: { single?: boolean; minLen?: number; maxLen?: number; art?: boolean } = {}): W[] {
  const r = rank(level);
  const ok = all().filter((w) => rank(w.level) <= r
    && (!opt.single || /^[a-zàèéìòù]+$/.test(w.it))
    && (!opt.minLen || w.it.length >= opt.minLen) && (!opt.maxLen || w.it.length <= opt.maxLen)
    && (!opt.art || !!w.art) && w.de.length <= 40);
  const near = ok.filter((w) => rank(w.level) >= r - 1);
  return shuffle(near.length >= 30 ? [...near, ...shuffle(ok).slice(0, near.length / 3)] : ok);
}

/** Beispielsätze aus der Grammatik (für Satzbau). */
export function sentences(level: Level): { it: string; de: string }[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r && rank(g.level) >= r - 1)
    .flatMap((g) => g.sections.flatMap((s) => s.examples ?? []))
    .filter((e) => { const n = e.it.split(' ').length; return n >= 3 && n <= 11 && /[.!?]$/.test(e.it) && !/[·→/…()=]|\.\.\.|\. [A-ZÀÈÉÌÒÙ]/.test(e.it); }));
}

/** Auswahlaufgaben mit Lücke aus der Grammatik (für Richtig/Falsch & La Scala). */
export function grammarChoices(level: Level, gapOnly = false): (ChoiceEx & { level: Level; topic: string; gid: string })[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r).flatMap((g) => g.exercises
    .filter((e): e is ChoiceEx => e.type === 'choice' && (!gapOnly || e.prompt.includes('___')))
    .map((e) => ({ ...e, level: g.level, topic: g.title, gid: g.id }))));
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
export const numEs = (n: number): string => numWord(n, true);
/** Alle gültigen Schreibungen (centotto/centootto, centouno/centuno) */
export const numAll = (n: number): string[] => [...new Set([numWord(n, true), numWord(n, false), numWord(n, true).replace(/centouno$/, 'centuno')])];
export const numMax = (l: Level) => [20, 100, 1000, 3000, 10000, 100000][rank(l)];
