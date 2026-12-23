import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-sapere-potere', level: 'A1', title: 'sapere vs. potere, volere, dovere',
  summary: 'sapere = Wissen/Können (gelernt), potere = Möglichkeit/Erlaubnis. Dazu die wichtigsten Modalverben mit Infinitiv.',
  sections: [
    {
      heading: 'sapere oder potere?',
      body: '**sapere** + Infinitiv: eine **erlernte Fähigkeit** (*So nuotare*) und **Wissen** (*So il tuo numero*).\n**potere** + Infinitiv: **Möglichkeit** oder **Erlaubnis** (*Posso aprire la finestra?*). Wer schwimmen *kann* (sa nuotare), aber heute Ohrenschmerzen hat, *kann nicht* (non può).',
      table: {
        head: ['', 'sapere', 'potere', 'volere', 'dovere'],
        rows: [
          ['io', 'so', 'posso', 'voglio', 'devo'],
          ['tu', 'sai', 'puoi', 'vuoi', 'devi'],
          ['lui/lei/Lei', 'sa', 'può', 'vuole', 'deve'],
          ['noi', 'sappiamo', 'possiamo', 'vogliamo', 'dobbiamo'],
          ['voi', 'sapete', 'potete', 'volete', 'dovete'],
          ['loro', 'sanno', 'possono', 'vogliono', 'devono'],
        ],
      },
      examples: [
        { it: "Marta sa guidare molto bene, ma oggi non può guidare: il taxi è dal meccanico.", de: 'Marta kann sehr gut fahren, aber heute kann sie nicht: Das Taxi ist in der Werkstatt.' },
        { it: 'Silvia sa ballare il tango.', de: 'Silvia kann Tango tanzen (gelernt).' },
      ],
    },
    {
      heading: 'volere, preferire, dovere, bisogna',
      body: '- **volere + Infinitiv**: *Voglio andare a Roma.* Höflicher: *Vorrei …*\n- **preferire + Infinitiv**: *Preferisco viaggiare in treno.*\n- **dovere + Infinitiv** (persönliche Pflicht): *Devi prendere questa strada.*\n- **bisogna + Infinitiv** (allgemein, „man muss“, unveränderlich): *Bisogna studiare molto.*\n\nNach Modalverben steht der Infinitiv **ohne** Präposition.',
    },
  ],
  exercises: [
    { id: 'g-a1-sp-1', type: 'choice', prompt: 'Raffaella ___ sciare molto bene, è una professionista.', options: ['sa', 'può', 'so', 'puoi'], answer: 0 },
    { id: 'g-a1-sp-2', type: 'choice', prompt: "Quest'inverno Marco non ___ sciare: ha un problema al ginocchio.", options: ['sa', 'può', 'posso', 'so'], answer: 1 },
    { id: 'g-a1-sp-3', type: 'gap', text: '___ (io, potere) aprire la finestra?', answers: [['Posso']] },
    { id: 'g-a1-sp-4', type: 'gap', text: 'Noi ___ (sapere) fare le torte.', answers: [['sappiamo']] },
    { id: 'g-a1-sp-5', type: 'gap', text: "Per l'esame ___ studiare molto. (man muss)", answers: [['bisogna', 'si deve']] },
    { id: 'g-a1-sp-6', type: 'translate', direction: 'de-it', prompt: 'Ich kann nicht kommen, ich habe keine Zeit.', answers: ['Non posso venire, non ho tempo', 'Non posso venire perché non ho tempo'] },
  ],
};
