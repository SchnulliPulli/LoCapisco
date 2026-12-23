import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b1-congiuntivo-presente',
  level: 'B1',
  title: 'Congiuntivo presente',
  summary: 'Der Modus für Wunsch, Zweifel, Meinung, Gefühl und Wertung – nicht für Fakten.',
  sections: [
    {
      heading: 'Bildung',
      body: "- Verben auf **-are**: Endung **-i** (*parli*) · Verben auf **-ere** und **-ire**: Endung **-a** (*prenda, dorma*)\n- Verben mit **-isc-** behalten es: *finisca, finiamo, finiate, finiscano*\n- **io, tu und lui/lei** sind gleich – deshalb steht das Pronomen oft dabei: *che tu venga*\n- **noi** immer **-iamo**, **voi** immer **-iate** (alle Verbgruppen)\n- *-care/-gare* bekommen ein **h**: *che io cerchi, che tu paghi*",
      table: {
        head: ['', 'parlare', 'prendere', 'dormire', 'finire'],
        rows: [
          ['che io', 'parli', 'prenda', 'dorma', 'finisca'],
          ['che tu', 'parli', 'prenda', 'dorma', 'finisca'],
          ['che lui/lei/Lei', 'parli', 'prenda', 'dorma', 'finisca'],
          ['che noi', 'parliamo', 'prendiamo', 'dormiamo', 'finiamo'],
          ['che voi', 'parliate', 'prendiate', 'dormiate', 'finiate'],
          ['che loro', 'parlino', 'prendano', 'dormano', 'finiscano'],
        ],
      },
    },
    {
      heading: 'Unregelmäßig (Auswahl)',
      body: 'essere → *sia* (siamo, siate, siano), avere → *abbia* (abbiamo, abbiate, abbiano), stare → *stia*, dare → *dia*, sapere → *sappia*.\n\nViele andere folgen der **io-Form des Presente** (-o → -a): vado → *vada*, vengo → *venga*, faccio → *faccia*, dico → *dica*, posso → *possa*, voglio → *voglia*, esco → *esca*, tengo → *tenga*, rimango → *rimanga*. **dovere** → *debba*.',
    },
    {
      heading: 'Wann Congiuntivo?',
      body: "Nach **che**, wenn der Hauptsatz etwas **Subjektives** ausdrückt:\n- **Wunsch/Wille:** *voglio che tu venga*\n- **Gefühl:** *sono contento che tu stia bene*\n- **Meinung/Zweifel:** *penso che sia tardi, dubito che sia vero*\n- **Unpersönliche Ausdrücke:** *è importante che studiate, bisogna che tu dorma*\n- **Hoffnung:** *spero che faccia bel tempo*\n\n**Achtung:** Auch das bejahte *penso / credo che* verlangt den Congiuntivo: *Credo che lui abbia ragione.*\n\n**Wichtig:** Gleiches Subjekt → Infinitiv (*Voglio uscire · Spero di venire*), Subjektwechsel → che + Congiuntivo (*Voglio che tu esca*).",
      examples: [
        { it: 'Spero che tu faccia buon viaggio.', de: 'Ich hoffe, du hast eine gute Reise.' },
        { it: 'Non credo che venga.', de: 'Ich glaube nicht, dass er kommt.' },
        { it: 'So che viene.', de: 'Ich weiß, dass er kommt. (Indikativ – sicheres Wissen!)' },
      ],
    },
  ],
  exercises: [
    { id: 'g-b1-sp-1', type: 'gap', text: 'Voglio che tu ___ (venire) alla mia festa.', answers: [['venga']] },
    { id: 'g-b1-sp-2', type: 'choice', prompt: 'È importante che (noi) ___ presto.', options: ['arriviate', 'arriviamo', 'arrivare', 'arriveremo'], answer: 1, explanation: 'noi im Congiuntivo: -iamo.' },
    { id: 'g-b1-sp-3', type: 'choice', prompt: 'Non credo che lui ___ ragione.', options: ['ha', 'abbia', 'aveva', 'avrà'], answer: 1, explanation: '(Non) credere che → Congiuntivo.' },
    { id: 'g-b1-sp-4', type: 'gap', text: 'Speriamo che domani ___ (fare) bel tempo.', answers: [['faccia']] },
    { id: 'g-b1-sp-5', type: 'translate', direction: 'de-it', prompt: 'Ich will, dass du mir hilfst.', answers: ['Voglio che (tu) mi aiuti'] },
  ],
};
