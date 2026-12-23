import { LEVELS, type Level } from '@/types';

/** Eigene Probeprüfungen mit den vier Teilen der PLIDA-Prüfung. Inhalte in Kurzschrift (a1.ts … c2.ts), siehe docs/CONTENT.md. */
export interface Item { id: string; q: string; o?: string[]; answer: number; proof?: string; why?: string; topic?: string }
export interface Block { id: string; title?: string; lines: string[]; items: Item[] }
export type Mode = 'mc' | 'match' | 'gap';
export interface Task { id: string; mode: Mode; instr: string; audio: boolean; opts: string[]; blocks: Block[] }
export interface WriteTask { id: string; instr: string; min: number; max: number; lines: string[]; audio: string[]; points: string[] }
export interface SpeakTask { id: string; title: string; points: string[] }
export type SectionKey = 'read' | 'listen' | 'write' | 'speak';
export interface Section { key: SectionKey; name: string; min: number; prep?: number; group: number; max: number; tasks: Task[]; write: WriteTask[]; speak: SpeakTask[]; short?: { items: number; officialItems: number; officialMin: number } }
export interface Exam { level: Level; set: number; sections: Section[]; groups: { name: string; max: number; pass: number }[] }

/** Richtzeiten der App in Minuten (keine amtlichen Angaben); Sprechen: Vorbereitung, Prüfung */
export const FORMAT: Record<Level, { read: number; listen: number; write: number; speak: [number, number] }> = {
  A1: { read: 45, listen: 25, write: 25, speak: [10, 10] },
  A2: { read: 60, listen: 40, write: 45, speak: [12, 12] },
  B1: { read: 70, listen: 40, write: 60, speak: [15, 15] },
  B2: { read: 70, listen: 40, write: 80, speak: [20, 20] },
  C1: { read: 90, listen: 50, write: 80, speak: [20, 20] },
  C2: { read: 60, listen: 45, write: 150, speak: [30, 20] },
};
/** wie bei PLIDA: vier Teile zu je 30 Punkten, jeder muss einzeln bestanden werden */
export const MAX = 30, PASS_PTS = 18;
/** Sprechtempo der Hörtexte je Niveau – in der Prüfung nicht einstellbar */
export const RATE: Record<Level, number> = { A1: 0.8, A2: 0.85, B1: 0.92, B2: 1, C1: 1.05, C2: 1.08 };

const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };

/** Abschnittsnamen in den Prüfungsdateien */
const SECTIONS: Record<string, SectionKey> = { leggere: 'read', ascoltare: 'listen', scrivere: 'write', parlare: 'speak' };
/** Zeilenformate: `# prova`, `## modus ; Anweisung`, `o Auswahltext`, `= Textblock`, `- Zeile`, `? Frage # richtig # falsch # falsch`, `? Frage @B`, `> Beleg`, `~ Erklärung`, `g Grammatikthema`, `a Hörzeile`, `* Stichpunkt` */
export function parseExam(level: Level, src: string, set = 1): Exam {
  const pre = set > 1 ? `${level}.${set}` : level; // Fassung 1 behält ihre IDs
  const f = FORMAT[level];
  const mk = (key: SectionKey, name: string, group: number): Section => ({ key, name, min: 0, group, max: MAX, tasks: [], write: [], speak: [] });
  const P: Record<SectionKey, Section> = { read: mk('read', 'Leggere', 0), listen: mk('listen', 'Ascoltare', 1), write: mk('write', 'Scrivere', 2), speak: mk('speak', 'Parlare', 3) };
  let sec: SectionKey = 'read', short = '', T: Task | undefined, B: Block | undefined, I: Item | undefined, W: WriteTask | undefined, S: SpeakTask | undefined;
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l) continue;
    const sp = l.indexOf(' '), k = l.slice(0, sp), v = l.slice(sp + 1).trim();
    const bad = () => { throw new Error(`Prüfung ${level}: Zeile nicht verstanden: ${l}`); };
    if (k === '#') { sec = SECTIONS[v]; short = v.slice(0, 2); if (!sec) bad(); T = B = I = W = S = undefined; }
    else if (k === '##') {
      const [a, b, c] = v.split(' ; ');
      if (sec === 'write') { const [x, y] = c.split('-').map(Number); P.write.write.push(W = { id: `${pre}-w${P.write.write.length + 1}`, instr: b, min: x, max: y, lines: [], audio: [], points: [] }); }
      else if (sec === 'speak') P.speak.speak.push(S = { id: `${pre}-s${P.speak.speak.length + 1}`, title: v, points: [] });
      else {
        const to = P[sec];
        to.tasks.push(T = { id: `${pre}-${short}${to.tasks.length + 1}`, mode: a as Mode, instr: b, audio: sec === 'listen', opts: [], blocks: [] }); B = I = undefined;
      }
    }
    else if (k === 'o') T ? T.opts.push(v) : bad();
    else if (k === '=') T ? (T.blocks.push(B = { id: `${T.id}-${T.blocks.length + 1}`, title: v === '·' ? undefined : v, lines: [], items: [] }), I = undefined) : bad();
    else if (k === '-') W ? W.lines.push(v) : B ? B.lines.push(v) : bad();
    else if (k === 'a') W ? W.audio.push(v) : bad();
    else if (k === '*') (W ?? S) ? (W ?? S)!.points.push(v) : bad();
    else if (k === '?') {
      if (!T || !B) { bad(); continue; }
      const id = `${T.id}-${T.blocks.flatMap((x) => x.items).length + 1}`;
      const m = /^(.*) @([A-Z])$/.exec(v);
      if (m) B.items.push(I = { id, q: m[1], answer: m[2].charCodeAt(0) - 65 });
      else {
        const [q, ok, ...no] = v.split(' # ');
        // richtige Antwort steht in der Kurzschrift vorn; hier fest, aber unvorhersehbar einsortiert
        const pos = hash(id + q) % (no.length + 1), o = [...no]; o.splice(pos, 0, ok);
        B.items.push(I = { id, q, o, answer: pos });
      }
    }
    else if (k === '>') I ? (I.proof = v) : bad();
    else if (k === '~') I ? (I.why = v) : bad();
    else if (k === 'g') I ? (I.topic = v) : bad();
    else bad();
  }
  P.read.min = f.read; P.listen.min = f.listen; P.write.min = f.write;
  P.speak.prep = f.speak[0]; P.speak.min = f.speak[1];
  const sections = (['read', 'listen', 'write', 'speak'] as const).map((k) => P[k]);
  return { level, set, sections, groups: sections.map((p) => ({ name: p.name, max: MAX, pass: PASS_PTS })) };
}

/** Fassungen je Niveau; eine neue Fassung hier anhängen */
const FILES: Record<Level, (() => Promise<{ default: string }>)[]> = {
  A1: [() => import('./a1'), () => import('./a1-2')], A2: [() => import('./a2'), () => import('./a2-2')], B1: [() => import('./b1'), () => import('./b1-2')],
  B2: [() => import('./b2'), () => import('./b2-2')], C1: [() => import('./c1'), () => import('./c1-2')], C2: [() => import('./c2'), () => import('./c2-2')],
};
export const setsOf = (l: Level) => FILES[l].length;
export const loadExam = async (l: Level, set = 1): Promise<Exam> => parseExam(l, (await FILES[l][set - 1]()).default, set);
export const EXAM_LEVELS = LEVELS;
/** Fassung der Aufgaben: ändert sich, sobald Fragen dazukommen – alte Antworten passen dann nicht mehr */
export const versionOf = (e: Exam) => e.sections.reduce((s, p) => s + itemsOf(p).length, 0);
export const itemsOf = (p: Section) => p.tasks.flatMap((t) => t.blocks.flatMap((b) => b.items));
