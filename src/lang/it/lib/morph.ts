/** Wortformen für das Nachschlagen: alle einteiligen Formen eines Verbs und Grundformen gebeugter Wörter. */
import { congImpf, congPres, condizionale, futuro, gerundioBase, impAffermativo, passatoRemoto } from '../content/conjugate';
import { IMP_PERSONS } from '../content/tenses';
import { PERSONS, makeVerb } from '../content/verbs';
import { stripAccents } from '@/lib/normalize';

export interface FormHit { form: string; tense: string; mood: string; person: string; irregular: boolean }

/** Alle einteiligen Formen (ohne Pronomen) inkl. der vier Partizipformen */
export function formsOf(inf: string): FormHit[] {
  const v = makeVerb(inf);
  if (!v) return [];
  const irregular = v.group === 'irregular';
  const out: FormHit[] = [];
  const add = (tense: string, mood: string, fs: string[][], persons: readonly string[] = PERSONS) => fs.forEach((x, i) => x.forEach((form) => out.push({ form, tense, mood, person: persons[i] ?? '', irregular })));
  const one = (fs: string[]) => fs.map((f) => [f]);
  add('Presente', 'Indicativo', one(v.pres)); add('Imperfetto', 'Indicativo', one(v.impf)); add('Passato remoto', 'Indicativo', passatoRemoto(v)); add('Futuro semplice', 'Indicativo', one(futuro(v)));
  add('Condizionale presente', 'Condizionale', one(condizionale(v))); add('Congiuntivo presente', 'Congiuntivo', one(congPres(v))); add('Congiuntivo imperfetto', 'Congiuntivo', one(congImpf(v)));
  add('Imperativo affermativo', 'Imperativo', impAffermativo(v).map((fs) => fs.filter((f) => !f.includes(' '))), IMP_PERSONS);
  add('Gerundio presente', 'Forme implicite', [[gerundioBase(v) + (v.pron ?? '')], v.pron ? [gerundioBase(v)] : []], []);
  const s = v.part.slice(0, -1);
  add('Participio passato', 'Forme implicite', [[s + 'o', s + 'a', s + 'i', s + 'e']], []);
  return out;
}

const uniq = (a: string[]) => [...new Set(a)];
/** Mögliche Grundformen eines gebeugten Wortes (Mehrzahl, weiblich, -mente, -issimo, Verkleinerung) – ohne Akzente */
export function baseForms(word: string): string[] {
  const k = stripAccents(word.toLowerCase());
  const sg: string[] = [k];
  const add = (...x: string[]) => sg.push(...x);
  if (/[cg]h[ie]$/.test(k)) add(k.slice(0, -2) + 'o', k.slice(0, -2) + 'a');
  if (/i$/.test(k)) add(k.slice(0, -1) + 'o', k.slice(0, -1) + 'e', k.slice(0, -1) + 'a', k + 'o', k + 'e', k + 'a');
  if (/e$/.test(k)) add(k.slice(0, -1) + 'a', k.slice(0, -1) + 'o', k.slice(0, -1) + 'ia');
  if (/a$/.test(k)) add(k.slice(0, -1) + 'o', k.slice(0, -1) + 'e');
  if (/ini$/.test(k)) add(k.slice(0, -3) + 'o'); // uomini
  if (/tric[ei]$/.test(k)) add(k.replace(/tric[ei]$/, 'tore'));
  if (/ess[ae]$/.test(k)) add(k.replace(/ess[ae]$/, 'e'), k.replace(/ess[ae]$/, 'o'));
  const out = [...sg];
  const four = (r: string) => { const h = r.replace(/([cg])h$/, '$1'); out.push(r + 'o', r + 'a', r + 'e', h + 'o', h + 'a', r, r + 'io'); };
  if (/issim[oaie]$/.test(k)) four(k.slice(0, -6));
  if (/[a-z]{3}(in|ett|ucc|on|acc|ell)[oaie]$/.test(k)) four(k.replace(/(in|ett|ucc|on|acc|ell)[oaie]$/, ''));
  if (/issimamente$/.test(k)) four(k.slice(0, -11));
  else if (k.endsWith('mente')) { const r = k.slice(0, -5); out.push(r, r.replace(/a$/, 'o'), r + 'e'); }
  // verkürzte Formen: buon, bel, gran, san, quel, signor, dottor, far
  if (/[lnr]$/.test(k)) out.push(k + 'o', k + 'e', k + k.slice(-1) + 'o', k + 'de');
  return uniq(out);
}
/** „vederla“ → „vedere“ + „la“, „dimmelo“ → „di“ + „me lo“, „farglielo“ → „fare“ + „glielo“ */
export function splitClitics(word: string): { stem: string; pron: string }[] {
  const k = stripAccents(word.toLowerCase());
  const out: { stem: string; pron: string }[] = [];
  const m2 = /^(.{2,}?)((?:me|te|se|ce|ve|glie)(?:lo|la|li|le|ne))$/.exec(k);
  const m1 = /^(.{2,}?)(mi|ti|si|ci|vi|lo|la|li|le|ne|gli)$/.exec(k);
  for (const m of [m2, m1]) if (m) {
    const [, s, pron] = m;
    const c = pron[0], stems = [s];
    if (/r$/.test(s)) stems.push(s + 'e', s + 're');
    if (s.length > 2 && s.endsWith(c) && !/r$/.test(s)) stems.push(s.slice(0, -1)); // dimmi, fallo, vattene
    if (s === c + '' || s.length === 3 && s.endsWith(c)) stems.push(s.slice(0, -1));
    uniq(stems).forEach((stem) => out.push({ stem, pron }));
  }
  return out;
}
