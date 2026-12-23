import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-presente-irregolare',
  level: 'A1',
  title: 'Präsens: unregelmäßige Verben',
  summary: 'Viele häufige Verben ändern den Stamm – meist außer bei noi und voi. Dazu kommen Formen auf -go und die kurzen Verben fare, dare, stare, andare.',
  sections: [
    {
      heading: 'Stammwechsel: „Stiefel“-Verben',
      body: 'In den Formen io, tu, lui/lei, loro ändert sich der Stamm. **noi und voi bleiben (fast) regelmäßig** – zeichne die geänderten Formen als Stiefel ein.',
      table: {
        head: ['', 'uscire', 'venire', 'andare', 'fare'],
        rows: [
          ['io', 'esco', 'vengo', 'vado', 'faccio'],
          ['tu', 'esci', 'vieni', 'vai', 'fai'],
          ['lui/lei/Lei', 'esce', 'viene', 'va', 'fa'],
          ['noi', 'usciamo', 'veniamo', 'andiamo', 'facciamo'],
          ['voi', 'uscite', 'venite', 'andate', 'fate'],
          ['loro', 'escono', 'vengono', 'vanno', 'fanno'],
        ],
      },
      examples: [
        { it: 'Stasera esco con gli amici.', de: 'Heute Abend gehe ich mit Freunden aus.' },
        { it: 'Vieni alla festa? – Sì, vengo volentieri.', de: 'Kommst du zur Party? – Ja, ich komme gern.' },
        { it: 'Che cosa fate domenica?', de: 'Was macht ihr am Sonntag?' },
      ],
    },
    {
      heading: 'Weitere wichtige Formen',
      body: '- **-go** in der 1. Person und bei loro (-gono): venire → vengo, rimanere → rimango, tenere → tengo, salire → salgo, scegliere → scelgo\n- **bere**: bevo, bevi, beve, beviamo, bevete, bevono\n- **dire**: dico, dici, dice, diciamo, dite, dicono\n- **dare**: do, dai, dà, diamo, date, danno (Akzent nur bei *dà*)\n- **volere**: voglio, vuoi, vuole, vogliamo, volete, vogliono\n- **potere**: posso, puoi, può, possiamo, potete, possono',
    },
    {
      heading: 'andare – gehen, fahren',
      body: 'vado · vai · va · andiamo · andate · vanno. Mit **a** (Stadt), **in** (Land) oder **da** (Person): *Vado a Roma. Andiamo in Italia. Vai da Marco?* Vor einem Infinitiv steht **a**: *Vado a mangiare* (ich gehe essen).',
      examples: [{ it: 'Oggi pomeriggio andiamo al cinema.', de: 'Heute Nachmittag gehen wir ins Kino.' }],
    },
  ],
  exercises: [
    { id: 'g-a1-pi-1', type: 'gap', text: 'Io ___ (volere) un caffè.', answers: [['voglio']] },
    { id: 'g-a1-pi-2', type: 'gap', text: 'Noi ___ (uscire) alle otto.', answers: [['usciamo']], explanation: 'noi behält den Stamm des Infinitivs – kein Stammwechsel.' },
    { id: 'g-a1-pi-3', type: 'gap', text: 'Marta ___ (uscire) spesso la domenica.', answers: [['esce']] },
    { id: 'g-a1-pi-4', type: 'gap', text: 'Io ___ (fare) sport la mattina.', answers: [['faccio']] },
    { id: 'g-a1-pi-5', type: 'gap', text: 'Dove ___ (andare, voi)?', answers: [['andate']] },
    { id: 'g-a1-pi-6', type: 'gap', text: 'Io ___ (venire) dalla Svizzera.', answers: [['vengo']] },
    { id: 'g-a1-pi-7', type: 'choice', prompt: 'I bambini ___ a scuola.', options: ['vadono', 'vanno', 'andiamo', 'andano'], answer: 1 },
  ],
};
