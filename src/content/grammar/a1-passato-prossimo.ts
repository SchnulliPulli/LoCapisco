import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-passato-prossimo',
  level: 'A1',
  title: 'Passato prossimo: Einstieg',
  summary: 'Die Vergangenheit der gesprochenen Sprache – wie das deutsche Perfekt. Bildung: avere oder essere + Partizip.',
  sections: [
    {
      heading: 'Bildung',
      body: 'Präsens von **avere** (oder **essere**) + Partizip. Mit avere bleibt das Partizip normalerweise unverändert.\n- -are → **-ato** (parlare → parlato)\n- -ere → **-uto** (vendere → venduto)\n- -ire → **-ito** (dormire → dormito)',
      table: {
        head: ['', 'mit avere', 'mit essere'],
        rows: [
          ['io', 'ho lavorato', 'sono andato/-a'],
          ['tu', 'hai mangiato', 'sei andato/-a'],
          ['lui/lei/Lei', 'ha venduto', 'è andato/-a'],
          ['noi', 'abbiamo parlato', 'siamo andati/-e'],
          ['voi', 'avete dormito', 'siete andati/-e'],
          ['loro', 'hanno finito', 'sono andati/-e'],
        ],
      },
    },
    {
      heading: 'avere oder essere?',
      body: '- **avere**: die meisten Verben, vor allem mit Objekt (*Ho mangiato una pizza*).\n- **essere**: Verben der Bewegung von A nach B und der Veränderung (*andare, venire, arrivare, partire, tornare, uscire, nascere*), *essere, stare, restare* und **alle reflexiven Verben**. Das Partizip richtet sich dann nach dem Subjekt: *Anna è andata, Marco è andato, le ragazze sono andate*.\n\nMeist hilft das Deutsche: „ich **bin** gegangen“ → *sono andato/-a*.',
    },
    {
      heading: 'Unregelmäßige Partizipien',
      body: 'fare → **fatto** · dire → **detto** · vedere → **visto** · scrivere → **scritto** · aprire → **aperto** · mettere → **messo** · prendere → **preso** · leggere → **letto** · bere → **bevuto** · venire → **venuto** · essere → **stato**',
    },
    {
      heading: 'Gebrauch & Signalwörter',
      body: "- Abgeschlossene Handlungen in der Vergangenheit: *oggi, stamattina, ieri, questa settimana, l'anno scorso*\n- Erfahrungen: *mai, già, non … ancora* – sie stehen **zwischen** Hilfsverb und Partizip: *Non ho ancora mangiato.*\n- Reflexive: Pronomen vor essere → *Mi sono alzato/-a presto.*\n\n**Region:** Im Norden und in der Alltagssprache steht fast immer dieses Tempus; in Teilen Süditaliens und in der Literatur hört und liest man auch das Passato remoto (*andai*).",
      examples: [
        { it: 'Oggi ho fatto colazione in un bar.', de: 'Heute habe ich in einer Bar gefrühstückt.' },
        { it: 'Hai già fatto i compiti? – Non ancora.', de: 'Hast du schon die Hausaufgaben gemacht? – Noch nicht.' },
        { it: 'Questa settimana siamo andati due volte al cinema.', de: 'Diese Woche sind wir zweimal ins Kino gegangen.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-pp-1', type: 'gap', text: 'Oggi io ___ (lavorare) molto.', answers: [['ho lavorato']] },
    { id: 'g-a1-pp-2', type: 'gap', text: 'Stamattina loro ___ (mangiare) a casa.', answers: [['hanno mangiato']] },
    { id: 'g-a1-pp-3', type: 'gap', text: "Ieri ___ (tu, scrivere) l'e-mail?", answers: [['hai scritto']] },
    { id: 'g-a1-pp-4', type: 'gap', text: 'Noi ___ (fare) la spesa.', answers: [['abbiamo fatto']] },
    { id: 'g-a1-pp-5', type: 'gap', text: 'Oggi lei ___ (alzarsi) alle sei.', answers: [['si è alzata']], explanation: 'Reflexive Verben bilden das Passato prossimo mit essere; lei → alzata.' },
    { id: 'g-a1-pp-6', type: 'choice', prompt: 'Welches Partizip ist richtig? „vedere“', options: ['vedito', 'visto', 'veduo', 'viso'], answer: 1 },
    { id: 'g-a1-pp-7', type: 'translate', direction: 'de-it', prompt: 'Ich habe noch nicht gefrühstückt.', answers: ['Non ho ancora fatto colazione', 'Non ho fatto ancora colazione', 'Ancora non ho fatto colazione'], explanation: 'frühstücken = fare colazione; ancora steht zwischen Hilfsverb und Partizip.' },
  ],
};
