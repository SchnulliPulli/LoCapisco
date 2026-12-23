import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'a1-luogo-strada', level: 'A1', title: "c'è vs. essere, Orte & Wegbeschreibung",
  summary: "c'è / ci sono = etwas Unbestimmtes existiert, essere = etwas Bestimmtes befindet sich. Dazu andare, dovere/bisogna und Weganweisungen.",
  sections: [
    {
      heading: "c'è oder essere?",
      body: "- **c'è** (Sg.) / **ci sono** (Pl.) – „es gibt“, mit **unbestimmten** Angaben: *Nel mio quartiere c'è un parco. Ci sono molti bar.* Verneinung: *Non c'è nessuna banca.*\n- **essere**: Wo ist etwas **Bestimmtes**? *Il mercato è in via Garibaldi.* / *Dov'è la stazione?*\n- **avere**: Was hat die Stadt? *La mia città ha una cattedrale.*\n\nSo beschreibst du eine Stadt: **Com'è?** (Eigenschaft) – **Dov'è?** (Lage) – **Che cosa c'è?** (Was gibt es dort?)",
      examples: [
        { it: "Palermo è molto bella ed è in Sicilia. C'è una cattedrale famosa.", de: 'Palermo ist sehr schön und liegt auf Sizilien. Es gibt dort eine berühmte Kathedrale.' },
      ],
    },
    {
      heading: 'Ortsangaben',
      body: "davanti a · dietro · sotto · sopra / su · tra (fra) · a destra di / a sinistra di · vicino a · lontano da · accanto a · di fronte a · in centro · al nord / al sud / a est / a ovest.\n\n**a, di, da, in, su** verschmelzen mit dem Artikel: *vicino **al** parco, a destra **della** banca, lontano **dalla** stazione*.",
    },
    {
      heading: 'Den Weg beschreiben',
      body: "Aufmerksamkeit holen: *Scusa / Senti* (tu), *Scusi / Senta* (Lei).\n\n- **andare sempre dritto**, **girare a destra / a sinistra**, **attraversare la strada**, **prendere la prima (strada) a destra**, **fino al semaforo**.\n- **dovere + Infinitiv**: *Devi attraversare la piazza.* / **bisogna + Infinitiv** (man muss): *Bisogna girare a sinistra.*\n- Pläne: Für die Zukunft reicht meist das Präsens mit Zeitangabe: *A Natale vado in Italia.*\n- Fortbewegung: **andare in** bicicletta / autobus / macchina / treno / metro, aber **andare a piedi**.",
      table: {
        head: ['andare', ''],
        rows: [['io vado', 'noi andiamo'], ['tu vai', 'voi andate'], ['lui/lei va', 'loro vanno']],
      },
    },
  ],
  exercises: [
    { id: 'g-a1-lc-1', type: 'choice', prompt: 'Nel mio quartiere ___ molti bar.', options: ["c'è", 'ci sono', 'sono', 'è'], answer: 1, explanation: 'Unbestimmt und Plural → ci sono.' },
    { id: 'g-a1-lc-2', type: 'choice', prompt: 'Il supermercato ___ accanto alla banca.', options: ["c'è", 'è', 'ha', 'ci sono'], answer: 1, explanation: 'Lage von etwas Bestimmtem → essere.' },
    { id: 'g-a1-lc-3', type: 'gap', text: 'Per arrivare alla stazione ___ (tu, andare) sempre dritto.', answers: [['vai']] },
    { id: 'g-a1-lc-4', type: 'gap', text: "Vado all'università ___ piedi.", answers: [['a']] },
    { id: 'g-a1-lc-5', type: 'gap', text: 'Vado in ufficio ___ autobus.', answers: [['in']] },
    { id: 'g-a1-lc-6', type: 'translate', direction: 'de-it', prompt: 'Entschuldigung, gibt es hier in der Nähe eine Apotheke?', answers: ["Scusi, c'è una farmacia qui vicino?", "Scusa, c'è una farmacia qui vicino?", "Scusi, c'è una farmacia vicino?", "Scusi, c'è una farmacia da queste parti?", "Scusa, c'è una farmacia da queste parti?", "Mi scusi, c'è una farmacia qui vicino?", "Scusi, qui vicino c'è una farmacia?"] },
    { id: 'g-a1-lc-7', type: 'translate', direction: 'de-it', prompt: 'Nächsten Sommer fahre ich nach Sizilien.', answers: ["L'estate prossima vado in Sicilia", 'La prossima estate vado in Sicilia', "Vado in Sicilia l'estate prossima", 'Vado in Sicilia la prossima estate', "L'estate prossima andrò in Sicilia", 'La prossima estate andrò in Sicilia'], explanation: 'Pläne kann man mit Präsens + Zeitangabe ausdrücken; Regionen und große Inseln: in Sicilia.' },
  ],
};
