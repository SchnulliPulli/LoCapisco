import { describe, expect, it } from 'vitest';
import { LEVELS, type ErrorEx, type TransformEx } from '@/types';
import { poolOf } from '../content/pool';
import { grammarOfExercise } from './grammarFor';
import { satzPool, satzSet } from '@/lib/generate';
import { checkError, checkTransform, closest, fullInput, wordDiff } from '@/lib/satz';

const tf: TransformEx = { id: 't', type: 'transform', prompt: 'Beginne mit „Se“', source: 'Non ho soldi.', start: 'Se', answers: ['Se avessi soldi, viaggerei.', 'Se avessi dei soldi, viaggerei.'] };
const er: ErrorEx = { id: 'e', type: 'error', text: 'Perche non vieni, Anna?', bad: 0, fix: 'Perché', answers: ['Perché non vieni, Anna?'] };
const del: ErrorEx = { id: 'd', type: 'error', text: 'Penso di che sì.', bad: 2, fix: '-', answers: ['Penso di sì.'] };

describe('Umformen', () => {
  it('nimmt die Antwort mit und ohne vorgegebenen Anfang', () => {
    expect(checkTransform(tf, 'avessi soldi, viaggerei', true)).toBe('correct');
    expect(checkTransform(tf, 'Se avessi dei soldi viaggerei.', true)).toBe('correct');
    expect(checkTransform(tf, 'avrei soldi, viaggerei', false)).toBe('wrong');
    expect(checkTransform(tf, ' ', false)).toBe('wrong');
  });
  it('zeigt die nächste Lösung und die falschen Wörter', () => {
    const f = fullInput(tf, 'avessi dei soldi, viaggio');
    expect(closest(tf.answers, f)).toBe(tf.answers[1]);
    expect(wordDiff(f, tf.answers[1]).filter((w) => !w.ok).map((w) => w.word)).toEqual(['viaggio']);
  });
});
describe('Fehler finden', () => {
  it('Akzentfehler zählt auch ohne strenge Akzente', () => {
    expect(checkError(er, 0, 'Perche', false)).toBe('wrong');
    expect(checkError(er, 0, 'perché', false)).toBe('correct');
  });
  it('Streichen, falsche Stelle, fehlerfreier Satz', () => {
    expect(checkError(del, 2, '', true)).toBe('correct');
    expect(checkError(del, 1, '', true)).toBe('wrong');
    expect(checkError(del, null, '', true)).toBe('wrong');
    expect(checkError({ ...del, text: 'Penso di sì.', bad: -1 }, null, '', true)).toBe('correct');
  });
});
describe('Pool', () => {
  it('ergänzt die vorhandenen Aufgaben und kennt das Thema', () => {
    const p = poolOf('b2-passivo');
    expect(p.some((e) => e.type === 'choice')).toBe(true);
    expect(grammarOfExercise(p.find((e) => e.type === 'transform')!)).toEqual(['b2-passivo']);
  });
  it('jedes Niveau hat genug für mehrere Runden, gemischt aus beiden Arten', () => {
    for (const l of LEVELS) {
      expect(satzPool(l, 'transform').length).toBeGreaterThan(20);
      expect(satzPool(l, 'error').length).toBeGreaterThan(20);
      const s = satzSet(l, 'both');
      expect(s).toHaveLength(10);
      expect(s.filter((e) => e.type === 'error')).toHaveLength(5);
      expect(new Set(s.map((e) => e.id)).size).toBe(10);
    }
  });
});
