import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-molto', level: 'A1', title: 'molto, poco, troppo: Adverb oder Begleiter?',
  summary: 'Vor Adjektiven, Adverbien und nach dem Verb bleibt molto unverändert („sehr“, „viel“); vor Nomen passt es sich an: molto/-a/-i/-e.',
  sections: [
    {
      heading: 'Die Regel',
      body: "- **molto + Adjektiv** (unveränderlich, „sehr“): *una città molto bella*, *ragazze molto simpatiche*\n- **molto + Adverb** (unveränderlich): *Stiamo molto bene. Parla molto velocemente.*\n- **Verb + molto** (unveränderlich): *Mi piace molto. Mangia molto.*\n- **molto/-a/-i/-e + Nomen** (passt sich an, „viel/viele“): *molto tempo, molta gente, molti amici, molte persone*\n\nGenauso funktionieren **poco** (*poco tempo, poca gente, pochi amici, poche persone*) und **troppo** (*troppo caro*, aber *troppe macchine*).\n\nEselsbrücke: Steht ein Nomen dabei → anpassen. Sonst → immer **-o**.",
      examples: [
        { it: 'A Palermo fa molto caldo.', de: 'In Palermo ist es sehr heiß.' },
        { it: 'Giorgio è molto simpatico.', de: 'Giorgio ist sehr nett.' },
        { it: 'Jürgen beve molta birra.', de: 'Jürgen trinkt viel Bier.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-mm-1', type: 'gap', text: 'Firenze è una città ___ bella. (sehr)', answers: [['molto']] },
    { id: 'g-a1-mm-2', type: 'gap', text: 'Al nord piove ___. (viel)', answers: [['molto']] },
    { id: 'g-a1-mm-3', type: 'gap', text: 'Marta ha ___ amici a Norimberga. (viele)', answers: [['molti']] },
    { id: 'g-a1-mm-4', type: 'gap', text: 'Alla mostra ci sono ___ persone. (viele)', answers: [['molte']] },
    { id: 'g-a1-mm-5', type: 'choice', prompt: 'Stiamo ___ bene.', options: ['molto', 'molti', 'molta', 'molte'], answer: 0 },
    { id: 'g-a1-mm-6', type: 'translate', direction: 'de-it', prompt: 'Mir gefällt Nürnberg sehr.', answers: ['Mi piace molto Norimberga', 'Norimberga mi piace molto', 'A me piace molto Norimberga'] },
  ],
};
