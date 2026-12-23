import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-riflessivi',
  level: 'A1',
  title: 'Reflexive Verben & Tagesablauf',
  summary: 'Verben mit „-si“ im Infinitiv (alzarsi, lavarsi …) brauchen ein Reflexivpronomen vor der konjugierten Form.',
  sections: [
    {
      heading: 'Formen',
      body: 'Das Pronomen steht **vor** dem konjugierten Verb. Das Verb selbst wird normal konjugiert. Nicht jedes ist auch im Deutschen reflexiv: *alzarsi* = aufstehen, *svegliarsi* = aufwachen, *chiamarsi* = heißen, *addormentarsi* = einschlafen.',
      table: {
        head: ['', 'alzarsi', 'vestirsi'],
        rows: [
          ['io', 'mi alzo', 'mi vesto'],
          ['tu', 'ti alzi', 'ti vesti'],
          ['lui/lei/Lei', 'si alza', 'si veste'],
          ['noi', 'ci alziamo', 'ci vestiamo'],
          ['voi', 'vi alzate', 'vi vestite'],
          ['loro', 'si alzano', 'si vestono'],
        ],
      },
    },
    {
      heading: 'Mit Infinitiv',
      body: 'Mit Modalverb darf das Pronomen **davor** oder **angehängt** stehen (der Infinitiv verliert dann sein -e) – es muss zur Person passen: *Voglio alzarmi presto. = Mi voglio alzare presto.*',
      examples: [
        { it: 'Mi sveglio alle sette e mi lavo.', de: 'Ich wache um sieben auf und wasche mich.' },
        { it: 'I miei figli si addormentano alle nove.', de: 'Meine Kinder schlafen um neun ein.' },
        { it: 'Devo vestirmi.', de: 'Ich muss mich anziehen.' },
      ],
    },
    {
      heading: 'Tagesablauf: nützliche Wörter',
      body: 'la mattina · il pomeriggio · la sera · presto · tardi · prima · poi · dopo · alle otto · dal lunedì al venerdì · tutti i giorni',
    },
  ],
  exercises: [
    { id: 'g-a1-rf-1', type: 'gap', text: 'Io ___ alzo alle sette.', answers: [['mi']] },
    { id: 'g-a1-rf-2', type: 'gap', text: 'Mio fratello ___ (lavarsi) la sera.', answers: [['si lava']] },
    { id: 'g-a1-rf-3', type: 'gap', text: 'Noi ___ (addormentarsi) tardi il sabato.', answers: [['ci addormentiamo']] },
    { id: 'g-a1-rf-4', type: 'choice', prompt: 'A che ora ___ di solito? (tu, svegliarsi)', options: ['ti svegli', 'si svegli', 'ci svegli', 'svegli ti'], answer: 0 },
    { id: 'g-a1-rf-5', type: 'order', prompt: 'Ich stehe um acht Uhr auf.', words: ['Mi', 'alzo', 'alle', 'otto'], alts: [['Alle', 'otto', 'mi', 'alzo']] },
    { id: 'g-a1-rf-6', type: 'translate', direction: 'de-it', prompt: 'Sie waschen sich am Morgen.', answers: ['Si lavano la mattina', 'Si lavano di mattina', 'Si lavano al mattino', 'La mattina si lavano', 'Loro si lavano la mattina'] },
  ],
};
