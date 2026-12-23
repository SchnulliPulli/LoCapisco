/**
 * Übersetzung einzelner Wörter in Lesetexten (Gina, Lesen, Beispielsätze): offline aus Wortschatz, Verbformen und Wörterbuch.
 * Wird erst beim ersten Antippen geladen (siehe TapText).
 */
import { VOCAB } from '../content/vocab';
import { VERBS, splitInf } from '../content/verbs';
import { BOOK_VERBS, BOOK_WORDS } from '../content/wordbook';
import { pluralize } from './accent';
import { baseForms, formsOf, splitClitics, type FormHit } from './morph';
import { stripAccents } from './normalize';
import { italianAnswers, noArticle } from './quiz';

export interface LookItem { it: string; de: string; info?: string }
export interface Look { items: LookItem[]; phrase?: LookItem }
interface VHit extends FormHit { inf: string; de: string }

const key = (s: string) => stripAccents(s.toLowerCase());
const clean = (s: string) => s.replace(/\([^)]*\)|\[[^\]]*\]|[!?.…]/g, ' ').replace(/\s+/g, ' ').trim();
/** alle Grundschreibungen eines Eintrags ohne Artikel („il maestro / la maestra“ → maestro, maestra) */
const bares = (s: string) => [...new Set(italianAnswers(clean(s)).map((x) => noArticle(x.toLowerCase().replace(/’/g, "'")).trim()))];
const bare = (s: string) => bares(s)[0] ?? '';
const INF = /^[a-zàèéìòù]+([aei]re|rre|rsi|rsene|rsela|rcela)$/;
const REF = /(si|sene|sela|cela)$/;
const isNounEntry = (s: string) => /^(il|lo|la|i|gli|le)[ /]|^l'/.test(s);

interface VocabHit { it: string; de: string; form: string; noun: boolean }
let words: Map<string, VocabHit[]> | null = null;
let verbs: Map<string, VHit[]> | null = null;
const book = new Map<string, string>();
const bookKey = new Map<string, [string, string]>();

function build() {
  if (words && verbs) return;
  words = new Map(); verbs = new Map();
  for (const l of BOOK_WORDS.trim().split('\n')) { const [ita, de] = l.split('|'); for (const w of ita.split(',')) { book.set(w, de); if (!bookKey.has(key(w))) bookKey.set(key(w), [w, de]); } }
  const list = new Map<string, { de: string }>();
  for (const v of VERBS) list.set(v.inf, { de: v.de });
  for (const l of BOOK_VERBS.trim().split('\n')) { const [inf, de] = l.split('|'); if (inf && !list.has(inf)) list.set(inf, { de }); }
  for (const v of VOCAB) {
    const de = clean(v.de) || v.de, noun = isNounEntry(v.it);
    for (const form of bares(v.it)) {
      const k = key(form);
      if (!k) continue;
      const arr = words.get(k) ?? words.set(k, []).get(k)!;
      if (!arr.some((x) => x.de === de)) arr.push({ it: clean(v.it), de, form, noun });
      if (INF.test(form) && !noun && (!v.pos || v.pos === 'v') && /n$/.test(de.split(/[;,/]/)[0].trim()) && !list.has(form)) list.set(form, { de });
    }
  }
  for (const [inf, { de }] of list) {
    for (const f of formsOf(inf)) {
      const k = key(f.form), arr = verbs.get(k) ?? verbs.set(k, []).get(k)!;
      if (!arr.some((h) => h.inf === inf && h.form === f.form && h.tense === f.tense && h.person === f.person)) arr.push({ ...f, inf, de });
    }
    const ik = key(inf), arr = verbs.get(ik) ?? verbs.set(ik, []).get(ik)!;
    arr.unshift({ form: inf, tense: '', mood: '', person: '', irregular: false, inf, de });
  }
}

/** Nur Treffer mit genau gleichen Akzenten („papà“ ≠ „papa“, „parlo“ ≠ „parlò“) */
const exact = <T extends { form: string }>(a: T[] | undefined, w: string) => (a ?? []).filter((x) => x.form.toLowerCase() === w);

const PRON = new Set(['mi', 'ti', 'si', 'ci', 'vi', 'me', 'te', 'se', 'ce', 've', 's', 'm', 't', 'c', 'v']);
const RARE = /[Cc]ongiuntivo|remoto/;
const simpleOf = (inf: string) => { const x = splitInf(inf); return x?.pron ? x.base : ''; };
function verbItems(hits: VHit[], refl: boolean): LookItem[] {
  const by = new Map<string, VHit[]>();
  hits.forEach((h) => by.set(h.inf, [...(by.get(h.inf) ?? []), h]));
  // „si siede“ → sedersi zuerst; ohne Pronomen davor nur das einfache Verb, wenn es beide gibt
  const list = [...by.values()].filter(([h]) => refl || !REF.test(h.inf) || !by.has(simpleOf(h.inf)));
  const rank = (hs: VHit[]) => (refl !== (REF.test(hs[0].inf) && !!simpleOf(hs[0].inf)) ? 1 : 0) + (RARE.test(hs[0].tense) ? 2 : 0);
  return list.sort((x, y) => rank(x) - rank(y)).map((hs) => {
    const h = hs[0];
    const persons = [...new Set(hs.filter((x) => x.tense === h.tense).map((x) => x.person).filter(Boolean))];
    return { it: h.inf, de: h.de, info: h.tense ? [h.tense.replace(/ \(.*/, ''), persons.join(', ')].filter(Boolean).join(' · ') : undefined };
  });
}

/** Gleiche Grundform mit mehreren Bedeutungen in einer Zeile: „portare – bringen; tragen“ */
function merge(vs: VocabHit[]): LookItem[] {
  const by = new Map<string, LookItem>();
  for (const v of vs) {
    const k = key(v.form), o = by.get(k);
    if (!o) by.set(k, { it: v.it, de: v.de });
    else if (!v.de.split(/[,;/] ?/).every((x) => o.de.toLowerCase().includes(x.trim().toLowerCase().replace(/^(der|die|das) /, '')))) o.de += `; ${v.de}`;
  }
  return [...by.values()];
}

/** Nebensächliche Verbdeutung, wenn das Wort auch als Vokabel dasteht („tema“ ist nicht „temere“) */
const FAR = /[Cc]ongiuntivo|Imperativo|remoto/;
const isNoun = (i: LookItem) => /^(\([^)]*\) )?(der |die |das )?[A-ZÄÖÜ]/.test(i.de);
/** Danach steht ein Verb und kein Hauptwort: „ti chiami“, „non lavoro“, „io lavoro“ */
const BEFORE_VERB = new Set(['mi', 'ti', 'si', 'ci', 'vi', 'ne', 'non', 'io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro', 'che', 'come', 'dove', 'quando', 'se', 'sempre', 'mai', 'anche', 'già', 'ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno']);

function base(lw: string): LookItem[] {
  for (const f of baseForms(lw)) {
    const bw = bookKey.get(f), hit = words!.get(f);
    if (bw) return [{ it: bw[0], de: bw[1] }];
    if (hit?.length) return merge(hit);
  }
  return [];
}

function single(w: string, prev = ''): LookItem[] {
  const lw = w.toLowerCase().replace(/’/g, "'"), k = key(lw), refl = PRON.has(prev);
  const b = book.get(lw);
  if (b) return [{ it: lw, de: b }];
  // elidiert: l'acqua, dell'amico, c'era, un'altra → das Wort nach dem Apostroph
  const el = /^([a-zà-ú]+)'(.+)$/.exec(lw);
  if (el && !words!.has(k)) return single(el[2], el[1]);
  const vocab = exact(words!.get(k), lw), vs = exact(verbs!.get(k), lw);
  const inf = vs.filter((h) => !h.tense);
  if (inf.length && !vocab.some((v) => v.noun)) return verbItems(inf, refl);
  // „porte“ ist die Mehrzahl von „porta“ und nur nebenbei eine Verbform
  const nouns = vocab.length ? merge(vocab) : vs.length && /[ei]$/.test(lw) ? base(lw).filter((n) => isNoun(n) && pluralize(bare(n.it)) === lw) : [];
  const vi = verbItems(nouns.length ? vs.filter((h) => !FAR.test(h.tense) && !FAR.test(h.mood)) : vs, refl).filter((x) => !nouns.some((n) => key(n.it) === key(x.it)));
  const items = BEFORE_VERB.has(prev) ? [...vi, ...nouns] : [...nouns, ...vi];
  if (items.length) return items;
  const bf = base(lw);
  if (bf.length) return bf;
  for (const { stem, pron } of splitClitics(lw)) {
    const hs = [...(verbs!.get(stem) ?? []), ...(verbs!.get(`${stem}'`) ?? []), ...(/re$/.test(stem) ? verbs!.get(stem.replace(/re$/, 'rsi')) ?? [] : [])].filter((h) => (!h.tense || h.mood === 'Imperativo' || /Gerundio|Participio/.test(h.tense) || h.tense === 'Presente') && !/[^aeiou]{2}$/.test(stem));
    if (hs.length) return verbItems(hs, /^(mi|ti|si|ci|vi)$/.test(pron)).map((x) => ({ ...x, info: [x.info, `+ ${pron.replace(/^(me|te|se|ce|ve|glie)(?=l|n)/, '$1 + ')}`].filter(Boolean).join(' ') }));
  }
  return verbItems(verbs!.get(k) ?? [], refl);
}

/** Feste Wendung um das Wort herum („ha voglia di“ → „avere voglia di“, „mi rendo conto del“ → „rendersi conto di“) */
const CONTRACTED: [RegExp, string][] = [[/^(del|dell|dello|della|dei|degli|delle|d)$/, 'di'], [/^(al|all|allo|alla|ai|agli|alle|ad)$/, 'a'], [/^(dal|dall|dallo|dalla|dai|dagli|dalle)$/, 'da'], [/^(nel|nell|nello|nella|nei|negli|nelle)$/, 'in'], [/^(sul|sull|sullo|sulla|sui|sugli|sulle)$/, 'su']];
const AUX_FORMS = new Set('sono sei e siamo siete ero eri era eravamo eravate erano saro sara ho hai ha abbiamo avete hanno avevo avevi aveva avevamo avevate avevano'.split(' '));
function phraseAt(ws0: string[], idx0: number): LookItem | undefined {
  // „d'accordo“, „dell'anno“ in Teile zerlegen
  const ws: string[] = []; let idx = 0;
  ws0.forEach((w, i) => { const ps = w.replace(/’/g, "'").split("'").filter(Boolean); if (i === idx0) idx = ws.length + ps.length - 1; ws.push(...ps); });
  const get = (p: string) => { const h = words!.get(p); return h?.[0] && { it: h[0].it, de: h[0].de }; };
  const join = (r: string[]) => r.join(' ').replace(/\b(d|l|dell|all|dall|nell|sull|un|c|quest|quell|tutt|mezz|senz) (?=[aeiouh])/g, "$1'");
  for (let n = 5; n >= 2; n--) for (let i = Math.max(0, idx - n + 1); i <= idx && i + n <= ws.length; i++) {
    const part = ws.slice(i, i + n).map(key);
    const tails = (r: string[]) => { const l = r[r.length - 1], c = CONTRACTED.find(([re]) => re.test(l)); return c ? [r, [...r.slice(0, -1), c[1]]] : [r]; };
    for (const p of tails(part)) { const h = get(join(p)) ?? get(p.join(' ')); if (h) return h; }
    const pr = PRON.has(part[0]) ? 1 : 0, ax = AUX_FORMS.has(part[pr]) ? 1 : 0;
    for (const o of ax ? [pr, pr + 1] : [pr]) {
      const rest = part.slice(o + 1);
      if (!rest.length || !part[o]) continue;
      for (const full of new Set((verbs!.get(part[o]) ?? []).map((h) => key(h.inf)))) {
        const sp = splitInf(full), inf = sp?.pron ? key(sp.base) : full, r = inf.replace(/r?re$/, 'rsi');
        for (const p of tails(rest)) { const h = (pr ? get(`${r} ${join(p)}`) : undefined) ?? get(`${inf} ${join(p)}`); if (h) return h; }
      }
    }
  }
  return undefined;
}

/** `ws` = alle Wörter des Satzes, `idx` = angetipptes Wort, `gloss` = Glossar des Textes (hat Vorrang) */
export function lookWord(ws: string[], idx: number, gloss?: Record<string, string>): Look {
  build();
  const w = ws[idx];
  const phrase = phraseAt(ws, idx);
  if (gloss) for (const [g, de] of Object.entries(gloss)) {
    const gw = g.toLowerCase().split(' ');
    for (let i = Math.max(0, idx - gw.length + 1); i <= idx; i++) if (gw.every((x, j) => ws[i + j]?.toLowerCase() === x)) return { items: [{ it: g, de }], phrase: phrase && phrase.it !== g ? phrase : undefined };
  }
  const items = single(w, ws[idx - 1]?.toLowerCase());
  if (!items.length && /^(.*')?[A-ZÀ-Ú]/.test(w)) return { items: [{ it: w, de: '', info: 'Name' }], phrase };
  return { items: items.slice(0, 3), phrase };
}
