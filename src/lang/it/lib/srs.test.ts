import { describe, expect, it } from 'vitest';
import { newCard, review } from '@/lib/srs';
import { checkText, similarity, stripAccents } from '@/lib/normalize';

describe('srs', () => {
  it('wächst bei guten Antworten', () => {
    let c = newCard(0);
    c = review(c, 2, 0); expect(c.interval).toBe(1);
    c = review(c, 2, 0); expect(c.interval).toBe(6);
    c = review(c, 2, 0); expect(c.interval).toBeGreaterThan(6);
  });
  it('setzt bei „nochmal“ zurück', () => {
    const c = review({ ...newCard(0), reps: 5, interval: 30 }, 0, 0);
    expect(c.reps).toBe(0); expect(c.lapses).toBe(1);
  });
});

describe('normalize', () => {
  it('entfernt Akzente', () => expect(stripAccents('città è così')).toBe('citta e cosi'));
  it('akzeptiert exakte Antwort', () => expect(checkText('Che bella giornata!', ['che bella giornata'], true)).toBe('correct'));
  it('markiert Akzentfehler als almost (strict)', () => expect(checkText('perche no', ['perché no'], true)).toBe('almost'));
  it('ignoriert Akzente (nicht strict)', () => expect(checkText('perche no', ['perché no'], false)).toBe('correct'));
  it('optionale Teile und Alternativen', () => {
    expect(checkText('parlo', ['io parlo'], false)).toBe('correct');
    expect(checkText('io parlo', ['parlo'], false)).toBe('correct');
    expect(checkText('un caffè', ['(un) caffè'], false)).toBe('correct');
    expect(checkText('caffè', ['(un) caffè'], false)).toBe('correct');
    expect(checkText('può darsi', ['forse | può darsi'], false)).toBe('correct');
  });
  it('Groß-/Kleinschreibung nur wenn streng', () => {
    expect(checkText('roma', ['Roma'], { accents: true, caps: false })).toBe('correct');
    expect(checkText('roma', ['Roma'], { accents: true, caps: true })).toBe('almost');
    expect(checkText('Ciao amico', ['ciao amico'], { accents: true, caps: true })).toBe('correct');
    expect(checkText('ciao Amico', ['ciao amico'], { accents: true, caps: true })).toBe('almost');
  });
  it('Satzzeichen nur wenn streng', () => {
    expect(checkText('come stai', ['Come stai?'], { accents: true, punct: false })).toBe('correct');
    expect(checkText('come stai', ['Come stai?'], { accents: true, punct: true })).toBe('almost');
    expect(checkText('Come stai?', ['Come stai?'], { accents: true, punct: true })).toBe('correct');
  });
  it('similarity', () => expect(similarity('ciao mondo', 'Ciao, mondo')).toBe(1));
});
