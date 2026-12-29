import { describe, expect, it } from 'vitest';
import { activeItem, ALL_ITEMS, sectionOf } from './nav';

describe('Navigation', () => {
  it('ordnet Unterseiten dem richtigen Bereich zu', () => {
    const label = (p: string) => sectionOf(p).label;
    expect(['/', '/lektion/a1-1', '/grammatik/x', '/vokabeltrainer', '/spiele/memory', '/wortschatz', '/sync'].map(label)).toEqual(['Start', 'Kurs', 'Kurs', 'Üben', 'Üben', 'Lexikon', 'Profil']);
    expect(label('/verben-karte')).toBe('Lexikon');
    expect(label('/verbentrainer')).toBe('Üben');
  });
  it('erkennt die aktive Unterseite, auch über ?tab=', () => {
    const at = (p: string, q = '') => activeItem(sectionOf(p), p, q);
    expect(at('/nachschlagen')).toEqual({ to: '/nachschlagen', exact: true });
    expect(at('/nachschlagen', '?tab=konj&verb=x').to).toBe('/nachschlagen?tab=konj');
    expect(at('/vokabeltrainer')).toEqual({ to: '/ueben', exact: false });
    expect(at('/spiele/memory')).toEqual({ to: '/spiele', exact: false });
  });
  it('führt jedes Ziel genau einmal', () => {
    const to = ALL_ITEMS.map((i) => i[0]);
    expect(new Set(to).size).toBe(to.length);
    expect(to).toHaveLength(26);
  });
});
