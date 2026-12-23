import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { germanAnswers } from '@/lib/generate';
import { l2Answers } from './forms';
import { ttsText } from '@/lib/speech';

describe('Antworten bei Doppelformen', () => {
  it('nimmt beide Geschlechter an, aber keinen Artikel allein', () => {
    expect(l2Answers('il maestro / la maestra')).toEqual(['il maestro', 'la maestra', 'maestro', 'maestra']);
    expect(l2Answers('il/la collega')).toEqual(['il collega', 'la collega', 'collega']);
    expect(l2Answers('rosso/-a')).toEqual(['rosso', 'rossa']);
    expect(l2Answers('innovatore/-trice')).toEqual(['innovatore', 'innovatrice']);
    expect(l2Answers('essere stanco/-a di')).toEqual(['essere stanco di', 'essere stanca di']);
  });
  it('Artikel und Formhinweise', () => {
    expect(l2Answers("l'acqua (f.)")).toEqual(["l'acqua", 'acqua']);
    expect(l2Answers('lo zaino')).toEqual(['lo zaino', 'zaino']);
    expect(l2Answers('capire (-isco)')).toEqual(['capire']);
  });
  it('Verben mit Ergänzung', () => {
    expect(l2Answers('chiedere qualcosa a qualcuno')).toEqual(['chiedere qualcosa a qualcuno', 'chiedere qualcosa', 'chiedere']);
    expect(l2Answers('ricordarsi di qualcosa / di qualcuno')).toEqual(['ricordarsi di qualcosa', 'ricordarsi di qualcuno', 'ricordarsi di']);
  });
  it('Vorlesen nennt beide Formen', () => {
    expect(ttsText('il/la collega')).toBe('il collega. la collega');
    expect(ttsText('nervoso/-a')).toBe('nervoso. nervosa');
    expect(ttsText('il pane')).toBe('il pane');
    expect(ttsText('i pantaloni (pl.)')).toBe('i pantaloni');
    expect(ttsText('Alla fine, la gente (tutta) è andata via.')).toBe('Alla fine, la gente (tutta) è andata via.');
  });
  it('Deutsch ebenso', () => {
    expect(germanAnswers('der/die Dieb/-in')).toEqual(expect.arrayContaining(['Dieb', 'der Dieb', 'die Diebin']));
    expect(germanAnswers('der/die Arbeitslose')).toContain('die Arbeitslose');
    expect(germanAnswers('Lehrer, -in')).toContain('Lehrerin');
  });
  it('kein Eintrag hat einen bloßen Artikel oder eine Endung als Lösung', () => {
    const bad = VOCAB.flatMap((v) => [...l2Answers(v.l2), ...germanAnswers(v.de)].filter((a) => /^(il|lo|la|l'|i|gli|le|der|die|das|-\w+|a qualcuno)$/.test(a) && a !== v.l2 && a !== v.de).map((a) => `${v.l2} = ${v.de}: ${a}`));
    expect(bad).toEqual([]);
  });
});
