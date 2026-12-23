import type { Level, VocabItem } from '../../types';

type Row = [ita: string, de: string, example?: string, exampleDe?: string, extra?: Partial<VocabItem>];
const mk = (level: Level, topic: string, rows: Row[]): VocabItem[] =>
  rows.map(([ita, de, example, exampleDe, extra], i) => ({
    id: `${level.toLowerCase()}-${topic}-${i}-${ita.replace(/\W+/g, '').toLowerCase()}`,
    it: ita, de, level, topic, example, exampleDe, ...extra,
  }));

/**
 * Wortschatz. Für große Listen später aus CSV/JSON importieren (siehe docs/CONTENT.md).
 */
import kursA1 from './a1-kurs.json';
import kursA2 from './a2-kurs.json';
import { ADVANCED_VOCAB } from './advanced';
import { COURSE } from '../course';
import { B1_VOCAB } from './b1';
import { B1_PLUS } from './b1-plus';
import { B2_PLUS } from './b2-plus';
import { C1_PLUS } from './c1-plus';
import { C2_PLUS } from './c2-plus';
import { MORE_VOCAB } from './more';

/** Importierter Kurswortschatz (scripts/import-vocab.ts) */
export const KURS_VOCAB = [...(kursA1 as VocabItem[]), ...(kursA2 as VocabItem[])];

const SAMPLE: VocabItem[] = [
  ...mk('A1', 'saluti', [
    ['ciao', 'hallo', undefined, undefined, { pos: 'exp' }],
    ['buongiorno', 'guten Morgen, guten Tag', undefined, undefined, { pos: 'exp' }],
    ['per favore', 'bitte', undefined, undefined, { pos: 'exp' }],
    ['grazie', 'danke', undefined, undefined, { pos: 'exp' }],
    ['scusi', 'Entschuldigung, entschuldigen Sie', undefined, undefined, { pos: 'exp' }],
    ['mi chiamo', 'ich heiße', undefined, undefined, { pos: 'exp' }],
  ]),
  ...mk('A1', 'famiglia', [
    ['la madre', 'die Mutter', undefined, undefined, { pos: 'n', gender: 'f' }],
    ['il padre', 'der Vater', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['il fratello', 'der Bruder', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['la nonna', 'die Großmutter', undefined, undefined, { pos: 'n', gender: 'f' }],
  ]),
  ...mk('A2', 'viaggi', [
    ['il biglietto', 'die Fahrkarte', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['l\'abbonamento (m.)', 'die Zeitkarte, das Abo', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['la valigia', 'der Koffer', undefined, undefined, { pos: 'n', gender: 'f' }],
    ['essere in ritardo', 'Verspätung haben, zu spät sein', undefined, undefined, { pos: 'exp' }],
  ]),
  ...mk('B1', 'opinione', [
    ['secondo me', 'meiner Meinung nach', undefined, undefined, { pos: 'exp' }],
    ['essere d\'accordo', 'einverstanden sein', undefined, undefined, { pos: 'exp' }],
    ['tuttavia', 'jedoch', undefined, undefined, { pos: 'exp' }],
    ['accorgersi di', 'bemerken', undefined, undefined, { pos: 'exp' }],
  ]).map((v) => ({ ...v, units: [6] })),
  ...mk('B2', 'lavoro', [
    ['il curriculum', 'der Lebenslauf', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['il personale', 'die Belegschaft', undefined, undefined, { pos: 'n', gender: 'm' }],
    ['rimandare', 'verschieben', undefined, undefined, { pos: 'v' }],
    ['svolgere', 'ausüben (Funktion)', undefined, undefined, { pos: 'v' }],
  ]).map((v) => ({ ...v, units: [1] })),
  ...mk('C1', 'sfumature', [
    ['a malincuore', 'widerwillig, schweren Herzens', undefined, undefined, { pos: 'exp' }],
    ['sminuire (-isco)', 'schmälern', undefined, undefined, { pos: 'v' }],
    ['svelare', 'enthüllen', undefined, undefined, { pos: 'v' }],
    ['palesemente', 'offensichtlich', undefined, undefined, { pos: 'exp' }],
  ]),
  ...mk('C2', 'modi', [
    ['avere la testa fra le nuvole', 'mit den Gedanken woanders sein', undefined, undefined, { pos: 'exp' }],
    ['non avere peli sulla lingua', 'kein Blatt vor den Mund nehmen', undefined, undefined, { pos: 'exp' }],
    ['prendere per il naso qualcuno', 'jdn. an der Nase herumführen', undefined, undefined, { pos: 'exp' }],
    ['passare di mente a qualcuno', 'jdm. entfallen, etwas völlig vergessen', undefined, undefined, { pos: 'exp' }],
  ]).map((v) => ({ ...v, topic: 'Redewendungen' })),
];

const BASE_VOCAB: VocabItem[] = [...KURS_VOCAB, ...B1_VOCAB, ...ADVANCED_VOCAB, ...SAMPLE];
const key = (ita: string) => ita.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)|,.*$/g, '').trim().replace(/^(il\/la|lo\/la|i\/le|gli\/le) |^(il |lo |la |l'|i |gli |le )/, '').trim();
const known = new Set(BASE_VOCAB.map((v) => key(v.it)));
/** Erweiterung ohne Dubletten (Wörter, die es schon gibt, werden übersprungen) */
export const VOCAB: VocabItem[] = [...BASE_VOCAB, ...MORE_VOCAB.filter((v) => !known.has(key(v.it))), ...B1_PLUS, ...B2_PLUS, ...C1_PLUS, ...C2_PLUS];

// Wortart und Genus aus der Schreibweise: „la mela“ → n/f, „l'acqua (f.)“ → n/f, „rosso/-a“ → adj, „mangiare“ → v
for (const v of VOCAB) {
  if (v.pos) continue;
  const g = /\((f|m)\.(?: pl\.)?\)/.exec(v.it)?.[1] as 'm' | 'f' | undefined;
  if (/^(il\/la|lo\/la|i\/le|gli\/le) /.test(v.it) || /^l'.*\(m\.\/f\.\)/.test(v.it) || / \/ (la |lo |l'|le )/.test(v.it) && /^(il |lo |l'|i |gli )/.test(v.it)) v.pos = 'n';
  else if (/^(il|lo|la|i|gli|le) |^l'/.test(v.it)) { v.pos = 'n'; v.gender = g ?? (/^(la|le) /.test(v.it) ? 'f' : /^l'/.test(v.it) ? undefined : 'm'); }
  else if (/^\S+\/-[a-z]+$/.test(v.it)) v.pos = 'adj';
  else if (/^\S+([aei]re|rre|rsi|rsene|rsela|rcela)( \(.*\))?$/.test(v.it) && /n$/.test(v.de.replace(/\(.*?\)/g, '').split(/[;,/]/)[0].trim())) v.pos = 'v';
}

// Einheiten nach Kursplan: spätere Einheiten nutzen Themen, deren Wörter noch mit alten Nummern gebaut sind (ids bleiben gleich).
// A1/A2 behalten zusätzlich die Einheiten aus dem Kursglossar.
for (const v of VOCAB) {
  const plan = (COURSE[v.level] ?? []).filter((u) => u.topics.includes(v.topic)).map((u) => u.n);
  if (plan.length) v.units = v.level === 'A1' || v.level === 'A2' ? [...new Set([...(v.units ?? []), ...plan])].sort((a, b) => a - b) : plan;
}

/** Verfügbare Kurs-Einheiten je Niveau */
export const unitsOf = (level: Level) => [...new Set(VOCAB.filter((v) => v.level === level).flatMap((v) => v.units ?? []))].sort((a, b) => a - b);

export const vocabById = (id: string) => VOCAB.find((v) => v.id === id);
export const vocabTopics = () => [...new Set(VOCAB.map((v) => `${v.level}:${v.topic}`))];
