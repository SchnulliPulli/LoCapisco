import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-che-quale', level: 'A1', title: 'Che cosa? vs. Quale?',
  summary: 'che cosa = was (allgemein), quale/quali = welche/r (Auswahl aus einer Menge).',
  sections: [
    {
      heading: 'Die Faustregel',
      body: "- **che cosa** (kurz auch **cosa** oder **che**) fragt allgemein: *Che cosa vuoi mangiare?*, *Cosa fai stasera?* Vor è mit Apostroph: *Che cos'è?*\n- **che + Nomen** fragt nach der Art: *Che vino preferisci?*, *Che lavoro fai?*\n- **quale / quali** wählt aus einer **bekannten** Menge: *Quale preferisci: il bianco o il rosso?*, *Quale di questi libri ti piace?* Direkt vor einem Nomen sind oft beide möglich: *Che / Quale treno prendi?*\n- Vor **essere** (Telefonnummer, Name, Adresse …) steht **qual / quali**: *Qual è il tuo numero di telefono?*\n\n**Achtung Schreibung:** *qual è* schreibt man **ohne Apostroph**.\n\nTest: Kannst du im Deutschen „Welche/r/s“ sagen? Dann passt **quale**.",
      examples: [
        { it: 'Qual è la capitale della Germania?', de: 'Was ist die Hauptstadt Deutschlands?' },
        { it: 'Quali sono i tuoi film preferiti?', de: 'Welche sind deine Lieblingsfilme?' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-qc-1', type: 'choice', prompt: '___ è il tuo numero di telefono?', options: ['Cosa', 'Qual', 'Quali', 'Chi'], answer: 1 },
    { id: 'g-a1-qc-2', type: 'choice', prompt: '___ fai stasera?', options: ['Che cosa', 'Qual', 'Quali', 'Di chi'], answer: 0 },
    { id: 'g-a1-qc-3', type: 'choice', prompt: '___ sono i tuoi film preferiti?', options: ['Che cosa', 'Qual', 'Quali', 'Quale'], answer: 2 },
    { id: 'g-a1-qc-4', type: 'choice', prompt: '___ di questi libri preferisci?', options: ['Che', 'Quale', 'Cosa', 'Come'], answer: 1 },
    { id: 'g-a1-qc-5', type: 'translate', direction: 'de-it', prompt: 'Welchen Wein bevorzugst du?', answers: ['Che vino preferisci?', 'Quale vino preferisci?'], explanation: 'Direkt vor dem Nomen sind che und quale möglich.' },
  ],
};
