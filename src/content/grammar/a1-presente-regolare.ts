import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-presente-regolare',
  level: 'A1',
  title: 'Präsens: regelmäßige Verben',
  summary: 'Drei Konjugationen (-are, -ere, -ire) mit festen Endungen, dazu viele -ire-Verben mit -isc-. Das Subjektpronomen ist meist überflüssig.',
  sections: [
    {
      heading: 'Die Endungen',
      body: 'Streiche -are/-ere/-ire vom Infinitiv und hänge die Endung an den Stamm. **Das Subjektpronomen lässt man normalerweise weg** – die Endung zeigt die Person. Viele Verben auf -ire schieben **-isc-** ein, außer bei noi und voi: *capire, finire, preferire, pulire, spedire*.',
      table: {
        head: ['', 'parlare', 'prendere', 'dormire', 'capire (-isc-)'],
        rows: [
          ['io', 'parlo', 'prendo', 'dormo', 'capisco'],
          ['tu', 'parli', 'prendi', 'dormi', 'capisci'],
          ['lui/lei/Lei', 'parla', 'prende', 'dorme', 'capisce'],
          ['noi', 'parliamo', 'prendiamo', 'dormiamo', 'capiamo'],
          ['voi', 'parlate', 'prendete', 'dormite', 'capite'],
          ['loro', 'parlano', 'prendono', 'dormono', 'capiscono'],
        ],
      },
      examples: [
        { it: "Parlo tedesco e un po' di italiano.", de: 'Ich spreche Deutsch und ein wenig Italienisch.' },
        { it: 'Abiti a Berlino?', de: 'Wohnst du in Berlin?' },
      ],
    },
    {
      heading: 'Schreibung und Betonung',
      body: '- **-care / -gare** bekommen vor i ein **h**: *cerco, cerchi, cerchiamo; pago, paghi, paghiamo*.\n- **-iare** hat nur ein i: *mangi, mangiamo; studi, studiamo*.\n- Bei **loro** bleibt die Betonung vorn auf dem Stamm: *PAR-la-no, PREN-do-no, A-bi-ta-no*.',
    },
    {
      heading: 'Gebrauch',
      body: '- Gewohnheiten und Tatsachen: *Lavoro in banca.*\n- Gegenwärtiges: *Adesso mangio.*\n- Nahe Zukunft (oft): *Domani parto per Roma.*\n\nDie höfliche Anrede **Lei** hat die 3. Person Singular (*Lei parla tedesco?*); mehrere Personen spricht man mit **voi** an.',
    },
  ],
  exercises: [
    { id: 'g-a1-pr-1', type: 'gap', text: 'Io ___ (parlare) italiano.', answers: [['parlo']] },
    { id: 'g-a1-pr-2', type: 'gap', text: "Noi ___ (mangiare) all'una.", answers: [['mangiamo']] },
    { id: 'g-a1-pr-3', type: 'choice', prompt: 'Loro ___ a Roma.', options: ['vive', 'vivono', 'vivi', 'viviamo'], answer: 1 },
    { id: 'g-a1-pr-4', type: 'translate', direction: 'de-it', prompt: 'Du wohnst in Berlin.', answers: ['Abiti a Berlino', 'Tu abiti a Berlino', 'Vivi a Berlino', 'Tu vivi a Berlino'] },
  ],
  related: ['a1-essere-avere-stare'],
};
