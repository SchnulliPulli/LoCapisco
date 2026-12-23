import { describe, expect, it } from 'vitest';
import { condizionale, conjugateAll, congImpf, congPres, futuro, gerundio, impAffermativo, impNegativo } from './conjugate';
import { tenseById } from './tenses';
import { VERBS, makeVerb, splitInf, verbByInf } from './verbs';

const v = (inf: string) => makeVerb(inf)!;
const T = (inf: string, t: string) => tenseById(t)!.forms(v(inf));
describe('Konjugator', () => {
  it('Presente: regelmäßig, -isc-, Rechtschreibung, unregelmäßig', () => {
    expect(v('parlare').pres).toEqual(['parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano']);
    expect(v('capire').pres).toEqual(['capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono']);
    expect(v('cercare').pres).toEqual(['cerco', 'cerchi', 'cerca', 'cerchiamo', 'cercate', 'cercano']);
    expect(v('mangiare').pres[3]).toBe('mangiamo');
    expect(v('uscire').pres).toEqual(['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono']);
    expect(v('proporre').pres[0]).toBe('propongo'); expect(v('ottenere').pres[2]).toBe('ottiene');
  });
  it('Congiuntivo presente und imperfetto', () => {
    expect(congPres(v('parlare'))).toEqual(['parli', 'parli', 'parli', 'parliamo', 'parliate', 'parlino']);
    expect(congPres(v('fare'))).toEqual(['faccia', 'faccia', 'faccia', 'facciamo', 'facciate', 'facciano']);
    expect(congPres(v('capire'))[5]).toBe('capiscano'); expect(congPres(v('pagare'))[0]).toBe('paghi'); expect(congPres(v('andare'))[4]).toBe('andiate');
    expect(congImpf(v('essere'))).toEqual(['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero']);
    expect(congImpf(v('fare'))[0]).toBe('facessi'); expect(congImpf(v('stare'))[2]).toBe('stesse');
  });
  it('Passato remoto', () => {
    expect(T('credere', 'indef')).toEqual([['credei', 'credetti'], ['credesti'], ['credé', 'credette'], ['credemmo'], ['credeste'], ['crederono', 'credettero']]);
    expect(v('prendere').indef).toEqual(['presi', 'prendesti', 'prese', 'prendemmo', 'prendeste', 'presero']);
    expect(v('nascere').indef[2]).toBe('nacque'); expect(v('fare').indef[1]).toBe('facesti');
  });
  it('Futuro, Condizionale, Gerundio', () => {
    expect(futuro(v('mangiare'))[0]).toBe('mangerò'); expect(futuro(v('pagare'))[5]).toBe('pagheranno'); expect(futuro(v('volere'))[0]).toBe('vorrò');
    expect(condizionale(v('essere'))[2]).toBe('sarebbe'); expect(condizionale(v('dovere'))[0]).toBe('dovrei');
    expect(gerundio(v('dire'))).toBe('dicendo'); expect(gerundio(v('alzarsi'))).toBe('alzandosi'); expect(gerundio(v('tradurre'))).toBe('traducendo');
  });
  it('zusammengesetzte Zeiten: avere/essere und Angleichung', () => {
    expect(T('parlare', 'perf')[0]).toEqual(['ho parlato']);
    expect(T('andare', 'perf')[0]).toEqual(['sono andato', 'sono andata']); expect(T('andare', 'perf')[3]).toEqual(['siamo andati', 'siamo andate']);
    expect(T('alzarsi', 'perf')[2]).toEqual(['si è alzato', 'si è alzata']);
    expect(T('farcela', 'perf')[0]).toEqual(["ce l'ho fatta"]); expect(T('andarsene', 'perf')[2]).toEqual(["se n'è andato", "se n'è andata"]);
  });
  it('Imperativo mit angehängten Pronomen', () => {
    expect(impAffermativo(v('alzarsi'))).toEqual([[], ['alzati'], ['si alzi'], ['alziamoci'], ['alzatevi'], ['si alzino']]);
    expect(impAffermativo(v('andarsene'))[1]).toEqual(['vattene']); expect(impAffermativo(v('avere'))[1]).toEqual(['abbi']);
    expect(impNegativo(v('parlare'))[1]).toEqual(['non parlare']); expect(impNegativo(v('alzarsi'))[1]).toEqual(['non alzarti', 'non ti alzare']); expect(impNegativo(v('fare'))[2]).toEqual(['non faccia']);
  });
  it('Infinitive erkennen', () => {
    expect(splitInf('porsi')).toEqual({ base: 'porre', pron: 'si' }); expect(splitInf('sedersi')).toEqual({ base: 'sedere', pron: 'si' });
    expect(makeVerb('camminare')!.pres[0]).toBe('cammino'); expect(makeVerb('xyz')).toBeNull();
    expect(verbByInf('essere')!.aux).toBe('essere');
  });
  it('Tabellen sind vollständig', () => {
    for (const x of VERBS) for (const t of conjugateAll(x)) { expect(t.forms).toHaveLength(6); for (const f of t.forms) expect(f, `${x.inf} ${t.name}`).toMatch(/^[a-zàèéìò' ]+$/); }
  });
});
