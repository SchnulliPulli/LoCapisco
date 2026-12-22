import { describe, expect, it } from 'vitest';
import { GRAMMAR, grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { TENSES } from '../content/tenses';
import { grammarOfExercise, tenseGrammar } from './grammarFor';
import type { Exercise } from '../types';

describe('grammarFor', () => {
  it('alle Grammatik-IDs der Lektionen existieren', () => {
    for (const l of LESSONS) for (const id of l.grammarIds ?? []) expect(grammarById(id), `${l.id} → ${id}`).toBeTruthy();
  });
  it('jede Zeitform zeigt auf existierende Themen', () => {
    for (const t of TENSES) for (const id of tenseGrammar(t.id)) expect(grammarById(id), `${t.id} → ${id}`).toBeTruthy();
  });
  it('Zeitformen werden exakt zugeordnet (kein Stichwort-Treffer auf „pretérito“)', () => {
    expect(tenseGrammar('indef')).toEqual(['a2-passato-ausiliari']);
    expect(tenseGrammar('impf')).toEqual(['a2-imperfetto']);
    expect(tenseGrammar('Pretérito imperfecto')).toEqual(['a2-imperfetto']);
    expect(tenseGrammar('spres')).toEqual(['b1-congiuntivo-presente']);
    expect(tenseGrammar('simpf')).toEqual(['b2-congiuntivo-imperfetto']);
    expect(tenseGrammar('splus')).toEqual(['b2-congiuntivo-passato-trapassato']);
    expect(tenseGrammar('condperf')).toEqual(['b2-futuro-anteriore']);
    expect(tenseGrammar('Subjuntivo pluscuamperfecto')).toEqual(['b2-congiuntivo-passato-trapassato']);
    expect(tenseGrammar('ger')).toEqual(['a2-gerundio']);
  });
  it('Aufgaben bekommen das Thema ihrer Herkunft', () => {
    const g = GRAMMAR.find((x) => x.id === 'a2-passato-vs-imperfetto')!;
    expect(grammarOfExercise(g.exercises[0])[0]).toBe('a2-passato-vs-imperfetto');
    const l = LESSONS.find((x) => x.id === 'a2-u1-passato')!;
    expect(grammarOfExercise(l.exercises[0])[0]).toBe('a2-passato-ausiliari');
    expect(grammarOfExercise({ id: 'verb:hablar|indef|0', type: 'gap', text: '', answers: [['hablé']] })).toEqual(['a2-passato-ausiliari']);
    const ch = g.exercises.find((e) => e.type === 'choice') as Exercise & { prompt: string };
    expect(grammarOfExercise({ ...ch, id: `gram:${ch.prompt}` })).toEqual(['a2-passato-vs-imperfetto']);
    expect(grammarOfExercise({ id: 'vocab:x', type: 'translate', direction: 'de-it', prompt: 'x', answers: ['x'] })).toEqual([]);
  });
});
import { EX_TOPIC } from '../content/exTopics';
import { grammarOfExercise as gox } from './grammarFor';
describe('exTopics', () => {
  it('liefert das getaggte Thema vor der Lektionsliste', () => {
    const [id, g] = Object.entries(EX_TOPIC)[0];
    expect(gox({ id, type: 'choice', prompt: '', options: ['a'], answer: 0 } as never)).toEqual([g]);
  });
});
import { PP, SE } from '../content/quick';
describe('Schnellspiele im Fehlertraining', () => {
  it('ser/estar und por/para werden zugeordnet', () => {
    const mk = (q: string) => ({ id: `gram:${q}`, type: 'choice', prompt: q, options: ['a', 'b'], answer: 0 }) as never;
    expect(gox(mk(SE[0][0]))[0]).toBe('a2-essere-stare-avere');
    expect(gox(mk(PP[0][0]))).toEqual(['a2-di-da-per']);
  });
});
