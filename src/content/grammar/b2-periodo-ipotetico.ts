import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b2-periodo-ipotetico',
  level: 'B2',
  title: 'Bedingungssätze (se-Sätze)',
  summary: 'Reale, irreale und unmögliche Bedingungen – und die Regel „nie Condizionale nach se“.',
  sections: [
    {
      heading: 'Die drei Typen',
      body: 'Nach **se** (wenn, falls) steht nie der Condizionale und nie der Congiuntivo presente. Das Futur ist dagegen möglich, wenn auch der Hauptsatz im Futur steht: *Se verrai, ti aspetterò.*',
      table: {
        head: ['Typ', 'se-Satz', 'Hauptsatz', 'Beispiel'],
        rows: [
          ['I – real', 'Presente / Futuro', 'Presente / Futuro / Imperativo', 'Se piove, restiamo a casa.'],
          ['II – irreal (Gegenwart/Zukunft)', 'Congiuntivo imperfetto', 'Condizionale presente', 'Se avessi tempo, viaggerei.'],
          ['III – unmöglich (Vergangenheit)', 'Congiuntivo trapassato', 'Condizionale passato', "Se avesse studiato, avrebbe superato l'esame."],
        ],
      },
    },
    {
      heading: 'Gemischte Typen & Varianten',
      body: "*Se avessi studiato medicina, ora sarei medico.* (Vergangenheit → Gegenwart)\n\nUmgangssprachlich ersetzt das Imperfetto den Typ III: *Se lo sapevo, non venivo.* In geschriebenen Texten vermeiden.\n\nAlternativen: **come se** + Cong. (*parla come se sapesse tutto*), **a + Infinitiv** (*A saperlo, ti avrei avvisato*), **Gerundio** (*Avendo tempo, verrei*), **a meno che non / purché / a patto che** + Cong.\n\nNicht verwechseln: Nur das **indirekte** *se* (ob) erlaubt den Condizionale: *Non so se verrebbe.*",
    },
  ],
  exercises: [
    { id: 'g-b2-co-1', type: 'gap', text: 'Se io ___ (avere) più tempo, imparerei il cinese.', answers: [['avessi']] },
    { id: 'g-b2-co-2', type: 'gap', text: 'Se fossi arrivato prima, ___ (vedere, tu) Pietro.', answers: [['avresti visto', 'avresti veduto']] },
    { id: 'g-b2-co-3', type: 'choice', prompt: 'Se ___ di più, non saresti così stanco.', options: ['dormirai', 'dormi', 'dormissi', 'dormiresti'], answer: 2 },
    { id: 'g-b2-co-4', type: 'choice', prompt: 'Parla ___ sapesse tutto.', options: ['come se', 'se come', 'come che', 'anche se'], answer: 0 },
  ],
};
