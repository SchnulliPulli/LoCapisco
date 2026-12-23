import { describe, expect, it } from 'vitest';
import b1 from '../content/exams/b1';
import { itemsOf, parseExam } from '../content/exams/parse';
import { advice, begin, grade, newAttempt, nextSet, outdated, remaining, submit, verdict } from '@/lib/exam';

const e = parseExam('B1', b1);
const [read, , , speak] = e.sections;
const right = () => Object.fromEntries(e.sections.flatMap(itemsOf).map((i) => [i.id, i.answer]));
const keys = e.sections.map((p) => p.key);

describe('Probeprüfung', () => {
  it('Zeit läuft nach der Uhr, nicht nach Ticks, und gibt bei 0 ab', () => {
    let a = begin(newAttempt('B1', keys, 0), read, 1000);
    expect(a.phase).toBe('run');
    expect(remaining(a, 1000)).toBe(read.min * 60);
    expect(remaining(a, 61000)).toBe(read.min * 60 - 60);
    a = submit(a, 1e9);
    expect([a.i, a.phase, a.sec.read]).toEqual([1, 'intro', read.min * 60]);
  });
  it('Sprechen: erst Vorbereitung, dann Prüfung, dann Selbsteinschätzung', () => {
    let a = begin(newAttempt('B1', ['speak'], 0), speak, 0);
    expect(a.phase).toBe('prep');
    a = begin(a, speak, 10);
    expect(a.phase).toBe('run');
    expect(submit(a, 20).phase).toBe('rate');
  });
  it('bestanden nur, wenn jeder der vier Teile 18 Punkte erreicht', () => {
    const a = { ...newAttempt('B1', keys, 0), ans: right(), texts: { 'B1-w1': 'Hola' }, rate: { write: [2, 2, 2, 2], speak: [3, 3, 3, 3] } };
    const v = verdict({ parts: grade(a, e) }, e);
    expect(v.pass).toBe(true);
    expect(Math.round(v.groups[2].pts!)).toBe(20);
    expect(verdict({ parts: grade({ ...a, rate: { ...a.rate, speak: [0, 0, 0, 0] } }, e) }, e).pass).toBe(false);
  });
  it('ohne Ton, ohne Selbsteinschätzung oder als Einzelteil: kein Urteil', () => {
    const a = { ...newAttempt('B1', keys, 0), ans: right(), texts: { 'B1-w1': 'Hola' }, rate: { write: [3, 3, 3, 3], speak: [3, 3, 3, 3] } };
    expect(verdict({ parts: grade({ ...a, mute: true }, e) }, e).pass).toBeNull();
    expect(verdict({ parts: grade({ ...a, rate: {} }, e) }, e).pass).toBeNull();
    expect(verdict({ parts: grade({ ...a, keys: ['read'] }, e) }, e).pass).toBeNull();
  });
  it('Versuch aus einer älteren Fassung wird erkannt', () => {
    expect(outdated(newAttempt('B1', ['read'], 0, 36), 60)).toBe(true);
    expect(outdated(newAttempt('B1', ['read'], 0, 60), 60)).toBe(false);
    expect(outdated(newAttempt('B1', ['write'], 0, 36), 60)).toBe(false);
  });
  it('schlägt die noch nicht gemachte Fassung vor, danach die ältere', () => {
    const r = (set: number | undefined, at: number, n = 4) => ({ id: `${at}`, level: 'B1' as const, set, at, parts: Array(n).fill({}) });
    expect(nextSet([], 'B1', 2)).toBe(1);
    expect(nextSet([r(undefined, 5)], 'B1', 2)).toBe(2);
    expect(nextSet([r(1, 5, 1)], 'B1', 2)).toBe(1);
    expect(nextSet([r(1, 9), r(2, 7)], 'B1', 2)).toBe(2);
  });
  it('Übungsvorschläge: nur falsche Antworten, Thema aus der Aufgabe, unbearbeitete Teile zählen nicht', () => {
    const items = itemsOf(read), x = items.find((i) => i.topic === 'b1-relativi')!;
    const a = { ...newAttempt('B1', keys, 0), ans: { ...right(), [x.id]: (x.answer + 1) % 3 } };
    expect(advice(a, e)).toEqual({ topics: [{ id: 'b1-relativi', n: 1, where: ['📰 Compito 4'] }], read: 0, listen: 0 });
    expect(advice({ ...a, ans: right() }, e).topics).toEqual([]);
    expect(advice({ ...a, ans: {} }, e)).toEqual({ topics: [], read: 0, listen: 0 });
  });
  it('leerer Aufsatz zählt 0 Punkte', () => {
    expect(grade({ ...newAttempt('B1', ['write'], 0), rate: { write: [3, 3, 3, 3] } }, e)[0].pts).toBe(0);
  });
});
