import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { germanAnswers } from '@/lib/generate';
import { l2Answers } from './forms';
import { ttsText } from '@/lib/speech';

describe('Antworten bei Doppelformen', () => {
  it('nimmt beide Geschlechter an, aber keinen Artikel allein', () => {
    expect(l2Answers('el/la ladrón/-ona')).toEqual(['ladrón', 'el ladrón', 'la ladrona', 'ladrona']);
    expect(l2Answers('el/la alcalde/-esa')).toContain('la alcaldesa');
    expect(l2Answers('innovador/-a')).toEqual(['innovador', 'innovadora']);
    expect(l2Answers('el/la testigo')).toEqual(['testigo', 'el testigo', 'la testigo']);
    expect(l2Answers('estar enganchado/-a a')).toEqual(['estar enganchado a', 'estar enganchada a']);
    expect(l2Answers('el/la hijo/-a único/-a')).toContain('la hija única');
  });
  it('Schreibweise des Kursglossars', () => {
    expect(l2Answers('vecino, -a')).toEqual(['vecino', 'vecina']);
    expect(l2Answers('profesor, -ora')).toContain('profesora');
    expect(l2Answers('dentista, el / la')).toEqual(['dentista', 'el dentista', 'la dentista']);
    expect(l2Answers('agua, el (femenino)')).toEqual(['agua', 'el agua']);
    expect(germanAnswers('Lehrer, -in')).toContain('Lehrerin');
  });
  it('Verben mit Ergänzung und Formhinweisen', () => {
    expect(l2Answers('buscar algo / a alguien')).toEqual(['buscar algo', 'buscar a alguien', 'buscar']);
    expect(l2Answers('soñar (o>ue) con algo / con alguien')).toEqual(['soñar con algo', 'soñar con alguien', 'soñar con']);
    expect(l2Answers('estar (está, estás) -estuvo- bien comunicado, -a')).toEqual(['estar bien comunicado', 'estar bien comunicada']);
    expect(l2Answers('hervir (e>ie) -herví/hirvió- algo')).toEqual(['hervir algo', 'hervir']);
    expect(l2Answers('compañero, -a de piso')).toContain('compañera de piso');
  });
  it('Vorlesen nennt beide Formen', () => {
    expect(ttsText('el/la casero/-a')).toBe('el casero. la casera');
    expect(ttsText('nervioso/-a')).toBe('nervioso. nerviosa');
    expect(ttsText('la fianza')).toBe('la fianza');
    expect(ttsText('estudiante, el')).toBe('estudiante');
    expect(ttsText('Al final, la gente se fue.')).toBe('Al final, la gente se fue.');
  });
  it('Deutsch ebenso', () => {
    expect(germanAnswers('der/die Dieb/-in')).toEqual(expect.arrayContaining(['Dieb', 'der Dieb', 'die Diebin']));
    expect(germanAnswers('der/die Arbeitslose')).toContain('die Arbeitslose');
  });
  it('kein Eintrag hat einen bloßen Artikel oder eine Endung als Lösung', () => {
    const bad = VOCAB.flatMap((v) => [...l2Answers(v.l2), ...germanAnswers(v.de)].filter((a) => /^(el|la|los|las|der|die|das|-\w+|a alguien)$/.test(a) && !/^mi, tu/.test(v.l2) && a !== v.l2 && a !== v.de).map((a) => `${v.l2} = ${v.de}: ${a}`));
    expect(bad).toEqual([]);
  });
});
