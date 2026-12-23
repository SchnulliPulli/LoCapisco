import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-pronomi-diretti', level: 'A1', title: 'lo, la, li, le & unpersönliches „si“',
  summary: 'Direkte Objektpronomen ersetzen Dinge und Personen; „si + 3. Person“ entspricht deutschem „man“.',
  sections: [
    {
      heading: 'Direkte Objektpronomen (Akkusativ)',
      body: "Sie ersetzen das, was du **kaufst, isst, siehst, kennst …** (Wen oder was?). Vor Vokal und h werden lo/la oft zu **l'**: *l'ascolto, l'ho visto*. Bei li und le nie.",
      table: {
        head: ['Person', 'Pronomen'],
        rows: [
          ['mich / dich', 'mi / ti'],
          ['ihn, es (m.) / sie, es (f.)', 'lo / la'],
          ['Sie (höflich)', 'La'],
          ['uns / euch', 'ci / vi'],
          ['sie (m. Pl.) / sie (f. Pl.)', 'li / le'],
        ],
      },
    },
    {
      heading: 'Stellung',
      body: '- **vor dem konjugierten Verb**: *Il caffè lo prendo con il latte. Non lo compro.*\n- **hinten an den Infinitiv, der sein -e verliert (oder vor das Modalverb)**: *Non voglio comprarlo.* = *Non lo voglio comprare.*\n- Personen genauso, ohne Präposition: *Marco conosce Rosa → Marco la conosce.*',
      examples: [
        { it: 'Le olive? Le vuoi verdi o nere?', de: 'Die Oliven? Willst du sie grün oder schwarz?' },
        { it: 'Michele compra i jeans. Michele li compra.', de: 'Michele kauft die Jeans. Michele kauft sie.' },
      ],
    },
    {
      heading: 'si + 3. Person (man)',
      body: '*si* + Verb in der 3. Person: Singular, wenn das Ding im Singular steht (oder keins genannt wird), **Plural**, wenn es im Plural steht.',
      examples: [
        { it: 'In Germania si beve molta birra.', de: 'In Deutschland trinkt man viel Bier.' },
        { it: 'Alle feste si bevono molte birre.', de: 'Auf Festen werden viele Biere getrunken.' },
        { it: 'In questa regione si parlano due lingue.', de: 'In dieser Region werden zwei Sprachen gesprochen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-po-1', type: 'gap', text: 'La camicia blu: Michele ___ compra.', answers: [['la']] },
    { id: 'g-a1-po-2', type: 'gap', text: 'I jeans: non ___ voglio comprare.', answers: [['li']] },
    { id: 'g-a1-po-3', type: 'translate', direction: 'de-it', prompt: 'Den Pullover will ich nicht kaufen. (Pronomen hinten)', answers: ['Non voglio comprarlo', '(Il maglione), non voglio comprarlo', 'Il maglione non voglio comprarlo'] },
    { id: 'g-a1-po-4', type: 'gap', text: 'Rosa? Agostino ___ conosce bene.', answers: [['la']] },
    { id: 'g-a1-po-5', type: 'choice', prompt: 'In Italia ___ mangia spesso la pasta. (man)', options: ['si', 'lo', 'mi', 'ci'], answer: 0 },
    { id: 'g-a1-po-6', type: 'choice', prompt: 'La mattina, nei bar, ___ molti cappuccini. (man trinkt)', options: ['si beve', 'si bevono', 'si bevi', 'bevono si'], answer: 1 },
  ],
};
