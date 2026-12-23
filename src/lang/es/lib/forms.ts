import { stripAccents } from './norm';

/** Artikel am Wortanfang */
export const ARTICLE = /^(el|la|los|las) /;
export const noArticle = (s: string) => s.replace(ARTICLE, '');

/** weibliche Form aus „ladrón/-ona“, „alcalde/-esa“, „aplicado/-a“, „profesor/-a“ */
function feminine(word: string, suf: string): string {
  if (suf === 'a' || suf === 'as') return /[oe]s?$/.test(word) ? word.replace(/[oe]s?$/, suf) : stripAccents(word.slice(-2)) === word.slice(-2) ? word + suf : word.slice(0, -2) + stripAccents(word.slice(-2)) + suf;
  const cut = stripAccents(word).lastIndexOf(suf[0]);
  return (cut > 0 ? word.slice(0, cut) : word) + suf;
}
/** „el/la gemelo/-a“ → gemelo, el gemelo, la gemela, gemela; null, wenn der Eintrag keine Doppelform ist */
export function genderForms(entry: string): string[] | null {
  // Schreibweisen aus dem Kursglossar angleichen: „vecino, -a“, „dentista, el / la“
  const l2 = entry.replace(/^([^,/]+?),?\s+el\s*\/\s*la$/, 'el/la $1').replace(/,\s*-([a-zñ]+)/g, '/-$1');
  const both = /^(el\/la|los\/las) /.exec(l2);
  if (l2.includes(',') || (!both && !/\/-[a-zñ]+/.test(l2))) return null;
  const body = both ? l2.slice(both[0].length) : l2;
  const m = body.replace(/\/-[a-zñ]+/g, ''), f = body.replace(/([^\s/]+)\/-([a-zñ]+)/g, (_, w: string, s: string) => feminine(w, s));
  if (/\//.test(m)) return null;
  const [am, af] = both ? both[1].split('/') : ['', ''];
  return [...new Set(both ? [m, `${am} ${m}`, `${af} ${f}`, f] : [m, f])];
}

/** Akzeptierte spanische Eingaben aus einem Vokabeleintrag („agua, el (femenino)“ → agua, el agua) */
export function l2Answers(l2: string): string[] {
  // Formhinweise aus dem Glossar weglassen: (e>ie) [he visto] -estuve- /era/
  const base = l2.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/(^|\s)-[^\s-][^-]*-(?=\s|$)/g, ' ').replace(/(^|\s)\/[^\s/][^/]*\/(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  // „buscar algo / a alguien“ → auch nur „buscar“; feste Präpositionen gehören dazu: „soñar con“
  const obj = /^(\S+(?: (?!algo|alguien|a |de (?!menos)|con |en |por |contra)\S+)*?) (?:(a|de|con|en|por|contra) )?(algo|alguien)( \/ .+)?$/.exec(base);
  if (obj) {
    const [, verb, prep, what, rest] = obj, first = `${verb} ${prep ? `${prep} ` : ''}${what}`;
    const alt = /^ \/ (?:(?:a|de|con|en|por) )?alguien$/.test(rest ?? '') ? [`${verb} ${rest!.slice(3)}`] : [];
    return [first, ...alt, prep && prep !== 'a' ? `${verb} ${prep}` : verb];
  }
  const forms = genderForms(base);
  if (forms) return forms;
  const out = new Set<string>();
  for (const part of base.split(/\s*\/\s*/)) {
    const art = /^(.*?),\s*(el|la|los|las)$/.exec(part);
    if (art) { out.add(art[1]); out.add(`${art[2]} ${art[1]}`); continue; }
    const two = /^(.*?),\s*(\w+)$/.exec(part); // „alemán, alemana“
    if (two && two[2].length > 3) { out.add(two[1]); out.add(two[2]); continue; }
    out.add(part.replace(/,/g, ''));
  }
  return [...out].filter((x) => x && !/^(el|la|los|las)$/.test(x));
}

/** Schreibweise für Vergleiche ohne Artikel: „agua, el“, „el agua“ → agua */
export const bareWord = (s: string) => s.replace(/^(el\/la|los\/las|el|la|los|las) /, '').replace(/,.*$/, '').replace(/\/-a$|\/-as$/, '').trim();
/** Wortanfang ohne Artikel, unbestimmten Artikel oder „se“ (für Wortfamilien) */
export const stemWord = (s: string) => s.replace(/^(el|la|los|las|un|una|se) /, '');
/** „ramo de flores, el“ → „el ramo de flores“ (natürlicher zu lesen) */
export const show = (s: string) => { const m = /^(.*),\s*(el|la|los|las)$/.exec(s); return m ? `${m[2]} ${m[1]}` : s; };
/** Artikel-Aufgabe zu einem Nomen; null, wenn der Eintrag keinen eindeutigen Artikel hat */
export const articleTask = (entry: string): { word: string; art: string; options: string[] } | null => { const m = /^(.*),\s*(el|la)$/.exec(entry); return m ? { word: m[1], art: m[2], options: ['el', 'la'] } : null; };
/** Form, die vorgelesen wird – mit Artikel, wenn es einen gibt */
export const spokenAnswer = (a: string[]) => a.find((x) => ARTICLE.test(x)) ?? a[0];
/** Zwei Formen einer Doppelform zum Vorlesen */
export const spokenPair = (f: string[]) => (f.length > 2 ? f.slice(1, 3) : f);
/** Lernhinweise am Vokabeleintrag weglassen: „, -a“, „, el“ */
export const stripNotes = (s: string) => s.replace(/,\s*-\w+/g, '').replace(/,\s*(el|la|los|las)\b/g, '');
/** Genus-Hinweis der Merkhilfe */
export const genderLine = (l2: string, g: 'm' | 'f') => `${g === 'm' ? 'el' : 'la'} ${noArticle(l2)}`;
