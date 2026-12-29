/** Themen des Lernstoffs (Lektion/Grammatik). Getrennt von mastery/examTopics, damit Speicher und Grundgerüst ohne Lernstoff laden. */
import { GRAMMAR, grammarById } from '@lang/content/grammar';
import { LESSONS } from '@lang/content/lessons';
import { LEVELS, type Level } from '../types';
import { settled, type Topics } from './examTopics';

let index: Map<string, string> | null = null;
let kinds: Map<string, string> | null = null;
/** Aufgaben-ID → Thema-Schlüssel (lesson:<id> | grammar:<id>) */
export function topicOfExercise(exId: string): string | null {
  if (!index) {
    index = new Map();
    for (const l of LESSONS) { for (const e of l.exercises) index.set(e.id, `lesson:${l.id}`); }
    for (const g of GRAMMAR) { for (const e of g.exercises) index.set(e.id, `grammar:${g.id}`); }
  }
  const hit = index.get(exId);
  if (hit) return hit;
  // Pool-Aufgaben heißen p-<Thema-ID>-NN: Thema aus der ID lesen (so muss der große Pool nicht beim Start geladen werden)
  const m = /^p-(.+)-\d{2,}$/.exec(exId);
  if (m) {
    if (!kinds) kinds = new Map<string, string>([...LESSONS.map((l) => [l.id, 'lesson'] as const), ...GRAMMAR.map((g) => [g.id, 'grammar'] as const)]);
    const kd = kinds.get(m[1]);
    if (kd) return `${kd}:${m[1]}`;
  }
  return null;
}

export function topicTitle(key: string): string {
  const [kind, id] = key.split(':');
  return (kind === 'lesson' ? LESSONS.find((l) => l.id === id)?.title : GRAMMAR.find((g) => g.id === id)?.title) ?? id;
}
/** Heute dran: offen, heute noch nicht geübt, höchstens ein Niveau über dem Kurs – die meisten Fehler zuerst */
export function dueTopics(all: Topics | undefined, course: Level, day: string): string[] {
  const max = LEVELS.indexOf(course) + 1;
  return Object.entries(all ?? {}).filter(([id, x]) => { const g = grammarById(id); return !!g && LEVELS.indexOf(g.level) <= max && !settled(x) && x.last !== day; })
    .sort(([a, x], [b, y]) => (x.last ?? '').localeCompare(y.last ?? '') || y.n - x.n || a.localeCompare(b)).map(([id]) => id);
}
