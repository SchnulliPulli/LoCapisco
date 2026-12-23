import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const reduplicativas: GrammarTopic = {
  id: 'c2-congiuntivo-reduplicativo', level: 'C2', title: 'Costi quel che costi: reduplikative Strukturen & il fatto che',
  summary: 'Feste Congiuntivo-Muster der Hochsprache: costi quel che costi, sia come sia, che piaccia o no; qualunque/chiunque/dovunque + Congiuntivo; il fatto che + Congiuntivo; vorangestellter che-Satz.',
  related: ['c1-concessive', 'c1-congiuntivo-sfumature', 'c2-retorica'],
  sections: [
    {
      heading: 'Verb + Relativwort + gleiches Verb',
      body: "Bedeutet „egal, was/wie/wer …“. Beide Verben stehen im **Congiuntivo** (Gegenwart/Zukunft: presente, Vergangenheit: imperfetto).\n- *Costi quel che costi*, andrò avanti. (Koste es, was es wolle)\n- *Dicano quel che dicano*, non mi importa. · *Sia come sia*, bisogna decidere.\n- *Succeda quel che succeda*, ti starò vicino. · *Vada come vada*, ci avremo provato.\n- Vergangenheit: *Costasse quel che costasse*, voleva quella casa. · *Fosse come fosse*, era tardi.\n- Mit **o no**: *Che tu voglia o no, devi andarci.* · *Ti piaccia o no, è così.* · gehoben: *volente o nolente*.\n\nDas Muster ist nur mit wenigen Verben üblich. Frei bildbar ist die Alternative mit **-unque**, ebenfalls mit Congiuntivo:\n- ***Qualunque cosa** tu dica, non cambio idea.* · ***Dovunque** tu vada, ti troverò.* · ***Chiunque** sia, non aprire.* · ***Comunque** vada, grazie.*",
    },
    {
      heading: 'il fatto che · che + Congiuntivo als Thema',
      body: "**il fatto che** und ein vorangestellter **che**-Satz als Subjekt stehen meist mit Congiuntivo, weil der Inhalt als bekannt gilt und nur bewertet wird:\n- *Il fatto che **sia** ricco non gli dà diritto a tutto.*\n- *Che tu **arrivi** tardi non è il peggio; il peggio è che non avvisi.*\nNach *il fatto che* ist der Indikativ möglich, wenn die Tatsache als real betont wird – auf C2 entscheidet der Fokus. Beim **vorangestellten** che-Satz steht im gepflegten Stil immer der Congiuntivo, auch wenn dasselbe Verb sonst den Indikativ verlangt: *So che è partito* → *Che **sia** partito, lo so.*",
      examples: [
        { it: 'Che piova o no, la partita si gioca.', de: 'Ob es regnet oder nicht – das Spiel findet statt.' },
        { it: 'Chiunque fosse, aveva la chiave.', de: 'Wer auch immer es war, er hatte den Schlüssel.' },
        { it: 'Il fatto che non abbia risposto dice già molto.', de: 'Dass sie nicht geantwortet hat, sagt schon viel.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-rd-1', 'Costi quel che ___, ti sosterrò.', [['costi']]),
    gap('g-c2-rd-2', '___ (dire, loro) quel che dicano, io mi fido di te.', [['Dicano']]),
    gap('g-c2-rd-3', 'Dovunque tu ___ (andare), portati il passaporto.', [['vada']]),
    gap('g-c2-rd-4', 'Qualunque cosa lei ___ (fare), il suo capo non era mai soddisfatto.', [['facesse']]),
    gap('g-c2-rd-5', 'Che ti ___ (piacere) o no, domani ci alziamo presto.', [['piaccia']]),
    gap('g-c2-rd-6', 'Il fatto che tu ___ (essere) giovane non significa che tu abbia torto.', [['sia']]),
    ch('g-c2-rd-7', '___ come sia, dobbiamo finire oggi.', ['È', 'Sia', 'Sarà', 'Fosse'], 1),
    ch('g-c2-rd-8', 'Che non mi ___ non mi dà fastidio; che mi menta, sì.', ['chiama', 'chiami', 'chiamerà', 'chiamava'], 1),
    tr('g-c2-rd-9', 'Egal, was passiert: wir sehen uns morgen.', ['Qualunque cosa succeda, ci vediamo domani', 'Qualunque cosa accada, ci vediamo domani', 'Qualsiasi cosa succeda, ci vediamo domani', 'Qualsiasi cosa accada, ci vediamo domani', 'Succeda quel che succeda, ci vediamo domani', 'Accada quel che accada, ci vediamo domani', 'Comunque vada, ci vediamo domani']),
    tr('g-c2-rd-10', 'Ob du willst oder nicht, du musst es unterschreiben.', ['Che tu voglia o no, devi firmarlo', 'Che tu voglia o no, lo devi firmare', 'Che tu lo voglia o no, devi firmarlo', 'Che tu lo voglia o no, lo devi firmare', 'Che tu voglia o meno, devi firmarlo', 'Che tu lo voglia o meno, devi firmarlo', 'Volente o nolente, devi firmarlo', 'Volente o nolente, lo devi firmare']),
    mt('g-c2-rd-11', 'Verbinde.', [['succeda quel che succeda', 'egal, was passiert'], ['sia come sia', 'wie dem auch sei'], ['costi quel che costi', 'koste es, was es wolle'], ['volente o nolente', 'ob man will oder nicht']]),
  ],
};

export const regimen: GrammarTopic = {
  id: 'c2-reggenze', level: 'C2', title: 'Verben und Adjektive mit fester Präposition & feine Bedeutungsunterschiede',
  summary: 'Viele Verben ändern mit der Präposition ihre Bedeutung: finire di/per, contare su/di, pensare a/di, convincere a/di, trattarsi di. Dazu Adjektive mit fester Präposition und die Frage: di + Infinitiv oder che?',
  related: ['b1-verbi-preposizione-ci-ne', 'a2-di-da-per', 'c2-modi-di-dire'],
  sections: [
    {
      heading: 'Ein Verb – viele Bedeutungen',
      table: { head: ['Verb', 'Bedeutung', 'Beispiel'], rows: [['finire di + Inf.', 'mit etwas fertig werden', 'Ho finito di mangiare.'], ['finire per + Inf.', 'schließlich etwas tun', 'Finì per accettare.'], ['contare su', 'sich verlassen auf', 'Conta su di me.'], ['contare di + Inf.', 'vorhaben', 'Conto di partire lunedì.'], ['dare su', 'hinausgehen auf', 'La finestra dà sul cortile.'], ['dare per + Adj./Partizip', 'als … betrachten', 'Lo do per perso.'], ['darsi a', 'sich widmen, verfallen', 'Si è dato alla politica.'], ['convincere a + Inf.', 'überreden, etwas zu tun', "Mi ha convinto a restare."], ['convincere di', 'von etwas überzeugen', 'Mi ha convinto della sua innocenza.'], ['trattarsi di', 'sich handeln um', 'Si tratta di un errore.']] },
      body: "Präpositionen lernt man **mit dem Verb oder Adjektiv zusammen** – nie einzeln übersetzen.\n\nAdjektive mit fester Präposition: *fiero **di**, privo **di**, consapevole **di**, capace **di** · incline **a**, restio **a**, contrario **a** · immune **da**, diverso **da** · esperto **di/in***.",
    },
    {
      heading: 'di + Infinitiv oder che?',
      body: "- **Gleiches Subjekt → di + Infinitiv**: *Penso **di avere** ragione.* · *Sono sicuro **di farcela**.* (nicht: ~~Penso che io abbia ragione~~)\n- **Anderes Subjekt → che-Satz**: *Penso **che tu abbia** ragione.* · *Sono sicuro **che verrà**.*\n- Vor *che* **fällt die Präposition di weg**: *Mi accorgo **dell'errore*** → *Mi accorgo **che** è un errore* (nicht: ~~mi accorgo di che~~).\n- Bei *a, su, da, in* braucht es eine Brücke: *Insisto **sul fatto che** …* · *Tengo **a che** tu venga* (gehoben) · *Dipende **dal fatto che** …*\n- **Nomen** werden mit *di, a, su, da, in* und Artikel verschmolzen: *Confido **nel** tuo aiuto.* · *Dipende **dal** tempo.*",
      examples: [
        { it: 'Si tratta di far partecipare tutti.', de: 'Es geht darum, alle zu beteiligen.' },
        { it: "Dopo tante discussioni, finirono per mettersi d'accordo.", de: 'Nach langem Streit einigten sie sich schließlich.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-pr-1', 'Appena finisco ___ scrivere la relazione, te la mando.', ['di', 'per', 'con', 'a'], 0),
    ch('g-c2-pr-2', 'Dopo mille esitazioni, finì ___ dimettersi.', ['di', 'per', 'a', 'da'], 1),
    ch('g-c2-pr-3', 'La mia camera dà ___ un bellissimo parco.', ['con', 'su', 'per', 'in'], 1),
    ch('g-c2-pr-4', "Siamo rimasti d'accordo ___ parlarne lunedì.", ['a', 'di', 'da', 'su'], 1),
    ch('g-c2-pr-5', 'Welcher Satz ist korrekt?', ['Penso di che tu abbia ragione.', 'Mi accorgo di che è tardi.', 'Sono sicuro che hai ragione.', 'Mi ricordo di che pioveva.'], 2),
    gap('g-c2-pr-6', 'Non preoccuparti, puoi contare ___ di noi.', [['su']]),
    gap('g-c2-pr-7', 'Non so di che cosa si ___ (trattare): me lo spieghi?', [['tratta', 'tratti']]),
    gap('g-c2-pr-8', "Perse il lavoro e si ___ all'agricoltura. (dare, Passato remoto, lui)", [['diede', 'dette']]),
    gap('g-c2-pr-9', 'Tengo molto ___ che tu venga alla festa.', [['a']]),
    tr('g-c2-pr-10', 'Ich betrachte das Thema als erledigt.', ["Do l'argomento per chiuso", "Do per chiuso l'argomento", 'Do la questione per chiusa', 'Do per chiusa la questione', "Considero chiuso l'argomento", "Considero l'argomento chiuso", 'Considero chiusa la questione', 'Considero la questione chiusa', 'Do la questione per risolta', 'Considero la questione risolta']),
    mt('g-c2-pr-11', 'Verbinde.', [['finire per', 'schließlich etwas tun'], ['finire di', 'mit etwas fertig werden'], ['contare su', 'sich verlassen auf'], ['contare di', 'vorhaben']]),
  ],
};
