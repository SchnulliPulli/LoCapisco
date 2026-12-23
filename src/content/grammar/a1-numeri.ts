import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-numeri',
  level: 'A1',
  title: 'Zahlen und Uhrzeit',
  summary: 'Zahlen von 0 bis 1000 und die Uhrzeit. Wichtig für Telefonnummern, Alter, Preise und Termine.',
  sections: [
    {
      heading: '0–29',
      body: '0 zero · 1 uno · 2 due · 3 tre · 4 quattro · 5 cinque · 6 sei · 7 sette · 8 otto · 9 nove · 10 dieci · 11 undici · 12 dodici · 13 tredici · 14 quattordici · 15 quindici · 16 sedici · 17 diciassette · 18 diciotto · 19 diciannove · 20 venti · 21 ventuno · 22 ventidue · 23 ventitré … 28 ventotto · 29 ventinove',
    },
    {
      heading: 'Zehner und Hunderter',
      body: 'Zahlen schreibt man **in einem Wort**, der Zehner steht zuerst: *trentadue, quarantacinque, novantanove*. Vor **uno** und **otto** fällt der Endvokal des Zehners weg: *trentuno, trentotto*. Endet eine längere Zahl auf **tre**, trägt sie einen Akzent: *trentatré*.',
      table: {
        head: ['30', '40', '50', '60', '70', '80', '90', '100', '1000'],
        rows: [['trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta', 'cento', 'mille']],
      },
    },
    {
      heading: 'Besonderheiten',
      body: "- **cento** bleibt immer gleich: *cento euro, centoventi, duecento, trecento*.\n- **mille** wird im Plural zu **-mila**: *mille, duemila, tremila*.\n- **uno** verhält sich vor Nomen wie der Artikel: *un libro, uno zaino, una casa, un'ora*. Bei 21, 31 … darf das -o wegfallen: *ventuno anni* oder *ventun anni*.\n- **euro** ist unveränderlich: *un euro, dieci euro*.\n- Telefonnummern liest man meist Ziffer für Ziffer oder in Zweiergruppen: *347 12 58 → tre quattro sette, dodici, cinquantotto*.",
    },
    {
      heading: 'Uhrzeit',
      body: "*Che ore sono?* / *Che ora è?* – **È l'una.** / **Sono le due, le tre …** · *e un quarto* (Viertel nach) · *e mezza* (halb) · *meno un quarto* (Viertel vor) · *meno dieci* (zehn vor). „Um“ heißt **alle** (aber **all'una**): *La lezione comincia alle nove e mezza.*\n\nAchtung: *le nove e mezza* ist **halb zehn** (9:30)!",
    },
  ],
  exercises: [
    { id: 'g-a1-nu-1', type: 'translate', direction: 'it-de', prompt: 'quarantacinque', answers: ['fünfundvierzig', '45'] },
    { id: 'g-a1-nu-2', type: 'translate', direction: 'de-it', prompt: '33', answers: ['trentatré'], explanation: 'Zahlen, die auf tre enden, tragen einen Akzent.' },
    { id: 'g-a1-nu-3', type: 'translate', direction: 'de-it', prompt: '77', answers: ['settantasette'] },
    { id: 'g-a1-nu-4', type: 'choice', prompt: 'Wie schreibt man 28 Jahre?', options: ['ventiotto anni', 'ventotto anni', 'venti e otto anni', "vent'otto anni"], answer: 1, explanation: 'Vor uno und otto fällt der Endvokal des Zehners weg: ventotto.' },
    { id: 'g-a1-nu-5', type: 'choice', prompt: 'Che ore sono? 8:30', options: ['Sono le otto e un quarto.', 'Sono le otto e mezza.', 'Sono le nove meno un quarto.', 'È le otto e mezza.'], answer: 1 },
    { id: 'g-a1-nu-6', type: 'listen', mode: 'dictation', speak: 'Ho ventotto anni.', answers: ['Ho ventotto anni', 'Ho 28 anni'] },
  ],
};
