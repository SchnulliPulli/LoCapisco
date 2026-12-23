import { tr } from '@/lib/i18n';
/**
 * Kleine Akzent-Engine fürs Italienische: Silben, Betonung, Akzentregeln und Akzentvergleich.
 * Italienisch schreibt den Akzent nur am Wortende (città, perché) und bei wenigen Einsilbern (è, dà, là …) –
 * bei allen anderen Wörtern lässt sich die Betonung nicht an der Schreibung ablesen.
 */
const PLAIN: Record<string, string> = { à: 'a', è: 'e', é: 'e', ì: 'i', í: 'i', ò: 'o', ó: 'o', ù: 'u', ú: 'u', á: 'a' };
const ACC = /[àáèéìíòóùú]/;
export const hasTilde = (w: string) => ACC.test(w);
/** entfernt nur die Akzente */
export const plain = (w: string) => w.replace(/[àáèéìíòóùú]/g, (c) => PLAIN[c]);

const VOW = 'aeiouàáèéìíòóùú';
/** Silbenkerne als [start, end): i/u vor oder nach Vokal bilden einen Diphthong; stummes i/u (ci-a, gi-o, qu, gu) zählt mit */
export function nuclei(word: string): [number, number][] {
  const w = word.toLowerCase();
  const weak = (c: string) => c === 'i' || c === 'u';
  const out: [number, number][] = [];
  let i = 0;
  while (i < w.length) {
    if (!VOW.includes(w[i])) { i++; continue; }
    let j = i + 1;
    while (j < w.length && VOW.includes(w[j]) && (weak(w[j - 1]) || weak(w[j]))) j++;
    out.push([i, j]);
    i = j;
  }
  return out;
}

export type StressClass = 'tronca' | 'piana' | 'monosillabo';
/** tronca = Akzent auf der letzten Silbe (immer geschrieben); sonst „piana“ als Normalfall (sdrucciole sind an der Schreibung nicht erkennbar) */
export function stressClass(word: string): StressClass {
  if (nuclei(word).length <= 1) return 'monosillabo';
  return ACC.test(word.slice(-1).toLowerCase()) ? 'tronca' : 'piana';
}

const CLUSTERS = /^(?:s[bcdfgklmnpqrtv]?|[bcdfgptv])?[lr]$|^s[bcdfghklmnpqrtv]+[lr]?$|^(?:s?c|s?g)h[lr]?$|^g[ln]$|^sc$|^[pfbc][lr]$/;
/** Silbentrennung (für Anzeige/Spiele): spaghetti → spa·ghet·ti, famiglia → fa·mi·glia, castello → ca·stel·lo */
export function syllables(word: string): string[] {
  const lw = word.toLowerCase();
  const n = nuclei(lw);
  if (n.length <= 1 || lw === 'ciao') return [word];
  const cuts: number[] = [];
  for (let k = 0; k < n.length - 1; k++) {
    const a = n[k][1], b = n[k + 1][0];
    let cut = a;
    // möglichst viele Konsonanten zur nächsten Silbe, solange sie einen Anlaut bilden; Doppelkonsonanten werden getrennt
    while (cut < b - 1 && !CLUSTERS.test(lw.slice(cut, b))) cut++;
    if (lw[cut - 1] === 'c' && lw[cut] === 'q') cut = Math.min(cut, b); // ac·qua
    cuts.push(cut);
  }
  const out: string[] = [];
  let prev = 0;
  for (const c of cuts) { out.push(word.slice(prev, c)); prev = c; }
  out.push(word.slice(prev));
  return out.filter(Boolean);
}

/** Mehrzahl eines Nomens/Adjektivs (Normalfall): libro → libri, amica → amiche, fiore → fiori, città → città */
const PLURAL_IRR: Record<string, string> = { uomo: 'uomini', uovo: 'uova', dito: 'dita', braccio: 'braccia', labbro: 'labbra', ginocchio: 'ginocchia', osso: 'ossa', paio: 'paia', mano: 'mani', dio: 'dei', bue: 'buoi', amico: 'amici', nemico: 'nemici', greco: 'greci', medico: 'medici', sindaco: 'sindaci', foto: 'foto', moto: 'moto', auto: 'auto', radio: 'radio', cinema: 'cinema', zio: 'zii', addio: 'addii' };
export function pluralize(word: string): string {
  const w = word.toLowerCase();
  if (PLURAL_IRR[w]) return PLURAL_IRR[w];
  if (ACC.test(w.slice(-1)) || /[^aeiou]$/.test(w) || /i$/.test(w) || /ie$/.test(w) && w !== 'moglie') return w; // città, bar, crisi, serie
  if (w === 'moglie') return 'mogli';
  if (/(ista|ma|eta|cida)$/.test(w) && /(ista|blema|tema|gramma|clima|poeta|pianeta|cida)$/.test(w)) return w.slice(0, -1) + 'i';
  if (/[cg]a$/.test(w)) return w.slice(0, -1) + 'he';
  if (/[aeiou][cg]ia$/.test(w)) return w.slice(0, -1) + 'e';
  if (/[^aeiou][cg]ia$/.test(w)) return w.slice(0, -2) + 'e';
  if (/a$/.test(w)) return w.slice(0, -1) + 'e';
  if (/io$/.test(w)) return w.slice(0, -1);
  if (/(ico|ologo|ofago)$/.test(w)) return w.slice(0, -1) + 'i';
  if (/[cg]o$/.test(w)) return w.slice(0, -1) + 'hi';
  return w.slice(0, -1) + 'i';
}

/** Wörter der Lösung, die sich von der Eingabe nur durch Akzente unterscheiden (für Korrekturhinweise) */
export function accentSlips(input: string, answer: string): { wrote: string; correct: string }[] {
  const tok = (s: string) => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,;:!?"“”«»()…]/g, ' ').split(/\s+/).filter(Boolean);
  const a = tok(input), b = tok(answer);
  if (a.length !== b.length) return [];
  const out: { wrote: string; correct: string }[] = [];
  const key = (w: string) => plain(w).replace(/'$/, '');
  for (let i = 0; i < a.length; i++) {
    const x = a[i].normalize('NFC'), y = b[i].normalize('NFC');
    if (x !== y && key(x) === key(y)) out.push({ wrote: x, correct: y });
  }
  return out;
}

/** Einsilber mit Akzent zur Unterscheidung */
const PAIRS: Record<string, string> = { è: 'è = ist, e = und', dà: 'dà = gibt, da = von/seit', là: 'là = dort, la = die/sie', lì: 'lì = dort, li = sie (Mz.)', sì: 'sì = ja, si = sich/man', sé: 'sé = sich (betont), se = wenn', né: 'né = noch, ne = davon', tè: 'tè = Tee, te = dich/dir', dì: 'dì = Tag, di = von' };
const CUT: Record<string, string> = { "po'": 'poco', "va'": 'vai', "fa'": 'fai', "da'": 'dai', "sta'": 'stai', "di'": 'dici', "mo'": 'modo' };
/** Begründung, warum ein Wort (k)einen Akzent hat – für Feedback und Spiele */
export function tildeReason(word: string): string {
  const w = word.toLowerCase().replace(/’/g, "'").replace(/^[a-z]+'(?=.)/, '');
  if (CUT[w]) return tr('Apostroph statt Akzent: verkürzt aus „{e}“.', { e: CUT[w] });
  if (PAIRS[w]) return tr('Der Akzent unterscheidet gleich klingende Einsilber:') + ` ${PAIRS[w]}.`;
  const cls = stressClass(w), end = w.slice(-1);
  if (cls === 'monosillabo') return ACC.test(w) ? tr('Einsilber auf zwei Vokale mit Betonung am Ende (più, può, già, giù, ciò) → Akzent.') : tr('Einsilbig → kein Akzent (qui, qua, so, sto, va, fa, su), außer zur Unterscheidung (è, dà, sì …).');
  if (cls === 'tronca') {
    if (end === 'é') return tr('Letzte Silbe betont → Akzent; geschlossenes e: -ché, -tré und Passato remoto (perché, poté) mit é.');
    if (end === 'è') return tr('Letzte Silbe betont → Akzent; offenes e mit è (caffè, cioè).');
    return tr('Letzte Silbe betont → Akzent ist Pflicht (à, ì, ò, ù immer nach links geneigt).');
  }
  return tr('Letzte Silbe unbetont → kein Akzent geschrieben.');
}
