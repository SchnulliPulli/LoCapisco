import { tr } from '@/lib/i18n';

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
export function l2Answers(it: string): string[] {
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

/** Schreibweise für Vergleiche ohne Artikel: „l'acqua“, „il/la collega“, „rosso/-a“ → acqua, collega, rosso */
export const bareWord = (s: string) => s.split(/ \/ /)[0].replace(/^(il\/la|lo\/la|i\/le|gli\/le) |^(il |lo |la |l'|i |gli |le )/, '').replace(/\/-[a-z]+/g, '').trim();
/** Wortanfang ohne bestimmten oder unbestimmten Artikel (für Wortfamilien) */
export const stemWord = (s: string) => s.replace(/^(il |lo |la |l'|i |gli |le |un |una |uno |un')/, '');
/** Anzeigeform eines Vokabeleintrags */
export const show = (s: string) => s;
const SING = ['il', 'lo', 'la', "l'"], PLUR = ['i', 'gli', 'le'];
/** Artikel-Aufgabe zu einem Nomen („l'acqua“ → l' + acqua); null bei Doppelformen und Nicht-Nomen */
export const articleTask = (entry: string): { word: string; art: string; options: string[] } | null => {
  const m = /^(il|lo|la|i|gli|le) ([^/]+)$|^(l')([^/]+)$/.exec(entry); if (!m) return null;
  const art = m[1] ?? m[3]; return { word: m[2] ?? m[4], art, options: PLUR.includes(art) ? PLUR : SING };
};
/** Form, die vorgelesen wird */
export const spokenAnswer = (a: string[]) => a[0];
/** Zwei Formen einer Doppelform zum Vorlesen */
export const spokenPair = (f: string[]) => f.slice(0, 2);
/** Italienische Einträge tragen ihre Hinweise nur in Klammern */
export const stripNotes = (s: string) => s;
/** Genus-Hinweis der Merkhilfe */
export const genderLine = (l2: string, g: 'm' | 'f') => `${g === 'm' ? tr('männlich') : tr('weiblich')}: ${l2}`;
