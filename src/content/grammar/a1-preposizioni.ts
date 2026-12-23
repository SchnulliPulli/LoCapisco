import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-preposizioni',
  level: 'A1',
  title: 'Präpositionen: a, in, di, da, con, su, per',
  summary: 'Die häufigsten Präpositionen, ihre Hauptbedeutungen und die Verschmelzung mit dem Artikel (al, nel, della …).',
  sections: [
    {
      heading: 'Übersicht',
      body: 'Lerne Präpositionen am besten mit festen Wendungen. Faustregel: **Stadt → a** (*a Roma*), **Land/Region → in** (*in Italia, in Toscana*), **zu einer Person → da** (*da Marco, dal medico*).',
      table: {
        head: ['Präposition', 'Funktion', 'Beispiel'],
        rows: [
          ['a', 'Stadt, Uhrzeit, Empfänger', 'Vado a Roma. · Alle otto. · Scrivo a Anna.'],
          ['in', 'Land, Raum, Verkehrsmittel', 'Abito in Italia. · Sono in ufficio. · Vado in treno.'],
          ['di', 'Herkunft, Besitz, Material', 'Sono di Napoli. · Il libro di Pietro. · Di lana.'],
          ['da', 'von/aus, bei Personen, seit', 'Vengo da Berlino. · Vado dal medico. · Da tre mesi.'],
          ['con / senza', 'mit / ohne', 'Un caffè con latte. · Senza zucchero.'],
          ['su', 'auf, über', 'Il libro è sul tavolo. · Un film su Fellini.'],
          ['per', 'für, Grund, Ziel', 'È per te. · Sono qui per lavoro. · Il treno per Milano.'],
          ['tra / fra', 'zwischen, in (Zeit)', 'Tra la banca e il bar. · Tra due ore.'],
        ],
      },
    },
    {
      heading: 'Verschmelzung mit dem Artikel',
      body: '**a, di, da, in, su** verbinden sich mit dem bestimmten Artikel zu einem Wort. **con** und **per** bleiben normalerweise getrennt.',
      table: {
        head: ['', 'il', 'lo', "l'", 'la', 'i', 'gli', 'le'],
        rows: [
          ['a', 'al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle'],
          ['di', 'del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle'],
          ['da', 'dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle'],
          ['in', 'nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle'],
          ['su', 'sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle'],
        ],
      },
    },
    {
      heading: 'Ortsangaben',
      body: 'accanto a · di fronte a · davanti a · vicino a · lontano da · dietro · sotto · sopra. Viele verlangen **a**, lontano verlangt **da**: *La banca è di fronte al parco. · Abito lontano dal centro. · Il gatto è sotto il letto.*',
    },
    {
      heading: 'Verkehrsmittel',
      body: '**in** treno / autobus / macchina / aereo / bicicletta – aber **a piedi** (zu Fuß).',
    },
  ],
  exercises: [
    { id: 'g-a1-pre-1', type: 'gap', text: 'Vado ___ treno a Bologna.', answers: [['in']] },
    { id: 'g-a1-pre-2', type: 'gap', text: 'Questo regalo è ___ te. (für)', answers: [['per']] },
    { id: 'g-a1-pre-3', type: 'gap', text: 'Studio italiano ___ sei mesi. (seit)', answers: [['da']] },
    { id: 'g-a1-pre-4', type: 'gap', text: 'La banca è accanto ___ farmacia.', answers: [['alla']], explanation: 'accanto a + la = alla.' },
    { id: 'g-a1-pre-5', type: 'choice', prompt: 'Stasera vado ___ cinema.', options: ['a il', 'al', 'del', 'sul'], answer: 1 },
    { id: 'g-a1-pre-6', type: 'choice', prompt: 'Sono a Berlino ___ lavoro.', options: ['per', 'su', 'da', 'in'], answer: 0, explanation: '„per lavoro“ nennt den Grund: beruflich, wegen der Arbeit.' },
    { id: 'g-a1-pre-7', type: 'translate', direction: 'de-it', prompt: 'Ich gehe zu Fuß zur Arbeit.', answers: ['Vado a piedi al lavoro', 'Vado al lavoro a piedi'] },
  ],
};
