/**
 * Offline-Wortanalyse für den Übersetzer: erkennt Wörter aus dem App-Wortschatz und
 * konjugierte Verbformen (Zeit, Person, Infinitiv) – ganz ohne Internet.
 */
import { VOCAB } from '../content/vocab';
import { TENSES, IMP_PERSONS } from '../content/tenses';
import { PERSONS, VERBS, makeVerb, type Verb } from '../content/verbs';
import type { VocabItem } from '../types';
import { stripAccents } from './normalize';
import type { Lang } from './translate';

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const base = (s: string) => stripAccents(clean(s).toLowerCase()).split(/ \/ /)[0].replace(/^(il\/la|lo\/la|i\/le|gli\/le) |^(il |lo |la |l'|i |gli |le )/, '').replace(/\/-[a-z]+/g, '').trim();
const key = (s: string) => stripAccents(s.toLowerCase());

export interface VerbHit { inf: string; de: string; tense: string; mood: string; person: string; irregular: boolean }
export interface WordInfo { word: string; vocab: VocabItem[]; verbs: VerbHit[] }

let itIndex: Map<string, VocabItem[]> | null = null;
let verbIndex: Map<string, VerbHit[]> | null = null;

function buildIt() {
  itIndex = new Map();
  for (const v of VOCAB) {
    const k = base(v.it);
    if (!k) continue;
    (itIndex.get(k) ?? itIndex.set(k, []).get(k)!).push(v);
  }
}

/** Alle Verbformen der Trainer-Verben + aller Verben aus dem Wortschatz (regelmäßig gebildet) */
function buildVerbs() {
  verbIndex = new Map();
  const seen = new Set<string>();
  const list: { v: Verb; de: string }[] = VERBS.map((v) => ({ v, de: v.de }));
  VERBS.forEach((v) => seen.add(v.inf));
  for (const it of VOCAB) {
    const ita = clean(it.it).toLowerCase();
    // Wendungen wie „fare finta“: das Verb am Anfang ebenfalls aufnehmen
    const multi = ita.includes(' ') && /^[a-zàèéìòù]+([aei]re|rre|rsi|rsene|rsela|rcela) /.test(ita);
    const inf = multi ? ita.split(' ')[0] : ita;
    if (multi) { if (!seen.has(inf)) { const v = makeVerb(inf); if (v) { seen.add(inf); list.push({ v, de: `(in: ${ita})` }); } } continue; }
    if (seen.has(inf) || !/^[a-zàèéìòù]+([aei]re|rre|rsi|rsene|rsela|rcela)$/.test(inf)) continue;
    // nur echte Verben (deutsche Übersetzung endet auf -en/-ern/-eln), nicht Adjektive wie „militare“
    if (it.pos && it.pos !== 'v') continue;
    if (!/(en|ern|eln|n)$/.test(clean(it.de).split(/[;,/]/)[0].trim())) continue;
    const v = makeVerb(inf);
    if (v) { seen.add(inf); list.push({ v, de: clean(it.de) }); }
  }
  for (const { v, de } of list) {
    const irregular = v.group === 'irregular';
    for (const t of TENSES) {
      let forms: string[][];
      try { forms = t.forms(v); } catch { continue; }
      forms.forEach((fs, i) => fs.forEach((f) => {
        const k = key(f);
        const hit: VerbHit = { inf: v.inf, de, tense: t.label, mood: t.mood, person: t.single ? '' : t.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i], irregular };
        const arr = verbIndex!.get(k) ?? verbIndex!.set(k, []).get(k)!;
        if (!arr.some((h) => h.inf === hit.inf && h.tense === hit.tense && h.person === hit.person)) arr.push(hit);
      }));
    }
  }
}

const TOKEN = /[A-Za-zÀ-ÿ]+(?:-[A-Za-zÀ-ÿ]+)*/g;
const STOP_IT = new Set('il lo la l i gli le un uno una e ed o di a da in con su per tra fra del dello della dell dei degli delle al allo alla all ai agli alle dal dallo dalla dall dai dagli dalle nel nello nella nell nei negli nelle sul sullo sulla sull sui sugli sulle che non mi ti si ci vi ne me te se ce ve li mio tuo suo c d gia molto piu ma'.split(' '));

/** Italienischen Text Wort für Wort (und als 2–4-Wort-Wendungen) nachschlagen */
export function analyzeIt(text: string): WordInfo[] {
  if (!itIndex) buildIt();
  if (!verbIndex) buildVerbs();
  const words = text.match(TOKEN) ?? [];
  const out: WordInfo[] = [];
  const used = new Set<number>();
  // Wendungen zuerst (z. B. „fare finta di“, „tenere conto di“)
  for (let n = 4; n >= 2; n--) {
    for (let i = 0; i + n <= words.length; i++) {
      if ([...Array(n).keys()].some((k) => used.has(i + k))) continue;
      const phrase = words.slice(i, i + n).join(' ');
      let hits = itIndex!.get(key(phrase)) ?? [];
      // konjugierte Wendung: „fai finta“ → „fare finta“
      if (!hits.length) for (const h of verbIndex!.get(key(words[i])) ?? []) {
        const alt = itIndex!.get(key([h.inf, ...words.slice(i + 1, i + n)].join(' ')));
        if (alt?.length) { hits = alt; break; }
      }
      const vh = verbIndex!.get(key(phrase)) ?? (hits.length ? (verbIndex!.get(key(words[i])) ?? []) : []);
      if (hits.length || vh.length) { out.push({ word: phrase, vocab: hits, verbs: vh }); for (let k = 0; k < n; k++) used.add(i + k); }
    }
  }
  words.forEach((w, i) => {
    if (used.has(i)) return;
    const k = key(w);
    if (STOP_IT.has(k) || out.some((o) => key(o.word) === k)) return;
    const vocab = itIndex!.get(k) ?? [];
    const verbs = verbIndex!.get(k) ?? [];
    out.push({ word: w, vocab, verbs });
  });
  // Reihenfolge wie im Text
  const pos = (w: string) => key(text).indexOf(key(w));
  return out.sort((a, b) => pos(a.word) - pos(b.word));
}

/** Deutsche Wörter im Wortschatz suchen (für die Richtung DE → IT) */
const STOP_DE = new Set(['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'und', 'oder', 'aber', 'nicht', 'kein', 'keine', 'mein', 'meine', 'dein', 'deine', 'sein', 'seine', 'ihre', 'sehr', 'auch', 'noch', 'schon', 'mit', 'von', 'zu', 'auf', 'aus', 'bei', 'nach', 'für', 'fur', 'ist', 'bin', 'bist', 'sind', 'hat', 'habe', 'hast', 'war', 'wie', 'was', 'dass', 'wenn', 'man']);
/** Deutsche Wörter im Wortschatz suchen (für die Richtung DE → IT); einfache Stammbildung für gebeugte Formen */
export function analyzeDe(text: string): WordInfo[] {
  const words = (text.match(TOKEN) ?? []).filter((w) => w.length > 2 && !STOP_DE.has(key(w)));
  const out: WordInfo[] = [];
  for (const w of words) {
    const k = key(w);
    if (out.some((o) => key(o.word) === k)) continue;
    const stem = k.length > 5 ? k.replace(/(en|ern|st|te|e|t|n|s)$/, '') : k;
    const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(^|[^a-z])${esc(stem)}[a-z]{0,3}([^a-z]|$)`);
    const vocab = VOCAB.filter((v) => re.test(key(clean(v.de)))).sort((a, b) => a.de.length - b.de.length).slice(0, 3);
    out.push({ word: w, vocab, verbs: [] });
  }
  return out;
}

export const analyze = (text: string, from: Lang) => (from === 'it' ? analyzeIt(text) : analyzeDe(text));
