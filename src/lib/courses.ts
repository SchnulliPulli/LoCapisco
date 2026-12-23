import { useSyncExternalStore } from 'react';
import type { ProgressState } from '../types';
import { daysBetween, todayKey } from './xp';

/** Die Kurse von LoLanguage. Jeder liegt als eigener Build im Unterordner (`es/`, `it/`) und hat eigenen Lernstand. */
export interface Course { id: 'es' | 'it'; app: string; storage: string; flag: string; label: string }
export const COURSES: Course[] = [
  { id: 'es', app: 'LoEntiendo', storage: 'loentiendo', flag: '🇪🇸', label: 'Spanisch' },
  { id: 'it', app: 'LoCapisco', storage: 'locapisco', flag: '🇮🇹', label: 'Italienisch' },
];
const ID: string = '@l2@';
export const CURRENT = COURSES.find((c) => c.id === ID)!;
export const OTHER = COURSES.find((c) => c.id !== ID)!;
export const courseHref = (c: Course) => `../${c.id}/`;

/** Merkt den zuletzt benutzten Kurs für die Startseite */
export function rememberCourse() { try { localStorage.setItem('lolanguage:course', CURRENT.id); } catch { /* */ } }

// ---------- Serie und Tagesziel auf Wunsch gemeinsam ----------
const JOINT = 'lolanguage:joint';
const subs = new Set<() => void>();
const readJoint = () => { try { return localStorage.getItem(JOINT) === '1'; } catch { return false; } };
export function setJoint(on: boolean) { try { localStorage.setItem(JOINT, on ? '1' : '0'); } catch { /* */ } subs.forEach((f) => f()); }
export const useJoint = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, readJoint);

type Days = Pick<ProgressState, 'dayXp' | 'streak' | 'lastDay'>;
/** Lernstand des anderen Kurses in diesem Browser (nur lesen; ändert sich nicht, solange dieser Kurs offen ist) */
let other: Days | null | undefined;
export function otherDays(): Days | null {
  if (other === undefined) {
    try { const s = JSON.parse(localStorage.getItem(`${OTHER.storage}:v1`) ?? 'null'); other = s && { dayXp: s.dayXp ?? {}, streak: s.streak ?? 0, lastDay: s.lastDay ?? null }; } catch { other = null; }
  }
  return other ?? null;
}
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => { if (e.key === `${OTHER.storage}:v1`) { other = undefined; subs.forEach((f) => f()); } });

/** XP heute und Serie; mit `b` zählen die Tage beider Kurse */
export function dayStats(a: Days, b: Days | null, today = todayKey()): { today: number; streak: number } {
  const xp = (k: string) => (a.dayXp[k] ?? 0) + (b?.dayXp[k] ?? 0);
  if (!b) return { today: xp(today), streak: a.streak };
  const back = (n: number) => { const d = new Date(`${today}T12:00:00`); d.setDate(d.getDate() - n); return todayKey(d); };
  let n = 0, i = xp(today) > 0 ? 0 : 1;
  while (xp(back(i)) > 0) { n++; i++; }
  // Eine laufende Serie eines Kurses (z. B. mit Streak-Schutz) zählt mindestens so viel wie dort
  const live = (d: Days) => (d.lastDay && daysBetween(d.lastDay, today) <= 1 ? d.streak : 0);
  return { today: xp(today), streak: Math.max(n, live(a), live(b)) };
}
export function useDay(p: ProgressState) { return dayStats(p, useJoint() ? otherDays() : null); }
/** heutige XP des anderen Kurses, falls gemeinsam gezählt wird */
export const jointToday = () => (readJoint() ? otherDays()?.dayXp[todayKey()] ?? 0 : 0);
