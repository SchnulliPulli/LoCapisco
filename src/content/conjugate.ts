import { PRONS, hasEtti, type Verb } from './verbs';

/** Vollständige Konjugation. Einfache Formen stehen ohne Pronomen; withPron ergänzt es. */
export function congPres(v: Verb): string[] {
  if (v.cong) return v.cong;
  const noi = v.pres[3], voi = noi.replace(/mo$/, 'te');
  if (/are$/.test(v.base) && !/faccio$/.test(v.pres[0])) { const s = v.pres[1]; return [s, s, s, noi, voi, s + 'no']; }
  const s = v.pres[0].slice(0, -1) + 'a';
  return [s, s, s, noi, voi, s + 'no'];
}
export function congImpf(v: Verb): string[] {
  if (v.congi) return v.congi;
  const s = v.impf[0].slice(0, -2);
  return ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'].map((e) => s + e);
}
/** Passato remoto mit Nebenformen (credei/credetti) */
export function passatoRemoto(v: Verb): string[][] {
  if (v.base === 'dare') return [['diedi', 'detti'], ['desti'], ['diede', 'dette'], ['demmo'], ['deste'], ['diedero', 'dettero']];
  if (!hasEtti(v)) return v.indef.map((f) => [f]);
  const s = v.indef[0].slice(0, -2);
  return v.indef.map((f, i) => (i === 0 ? [f, s + 'etti'] : i === 2 ? [f, s + 'ette'] : i === 5 ? [f, s + 'ettero'] : [f]));
}
export const futuro = (v: Verb) => ['ò', 'ai', 'à', 'emo', 'ete', 'anno'].map((e) => v.fut + e);
export const condizionale = (v: Verb) => ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'].map((e) => v.fut + e);

/** Gerundium ohne Pronomen */
export function gerundioBase(v: Verb): string {
  if (v.base === 'essere') return 'essendo';
  return v.impf[0].replace(/avo$/, 'ando').replace(/[ei]vo$/, 'endo').replace(/^compendo$/, 'compiendo');
}
export const gerundio = (v: Verb) => gerundioBase(v) + (v.pron ?? '');

/** Hilfsverben */
const essere = { pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], impf: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'], rem: ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'], fut: 'sar', cong: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'], congi: ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'] };
const avere = { pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], impf: ['avevo', 'avevi', 'aveva', 'avevamo', 'avevate', 'avevano'], rem: ['ebbi', 'avesti', 'ebbe', 'avemmo', 'aveste', 'ebbero'], fut: 'avr', cong: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'], congi: ['avessi', 'avessi', 'avesse', 'avessimo', 'aveste', 'avessero'] };
export type AuxTense = 'pres' | 'impf' | 'rem' | 'fut' | 'cond' | 'cong' | 'congi';
const auxForms = (a: 'avere' | 'essere', t: AuxTense): string[] => {
  const A = a === 'essere' ? essere : avere;
  if (t === 'fut') return ['ò', 'ai', 'à', 'emo', 'ete', 'anno'].map((e) => A.fut + e);
  if (t === 'cond') return ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'].map((e) => A.fut + e);
  return A[t];
};
/** Partizip angleichen: essere → andato/andata, andati/andate; bei -sela/-cela immer -a */
export function partForms(v: Verb, plural: boolean): string[] {
  const s = v.part.slice(0, -1);
  if (v.pron === 'sela' || v.pron === 'cela') return [s + 'a'];
  if (v.aux === 'avere') return [v.part];
  return plural ? [s + 'i', s + 'e'] : [s + 'o', s + 'a'];
}
/** Pronomen davorsetzen; vor Vokal/h auch die elidierte Form: ce l'ho fatta, se n'è andato */
function pronoun(v: Verb, i: number, f: string): string[] {
  if (!v.pron) return [f];
  const p = PRONS[v.pron][i];
  if (/ (ne|la)$/.test(p) && /^(h|è|er[aoi]|e|a)/.test(f) && (v.pron === 'cela' || /^(h|è|er[aoi])/.test(f))) { const el = `${p.slice(0, -1)}'${f}`; return v.pron === 'cela' || /^(h|è)/.test(f) ? [el] : [`${p} ${f}`, el]; }
  return [`${p} ${f}`];
}
export const simple = (v: Verb, fs: string[]) => fs.map((f, i) => pronoun(v, i, f));
export const compound = (v: Verb, t: AuxTense) => auxForms(v.aux, t).map((a, i) => pronoun(v, i, a).flatMap((x) => partForms(v, i > 2).map((p) => `${x} ${p}`)));

/** Pronomen an Imperativ/Infinitiv hängen: alza+ti → alzati, va'+ti+ne → vattene, fa'+ce+la → faccela */
const ENC: Record<string, string[]> = {
  si: ['', 'ti', 'si', 'ci', 'vi', 'si'], sene: ['', 'tene', 'se ne', 'cene', 'vene', 'se ne'], sela: ['', 'tela', 'se la', 'cela', 'vela', 'se la'], cela: ['', 'cela', 'ce la', 'cela', 'cela', 'ce la'],
};
const glue = (f: string, p: string) => (/^(va|da|fa|sta|di)'$/.test(f) ? f.slice(0, -1) + p[0] + p : f + p);
/** Bejahter Imperativ; Index 0 = leer, dann tu, Lei, noi, voi, Loro. Je Person alle gültigen Formen */
export function impAffermativo(v: Verb): string[][] {
  if (/^(potere|dovere|volere|piacere|costare)$/.test(v.base)) return [[], [], [], [], [], []];
  const s = congPres(v);
  const tu = v.impTu ?? [/are$/.test(v.base) ? v.pres[2] : v.pres[1]];
  const plain = [[], tu, [s[2]], [v.pres[3]], [v.impVoi ?? v.pres[4]], [s[5]]];
  if (!v.pron) return plain;
  const e = ENC[v.pron];
  return plain.map((fs, i) => (i === 0 ? [] : i === 2 || i === 5 ? fs.map((f) => `${e[i]} ${f}`) : (i === 1 ? fs.slice(0, 1) : fs).map((f) => glue(f, e[i]))));
}
/** Verneinter Imperativ: tu = non + Infinitiv */
export function impNegativo(v: Verb): string[][] {
  if (/^(potere|dovere|volere|piacere|costare)$/.test(v.base)) return [[], [], [], [], [], []];
  const s = congPres(v), voi = v.impVoi ?? v.pres[4];
  if (!v.pron) return [[], [`non ${v.base}`], [`non ${s[2]}`], [`non ${v.pres[3]}`], [`non ${voi}`], [`non ${s[5]}`]];
  const e = ENC[v.pron], p = PRONS[v.pron], cut = /rre$/.test(v.base) ? v.base.slice(0, -2) : v.base.slice(0, -1);
  return [[], [`non ${cut}${e[1]}`, `non ${p[1]} ${v.base}`], [`non ${e[2]} ${s[2]}`], [`non ${v.pres[3]}${e[3]}`, `non ${p[3]} ${v.pres[3]}`], [`non ${voi}${e[4]}`, `non ${p[4]} ${voi}`], [`non ${e[5]} ${s[5]}`]];
}
/** Gerundio passato: avendo mangiato, essendo andato/-a, essendosi alzato/-a */
export const gerundioPassato = (v: Verb): string[] => (v.aux === 'essere' ? [...partForms(v, false), ...(v.pron === 'sela' ? [] : partForms(v, true))].map((p) => `essendo${v.pron ?? ''} ${p}`) : partForms(v, false).map((p) => `avendo${v.pron ?? ''} ${p}`));

export interface TenseTable { name: string; mood: 'Indicativo' | 'Condizionale' | 'Congiuntivo' | 'Zusammengesetzt'; level: string; forms: string[] }
/** Tabellen für den Konjugations-Sprint; Namen wie in tenses.ts, je Person die erste gültige Form */
export function conjugateAll(v: Verb): TenseTable[] {
  const s = (name: string, mood: TenseTable['mood'], level: string, fs: string[][]): TenseTable => ({ name, mood, level, forms: fs.map((f) => f[0]) });
  return [
    s('Presente', 'Indicativo', 'A1', simple(v, v.pres)), s('Imperfetto', 'Indicativo', 'A2', simple(v, v.impf)), s('Passato remoto', 'Indicativo', 'B1', simple(v, v.indef)), s('Futuro semplice', 'Indicativo', 'A2', simple(v, futuro(v))),
    s('Condizionale presente', 'Condizionale', 'B1', simple(v, condizionale(v))), s('Congiuntivo presente', 'Congiuntivo', 'B1', simple(v, congPres(v))), s('Congiuntivo imperfetto', 'Congiuntivo', 'B2', simple(v, congImpf(v))),
    s('Passato prossimo', 'Zusammengesetzt', 'A1', compound(v, 'pres')), s('Trapassato prossimo', 'Zusammengesetzt', 'B1', compound(v, 'impf')), s('Futuro anteriore', 'Zusammengesetzt', 'B2', compound(v, 'fut')),
    s('Condizionale passato', 'Zusammengesetzt', 'B2', compound(v, 'cond')), s('Congiuntivo passato', 'Zusammengesetzt', 'B2', compound(v, 'cong')), s('Congiuntivo trapassato', 'Zusammengesetzt', 'B2', compound(v, 'congi')),
  ];
}
