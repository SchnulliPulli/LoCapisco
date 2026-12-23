import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-articoli', level: 'A1', title: 'Artikel, Genus & Plural',
  summary: "il/lo/l'/la/i/gli/le, un/uno/una/un' – dazu die weibliche Form bei Berufen und Nationalitäten.",
  sections: [
    {
      heading: 'Artikel und Plural',
      body: "Jedes Nomen ist männlich oder weiblich – ein Neutrum gibt es nicht. Meist gilt: **-o → männlich**, **-a → weiblich**; Wörter auf **-e** können beides sein (*il cane, la notte*). Merke die Ausnahmen *il problema, il cinema* (männlich) und *la mano, la foto* (weiblich).\n\nIm Plural wechselt der Endvokal: **-o → -i**, **-a → -e**, **-e → -i** (*il libro → i libri*, *la casa → le case*, *il cane → i cani*). Wörter mit **betontem Endvokal** oder auf **Konsonant** bleiben gleich: *la città → le città*, *il bar → i bar*.\n\nWelcher Artikel passt, entscheidet der **Anfang des nächsten Wortes**: **lo / gli / uno** stehen vor s + Konsonant, z, gn, ps, y; **l'** steht vor Vokal.",
      table: {
        head: ['', 'männlich', 'männlich vor s+Kons., z …', 'vor Vokal', 'weiblich'],
        rows: [
          ['bestimmt Sg.', 'il libro', 'lo zaino, lo studente', "l'amico, l'amica", 'la casa'],
          ['bestimmt Pl.', 'i libri', 'gli zaini, gli studenti', 'gli amici, le amiche', 'le case'],
          ['unbestimmt Sg.', 'un libro', 'uno zaino, uno studente', "un amico, un'amica", 'una casa'],
          ['unbestimmt Pl.', 'dei libri', 'degli zaini, degli studenti', 'degli amici, delle amiche', 'delle case'],
        ],
      },
    },
    {
      heading: 'Weibliche Form: Berufe und Nationalitäten',
      body: "- **-o → -a**: *il cuoco → la cuoca*, *russo → russa*\n- **-tore → -trice**: *l'attore → l'attrice*; einzelne auf **-essa**: *il professore → la professoressa*, *lo studente → la studentessa*\n- **-ista / -ante / -e bleiben oft gleich**: *il tassista – la tassista*, *il cantante – la cantante*, *francese* (er und sie)\n- Adjektive auf **-e** haben nur zwei Formen: *un ragazzo interessante – una ragazza interessante – ragazzi interessanti*\n- Plural mit eingeschobenem h, damit der k-Laut bleibt: *tedesco → tedeschi*, *tedesca → tedesche*. Aber: *austriaco → austriaci*.",
      examples: [
        { it: 'Io sono tedesca, di Monaco di Baviera.', de: 'Ich bin Deutsche, aus München.' },
        { it: 'I miei amici sono italiani.', de: 'Meine Freunde sind Italiener.' },
      ],
    },
  ],
  exercises: [
    { id: 'g-a1-art-1', type: 'choice', prompt: '___ problema è difficile.', options: ['Il', 'La', 'Lo', 'I'], answer: 0, explanation: 'problema endet auf -a, ist aber männlich: il problema.' },
    { id: 'g-a1-art-2', type: 'gap', text: "l'università → le ___", answers: [['università']], explanation: 'Wörter mit betontem Endvokal bleiben im Plural gleich.' },
    { id: 'g-a1-art-3', type: 'gap', text: 'lo zaino → gli ___', answers: [['zaini']] },
    { id: 'g-a1-art-4', type: 'gap', text: 'il professore → la ___', answers: [['professoressa']] },
    { id: 'g-a1-art-5', type: 'gap', text: 'tedesco → tedesca → (Plural, männlich) ___', answers: [['tedeschi']], explanation: 'Das h hält den k-Laut: tedeschi.' },
    { id: 'g-a1-art-6', type: 'choice', prompt: 'il tassista → ...', options: ['la tassisto', 'la tassista', 'la tassiste', 'lo tassista'], answer: 1 },
    { id: 'g-a1-art-7', type: 'translate', direction: 'de-it', prompt: 'Sie ist Italienerin und Ärztin.', answers: ['È italiana e medica', 'È italiana e medico', 'È italiana ed è medica', 'È italiana ed è medico', 'È italiana e fa il medico', 'È italiana e fa la dottoressa'], explanation: 'Beim Beruf steht nach essere kein Artikel. Für Ärztinnen hört man sowohl „medico“ als auch „medica“.' },
  ],
};
