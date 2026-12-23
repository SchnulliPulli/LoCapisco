/** Lernplan: Einheiten je Niveau mit Fortschritt, aktuelle Position („Du bist hier“). */
import { L } from '@lang/config';
import { COURSE, type CourseUnit } from '@lang/content/course';
import { grammarById } from '@lang/content/grammar';
import { LESSONS } from '@lang/content/lessons';
import { VOCAB } from '@lang/content/vocab';
import { levelOf } from '../store';
import { LEVELS, type GrammarTopic, type Lesson, type Level, type ProgressState } from '../types';

export interface UnitPlan {
  level: Level; unit: CourseUnit; id: string;
  lessons: Lesson[]; grammar: GrammarTopic[];
  words: number; learned: number;
  done: number; total: number; pct: number; // Aufgaben (Lektionen + Grammatik) + Wortschatz anteilig
  complete: boolean;
  next: { to: string; title: string } | null;
}

/** Regionen der Reise – jedes Niveau ist eine Etappe */
export const REGIONS = L.regions;

export function unitsOf(p: ProgressState, level: Level): UnitPlan[] {
  return (COURSE[level] ?? []).map((u) => {
    const lessons = LESSONS.filter((l) => l.level === level && l.unit === u.n);
    const grammar = u.grammarIds.map(grammarById).filter((g): g is GrammarTopic => !!g);
    const ws = VOCAB.filter((v) => v.level === level && v.units?.includes(u.n));
    const learned = ws.filter((v) => p.cards[v.id]).length;
    const done = lessons.filter((l) => p.lessons[l.id]).length + grammar.filter((g) => p.grammar[g.id]).length;
    const total = lessons.length + grammar.length;
    const wPct = ws.length ? Math.min(1, learned / Math.min(40, Math.max(10, ws.length * 0.6))) : 1;
    const pct = total ? (done / total) * 0.8 + wPct * 0.2 : wPct;
    const l = lessons.find((x) => !p.lessons[x.id]);
    const g = grammar.find((x) => !p.grammar[x.id]);
    const next = l ? { to: `/lektion/${l.id}`, title: l.title } : g ? { to: `/grammatik/${g.id}`, title: g.title } : ws.length && learned < ws.length ? { to: `/wortschatz?level=${level}&unit=${u.n}&quiz=1`, title: 'Wortschatz' } : null;
    return { level, unit: u, id: `${level}-${u.n}`, lessons, grammar, words: ws.length, learned, done, total, pct, complete: total > 0 && done === total, next };
  });
}

export function levelPct(p: ProgressState, level: Level) {
  const us = unitsOf(p, level);
  return us.length ? us.reduce((s, u) => s + u.pct, 0) / us.length : 0;
}

/** Aktuelle Station: eingestellte Kurseinheit, sonst erste nicht abgeschlossene Einheit des Niveaus. */
export function currentStop(p: ProgressState): { level: Level; unit: number } {
  const level = levelOf(p);
  const us = unitsOf(p, level);
  const n = p.settings.courseUnit && us.some((u) => u.unit.n === p.settings.courseUnit) ? p.settings.courseUnit : us.find((u) => !u.complete)?.unit.n ?? us[us.length - 1]?.unit.n ?? 1;
  return { level, unit: n };
}

export const levelRank = (l: Level) => LEVELS.indexOf(l);
