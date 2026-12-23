import { describe, expect, it } from 'vitest';
import { CURRENT, dayStats, OTHER } from './courses';

const T = '2026-03-10';
describe('Kurse', () => {
  it('aktueller und anderer Kurs sind verschieden', () => { expect(CURRENT.id).toBe('@l2@'); expect(OTHER.id).not.toBe(CURRENT.id); });
  const a = { dayXp: { '2026-03-10': 10, '2026-03-08': 5 }, streak: 1, lastDay: '2026-03-10' };
  const b = { dayXp: { '2026-03-09': 20, '2026-03-07': 5, '2026-03-10': 4 }, streak: 1, lastDay: '2026-03-10' };
  it('getrennt zählt nur der eigene Kurs', () => expect(dayStats(a, null, T)).toEqual({ today: 10, streak: 1 }));
  it('gemeinsam zählen die Tage beider Kurse', () => expect(dayStats(a, b, T)).toEqual({ today: 14, streak: 4 }));
  it('heute noch nichts gelernt: Serie bis gestern bleibt', () => expect(dayStats(a, b, '2026-03-11')).toEqual({ today: 0, streak: 4 }));
  it('alte Serie zählt nicht mehr', () => expect(dayStats(a, b, '2026-03-20')).toEqual({ today: 0, streak: 0 }));
});
