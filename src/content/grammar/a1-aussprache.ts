import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-aussprache', level: 'A1', title: 'Aussprache & Betonung',
  summary: 'Italienisch wird fast so gesprochen, wie es geschrieben wird – lerne die wenigen Sonderfälle.',
  sections: [
    {
      heading: 'Buchstaben mit Besonderheiten',
      body: '',
      table: {
        head: ['Schreibung', 'Aussprache', 'Beispiele'],
        rows: [
          ['ca, co, cu, che, chi', 'wie k (das h bleibt stumm)', 'casa, cuoco, amiche, chiave'],
          ['ce, ci', 'wie „tsch“', 'cena, cinema'],
          ['cia, cio, ciu', '„tscha, tscho, tschu“ – das i hört man nicht', 'ciao, cioccolato'],
          ['ga, go, gu, ghe, ghi', 'wie deutsches g (das h bleibt stumm)', 'gatto, spaghetti, ghiaccio'],
          ['ge, gi', 'wie „dsch“ in „Dschungel“', 'gelato, giro'],
          ['gia, gio, giu', '„dscha, dscho, dschu“ – das i hört man nicht', 'giacca, giorno'],
          ['sce, sci', 'wie „sch“', 'pesce, uscita'],
          ['sca, sco, scu, sche, schi', 'wie „sk“', 'scuola, scarpa, schermo'],
          ['gn', 'wie „gn“ in „Champignon“', 'bagno, lasagne'],
          ['gli', 'etwa wie „lj“', 'famiglia, figlio'],
          ['h am Wortanfang', 'stumm', 'hotel, ho, hanno'],
          ['qu', 'wie k + kurzes u', 'quando, acqua'],
          ['r', 'mit der Zungenspitze gerollt', 'Roma, birra'],
          ['z', 'wie „ts“ oder stimmhaft „ds“', 'pizza, zero'],
        ],
      },
    },
    {
      heading: 'Doppelkonsonanten',
      body: 'Doppelte Konsonanten spricht man wirklich **länger**, der Vokal davor ist kurz. Das unterscheidet Wörter: *nono* (neunter) – *nonno* (Opa), *pala* (Schaufel) – *palla* (Ball), *sete* (Durst) – *sette* (sieben).',
    },
    {
      heading: 'Betonung',
      body: '- Meist wird die **vorletzte** Silbe betont: *ra-GAZ-zo, a-MI-ca, i-ta-LIA-no*.\n- Ist die **letzte** Silbe betont, trägt sie immer einen **Akzent**: *città, caffè, perché, università*.\n- Einige Wörter betonen die **drittletzte** Silbe – das sieht man nicht, man muss es mitlernen: *TA-vo-lo, ME-di-co, TE-le-fo-no, A-bi-to*.\n- Der Akzent unterscheidet auch kurze Wörter: **è** (ist) – **e** (und), **dà** (gibt) – **da** (von), **sì** (ja) – **si** (sich/man).\n- **è** klingt offen (*caffè*), **é** geschlossen (*perché*).',
      examples: [
        { it: 'ragazzo → ra-GAZ-zo', de: 'Normalfall: vorletzte Silbe' },
        { it: 'città → cit-TÀ', de: 'letzte Silbe betont, deshalb Akzent' },
        { it: 'tavolo → TA-vo-lo', de: 'drittletzte Silbe – mitlernen!' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-au-1', type: 'choice', prompt: 'Welches Wort beginnt mit dem Laut „tsch“?', options: ['cantina', 'colore', 'cena', 'chiave'], answer: 2, explanation: 'c vor e und i klingt wie „tsch“; ch, ca, co, cu wie k.' },
    { id: 'g-a1-au-2', type: 'choice', prompt: 'In welchem Wort hört man das i nicht?', options: ['piazza', 'giacca', 'zio', 'farmacia'], answer: 1, explanation: 'In gia, gio, giu zeigt das i nur den „dsch“-Laut an: „dschakka“.' },
    { id: 'g-a1-au-3', type: 'choice', prompt: 'Welches Wort beginnt mit „dsch“ wie in „Dschungel“?', options: ['gatto', 'gente', 'ghiaccio', 'gola'], answer: 1 },
    { id: 'g-a1-au-4', type: 'choice', prompt: 'Wo liegt die Betonung bei „libertà“?', options: ['li', 'ber', 'tà'], answer: 2, explanation: 'Der Akzent auf dem Endvokal zeigt: letzte Silbe betont.' },
    { id: 'g-a1-au-5', type: 'choice', prompt: 'Welches Wort passt nicht (Aussprache von sc)? pesce | scuola | scarpa | schermo', options: ['pesce', 'scuola', 'scarpa', 'schermo'], answer: 0, explanation: 'pesce hat ein „sch“, die anderen haben „sk“.' },
    { id: 'g-a1-au-6', type: 'listen', mode: 'dictation', speak: 'Cecilia cena con cinque amiche.', answers: ['Cecilia cena con cinque amiche'] },
  ],
};
