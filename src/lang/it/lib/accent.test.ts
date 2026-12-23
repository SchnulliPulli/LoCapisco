import { describe, expect, it } from 'vitest';
import { accentSlips, pluralize, stressClass, syllables, tildeReason } from './accent';

describe('Akzent-Engine', () => {
  it('Mehrzahl', () => {
    for (const [a, b] of [['libro', 'libri'], ['amica', 'amiche'], ['amico', 'amici'], ['lago', 'laghi'], ['città', 'città'], ['bar', 'bar'], ['problema', 'problemi'], ['arancia', 'arance'], ['studio', 'studi'], ['uomo', 'uomini'], ['crisi', 'crisi'], ['psicologo', 'psicologi']]) expect(pluralize(a)).toBe(b);
  });
  it('Silben & Betonungsklassen', () => {
    for (const [w, s] of [['spaghetti', 'spa·ghet·ti'], ['famiglia', 'fa·mi·glia'], ['acqua', 'ac·qua'], ['montagna', 'mon·ta·gna'], ['perché', 'per·ché'], ['maestro', 'ma·e·stro'], ['ciao', 'ciao']]) expect(syllables(w).join('·')).toBe(s);
    expect(stressClass('città')).toBe('tronca'); expect(stressClass('casa')).toBe('piana'); expect(stressClass('più')).toBe('monosillabo');
  });
  it('erkennt reine Akzentfehler', () => {
    expect(accentSlips('E tardi', 'È tardi')).toEqual([{ wrote: 'e', correct: 'è' }]);
    expect(accentSlips("perche' no", 'perché no')).toEqual([{ wrote: "perche'", correct: 'perché' }]);
    expect(accentSlips('È tardi', 'È tardi')).toEqual([]);
  });
  it('begründet den Akzent', () => {
    expect(tildeReason('è')).toContain('è = ist'); expect(tildeReason("po'")).toContain('poco'); expect(tildeReason('perché')).toContain('é');
  });
});
