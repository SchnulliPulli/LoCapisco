import { describe, expect, it } from 'vitest';
import { DIALOGUES } from '../content/dialogues';
import { JOKES } from '../content/jokes';
import { PEEK } from '../content/peek';
import { READINGS } from '../content/reading';
import { LINES } from './buddy';
import { lookWord } from './wordlook';

const split = (s: string): string[] => s.match(/[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[-'][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g) ?? [];
const at = (s: string, w: string) => { const ws: string[] = split(s); return lookWord(ws, ws.indexOf(w)); };

describe('Wörter antippen', () => {
  it('findet jedes Wort in Lolas Texten und in den Lesetexten', () => {
    const texts = [
      ...DIALOGUES.flatMap((d) => [...d.turns.flatMap((t) => [t.l2, ...t.replies.map((r) => r.l2)]), d.end.l2]),
      ...JOKES.flatMap((j) => [j.setup, j.punch]), ...Object.values(PEEK).flat().map((l) => l.l2),
      ...Object.values(LINES).flat().map((l) => l.l2), ...READINGS.flatMap((r) => r.paragraphs),
    ];
    const missing = new Set<string>();
    for (const t of texts) { const ws = split(t); ws.forEach((w, i) => { if (!lookWord(ws, i).items.length) missing.add(w); }); }
    expect([...missing]).toEqual([]);
  });
  it('erkennt Grundform, Zeit und angehängte Pronomen', () => {
    expect(at('¿Cómo te llamas?', 'llamas').items[0]).toMatchObject({ l2: 'llamarse', de: 'heißen' });
    expect(at('Traduje el texto', 'Traduje').items[0]).toMatchObject({ l2: 'traducir', info: expect.stringContaining('indefinido') });
    expect(at('Dímelo ya', 'Dímelo').items[0]).toMatchObject({ l2: 'decir', info: expect.stringContaining('me + lo') });
    expect(at('No me atrevo', 'atrevo').items[0].l2).toBe('atreverse');
    expect(at('huele bien', 'huele').items[0].l2).toBe('oler');
  });
  it('bevorzugt das Hauptwort nach Artikel und das Verb nach Pronomen', () => {
    expect(at('las tiendas cierran', 'tiendas').items[0].l2).toMatch(/tienda/);
    expect(at('el trabajo', 'trabajo').items[0].de).toBe('Arbeit');
    expect(at('yo trabajo', 'trabajo').items[0].de).toBe('arbeiten');
    expect(at('Ahora vivo en Granada', 'vivo').items[0].l2).toBe('vivir');
    expect(at('las siete y media', 'media').items[0].l2).toBe('medio');
  });
  it('zeigt feste Wendungen, aber keine zufälligen', () => {
    expect(at('Echas de menos a tus amigos', 'Echas').phrase?.de).toBe('vermissen');
    expect(at('Me di cuenta del error', 'cuenta').phrase?.l2).toBe('darse cuenta de');
    expect(at('junto al río de la ciudad', 'río').phrase).toBeUndefined();
  });
  it('gibt dem Glossar des Textes Vorrang', () => {
    expect(lookWord(['la', 'cuenta'], 1, { cuenta: 'Konto' }).items).toEqual([{ l2: 'cuenta', de: 'Konto' }]);
  });
});
