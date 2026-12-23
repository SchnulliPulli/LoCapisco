import { describe, expect, it } from 'vitest';
import { attemptFromStored, fromStored, toStored } from './codec';
import { migrate } from './index';

const L = '@l2@';
const part = L === ('es' as string) ? ['leer', 'escuchar', 'escribir', 'hablar'] : ['leggere', 'ascoltare', 'scrivere', 'parlare'];
const old = {
  xp: 120, mistakes: { x: { ex: { id: 'x', type: 'translate', direction: `de-${L}`, prompt: 'a', answers: ['b'] }, n: 1 }, y: { ex: { id: 'y', type: 'translate', direction: `${L}-de`, prompt: 'a', answers: ['b'] }, n: 1 } },
  exams: [{ id: 'e', parts: part.map((key) => ({ key, pts: 3 })) }],
} as never;

describe('Alte Stände der Einzel-Apps', () => {
  it('alte Namen werden beim Laden übersetzt', () => {
    const s = migrate(old);
    expect(s.xp).toBe(120);
    expect(s.exams![0].parts.map((p) => p.key)).toEqual(['read', 'listen', 'write', 'speak']);
    expect(Object.values(s.mistakes).map((m) => (m.ex as { direction?: string }).direction)).toEqual(['de-l2', 'l2-de']);
  });
  it('Speichern schreibt wieder das alte Format', () => expect(toStored(fromStored(old))).toEqual(old));
  it('neue Namen bleiben unverändert', () => { const s = fromStored(old); expect(fromStored(s)).toEqual(s); });
  it('laufende Prüfung', () => {
    const a = attemptFromStored({ keys: [part[0], 'write'], rate: { [part[2]]: [1] }, sec: { [part[1]]: 9 } });
    expect(a).toEqual({ keys: ['read', 'write'], rate: { write: [1] }, sec: { listen: 9 } });
  });
});
