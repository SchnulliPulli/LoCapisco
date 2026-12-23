import type { Exercise, VocabItem } from '../types';
import { shuffle } from './normalize';

/** Artikel am Wortanfang: il, lo, la, l', i, gli, le */
export const ARTICLE = /^(il |lo |la |l'|i |gli |le )/;
export const noArticle = (s: string) => s.replace(ARTICLE, '');

/** weibliche Form aus „rosso/-a“, „innovatore/-trice“, „studente/-essa“ */
function feminine(word: string, suf: string): string {
  if (suf === 'trice') return word.replace(/(t?)ore$/, '') + 'trice';
  return word.replace(/[aeio]$/, '') + suf;
}
/** Doppelformen: „il maestro / la maestra“, „il/la collega“, „rosso/-a“ → [m, f, …ohne Artikel]; sonst null */
export function genderForms(entry: string): string[] | null {
  const it = entry.trim();
  const two = it.split(/\s+\/\s+/);
  if (two.length === 2 && two.every((x) => ARTICLE.test(x))) return [...new Set([...two, ...two.map(noArticle)])];
  const both = /^(il\/la|lo\/la|i\/le|gli\/le) /.exec(it);
  if (!both && !/\/-[a-z]+/.test(it)) return null;
  const body = both ? it.slice(both[0].length) : it;
  const m = body.replace(/\/-[a-z]+/g, ''), f = body.replace(/([^\s/]+)\/-([a-z]+)/g, (_, w: string, s: string) => feminine(w, s));
  if (/\//.test(m)) return null;
  const [am, af] = both ? both[1].split('/') : ['', ''];
  return [...new Set(both ? [`${am} ${m}`, `${af} ${f}`, m, f] : [m, f])];
}

/** Akzeptierte italienische Eingaben aus einem Vokabeleintrag („l'acqua (f.)“ → l'acqua, acqua) */
export function italianAnswers(it: string): string[] {
  const base = it.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  // „chiedere qualcosa a qualcuno“ → auch nur „chiedere“; feste Präpositionen gehören dazu: „pensare a“
  const obj = /^(\S+(?: (?!qualcosa|qualcuno|a |di |con |in |per |da |su |contro )\S+)*?) (?:(a|di|con|in|per|da|su|contro) )?(qualcosa|qualcuno)(.*)$/.exec(base);
  if (obj && /(re|rsi|rsene|rsela|rcela)$/.test(obj[1].split(' ')[0])) {
    const [, verb, prep, what, rest] = obj, first = `${verb} ${prep ? `${prep} ` : ''}${what}`;
    const alt = /^ \/ (.*qualcuno|.*qualcosa)$/.exec(rest);
    const full = !alt && rest && !rest.includes('/') ? [first + rest] : [];
    return [...new Set([...full, first, ...(alt ? [`${verb} ${alt[1]}`] : []), prep ? `${verb} ${prep}` : verb])];
  }
  const forms = genderForms(base);
  if (forms) return forms;
  const out = new Set<string>();
  const parts = base.split(/\s+\/\s+/).map((x) => x.replace(/,/g, '').trim());
  parts.forEach((x) => out.add(x));
  parts.forEach((x) => { if (ARTICLE.test(x) && !/^(la|le|lo|i|il|gli) (quale|quali|mia|mie|mio|miei)\b/.test(x)) out.add(noArticle(x)); });
  return [...out].filter((x) => x && !/^(il|lo|la|l'|i|gli|le|-\w+)$/.test(x) || base === x);
}

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const pick = <T,>(arr: T[], n: number) => shuffle(arr).slice(0, n);

/** Baut ein gemischtes Quiz aus Vokabeln (Auswahl, Übersetzen, Zuordnen, Diktat) */
export function buildVocabQuiz(items: VocabItem[], n = 10): Exercise[] {
  const pool = pick(items, Math.max(n, 4));
  const ex: Exercise[] = [];
  const distract = (v: VocabItem, key: 'de' | 'it') => pick(items.filter((x) => x.id !== v.id && x[key] !== v[key]), 3).map((x) => clean(x[key]));
  pool.slice(0, n).forEach((v, i) => {
    const kind = (i + Math.floor(Math.random() * 4)) % 4;
    if (kind === 0 && items.length >= 4) {
      const opts = shuffle([clean(v.de), ...distract(v, 'de')]);
      ex.push({ id: `vq-${v.id}-a`, type: 'choice', prompt: `Was bedeutet „${clean(v.it)}“?`, options: opts, answer: opts.indexOf(clean(v.de)) });
    } else if (kind === 1) {
      ex.push({ id: `vq-${v.id}-b`, type: 'translate', direction: 'de-it', prompt: v.de, answers: italianAnswers(v.it), explanation: v.example });
    } else if (kind === 2 && items.length >= 4) {
      const opts = shuffle([clean(v.it), ...distract(v, 'it')]);
      ex.push({ id: `vq-${v.id}-c`, type: 'choice', prompt: `Wie sagt man auf Italienisch: „${v.de}“?`, options: opts, answer: opts.indexOf(clean(v.it)) });
    } else {
      const ans = italianAnswers(v.it);
      ex.push({ id: `vq-${v.id}-d`, type: 'listen', mode: 'dictation', speak: ans[0], answers: ans });
    }
  });
  if (items.length >= 8) {
    const m = pick(items.filter((x) => clean(x.it).length < 28 && clean(x.de).length < 28), 4);
    if (m.length === 4) ex.splice(Math.min(4, ex.length), 0, { id: `vq-match-${m.map((x) => x.id).join('')}`.slice(0, 80), type: 'match', prompt: 'Ordne zu.', pairs: m.map((x) => [clean(x.it), clean(x.de)] as [string, string]) });
  }
  return ex;
}
