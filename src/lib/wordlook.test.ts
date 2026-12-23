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
  it('findet jedes Wort in Ginas Texten und in den Lesetexten', () => {
    const texts = [
      ...DIALOGUES.flatMap((d) => [...d.turns.flatMap((t) => [t.it, ...t.replies.map((r) => r.it)]), d.end.it]),
      ...JOKES.flatMap((j) => [j.setup, j.punch]), ...Object.values(PEEK).flat().map((l) => l.it),
      ...Object.values(LINES).flat().map((l) => l.it), ...READINGS.flatMap((r) => r.paragraphs),
    ];
    const missing = new Set<string>();
    for (const t of texts) { const ws = split(t); ws.forEach((w, i) => { if (!lookWord(ws, i).items.length) missing.add(w); }); }
    expect([...missing]).toEqual([]);
  });
  it('erkennt Grundform, Zeit und angehängte Pronomen', () => {
    expect(at('Come ti chiami?', 'chiami').items[0]).toMatchObject({ it: 'chiamarsi', de: 'heißen' });
    expect(at('Tradussi il testo', 'Tradussi').items[0]).toMatchObject({ it: 'tradurre', info: expect.stringContaining('remoto') });
    expect(at('Dimmelo subito', 'Dimmelo').items[0]).toMatchObject({ it: 'dire', info: expect.stringContaining('me + lo') });
    expect(at('Non mi vergogno', 'vergogno').items[0].it).toBe('vergognarsi');
    expect(at('Ho preso il treno', 'preso').items[0].it).toBe('prendere');
  });
  it('bevorzugt das Hauptwort nach Artikel und das Verb nach Pronomen', () => {
    expect(at('i negozi chiudono', 'negozi').items[0].it).toMatch(/negozio/);
    expect(at('il lavoro', 'lavoro').items[0].de).toMatch(/Arbeit/);
    expect(at('io lavoro', 'lavoro').items[0].de).toBe('arbeiten');
    expect(at('Ora vivo a Bologna', 'vivo').items[0].it).toBe('vivere');
    expect(at('le sette e mezza', 'mezza').items[0].de).toMatch(/halb/);
  });
  it('zeigt feste Wendungen, aber keine zufälligen', () => {
    expect(at("Mi sono reso conto dell'errore", 'conto').phrase?.it).toBe('rendersi conto di');
    expect(at('vicino al fiume della città', 'fiume').phrase).toBeUndefined();
  });
  it('gibt dem Glossar des Textes Vorrang', () => {
    expect(lookWord(['il', 'conto'], 1, { conto: 'Konto' }).items).toEqual([{ it: 'conto', de: 'Konto' }]);
  });
});
