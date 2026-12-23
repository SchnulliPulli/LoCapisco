import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-piacere',
  level: 'A1',
  title: 'piacere & Verben wie piacere',
  summary: 'Vorlieben ausdrücken: Bei piacere ist das Ding das Subjekt, die Person steht im Dativ (mi, ti, gli …).',
  sections: [
    {
      heading: 'Das Prinzip',
      body: 'Wörtlich heißt *mi piace il caffè* „der Kaffee gefällt mir“. Das Verb richtet sich nach dem, **was gefällt**:\n- Singular oder Infinitiv → **piace**\n- Plural → **piacciono**',
      table: {
        head: ['Person', 'Pronomen', 'Beispiel'],
        rows: [
          ['io (a me)', 'mi', 'Mi piace la musica.'],
          ['tu (a te)', 'ti', 'Ti piacciono i gatti.'],
          ['lui (a lui, a Marco …)', 'gli', 'Gli piace il mare.'],
          ['lei / Lei (a lei, ad Anna …)', 'le / Le', 'Le piace ballare.'],
          ['noi (a noi)', 'ci', 'Ci piace viaggiare.'],
          ['voi (a voi)', 'vi', 'Vi piacciono i film?'],
          ['loro (a loro, ai miei genitori …)', 'gli', 'Gli piace la campagna.'],
        ],
      },
    },
    {
      heading: 'a + Person',
      body: 'Nennst du die Person mit **a**, entfällt das Pronomen: *Ad Anna piace ballare.* · *Ai miei genitori piace la campagna.* · *A me piace il tè.* Verneinung: *Non mi piace …* / *A me non piace …*',
    },
    {
      heading: 'Verstärken und widersprechen',
      body: "- Stärker: *Mi piace molto / tantissimo*; oder **adorare** (*Adoro il cioccolato* – hier ist die Person Subjekt).\n- Lust auf etwas: **mi va** (*Ti va un caffè?*). Genauso gebaut: *mi interessa, mi serve, mi manca*.\n- Vorliebe: **preferire** (*Preferisco il tè.*) – die Person ist Subjekt.\n- Antworten: *Anche a me.* / *Neanche a me.* / *A me sì.* / *A me no.*",
      examples: [
        { it: '– Mi piace molto il cinema. – Anche a me.', de: '– Ich mag Kino sehr. – Ich auch.' },
        { it: '– Non mi piace alzarmi presto. – Neanche a me.', de: '– Ich stehe nicht gern früh auf. – Ich auch nicht.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-gu-1', type: 'choice', prompt: "Mi ___ i film d'avventura.", options: ['piace', 'piacciono', 'piaccio', 'piaci'], answer: 1 },
    { id: 'g-a1-gu-2', type: 'gap', text: 'Mio fratello è sempre in piscina: ___ piace nuotare. (ihm)', answers: [['gli']] },
    { id: 'g-a1-gu-3', type: 'gap', text: 'Ragazzi, ___ piace viaggiare in treno? (euch)', answers: [['vi']] },
    { id: 'g-a1-gu-4', type: 'choice', prompt: 'Non mi piace il freddo. – ___ a me.', options: ['Anche', 'Neanche', 'Sì', 'Molto'], answer: 1 },
    { id: 'g-a1-gu-5', type: 'translate', direction: 'de-it', prompt: 'Mir gefällt die Stadt.', answers: ['Mi piace la città', 'La città mi piace', 'A me piace la città'] },
    { id: 'g-a1-gu-6', type: 'translate', direction: 'de-it', prompt: 'Meinen Eltern gefallen die Berge.', answers: ['Ai miei genitori piacciono le montagne', 'Ai miei genitori piace la montagna', 'Ai miei piacciono le montagne', 'Ai miei piace la montagna'], explanation: 'a + i = ai; nach „ai miei genitori“ steht kein zusätzliches Pronomen.' },
  ],
};
