/**
 * Verbdaten für den Verbentrainer. Formen werden aus Regeln erzeugt (regelmäßig, -isc-, Rechtschreibung);
 * Unregelmäßiges steht in den Tabellen unten und gilt auch für Ableitungen (proporre wie porre, ottenere wie tenere).
 * Reihenfolge der Personen: io, tu, lui/lei/Lei, noi, voi, loro.
 */
export type VerbGroup = 'regular' | 'stem' | 'irregular' | 'reflexive';
/** angehängtes Pronomen: alzarsi, andarsene, cavarsela, farcela */
export type Pron = 'si' | 'sene' | 'sela' | 'cela';
export interface Verb {
  inf: string; de: string; group: VerbGroup; unit: number;
  base: string;   // Infinitiv ohne Pronomen (alzarsi → alzare)
  pron?: Pron;
  aux: 'avere' | 'essere';
  isc: boolean;
  pres: string[]; // ohne Pronomen
  indef: string[]; // Passato remoto
  impf: string[];
  fut: string;    // Futurstamm: parler-, avr-
  cong?: string[]; // Congiuntivo presente, nur wenn nicht ableitbar
  congi?: string[]; // Congiuntivo imperfetto, nur wenn nicht ableitbar
  impTu?: string[]; impVoi?: string;
  part: string;   // Participio passato
  irrPart: boolean;
  note?: string;
}
export const PERSONS = ['io', 'tu', 'lui/lei/Lei', 'noi', 'voi', 'loro'] as const;
export const REFL = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
export const PRONS: Record<Pron, string[]> = {
  si: REFL,
  sene: ['me ne', 'te ne', 'se ne', 'ce ne', 've ne', 'se ne'],
  sela: ['me la', 'te la', 'se la', 'ce la', 've la', 'se la'],
  cela: Array(6).fill('ce la'),
};

/** alzarsi → [alzare, si], porsi → [porre, si], andarsene → [andare, sene] */
export function splitInf(inf: string): { base: string; pron?: Pron } | null {
  const m = /^([a-zàèéìòù]*[aeiou]r)(sene|sela|cela|si)$/.exec(inf);
  if (m) {
    const s = m[1];
    const base = /(or|dur|trar)$/.test(s) ? s + 're' : s + 'e';
    return { base, pron: m[2] as Pron };
  }
  return /^[a-zàèéìòù]*([aei]re|rre)$/.test(inf) && inf.length > 3 ? { base: inf } : null;
}

interface Irr { pres?: string[]; part?: string; rem?: string; impf?: string; fut?: string; cong?: string[]; congi?: string[]; indef?: string[]; impTu?: string[]; impVoi?: string }
/** Stammverben; gelten auch mit Vorsilbe. rem = 1. Person des Passato remoto, impf = Stamm vor -vo (auch für die schwachen Formen) */
const IRR: Record<string, Irr> = {
  essere: { pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], part: 'stato', fut: 'sar', cong: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'], congi: ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'], indef: ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'], impTu: ['sii'], impVoi: 'siate' },
  avere: { pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], rem: 'ebbi', fut: 'avr', cong: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'], impTu: ['abbi'], impVoi: 'abbiate' },
  andare: { pres: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], fut: 'andr', cong: ['vada', 'vada', 'vada', 'andiamo', 'andiate', 'vadano'], impTu: ["va'", 'vai'] },
  dare: { pres: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], fut: 'dar', cong: ['dia', 'dia', 'dia', 'diamo', 'diate', 'diano'], congi: ['dessi', 'dessi', 'desse', 'dessimo', 'deste', 'dessero'], indef: ['diedi', 'desti', 'diede', 'demmo', 'deste', 'diedero'], impTu: ["da'", 'dai'] },
  stare: { pres: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], fut: 'star', cong: ['stia', 'stia', 'stia', 'stiamo', 'stiate', 'stiano'], congi: ['stessi', 'stessi', 'stesse', 'stessimo', 'steste', 'stessero'], indef: ['stetti', 'stesti', 'stette', 'stemmo', 'steste', 'stettero'], impTu: ["sta'", 'stai'] },
  fare: { pres: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], part: 'fatto', rem: 'feci', impf: 'face', fut: 'far', impTu: ["fa'", 'fai'] },
  dire: { pres: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], part: 'detto', rem: 'dissi', impf: 'dice', fut: 'dir', impTu: ["di'"] },
  bere: { pres: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], part: 'bevuto', rem: 'bevvi', impf: 'beve', fut: 'berr' },
  porre: { pres: ['pongo', 'poni', 'pone', 'poniamo', 'ponete', 'pongono'], part: 'posto', rem: 'posi', impf: 'pone', fut: 'porr' },
  durre: { pres: ['duco', 'duci', 'duce', 'duciamo', 'ducete', 'ducono'], part: 'dotto', rem: 'dussi', impf: 'duce', fut: 'durr' },
  trarre: { pres: ['traggo', 'trai', 'trae', 'traiamo', 'traete', 'traggono'], part: 'tratto', rem: 'trassi', impf: 'trae', fut: 'trarr' },
  sapere: { pres: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], rem: 'seppi', fut: 'sapr', cong: ['sappia', 'sappia', 'sappia', 'sappiamo', 'sappiate', 'sappiano'], impTu: ['sappi'], impVoi: 'sappiate' },
  potere: { pres: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], fut: 'potr' },
  volere: { pres: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], rem: 'volli', fut: 'vorr', impVoi: 'vogliate' },
  dovere: { pres: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], fut: 'dovr', cong: ['debba', 'debba', 'debba', 'dobbiamo', 'dobbiate', 'debbano'] },
  tenere: { pres: ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], rem: 'tenni', fut: 'terr' },
  venire: { pres: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], part: 'venuto', rem: 'venni', fut: 'verr' },
  rimanere: { pres: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], part: 'rimasto', rem: 'rimasi', fut: 'rimarr' },
  valere: { pres: ['valgo', 'vali', 'vale', 'valiamo', 'valete', 'valgono'], part: 'valso', rem: 'valsi', fut: 'varr' },
  dolere: { pres: ['dolgo', 'duoli', 'duole', 'doliamo', 'dolete', 'dolgono'], rem: 'dolsi', fut: 'dorr' },
  parere: { pres: ['paio', 'pari', 'pare', 'paiamo', 'parete', 'paiono'], part: 'parso', rem: 'parvi', fut: 'parr' },
  sedere: { pres: ['siedo', 'siedi', 'siede', 'sediamo', 'sedete', 'siedono'] },
  vedere: { part: 'visto', rem: 'vidi', fut: 'vedr' },
  cadere: { rem: 'caddi', fut: 'cadr' },
  piacere: { pres: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], rem: 'piacqui' },
  tacere: { pres: ['taccio', 'taci', 'tace', 'tacciamo', 'tacete', 'tacciono'], rem: 'tacqui' },
  giacere: { pres: ['giaccio', 'giaci', 'giace', 'giacciamo', 'giacete', 'giacciono'], rem: 'giacqui' },
  nuocere: { pres: ['nuoccio', 'nuoci', 'nuoce', 'nuociamo', 'nuocete', 'nuocciono'], rem: 'nocqui', part: 'nociuto' },
  uscire: { pres: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'] },
  riuscire: { pres: ['riesco', 'riesci', 'riesce', 'riusciamo', 'riuscite', 'riescono'] },
  salire: { pres: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'] },
  morire: { pres: ['muoio', 'muori', 'muore', 'moriamo', 'morite', 'muoiono'], part: 'morto' },
  udire: { pres: ['odo', 'odi', 'ode', 'udiamo', 'udite', 'odono'] },
  riempire: { pres: ['riempio', 'riempi', 'riempie', 'riempiamo', 'riempite', 'riempiono'] },
  cucire: { pres: ['cucio', 'cuci', 'cuce', 'cuciamo', 'cucite', 'cuciono'] },
  apparire: { pres: ['appaio', 'appari', 'appare', 'appariamo', 'apparite', 'appaiono'], part: 'apparso', rem: 'apparvi' },
  comparire: { pres: ['compaio', 'compari', 'compare', 'compariamo', 'comparite', 'compaiono'], part: 'comparso', rem: 'comparvi' },
  scomparire: { pres: ['scompaio', 'scompari', 'scompare', 'scompariamo', 'scomparite', 'scompaiono'], part: 'scomparso', rem: 'scomparvi' },
  cogliere: { pres: ['colgo', 'cogli', 'coglie', 'cogliamo', 'cogliete', 'colgono'], part: 'colto', rem: 'colsi' },
  togliere: { pres: ['tolgo', 'togli', 'toglie', 'togliamo', 'togliete', 'tolgono'], part: 'tolto', rem: 'tolsi' },
  scegliere: { pres: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], part: 'scelto', rem: 'scelsi' },
  sciogliere: { pres: ['sciolgo', 'sciogli', 'scioglie', 'sciogliamo', 'sciogliete', 'sciolgono'], part: 'sciolto', rem: 'sciolsi' },
  spegnere: { pres: ['spengo', 'spegni', 'spegne', 'spegniamo', 'spegnete', 'spengono'], part: 'spento', rem: 'spensi' },
  cuocere: { pres: ['cuocio', 'cuoci', 'cuoce', 'cuociamo', 'cuocete', 'cuociono'], part: 'cotto', rem: 'cossi' },
  compiere: { pres: ['compio', 'compi', 'compie', 'compiamo', 'compite', 'compiono'], part: 'compiuto', indef: ['compii', 'compisti', 'compì', 'compimmo', 'compiste', 'compirono'], impf: 'compi' },
  vivere: { part: 'vissuto', rem: 'vissi', fut: 'vivr' },
  nascere: { part: 'nato', rem: 'nacqui' },
  conoscere: { rem: 'conobbi' }, crescere: { rem: 'crebbi' },
  rompere: { part: 'rotto', rem: 'ruppi' }, mettere: { part: 'messo', rem: 'misi' }, muovere: { part: 'mosso', rem: 'mossi' }, scuotere: { part: 'scosso', rem: 'scossi' }, piovere: { rem: 'piovvi' },
  scrivere: { part: 'scritto', rem: 'scrissi' }, leggere: { part: 'letto', rem: 'lessi' }, friggere: { part: 'fritto', rem: 'frissi' }, reggere: { part: 'retto', rem: 'ressi' }, proteggere: { part: 'protetto', rem: 'protessi' }, figgere: { part: 'fitto', rem: 'fissi' }, struggere: { part: 'strutto', rem: 'strussi' },
  chiedere: { part: 'chiesto', rem: 'chiesi' }, rispondere: { part: 'risposto', rem: 'risposi' }, corrispondere: { part: 'corrisposto', rem: 'corrisposi' }, nascondere: { part: 'nascosto', rem: 'nascosi' }, fondere: { part: 'fuso', rem: 'fusi' }, perdere: { part: 'perso', rem: 'persi' }, correre: { part: 'corso', rem: 'corsi' }, chiudere: { part: 'chiuso', rem: 'chiusi' },
  vendere: {}, credere: {}, cedere: {}, precedere: {}, eccedere: {}, procedere: {}, possedere: { pres: ['possiedo', 'possiedi', 'possiede', 'possediamo', 'possedete', 'possiedono'] }, godere: { fut: 'godr' }, mietere: {}, temere: {}, ricevere: {}, premere: {}, splendere: {},
  concedere: { part: 'concesso', rem: 'concessi' }, succedere: { part: 'successo', rem: 'successi' },
  esigere: { part: 'esatto' }, dirigere: { part: 'diretto', rem: 'diressi' }, redigere: { part: 'redatto', rem: 'redassi' }, stringere: { part: 'stretto', rem: 'strinsi' },
  vincere: { part: 'vinto', rem: 'vinsi' }, distinguere: { part: 'distinto', rem: 'distinsi' }, estinguere: { part: 'estinto', rem: 'estinsi' }, discutere: { part: 'discusso', rem: 'discussi' }, evolvere: { part: 'evoluto' }, connettere: { part: 'connesso', indef: ['connettei', 'connettesti', 'connetté', 'connettemmo', 'connetteste', 'connetterono'] }, riflettere: {}, annettere: { part: 'annesso' },
  aprire: { part: 'aperto' }, coprire: { part: 'coperto' }, offrire: { part: 'offerto' }, soffrire: { part: 'sofferto' },
  inviare: { fut: 'invier', pres: ['invio', 'invii', 'invia', 'inviamo', 'inviate', 'inviano'] }, sciare: { fut: 'scier', pres: ['scio', 'scii', 'scia', 'sciamo', 'sciate', 'sciano'] }, avviare: { pres: ['avvio', 'avvii', 'avvia', 'avviamo', 'avviate', 'avviano'] }, spiare: { pres: ['spio', 'spii', 'spia', 'spiamo', 'spiate', 'spiano'] },
};
/** Bildungsmuster für alle übrigen Verben auf -ere: Endung → [Passato remoto, Partizip] */
const ERE: [RegExp, string, string][] = [
  [/([aeiou])ndere$/, '$1si', '$1so'], [/([aeiou])dere$/, '$1si', '$1so'], [/rdere$/, 'rsi', 'rso'], [/ergere$/, 'ersi', 'erso'], [/argere$/, 'arsi', 'arso'], [/([ln])gere$/, '$1si', '$1to'], [/rgere$/, 'rsi', 'rto'],
  [/ggere$/, 'ssi', 'tto'], [/primere$/, 'pressi', 'presso'], [/umere$/, 'unsi', 'unto'], [/olvere$/, 'olsi', 'olto'],
];
/** Kurze Stammverben, bei denen die meisten ähnlich endenden Verben regelmäßig sind (guardare, costare, spedire, fotografare): nur diese Ableitungen zählen */
const DERIVED = /^(ridare|risalire|assalire|equivalere|prevalere|accadere|scadere|decadere|ricadere|ristare|sottostare|riandare|(ri|pre|contrad|bene|male|dis|inter)dire|(ri|soddis|sopraf|contraf|stupe|lique|assue|dis|s|rare)fare)$/;
const SHORT = /^(fare|dire|dare|stare|andare|udire|uscire|bere|sedere|volere|valere|salire|parere|potere|dovere|cadere|avere|essere|spiare|sciare|dolere)$/;
/** Tabelle für ein Verb: direkt oder über das Stammverb mit Vorsilbe (die Vorsilbe wird vor alle Formen gesetzt) */
function irrOf(b: string): Irr | null {
  if (IRR[b]) return IRR[b];
  const root = Object.keys(IRR).filter((r) => b.length > r.length && b.endsWith(r) && (!SHORT.test(r) || DERIVED.test(b))).sort((x, y) => y.length - x.length)[0];
  if (!root) return null;
  const pre = b.slice(0, -root.length), I = IRR[root], ap = (x?: string) => (x === undefined ? undefined : pre + x), all = (x?: string[]) => x?.map((f) => pre + f);
  const out: Irr = { pres: all(I.pres), part: ap(I.part), rem: ap(I.rem), impf: ap(I.impf), fut: ap(I.fut), cong: all(I.cong), congi: all(I.congi), indef: all(I.indef), impTu: undefined };
  if (b === 'prevedere' || b === 'provvedere') { out.fut = undefined; if (b === 'provvedere') out.part = 'provveduto'; }
  if (b === 'sopravvivere') out.fut = 'sopravvivr';
  if (b === 'soddisfare') return { ...out, pres: ['soddisfo', 'soddisfi', 'soddisfa', 'soddisfiamo', 'soddisfate', 'soddisfano'], cong: ['soddisfi', 'soddisfi', 'soddisfi', 'soddisfiamo', 'soddisfiate', 'soddisfino'] };
  if (root === 'fare' && out.pres) { out.pres[0] = pre + 'faccio'; out.pres[2] = pre + 'fà'; }
  if (root === 'dare' && out.pres) out.pres[0] = pre + 'dò';
  if (root === 'dire' && !/^ri/.test(pre) && out.pres) { out.impTu = [pre + 'dici']; }
  return out;
}

/** Verben auf -ire ohne -isc- (alle anderen bekommen -isc-) */
const NO_ISC = /(dorm|part|sent|apr|opr|offr|soffr|serv|vest|segu|fugg|boll|vert|pent|ment)ire$/;
const ISC_ANYWAY = /^(ripartire|impartire|spartire|asservire|ammortire)$/;
/** Hilfsverb essere (nicht-reflexive Verben) */
const ESSERE = new Set(('essere stare andare venire arrivare partire tornare ritornare entrare uscire salire scendere rimanere restare nascere morire diventare divenire cadere crescere piacere dispiacere rincrescere sembrare parere apparire comparire scomparire sparire bastare mancare costare valere succedere accadere capitare avvenire riuscire dipendere durare esistere scappare fuggire scoppiare esplodere giungere pervenire provenire intervenire invecchiare ingrassare dimagrire guarire impazzire arrossire migliorare peggiorare aumentare diminuire scadere evolvere emergere sorgere insorgere bruciare passare cambiare servire occorrere convenire spettare toccare risultare svanire tramontare naufragare affondare fallire svenire ricadere decadere trascorrere rientrare risalire subentrare equivalere prevalere sopravvivere consistere derivare scaturire incombere ricorrere decorrere accorrere sbocciare appassire arretrare scivolare inciampare apparire riapparire ricomparire impallidire ammutolire insorgere bisognare importare interessare').split(' '));
/** davon in der Umgangssprache/je nach Gebrauch mit avere – Trainer nutzt avere */
const AVERE_FIRST = new Set(['inciampare', 'servire', 'passare', 'cambiare', 'bruciare', 'aumentare', 'migliorare', 'peggiorare', 'interessare', 'toccare', 'affondare', 'naufragare', 'diminuire', 'evolvere', 'trascorrere']);
export const auxOf = (b: string): 'avere' | 'essere' => (ESSERE.has(b) && !AVERE_FIRST.has(b) ? 'essere' : 'avere');

function presOf(b: string, isc: boolean): string[] {
  const stem = b.slice(0, -3), t = b.slice(-3);
  if (t === 'are') {
    const s = /i$/.test(stem) ? stem.slice(0, -1) : stem; // studi-are: tu studi, noi studiamo
    const h = /[cg]$/.test(stem) ? stem + 'h' : s;
    return [stem + 'o', h + 'i', stem + 'a', h + 'iamo', stem + 'ate', stem + 'ano'];
  }
  if (t === 'ere') return [stem + 'o', stem + 'i', stem + 'e', stem + 'iamo', stem + 'ete', stem + 'ono'];
  const x = isc ? stem + 'isc' : stem;
  return [x + 'o', x + 'i', x + 'e', stem + 'iamo', stem + 'ite', x + 'ono'];
}
const strong = (io: string, weak: string) => { const s = io.slice(0, -1); return [io, weak + 'sti', s + 'e', weak + 'mmo', weak + 'ste', s + 'ero']; };

type Core = Omit<Verb, 'inf' | 'de' | 'unit' | 'group' | 'pron' | 'note' | 'aux'> & { irregular: boolean };
/** Alle Grundformen eines (nicht-reflexiven) Verbs */
export function coreOf(b: string): Core {
  const I = irrOf(b) ?? {};
  const stem = b.slice(0, -3), t = b.slice(-3);
  const isc = t === 'ire' && !I.pres && (ISC_ANYWAY.test(b) || !(NO_ISC.test(b)));
  let rem = I.rem, part = I.part;
  if (!irrOf(b) && t === 'ere') {
    const e = ERE.find(([re]) => re.test(b));
    if (e) { rem = b.replace(e[0], e[1]); part = b.replace(e[0], e[2]); }
    else if (/sistere$/.test(b)) part = stem + 'ito';
  }
  const theme = I.impf ?? (t === 'are' ? stem + 'a' : t === 'ere' ? stem + 'e' : stem + 'i');
  const impf = b === 'essere' ? ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'] : ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'].map((e) => theme + e);
  const indef = I.indef ?? (rem ? strong(rem, theme) : t === 'are' ? ['ai', 'asti', 'ò', 'ammo', 'aste', 'arono'].map((e) => stem + e)
    : t === 'ere' ? ['ei', 'esti', 'é', 'emmo', 'este', 'erono'].map((e) => stem + e) : ['ii', 'isti', 'ì', 'immo', 'iste', 'irono'].map((e) => stem + e));
  const fut = I.fut ?? (t === 'are' ? (/[cg]$/.test(stem) ? stem + 'h' : /[cg]i$/.test(stem) ? stem.slice(0, -1) : stem) + 'er' : b.slice(0, -1));
  const p = part ?? (t === 'are' ? stem + 'ato' : t === 'ere' ? (/c$/.test(stem) ? stem + 'iuto' : stem + 'uto') : stem + 'ito');
  const irregular = !!(I.pres || I.cong || rem || I.fut || I.indef || part);
  return { base: b, isc, pres: I.pres ?? presOf(b, isc), indef, impf, fut, cong: I.cong, congi: I.congi, impTu: I.impTu, impVoi: I.impVoi, part: p, irrPart: !!part && !/ito$/.test(part), irregular };
}

/** Spielt die regelmäßige Doppelform -etti eine Rolle (credei/credetti)? */
export const hasEtti = (v: Verb) => /ere$/.test(v.base) && /ei$/.test(v.indef[0]) && !/tei$/.test(v.indef[0]);

function build(inf: string, de: string, unit: number, note?: string): Verb | null {
  const s = splitInf(inf);
  if (!s) return null;
  const { irregular, ...c } = coreOf(s.base);
  const group: VerbGroup = s.pron ? 'reflexive' : irregular ? 'irregular' : c.isc ? 'stem' : 'regular';
  return { inf, de, unit, group, pron: s.pron, aux: s.pron && s.pron !== 'cela' ? 'essere' : auxOf(s.base), note, ...c };
}

const SPECS: [inf: string, de: string, unit: number][] = [
  // regelmäßig
  ['parlare', 'sprechen', 2], ['studiare', 'studieren, lernen', 2], ['lavorare', 'arbeiten', 2], ['viaggiare', 'reisen', 4], ['abitare', 'wohnen', 1],
  ['comprare', 'kaufen', 6], ['cenare', 'zu Abend essen', 7], ['pranzare', 'zu Mittag essen', 7], ['mangiare', 'essen', 2], ['ballare', 'tanzen', 4],
  ['cucinare', 'kochen', 7], ['ascoltare', 'hören, zuhören', 1], ['arrivare', 'ankommen', 7], ['portare', 'bringen, tragen', 6], ['giocare', 'spielen', 7],
  ['visitare', 'besuchen, besichtigen', 8], ['cercare', 'suchen', 6], ['pagare', 'bezahlen', 6], ['organizzare', 'organisieren', 2], ['imparare', 'lernen', 2],
  ['pensare', 'denken', 7], ['trovare', 'finden', 5], ['tornare', 'zurückkehren', 7], ['cominciare', 'beginnen', 7], ['costare', 'kosten', 6],
  ['credere', 'glauben', 7], ['vendere', 'verkaufen', 2], ['ripetere', 'wiederholen', 7], ['ricevere', 'erhalten, bekommen', 6],
  ['dormire', 'schlafen', 7], ['partire', 'abfahren, abreisen', 4], ['sentire', 'hören, fühlen', 7], ['seguire', 'folgen', 5],
  // -isc-
  ['capire', 'verstehen', 1], ['finire', 'beenden, aufhören', 7], ['preferire', 'bevorzugen', 4], ['pulire', 'putzen', 7], ['spedire', 'verschicken', 6], ['costruire', 'bauen', 5],
  // unregelmäßig
  ['essere', 'sein', 1], ['avere', 'haben', 1], ['stare', 'bleiben, sich befinden, gehen (Befinden)', 1], ['andare', 'gehen, fahren', 5], ['fare', 'machen, tun', 7], ['dare', 'geben', 6], ['dire', 'sagen', 7],
  ['venire', 'kommen', 7], ['uscire', 'ausgehen, hinausgehen', 7], ['volere', 'wollen', 2], ['potere', 'können, dürfen', 8], ['dovere', 'müssen, sollen', 8], ['sapere', 'wissen, können', 8],
  ['bere', 'trinken', 2], ['rimanere', 'bleiben', 7], ['tenere', 'halten', 7], ['salire', 'hinaufgehen, einsteigen', 5], ['scegliere', 'auswählen', 6], ['tradurre', 'übersetzen', 2], ['proporre', 'vorschlagen', 8], ['morire', 'sterben', 8], ['piacere', 'gefallen, schmecken', 4],
  // unregelmäßiges Partizip / Passato remoto
  ['leggere', 'lesen', 2], ['scrivere', 'schreiben', 2], ['prendere', 'nehmen', 6], ['mettere', 'stellen, legen, anziehen', 7], ['chiedere', 'fragen, bitten', 7], ['rispondere', 'antworten', 2], ['chiudere', 'schließen', 7], ['aprire', 'öffnen', 7], ['offrire', 'anbieten', 6],
  ['vedere', 'sehen', 7], ['vivere', 'leben', 1], ['conoscere', 'kennen, kennenlernen', 6], ['correre', 'laufen, rennen', 8], ['perdere', 'verlieren, verpassen', 8], ['rompere', 'zerbrechen', 8], ['condividere', 'teilen', 3], ['nascere', 'geboren werden', 8],
  // reflexiv
  ['chiamarsi', 'heißen', 1], ['occuparsi', 'sich beschäftigen mit', 2], ['alzarsi', 'aufstehen', 7], ['lavarsi', 'sich waschen', 7], ['rilassarsi', 'sich entspannen', 7], ['divertirsi', 'sich amüsieren', 8],
  ['addormentarsi', 'einschlafen', 7], ['svegliarsi', 'aufwachen', 7], ['vestirsi', 'sich anziehen', 7], ['sedersi', 'sich setzen', 7], ['mettersi', 'sich anziehen (Kleidung)', 7], ['andarsene', 'weggehen', 7],
];
export const VERBS: Verb[] = SPECS.map(([inf, de, unit]) => build(inf, de, unit)!);

export const verbByInf = (inf: string) => VERBS.find((v) => v.inf === inf);
/** Baut ein Verb für beliebige Infinitive (Konjugator, Wortanalyse): Tabelle, Muster oder regelmäßig. */
export function makeVerb(inf: string): Verb | null {
  const known = verbByInf(inf);
  if (known) return known;
  const s = splitInf(inf);
  if (!s) return null;
  const sure = !!irrOf(s.base) || /are$/.test(s.base) || NO_ISC.test(s.base);
  return build(inf, '', 0, sure ? undefined : 'Automatisch gebildet – bei seltenen Verben bitte im Wörterbuch prüfen.');
}
export const GROUP_LABEL: Record<VerbGroup, string> = { regular: 'regelmäßig', stem: 'mit -isc-', irregular: 'unregelmäßig', reflexive: 'reflexiv' };
