import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-possessivi-dimostrativi', level: 'A1', title: 'Possessiv- & Demonstrativbegleiter',
  summary: 'il mio, il tuo, il suo … und questo, quello – sie richten sich nach dem Besitztum, nicht nach dem Besitzer.',
  sections: [
    {
      heading: 'Possessivbegleiter',
      body: 'Sie stehen **mit Artikel** vor dem Nomen und richten sich in **Geschlecht und Zahl** nach dem **Besessenen**: *il mio libro – la mia casa – i miei libri – le mie case*. **suo** heißt „sein“, „ihr“ und (höflich) „Ihr“; nur **loro** bleibt immer gleich.\n\n**Familie im Singular: ohne Artikel!** *mio fratello, tua madre, nostra zia* – aber im Plural mit Artikel (*i miei fratelli*) und bei loro immer mit Artikel (*il loro fratello*).',
      table: {
        head: ['Person', 'm. Sg.', 'f. Sg.', 'm. Pl.', 'f. Pl.'],
        rows: [
          ['io', 'il mio', 'la mia', 'i miei', 'le mie'],
          ['tu', 'il tuo', 'la tua', 'i tuoi', 'le tue'],
          ['lui / lei / Lei', 'il suo', 'la sua', 'i suoi', 'le sue'],
          ['noi', 'il nostro', 'la nostra', 'i nostri', 'le nostre'],
          ['voi', 'il vostro', 'la vostra', 'i vostri', 'le vostre'],
          ['loro', 'il loro', 'la loro', 'i loro', 'le loro'],
        ],
      },
    },
    {
      heading: 'questo – quello',
      body: "- **questo** = hier, nahe bei mir: *questo libro, questa ragazza, questi libri, queste ragazze* (vor Vokal: *quest'anno*)\n- **quello** = dort, weiter weg. Vor einem Nomen ändert es sich wie der bestimmte Artikel: *quel libro, quello zaino, quell'amico, quella casa, quei libri, quegli zaini, quelle case*\n\nBei der Frage „Was ist das?“ nimmt man die männliche Form: *Che cos'è questo?* – kurz auch einfach *Che cos'è?*",
      examples: [
        { it: 'Questa è mia sorella Anna.', de: 'Das ist meine Schwester Anna.' },
        { it: 'Questi sono Paolo e Francesca.', de: 'Das sind Paolo und Francesca.' },
        { it: "– Che cos'è questo? – È un regalo.", de: '– Was ist das? – Ein Geschenk.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-pd-1', type: 'choice', prompt: '(wir) ___ genitori abitano a Bologna.', options: ['I nostri', 'Il nostro', 'Le nostre', 'I loro'], answer: 0 },
    { id: 'g-a1-pd-2', type: 'gap', text: 'Anna, come si chiama ___ fratello? (dein)', answers: [['tuo']], explanation: 'Familienmitglied im Singular → ohne Artikel.' },
    { id: 'g-a1-pd-3', type: 'gap', text: '___ ragazza è mia cugina. (diese)', answers: [['Questa']] },
    { id: 'g-a1-pd-4', type: 'gap', text: '___ sono Luca e Matteo. (Das sind – männl. Pl.)', answers: [['Questi']] },
    { id: 'g-a1-pd-5', type: 'translate', direction: 'de-it', prompt: 'Ihre Kinder sind sehr nett.', answers: ['I suoi figli sono molto simpatici', 'I loro figli sono molto simpatici', 'I suoi bambini sono molto simpatici', 'I loro bambini sono molto simpatici', 'I suoi figli sono molto gentili', 'I loro figli sono molto gentili'], explanation: 'ihre (von einer Frau) / Ihre = i suoi; ihre (von mehreren) = i loro.' },
    { id: 'g-a1-pd-6', type: 'choice', prompt: "Che cos'è ___? (Ding auf dem Tisch, ohne Nomen)", options: ['questo', 'questa', 'questi', 'queste'], answer: 0 },
  ],
};
