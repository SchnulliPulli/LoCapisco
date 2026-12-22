import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { germanAnswers } from './generate';
import { italianAnswers } from './quiz';
import { ttsText } from './speech';

describe('Antworten bei Doppelformen', () => {
  it('nimmt beide Geschlechter an, aber keinen Artikel allein', () => {
    expect(italianAnswers('el/la ladrón/-ona')).toEqual(['ladrón', 'el ladrón', 'la ladrona', 'ladrona']);
    expect(italianAnswers('el/la alcalde/-esa')).toContain('la alcaldesa');
    expect(italianAnswers('innovador/-a')).toEqual(['innovador', 'innovadora']);
    expect(italianAnswers('el/la testigo')).toEqual(['testigo', 'el testigo', 'la testigo']);
    expect(italianAnswers('estar enganchado/-a a')).toEqual(['estar enganchado a', 'estar enganchada a']);
    expect(italianAnswers('el/la hijo/-a único/-a')).toContain('la hija única');
  });
  it('Schreibweise des Kursglossars', () => {
    expect(italianAnswers('vecino, -a')).toEqual(['vecino', 'vecina']);
    expect(italianAnswers('profesor, -ora')).toContain('profesora');
    expect(italianAnswers('dentista, el / la')).toEqual(['dentista', 'el dentista', 'la dentista']);
    expect(italianAnswers('agua, el (femenino)')).toEqual(['agua', 'el agua']);
    expect(germanAnswers('Lehrer, -in')).toContain('Lehrerin');
  });
  it('Verben mit Ergänzung und Formhinweisen', () => {
    expect(italianAnswers('buscar algo / a alguien')).toEqual(['buscar algo', 'buscar a alguien', 'buscar']);
    expect(italianAnswers('soñar (o>ue) con algo / con alguien')).toEqual(['soñar con algo', 'soñar con alguien', 'soñar con']);
    expect(italianAnswers('estar (está, estás) -estuvo- bien comunicado, -a')).toEqual(['estar bien comunicado', 'estar bien comunicada']);
    expect(italianAnswers('hervir (e>ie) -herví/hirvió- algo')).toEqual(['hervir algo', 'hervir']);
    expect(italianAnswers('compañero, -a de piso')).toContain('compañera de piso');
  });
  it('Vorlesen nennt beide Formen', () => {
    expect(ttsText('el/la casero/-a')).toBe('el casero. la casera');
    expect(ttsText('nervioso/-a')).toBe('nervioso. nerviosa');
    expect(ttsText('la fianza')).toBe('la fianza');
  });
  it('Deutsch ebenso', () => {
    expect(germanAnswers('der/die Dieb/-in')).toEqual(expect.arrayContaining(['Dieb', 'der Dieb', 'die Diebin']));
    expect(germanAnswers('der/die Arbeitslose')).toContain('die Arbeitslose');
  });
  it('kein Eintrag hat einen bloßen Artikel oder eine Endung als Lösung', () => {
    const bad = VOCAB.flatMap((v) => [...italianAnswers(v.it), ...germanAnswers(v.de)].filter((a) => /^(el|la|los|las|der|die|das|-\w+|a alguien)$/.test(a) && !/^mi, tu/.test(v.it) && a !== v.it && a !== v.de).map((a) => `${v.it} = ${v.de}: ${a}`));
    expect(bad).toEqual([]);
  });
});
