/**
 * Offline-Textprüfung für eigene Texte: Akzente, typische Rechtschreib- und
 * Zeichensetzungsfehler, Stil-Statistik. Bewusst vorsichtig – gemeldet wird
 * nur, was sicher falsch ist (oder als Hinweis markiert).
 */
import { GRAMMAR } from '../content/grammar';
import { READINGS } from '../content/reading';
import { VERBS } from '../content/verbs';
import { VOCAB } from '../content/vocab';
import { BOOK_WORDS } from '../content/wordbook';
import { hasTilde, pluralize, plain, tildeReason } from './accent';
import { formsOf } from './morph';
import { italianAnswers, noArticle } from './quiz';
import type { Level } from '../types';

export interface Issue {
  start: number; end: number; // Position im Text
  found: string; fix?: string;
  kind: 'akzent' | 'rechtschreibung' | 'zeichen' | 'stil';
  why: string;
  sure: boolean; // false = Hinweis
}

// ---------- Wörterbuch: plain → bekannte Schreibungen ----------
let DICT: Map<string, Set<string>> | null = null;
let GENDER: Map<string, 'm' | 'f'> | null = null;
let PARTS: Set<string> | null = null;
const L = 'a-zàáèéìíòóùú';
const WORD = new RegExp(`[${L}]+`, 'g');
function add(d: Map<string, Set<string>>, w: string) {
  const k = plain(w);
  let s = d.get(k); if (!s) d.set(k, (s = new Set()));
  s.add(w);
}
/** Einsilber und Paare, bei denen beide Schreibungen gültig sind → nie „Akzent fehlt“ */
const BOTH = "e è da dà la là li lì si sì se sé ne né te tè di dì do dò su sù fa va sta sto so sa qui qua fu tre re me blu no ma papa papà meta metà ancora àncora principi pero però subito perché giù già può più ciò così lunedì martedì mercoledì giovedì venerdì cioè finché poiché affinché benché purché giacché cosicché sicché nonché ventitré qualità libertà";
export function dict(): Map<string, Set<string>> {
  if (DICT) return DICT;
  const d = new Map<string, Set<string>>();
  GENDER = new Map(); PARTS = new Set();
  const addText = (t: string) => { for (const m of t.toLowerCase().matchAll(WORD)) add(d, m[0]); };
  const verbs = new Set(VERBS.map((v) => v.inf));
  for (const v of VOCAB) {
    addText(v.it); if (v.example) addText(v.example);
    for (const a of italianAnswers(v.it)) {
      const base = noArticle(a).toLowerCase();
      if (!new RegExp(`^[${L}]+$`).test(base)) continue;
      if (v.pos === 'n') { add(d, pluralize(base)); if (/^(il|lo|la|l'|un) ?/.test(a) || v.gender) { const g = /^la /.test(a) ? 'f' : /^(il|lo) /.test(a) ? 'm' : v.gender ?? (/^l'/.test(a) && v.it.includes(' / ') ? (v.it.trim().endsWith(a) ? 'f' : 'm') : undefined); if (g) GENDER.set(base, g); } }
      if (v.pos === 'adj') { add(d, pluralize(base)); if (/[ae]$/.test(base)) add(d, base.replace(/([lr])e$/, '$1') + 'mente'); }
      if (v.pos === 'v') verbs.add(base);
    }
  }
  for (const inf of verbs) for (const f of formsOf(inf)) { f.form.toLowerCase().split(/\s+/).forEach((w) => add(d, w)); if (f.tense === 'Participio passato' && f.form.endsWith('o')) PARTS.add(f.form); }
  for (const r of READINGS) r.paragraphs.forEach(addText);
  for (const g of GRAMMAR) g.sections.forEach((s) => s.examples?.forEach((e) => addText(e.it)));
  for (const l of BOOK_WORDS.trim().split('\n')) addText(l.split('|')[0]);
  BOTH.split(' ').forEach((w) => add(d, w));
  DICT = d;
  return d;
}

/** feste Falschschreibungen → richtig */
const WRONG: Record<string, [string, string]> = {
  'pò': ["po'", 'po’ ist die Kurzform von poco → Apostroph, kein Akzent.'],
  'sopratutto': ['soprattutto', 'soprattutto schreibt man mit tt.'], 'daccordo': ["d'accordo", 'd’accordo wird mit Apostroph geschrieben.'],
  'propio': ['proprio', 'proprio schreibt man mit zwei r.'], 'pultroppo': ['purtroppo', 'purtroppo = leider.'], 'perfavore': ['per favore', 'per favore schreibt man getrennt.'],
  'perpiacere': ['per piacere', 'per piacere schreibt man getrennt.'], 'aldilà': ['al di là', '„jenseits von“ heißt al di là di (l’aldilà = das Jenseits).'],
  'daltronde': ["d'altronde", 'd’altronde wird mit Apostroph geschrieben.'], 'daltra': ["d'altra", 'd’altra parte wird mit Apostroph geschrieben.'], 'centra': ["c'entra", '„Das hat damit nichts zu tun“ = non c’entra (von entrarci); centrare = treffen.'],
  'cè': ["c'è", 'c’è = ci + è → Apostroph.'], 'cera': ["c'era", 'c’era = ci + era → Apostroph (la cera = Wachs).'], 'lunedi': ['lunedì', 'Die Wochentage auf -dì tragen am Ende einen Akzent.'],
  'qualè': ['qual è', 'qual è: getrennt und ohne Apostroph.'], 'dovè': ["dov'è", 'dove + è → dov’è.'], 'comè': ["com'è", 'come + è → com’è.'],
};
const NO_ACCENT = /^(quì|quà|stò|stà|sò|sà|fà|và|nò|trè|blù|mè|sè|fù|rè|dò|tù|mà|hò|hà)$/;
const DAYS_MONTHS = /^(Lunedì|Martedì|Mercoledì|Giovedì|Venerdì|Sabato|Domenica|Gennaio|Febbraio|Marzo|Aprile|Maggio|Giugno|Luglio|Agosto|Settembre|Ottobre|Novembre|Dicembre)$/;
const keepCase = (orig: string, fix: string) => (orig[0] !== orig[0].toLowerCase() ? fix[0].toUpperCase() + fix.slice(1) : fix);
/** Präposition + Artikel */
const CONTR: Record<string, string> = { a: 'a', di: 'de', da: 'da', in: 'ne', su: 'su' };
const contr = (p: string, art: string) => CONTR[p] + (art === 'il' ? 'l' : art === 'i' ? 'i' : art === 'gli' ? 'gli' : 'l' + art);
const V = /^h?[aeouàèéìòù]|^i(?![aeou])/; // vokalischer Anlaut (ohne ie/io wie iena, iodio)
const S = /^(s[bcdfgklmnpqrtv]|z|gn|ps|pn|x|y)/;
/** Wörter mit Apostroph am Ende */
const APO_OK = new Set(['po', 'di', 'da', 'fa', 'va', 'sta', 'be', 'mo', 'ca', 'to', 'te']);
const ESSERE_NEXT = /^(molto|un|una|un'|uno|stat[oa]|bell[oa]|italian[oa]|tedesc[oa]|stanc[oa]|content[oa]|ver[oa]|important[ei]|facile|difficile|possibile|necessario|troppo|sempre|già|così|più|qui|lì|a|in|di)$/;

export function checkText(text: string): Issue[] {
  const d = dict(), gender = GENDER!, parts = PARTS!;
  const out: Issue[] = [];
  const toks = [...text.matchAll(/[A-Za-zÀÁÈÉÌÍÒÓÙÚàáèéìíòóùú]+/g)].map((m) => ({ w: m[0], lw: m[0].toLowerCase(), s: m.index!, e: m.index! + m[0].length }));
  const flagged = new Set<number>();
  const push = (i: number, x: Omit<Issue, 'start' | 'end' | 'found'>, to = toks[i].e) => { if (flagged.has(i)) return; flagged.add(i); out.push({ start: toks[i].s, end: to, found: text.slice(toks[i].s, to), ...x }); };
  /** meldet zwei Wörter gemeinsam */
  const pair = (i: number, fix: string, why: string, sure = true, kind: Issue['kind'] = 'rechtschreibung') => {
    if (flagged.has(i) || flagged.has(i + 1)) return;
    flagged.add(i); flagged.add(i + 1);
    out.push({ start: toks[i].s, end: toks[i + 1].e, found: text.slice(toks[i].s, toks[i + 1].e), fix: keepCase(toks[i].w, fix), kind, sure, why });
  };

  toks.forEach((t, i) => {
    if (flagged.has(i)) return;
    const next = toks[i + 1], prev = toks[i - 1];
    const between = next ? text.slice(t.e, next.s) : text.slice(t.e);
    const gapBefore = prev ? text.slice(prev.e, t.s) : '';
    const spaced = !!next && /^\s+$/.test(between), apo = !!next && /^['’]$/.test(between);
    const start = /(^|[.!?…:\n«“"])$/.test(text.slice(0, t.s).trimEnd());
    // 1) feste Falschschreibungen und Einsilber
    if (WRONG[t.lw] && !(t.lw === 'cera' && prev && /^(la|di|una|della)$/.test(prev.lw)) && !(t.lw === 'centra' && prev?.lw !== 'non' && prev?.lw !== 'che')) return push(i, { fix: keepCase(t.w, WRONG[t.lw][0]), kind: 'rechtschreibung', sure: true, why: WRONG[t.lw][1] });
    if (NO_ACCENT.test(t.lw)) return push(i, { fix: keepCase(t.w, plain(t.w)), kind: 'akzent', sure: t.lw !== 'dò', why: 'Einsilbige Wörter bekommen keinen Akzent (Ausnahme zur Unterscheidung: è, dà, sì, sé, né, là, lì, tè).' });
    // 2) Apostroph statt Akzent: e' → è, perche' → perché
    if (/^['’](?![A-Za-zÀ-ú])/.test(text.slice(t.e, t.e + 2)) && !APO_OK.has(t.lw)) {
      const k = [...(d.get(plain(t.lw)) ?? [])].filter((x) => hasTilde(x));
      if (k.length) return push(i, { fix: keepCase(t.w, k[0]), kind: 'akzent', sure: true, why: 'Akzent statt Apostroph schreiben – auch bei Großbuchstaben: È, Perché.' }, t.e + 1);
    }
    // 3) qual'è, un'amico
    if (t.lw === 'qual' && apo && /^[eè]/.test(next.lw)) return pair(i, `qual ${next.lw === 'e' ? 'è' : next.lw}`, 'qual è schreibt man ohne Apostroph (qual ist eine eigene Kurzform).');
    if (t.lw === 'un' && apo && gender.get(next.lw) === 'm' || t.lw === 'un' && apo && next.lw === 'altro') return pair(i, `un ${next.w}`, 'Männlich: un ohne Apostroph; un’ steht nur vor weiblichen Wörtern (un’amica).');
    if (t.lw === 'un' && spaced && V.test(next.lw) && (gender.get(next.lw) === 'f' || next.lw === 'altra')) return pair(i, `un'${next.w}`, 'Weiblich vor Vokal: una → un’ (un’amica).');
    if (apo && (t.lw === 'c' || t.lw === 'dov' || t.lw === 'com') && next.lw === 'e') { flagged.add(i); return push(i + 1, { fix: 'è', kind: 'akzent', sure: true, why: 'è (mit Akzent) = ist, e = und.' }); }
    // 4) un po → un po'
    if (t.lw === 'po' && prev?.lw === 'un' && !/^['’]/.test(text.slice(t.e))) return push(i, { fix: "po'", kind: 'rechtschreibung', sure: true, why: 'po’ ist die Kurzform von poco → mit Apostroph.' });
    // 5) a il → al, di la → della, in i → nei …
    if (CONTR[t.lw] && next && spaced && /^(il|lo|la|i|gli|le)$/.test(next.w)) return pair(i, contr(t.lw, next.w), 'Präposition + Artikel verschmelzen: a + il → al, di + il → del, in + la → nella, su + i → sui.');
    if (CONTR[t.lw] && next && spaced && next.lw === 'l' && /^['’]/.test(text.slice(next.e))) return pair(i, CONTR[t.lw] + 'll', 'Präposition + Artikel verschmelzen: di + l’ → dell’, a + l’ → all’.');
    // 6) Artikelform passt nicht zum Anlaut
    if (next && spaced && /^(il|un|i|la|lo)$/.test(t.lw) && !flagged.has(i)) {
      const n = next.lw, isN = gender.has(n);
      if (t.lw === 'il' && V.test(n)) return pair(i, `l'${next.w}`, 'Vor Vokal steht l’ (l’amico, l’hotel).');
      if (t.lw === 'il' && S.test(n)) return pair(i, `lo ${next.w}`, 'Vor s + Konsonant, z, gn, ps, x, y steht lo (lo studente, lo zaino).');
      if (t.lw === 'un' && S.test(n)) return pair(i, `uno ${next.w}`, 'Vor s + Konsonant, z, gn, ps, x, y steht uno (uno studente).');
      if (t.lw === 'i' && (V.test(n) || S.test(n))) return pair(i, `gli ${next.w}`, 'Vor Vokal und s + Konsonant, z, gn, ps steht gli (gli amici, gli studenti).');
      if ((t.lw === 'la' || t.lw === 'lo') && isN && V.test(n) && gender.get(n) === (t.lw === 'la' ? 'f' : 'm')) return pair(i, `l'${next.w}`, 'Vor Vokal wird der Artikel zu l’ (l’università).');
    }
    // 7) Wochentage/Monate klein (nicht am Satzanfang)
    if (DAYS_MONTHS.test(t.w) && !start) return push(i, { fix: t.lw, kind: 'rechtschreibung', sure: true, why: 'Wochentage und Monate schreibt man auf Italienisch klein.' });
    // 8) e/è und h von avere
    if (t.lw === 'e' && prev && /^\s+$/.test(gapBefore) && next && (prev.lw === 'non' && !/^(non|poi)$/.test(next.lw) || /^(lui|lei|questo|questa|quello|quella|che|chi)$/.test(prev.lw) && spaced && ESSERE_NEXT.test(next.lw))) return push(i, { fix: 'è', kind: 'akzent', sure: prev.lw === 'non', why: 'è (mit Akzent) = ist, e = und.' });
    if (next && spaced && parts.has(next.lw)) {
      const h = { o: 'ho', ai: 'hai', a: 'ha', anno: 'hanno' }[t.lw];
      if (h && (t.lw !== 'anno' || prev && /^(non|loro|mi|ti|ci|vi|gli|lo|la|li|le|che|ne)$/.test(prev.lw)) && (t.lw !== 'o' || !prev || /^(io|non|mi|ti|ci|vi|gli|lo|la|li|le|che|ne|ieri|oggi)$/.test(prev.lw))) return push(i, { fix: keepCase(t.w, h), kind: 'rechtschreibung', sure: t.lw !== 'a', why: 'Formen von avere mit stummem h: ho, hai, ha, hanno (o = oder, ai = zu den, a = nach/zu, anno = Jahr).' });
    }
    // 9) Wort mit falschem / fehlendem Akzent laut Wörterbuch (Namen wie „Sara“ ausgenommen)
    const known = d.get(plain(t.lw));
    if (known && !known.has(t.lw) && t.lw.length > 1 && !(t.w !== t.lw && !start) && t.w !== 'Sara' && !/^['’]/.test(text.slice(t.e))) {
      const c = [...known];
      if (hasTilde(t.lw) && !c.some(hasTilde)) {
        const st = plain(t.lw).slice(0, -1);
        if (['are', 'ere', 'ire'].some((x) => d.has(st + x)) || /r[àò]$/.test(t.lw)) return; // cantò, dormì, verrà: gültige Verbform
        return push(i, { fix: keepCase(t.w, c[0]), kind: 'akzent', sure: true, why: 'Ohne Akzent: Geschrieben wird er nur, wenn die letzte Silbe betont ist.' });
      }
      const best = c.filter(hasTilde);
      if (c.length === 1 && best.length === 1) return push(i, { fix: keepCase(t.w, c[0]), kind: 'akzent', sure: true, why: tildeReason(c[0]) });
      return push(i, { fix: keepCase(t.w, best[0] ?? c[0]), kind: 'akzent', sure: false, why: `So nicht bekannt – gemeint ist wohl: ${c.join(' / ')}.` });
    }
    // 10) Endungen, die immer betont sind: -ita → -ità, -che → -ché
    if (!known && /[^aeiou](il|al|iv|os|ar|ic|in|er)ita$/.test(t.lw)) return push(i, { fix: t.w.slice(0, -1) + 'à', kind: 'akzent', sure: false, why: 'Weibliche Nomen auf -ità tragen immer einen Akzent (possibilità, università).' });
    if (hasTilde(t.lw.slice(0, -1)) && !known) return push(i, { fix: keepCase(t.w, plain(t.w.slice(0, -1)) + t.w.slice(-1)), kind: 'akzent', sure: true, why: 'Im Wortinneren schreibt man auf Italienisch keinen Akzent.' });
    // 11) doppeltes Wort
    if (next && next.lw === t.lw && spaced && !/^(sì|no|molto|piano|poco|ciao|subito|via|quasi|appena|bene|ben|mano|così|zitto|passo)$/.test(t.lw)) push(i + 1, { fix: '', kind: 'stil', sure: false, why: 'Wort doppelt?' });
  });

  // Satzanfang groß
  for (const m of text.matchAll(/[.!?]\s+([a-zàèéìòù])/g)) { const p = m.index! + m[0].length - 1; if (!/\.\.\.?\s*$|…\s*$/.test(text.slice(0, p)) && !out.some((x) => x.start === p)) out.push({ start: p, end: p + 1, found: m[1], fix: m[1].toUpperCase(), kind: 'rechtschreibung', sure: true, why: 'Satzanfang groß schreiben.' }); }
  for (const m of text.matchAll(/ +([,.;:!?])/g)) out.push({ start: m.index!, end: m.index! + m[0].length, found: m[0], fix: m[1], kind: 'zeichen', sure: true, why: 'Kein Leerzeichen vor Satzzeichen.' });
  for (const m of text.matchAll(/[¿¡]/g)) out.push({ start: m.index!, end: m.index! + 1, found: m[0], fix: '', kind: 'zeichen', sure: true, why: 'Umgekehrte Satzzeichen gibt es nur im Spanischen.' });
  return out.sort((a, b) => a.start - b.start);
}

/** Korrektur übernehmen */
export function applyFix(text: string, is: Issue): string {
  return is.fix === undefined ? text : text.slice(0, is.start) + is.fix + text.slice(is.end);
}

// ---------- Stil-Statistik ----------
const CONNECTORS: [Level, string[]][] = [
  ['A1', ['e', 'ma', 'anche', 'perché', 'o']],
  ['A2', ['prima', 'dopo', 'poi', 'allora', 'alla fine', 'quando', 'inoltre', 'quindi']],
  ['B1', ['però', 'per questo', 'anche se', 'mentre', 'invece', 'da un lato', "dall'altro", 'secondo me', 'per esempio', 'siccome']],
  ['B2', ['tuttavia', 'pertanto', 'poiché', 'nonostante', 'innanzitutto', 'in conclusione', 'cioè', 'infatti', 'per quanto riguarda', 'purché']],
  ['C1', ['altresì', 'di conseguenza', 'dato che', 'in definitiva', 'va sottolineato', 'sebbene', 'per quel che concerne', 'non solo', 'dunque']],
  ['C2', ['ebbene', 'ne consegue che', 'al fine di', 'alla luce di', 'sia come sia', 'va da sé', 'in sintesi', 'tanto più che']],
];
export interface Stats { words: number; sentences: number; avgLen: number; variety: number; connectors: string[]; suggest: string[] }
export function textStats(text: string, level: Level): Stats {
  const ws = (text.toLowerCase().match(/[a-zàèéìòù]+/g) ?? []);
  const sentences = text.split(/[.!?…]+/).filter((s) => s.trim().split(/\s+/).length > 1).length;
  const lc = ` ${text.toLowerCase().replace(/[’]/g, "'").replace(/[^a-zàèéìòù' ]+/g, ' ').replace(/\s+/g, ' ')} `;
  const rank = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(level);
  const all = CONNECTORS.flatMap(([, c]) => c);
  const connectors = all.filter((c) => lc.includes(` ${c} `));
  const suggest = CONNECTORS.filter(([l]) => { const r = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(l); return r <= rank && r >= rank - 1; }).flatMap(([, c]) => c).filter((c) => !connectors.includes(c)).slice(0, 8);
  const content = ws.filter((w) => w.length > 3);
  return { words: ws.length, sentences, avgLen: sentences ? Math.round(ws.length / sentences) : ws.length, variety: content.length ? Math.round((new Set(content).size / content.length) * 100) : 0, connectors, suggest };
}
