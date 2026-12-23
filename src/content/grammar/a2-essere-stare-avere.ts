import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a2-essere-stare-avere',
  level: 'A2',
  title: 'essere, stare oder avere?',
  summary: '„essere“ beschreibt, was oder wie etwas ist und wo es ist; „stare“ das Befinden und das Bleiben; „avere“ Besitz, Alter und viele Empfindungen, bei denen im Deutschen „sein“ steht.',
  sections: [
    {
      heading: 'Grundregel',
      body: "**essere** = *sein* (Identität, Herkunft, Beruf, Material, Eigenschaft, Zustand, Ort, Uhrzeit).\n**stare** = *sich befinden, bleiben* (Befinden: *Come stai?*; stillhalten: *stare fermo, zitto, attento*; *stare a casa*; dazu *stare + Gerundio* und *stare per*).\n**avere** = *haben* – auch bei Alter und Empfindungen: *avere vent'anni, fame, sete, sonno, caldo, freddo, paura, fretta, ragione, bisogno di.*\n\nBeide – *essere* und *stare* – bilden das Passato prossimo gleich: *sono stato/-a*.",
      table: {
        head: ['essere', 'stare', 'avere'],
        rows: [
          ['Sono insegnante.', 'Sto bene, grazie.', "Ho trent'anni."],
          ['È di Palermo.', 'Oggi sto a casa.', 'Ho fame e sete.'],
          ['Il tavolo è di legno.', 'I bambini stanno zitti.', 'Hai ragione.'],
          ['Siamo in ufficio.', 'Stiamo mangiando.', 'Abbiamo freddo.'],
        ],
      },
    },
    {
      heading: 'Bedeutungswechsel',
      body: 'Ähnliche Sätze, anderer Sinn – das Verb entscheidet:',
      examples: [
        { it: 'Luca è buono.', de: 'Luca ist ein guter Mensch.' },
        { it: 'Luca sta buono.', de: 'Luca ist brav (verhält sich ruhig).' },
        { it: 'La minestra è calda.', de: 'Die Suppe ist heiß.' },
        { it: 'Ho caldo.', de: 'Mir ist warm.' },
        { it: 'Sono malato.', de: 'Ich bin krank.' },
        { it: 'Sto male.', de: 'Mir geht es schlecht.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a2-se-1', type: 'choice', prompt: 'Mio fratello ___ medico.', options: ['è', 'sta'], answer: 0, explanation: 'Beruf → essere.' },
    { id: 'g-a2-se-2', type: 'choice', prompt: 'Ciao Anna, come ___ oggi?', options: ['sei', 'stai'], answer: 1, explanation: 'Befinden → stare: Come stai? „Come sei?“ fragt nach Aussehen oder Charakter.' },
    { id: 'g-a2-se-3', type: 'gap', text: 'Non mangio adesso, perché non ___ fame.', answers: [['ho']], explanation: 'Hunger haben → avere fame.' },
    { id: 'g-a2-se-4', type: 'choice', prompt: 'Mia figlia ___ dieci anni.', options: ['ha', 'è'], answer: 0, explanation: 'Alter → avere: „Sie hat zehn Jahre.“' },
  ],
};
