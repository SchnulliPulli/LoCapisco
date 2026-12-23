import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-essere-avere-stare',
  level: 'A1',
  title: "essere, avere, stare und c'è / ci sono",
  summary: 'Die wichtigsten Verben für Vorstellen, Beschreiben und Orte. Alle sind unregelmäßig.',
  sections: [
    {
      heading: 'Die Formen',
      body: 'Lerne diese Formen auswendig – du brauchst sie in jedem Gespräch. Das **h** in *ho, hai, ha, hanno* ist stumm.',
      table: {
        head: ['', 'essere', 'avere', 'stare'],
        rows: [
          ['io', 'sono', 'ho', 'sto'],
          ['tu', 'sei', 'hai', 'stai'],
          ['lui/lei/Lei', 'è', 'ha', 'sta'],
          ['noi', 'siamo', 'abbiamo', 'stiamo'],
          ['voi', 'siete', 'avete', 'state'],
          ['loro', 'sono', 'hanno', 'stanno'],
        ],
      },
    },
    {
      heading: 'Wann welches Verb?',
      body: '- **essere** = sein: Name, Herkunft, Beruf, Eigenschaft, Zustand (*sono stanca*) und Ort (*sono a casa*).\n- **avere** = haben: Besitz, Familie, **Alter** (*ho 20 anni* – nicht „ich bin 20“) und Empfindungen: *ho fame, ho sete, ho freddo, ho caldo, ho sonno*.\n- **stare**: Befinden (*Come stai? – Sto bene.*) und „bleiben“ (*Stasera sto a casa*).',
      examples: [
        { it: 'Sono Marta e sono di Verona.', de: 'Ich bin Marta und komme aus Verona.' },
        { it: 'Mio fratello è medico.', de: 'Mein Bruder ist Arzt.' },
        { it: 'Come stai? – Sto bene, ma sono stanca.', de: 'Wie geht’s dir? – Mir geht es gut, aber ich bin müde.' },
        { it: 'Ho due fratelli e ho trent\'anni.', de: 'Ich habe zwei Geschwister und bin dreißig.' },
      ],
    },
    {
      heading: "c'è oder è?",
      body: "**c'è** (Singular) und **ci sono** (Plural) heißen „es gibt“. Sie stehen mit *unbestimmten* Dingen – ein, zwei, viele, kein.\n**è / sono** steht mit *bestimmten* Dingen – der, die, mein, dieser: Wo ist das?",
      examples: [
        { it: "Nella mia via c'è una farmacia e ci sono due banche.", de: 'In meiner Straße gibt es eine Apotheke und zwei Banken.' },
        { it: 'La farmacia è accanto alla banca.', de: 'Die Apotheke ist neben der Bank.' },
        { it: "C'è un supermercato qui vicino?", de: 'Gibt es hier in der Nähe einen Supermarkt?' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-set-1', type: 'gap', text: 'Noi ___ di Berlino.', answers: [['siamo']] },
    { id: 'g-a1-set-2', type: 'gap', text: 'Quanti anni ___ (tu)?', answers: [['hai']], explanation: 'Das Alter wird mit avere ausgedrückt.' },
    { id: 'g-a1-set-3', type: 'choice', prompt: 'La cattedrale ___ in piazza.', options: ['ha', 'è', "c'è", 'ci sono'], answer: 1, explanation: 'Ort eines bestimmten Gebäudes → essere.' },
    { id: 'g-a1-set-4', type: 'choice', prompt: 'Nel mio quartiere ___ un parco molto grande.', options: ['ha', 'è', "c'è", 'ci sono'], answer: 2, explanation: "Unbestimmt („ein Park“), Singular → c'è." },
    { id: 'g-a1-set-5', type: 'gap', text: 'I miei genitori ___ molto simpatici, ma oggi non ___ bene.', answers: [['sono'], ['stanno']], explanation: 'Eigenschaft → essere; Befinden (stare bene) → stare.' },
    { id: 'g-a1-set-6', type: 'translate', direction: 'de-it', prompt: 'Ich habe einen Bruder und eine Schwester.', answers: ['Ho un fratello e una sorella', 'Io ho un fratello e una sorella'] },
  ],
  related: ['a2-essere-stare-avere'],
};
