import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-negazione-domande',
  level: 'A1',
  title: 'Fragewörter und Verneinung',
  summary: 'Fragen stellen, nach Auswahl und Mengen fragen, Sätze verneinen.',
  sections: [
    {
      heading: 'Fragewörter',
      body: "Fragen ohne Fragewort haben dieselbe Wortstellung wie der Aussagesatz – nur die Stimme geht am Ende nach oben: *Parli italiano?* Vor **è** verkürzt man: *dov'è, com'è, che cos'è* – aber **qual è** ohne Apostroph.",
      table: {
        head: ['Fragewort', 'Bedeutung', 'Beispiel'],
        rows: [
          ['Chi?', 'wer / wen', 'Chi è il tuo insegnante?'],
          ['Che cosa? / Cosa? / Che + Nomen?', 'was / was für ein', 'Che cosa studi? · Che libro leggi?'],
          ['Quale? / Quali?', 'welche(r) aus einer Gruppe', 'Qual è il tuo numero di telefono?'],
          ['Quanto/-a/-i/-e?', 'wie viel(e)', 'Quanti anni hai?'],
          ['Dove? Di dove? Da dove?', 'wo / wohin · woher', 'Di dove sei? · Dove vai?'],
          ['Come?', 'wie', 'Come ti chiami?'],
          ['Quando?', 'wann', 'Quando torni?'],
          ['Perché?', 'warum', 'Perché studi italiano?'],
        ],
      },
      examples: [{ it: 'Perché studi italiano? – Perché voglio andare in Italia.', de: 'Warum lernst du Italienisch? – Weil ich nach Italien fahren will. (perché heißt „warum“ und „weil“)' }],
    },
    {
      heading: 'Verneinung',
      body: "- Einfach: **non** steht direkt vor dem Verb: *Non parlo francese.*\n- Doppelte Verneinung ist richtig: **non … niente / mai / nessuno**: *Non ho niente. · Non fumo mai. · Non conosco nessuno.*\n- Steht nessuno oder niente vor dem Verb, entfällt non: *Nessuno risponde.*\n- Zustimmung: *Anch'io.* (ich auch) · *Neanch'io.* (ich auch nicht); nach mi piace: *Anche a me.* · *Neanche a me.*",
    },
  ],
  exercises: [
    { id: 'g-a1-np-1', type: 'choice', prompt: '___ abiti? – A Berlino.', options: ['Come', 'Dove', 'Quando', 'Chi'], answer: 1 },
    { id: 'g-a1-np-2', type: 'choice', prompt: '___ fratelli hai? – Ne ho due.', options: ['Quanto', 'Quante', 'Quanti', 'Quale'], answer: 2 },
    { id: 'g-a1-np-3', type: 'gap', text: '___ non vuoi uscire? – Perché sono stanco.', answers: [['Perché', 'Come mai']] },
    { id: 'g-a1-np-4', type: 'choice', prompt: '___ è il tuo colore preferito? – Il blu.', options: ['Cosa', 'Qual', 'Chi', 'Quanto'], answer: 1 },
    { id: 'g-a1-np-5', type: 'translate', direction: 'de-it', prompt: 'Ich habe nichts.', answers: ['Non ho niente', 'Non ho nulla'] },
    { id: 'g-a1-np-6', type: 'choice', prompt: 'Non mi piace il caffè. – ___ a me.', options: ['Anche', 'Neanche', 'Sì', 'Niente'], answer: 1 },
  ],
};
