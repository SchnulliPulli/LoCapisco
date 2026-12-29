import { describe, expect, it } from 'vitest';
import { migrate } from '@/store';
import { dueTopics } from '@/lib/topics';
import { mergeTopic, noteTopics, practisedTopic, settled } from '@/lib/examTopics';
import { planRound, ROUND_MINS, roundMinutes } from '@/lib/runde';
import { openGrammar } from '@/lib/weg';

const T = noteTopics({}, 100, [{ id: 'b1-relativi', n: 1 }, { id: 'a2-imperfetto', n: 4 }, { id: 'c2-modi-di-dire', n: 9 }]);
describe('Prüfungsthemen in der Tagesrunde', () => {
  it('bleiben, bis zwei verschiedene Tage mit 80 % geschafft sind', () => {
    let t = practisedTopic(T, 'b1-relativi', 0.8, '2026-01-01');
    t = practisedTopic(t, 'b1-relativi', 1, '2026-01-01');
    expect(settled(t['b1-relativi'])).toBe(false);
    t = practisedTopic(t, 'b1-relativi', 0.79, '2026-01-02');
    expect(settled(t['b1-relativi'])).toBe(false);
    t = practisedTopic(t, 'b1-relativi', 0.9, '2026-01-03');
    expect(settled(t['b1-relativi'])).toBe(true);
    expect(dueTopics(t, 'B1', '2026-01-04')).toEqual(['a2-imperfetto']);
    // dieselbe Prüfung noch einmal ansehen ändert nichts, eine neue öffnet das Thema wieder
    expect(noteTopics(t, 100, [{ id: 'b1-relativi', n: 1 }])).toBe(t);
    expect(settled(noteTopics(t, 200, [{ id: 'b1-relativi', n: 2 }])['b1-relativi'])).toBe(false);
  });
  it('Reihenfolge: meiste Fehler zuerst, heute Geübtes und viel zu Schweres nicht', () => {
    expect(dueTopics(T, 'A2', 'd1')).toEqual(['a2-imperfetto', 'b1-relativi']);
    expect(dueTopics(practisedTopic(T, 'a2-imperfetto', 0.2, 'd1'), 'A2', 'd1')).toEqual(['b1-relativi']);
    expect(dueTopics(practisedTopic(T, 'a2-imperfetto', 0.2, 'd1'), 'A2', 'd2')).toEqual(['b1-relativi', 'a2-imperfetto']);
  });
  it('kommen in jede Rundenlänge, ohne Doppelung und im Zeitbudget', () => {
    const base = migrate({}), settings = { ...base.settings, courseLevel: 'A2' as const, courseUnit: 3, roundFocus: 'new' as const };
    const first = openGrammar(migrate({ settings }))[0];
    for (const known of [true, false]) for (const m of ROUND_MINS) {
      const p = migrate({ settings, grammar: known ? { [first]: { best: 0.7 }, 'a1-articoli': { best: 1 }, 'a1-numeri': { best: 1 } } : {}, examTopics: { [first]: { since: 1, n: 3, ok: [] } } });
      const s = planRound(p, m);
      expect(s.filter((x) => x.key === `grammar:${first}`).map((x) => x.kind)).toEqual(['exam']);
      expect(roundMinutes(s)).toBeLessThanOrEqual(m + 2);
    }
  });
  it('Geräte zusammenführen: Tage vereinigt, neuere Prüfung gewinnt', () => {
    const a = { since: 1, n: 2, ok: ['d1'], last: 'd1' }, b = { since: 1, n: 2, ok: ['d2'], last: 'd2' };
    expect(mergeTopic(a, b)).toEqual({ since: 1, n: 2, ok: ['d1', 'd2'], last: 'd2' });
    expect(mergeTopic(a, b)).toEqual(mergeTopic(b, a));
    expect(mergeTopic(a, { since: 5, n: 1, ok: [] }).since).toBe(5);
  });
});
