import { describe, expect, it } from 'vitest';
import { sourceKeys, dataKeys } from '../../scripts/i18n-keys';
import { IT } from './i18n-it';
import { tr, setUiLang } from './i18n';

describe('i18n', () => {
  it('alle UI-Texte haben eine italienische Übersetzung', () => {
    const missing = [...sourceKeys(), ...dataKeys()].filter((k) => !(k in IT));
    expect(missing).toEqual([]);
  });
  it('tr() ersetzt Platzhalter und fällt auf Deutsch zurück', () => {
    setUiLang('it');
    expect(tr('{n} Tage in Folge', { n: 5 })).toBe('5 giorni di fila');
    expect(tr('Unbekannter Text')).toBe('Unbekannter Text');
    setUiLang('de');
    expect(tr('{n} Tage in Folge', { n: 5 })).toBe('5 Tage in Folge');
  });
});
