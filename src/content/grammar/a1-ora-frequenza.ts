import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-ora-frequenza', level: 'A1', title: 'Uhrzeit, Häufigkeit & Zeitangaben',
  summary: 'Nach der Uhrzeit fragen, Öffnungszeiten, Häufigkeitsadverbien und Tageszeiten.',
  sections: [
    {
      heading: 'Uhrzeit',
      body: "Fragen: *Che ore sono? / Che ora è? / Scusi, sa che ore sono?* – Antwort: **È l'una …**, **Sono le due / tre …**.\n- *e un quarto*, *e mezza*, *meno un quarto*, *meno dieci*, *in punto*\n- *Sono le dieci e un quarto di sera.*\n- Beginn/Ende: *A che ora apre?* – *Alle dieci.* / **dalle … alle …**, **fino alle …**\n- *aperto/-a ≠ chiuso/-a*: *Il negozio è chiuso la domenica.*",
    },
    {
      heading: 'Mahlzeiten in Italien',
      body: '- *fare colazione* 7–9 · *pranzare* 12:30–14 · *fare merenda* 16:30–17:30 · *cenare* 19:30–21 Uhr (im Süden oft später).\n- Zwischen: **tra le due e le quattro**.',
    },
    {
      heading: 'Häufigkeit',
      body: '**sempre → quasi sempre → spesso → a volte / qualche volta → raramente → quasi mai → mai**\n- Mengen: *una volta / due volte alla settimana, una volta all\'anno.*\n- **sempre, spesso, mai** stehen meist direkt nach dem Verb: *Mangio spesso fuori.*\n- **mai / quasi mai** brauchen *non* vor dem Verb: *Non guardo mai la TV.*',
    },
    {
      heading: 'Zeitangaben',
      body: "*la mattina / il pomeriggio / la sera*, *di notte*, *a mezzogiorno*, *a mezzanotte*; *lunedì mattina* (Montag früh); *il martedì* (jeden Dienstag) – *martedì* (am kommenden Dienstag); *tutti i giorni = ogni giorno*; *tutto il giorno* (den ganzen Tag); *prima di mangiare*, *dopo cena*; *verso le undici* = gegen elf.",
      examples: [
        { it: 'Gli italiani cenano di solito tra le otto e le nove.', de: 'Die Italiener essen normalerweise zwischen acht und neun Uhr zu Abend.' },
        { it: 'Di solito vado a letto verso le undici.', de: 'Normalerweise gehe ich gegen elf Uhr schlafen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-hf-1', type: 'choice', prompt: '08:45 – Sono ___.', options: ['le otto e un quarto', 'le nove meno un quarto', 'le nove e un quarto', 'le otto meno un quarto'], answer: 1 },
    { id: 'g-a1-hf-2', type: 'translate', direction: 'de-it', prompt: 'Es ist halb neun.', answers: ['Sono le otto e mezza', 'Sono le otto e mezzo', 'Sono le otto e trenta'], explanation: 'halb neun = 8:30 → le otto e mezza.' },
    { id: 'g-a1-hf-3', type: 'translate', direction: 'de-it', prompt: 'Es ist Viertel nach eins.', answers: ["È l'una e un quarto", "È l'una e quindici"], explanation: "Nur bei eins (und mezzogiorno/mezzanotte) steht è: è l'una." },
    { id: 'g-a1-hf-4', type: 'gap', text: 'Il museo è ___ il lunedì. (geschlossen)', answers: [['chiuso']] },
    { id: 'g-a1-hf-5', type: 'order', prompt: 'Ich sehe nie fern.', words: ['Non', 'guardo', 'mai', 'la', 'TV'] },
    { id: 'g-a1-hf-6', type: 'match', prompt: 'Ordne zu.', pairs: [['sempre', 'immer'], ['a volte', 'manchmal'], ['quasi mai', 'fast nie'], ['spesso', 'oft']] },
  ],
};
