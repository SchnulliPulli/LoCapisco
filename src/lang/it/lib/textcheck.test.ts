import { describe, expect, it } from 'vitest';
import { applyFix, checkText, textStats } from './textcheck';

const fixes = (t: string) => checkText(t).filter((i) => i.sure).map((i) => `${i.found}>${i.fix ?? ''}`);

describe('textcheck', () => {
  it('findet fehlende und falsche Akzente', () => {
    expect(fixes('La citta è bella perchè è piu tranquilla.')).toEqual(['citta>città', 'perchè>perché', 'piu>più']);
    expect(fixes('Stò bene, sò tutto e vado quà.')).toEqual(['Stò>Sto', 'sò>so', 'quà>qua']);
    expect(fixes("E' tardi perche' piove.")).toEqual(["E'>È", "perche'>perché"]);
  });
  it('Apostroph: un po’, qual è, un’amica', () => {
    expect(fixes("Ho un pò di fame. Qual'è il tuo nome? È un amica di Paolo.")).toEqual(["pò>po'", "Qual'è>Qual è", "un amica>un'amica"]);
    expect(fixes("È un'amico.")).toEqual(["un'amico>un amico"]);
  });
  it('Artikel und Präpositionen verschmelzen', () => {
    expect(fixes('Vado a il cinema con il studente. La casa di la nonna.')).toEqual(['a il>al', 'il studente>lo studente', 'di la>della']);
    expect(fixes('I amici e un zaino.')).toEqual(['I amici>Gli amici', 'un zaino>uno zaino']);
  });
  it('h von avere, Monate klein', () => {
    expect(fixes('Non o mangiato niente. Vieni in Maggio?')).toEqual(['o>ho', 'Maggio>maggio']);
  });
  it('meldet keine korrekten Texte', () => {
    expect(checkText("Come stai? Questa casa è mia. Lui ha parlato con mia madre lunedì, ma non c'è. L'anno scorso sono andata a Roma e Sara mi ha dato un po' di pane.")).toEqual([]);
    expect(checkText('Qual è il problema? Cantò tutta la notte e dormì fino a mezzogiorno. Sì, lo so: è là, da qualche parte.')).toEqual([]);
  });
  it('applyFix', () => { const t = 'La citta è bella.'; expect(applyFix(t, checkText(t)[0])).toBe('La città è bella.'); });
  it('Statistik', () => {
    const s = textStats('Prima mangiamo. Però poi non usciamo perché piove.', 'B1');
    expect(s.connectors).toEqual(expect.arrayContaining(['prima', 'però', 'poi', 'perché']));
    expect(s.sentences).toBe(2);
  });
});
