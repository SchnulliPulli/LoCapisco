import type { ReadingText } from '../../types';

/** Zusätzliche eigene Lesetexte B1–C2 */
export const MORE_READINGS: ReadingText[] = [
  {
    id: 'r-b1-erasmus', level: 'B1', title: "Il mio anno di Erasmus a Napoli",
    paragraphs: [
      "Quando sono arrivato a Napoli, due anni fa, non conoscevo nessuno e il mio italiano era piuttosto elementare. I primi giorni sono stati difficili: non capivo i professori perché parlavano molto velocemente e, inoltre, per strada molte persone parlavano in napoletano.",
      "A poco a poco tutto è cambiato. Mi sono iscritto a uno scambio linguistico in un bar del centro storico, dove ho conosciuto Laura, una studentessa di Ingegneria che voleva migliorare il suo tedesco. Ci vedevamo due volte alla settimana: un'ora parlavamo in italiano e un'altra in tedesco.",
      "La cosa che mi ha sorpreso di più sono stati gli orari. In Germania cenavo alle sei e mezza; a Napoli quasi nessuno cena prima delle otto e mezza. All'inizio morivo di fame, ma alla fine mi sono abituato e ho perfino cominciato a fare un pisolino dopo pranzo.",
      "Se dovessi dare un consiglio ai futuri studenti, direi loro di non stare solo con altri stranieri. È comodo, ma così non si impara la lingua. Magari l'avessi capito prima!",
    ],
    glossary: { scambio: 'Austausch, Tandem', 'mi sono iscritto': 'ich meldete mich an', 'ci vedevamo': 'wir trafen uns', 'morivo di fame': 'ich hatte riesigen Hunger', 'fare un pisolino': 'ein Nickerchen machen' },
    questions: [
      { id: 'rq-b1x-1', type: 'choice', prompt: "Perché i primi giorni sono stati difficili?", options: ["Perché non aveva una stanza", "Perché non capiva bene e non conosceva nessuno", "Perché le lezioni erano in inglese", "Perché era malato"], answer: 1 },
      { id: 'rq-b1x-2', type: 'choice', prompt: "Come ha conosciuto Laura?", options: ["All'università", "A uno scambio linguistico", "Nel suo appartamento", "In viaggio"], answer: 1 },
      { id: 'rq-b1x-3', type: 'choice', prompt: "Che cosa lo ha sorpreso di più?", options: ["Il cibo", "Il clima", "Gli orari dei pasti", "Il prezzo degli appartamenti"], answer: 2 },
      { id: 'rq-b1x-4', type: 'choice', prompt: "Che consiglio dà?", options: ["Abitare con dei tedeschi", "Non frequentare solo stranieri", "Studiare il napoletano", "Cenare presto"], answer: 1 },
      { id: 'rq-b1x-5', type: 'gap', text: 'Se ___ (dovere) dare un consiglio, direi …', answers: [['dovessi']] },
    ],
  },
  {
    id: 'r-b2-turismo', level: 'B2', title: "Turismo: benedizione o problema?",
    paragraphs: [
      "Ogni anno milioni di visitatori arrivano in città come Venezia, Firenze o Roma. Per molte attività il turismo è la principale fonte di reddito; senza di esso, numerosi bar, alberghi e negozi dovrebbero chiudere.",
      "Tuttavia, sempre più abitanti si lamentano del fatto che i loro quartieri siano diventati parchi a tema. Gli affitti brevi hanno fatto salire i prezzi a tal punto che molte famiglie si sono dovute trasferire in periferia. «Una volta conoscevo tutti nella mia calle; adesso vedo solo valigie», racconta Rosa, che abita da quarant'anni nello stesso palazzo di Venezia.",
      "Alcuni Comuni hanno preso provvedimenti: fanno pagare una tassa di soggiorno, regolano gli affitti brevi o, come Venezia, chiedono in certi giorni un contributo d'accesso a chi viene solo in giornata. I critici avvertono che queste misure potrebbero danneggiare l'economia locale; i sostenitori, invece, affermano che, a non fare nulla, le città perderebbero proprio ciò che le rende attraenti.",
    ],
    glossary: { 'fonte di reddito': 'Einnahmequelle', 'parchi a tema': 'Freizeitparks', calle: 'Gasse in Venedig', 'tassa di soggiorno': 'Kurtaxe, Übernachtungssteuer', "contributo d'accesso": 'Eintrittsgebühr', danneggiare: 'schaden' },
    questions: [
      { id: 'rq-b2x-1', type: 'choice', prompt: "Secondo il testo, che cosa succederebbe senza il turismo?", options: ["Gli affitti scenderebbero", "Molte attività dovrebbero chiudere", "Ci sarebbero più abitanti", "Le tasse aumenterebbero"], answer: 1 },
      { id: 'rq-b2x-2', type: 'choice', prompt: "Perché molte famiglie si sono trasferite?", options: ["Per il rumore", "Per l'aumento degli affitti", "Per il clima", "Per lavoro"], answer: 1 },
      { id: 'rq-b2x-3', type: 'choice', prompt: "Che cosa intende Rosa con «vedo solo valigie»?", options: ["Che lavora in un negozio di valigie", "Che ci sono soprattutto turisti di passaggio", "Che sta per partire", "Che il suo palazzo è un albergo"], answer: 1 },
      { id: 'rq-b2x-4', type: 'choice', prompt: '„a non fare nulla“ bedeutet …', options: ['weil sie nichts tun', 'wenn man nichts täte', 'obwohl sie nichts tun', 'damit man nichts tut'], answer: 1 },
      { id: 'rq-b2x-5', type: 'choice', prompt: 'Welche Haltung hat der Text?', options: ['Klar gegen Tourismus', 'Klar für Tourismus', 'Er stellt beide Seiten dar', 'Er ironisiert die Anwohner'], answer: 2 },
    ],
  },
  {
    id: 'r-c1-sonno', level: 'C1', title: "La società che non dorme",
    paragraphs: [
      "Stando a diverse indagini, non pochi italiani dormono meno delle sette ore raccomandate. Gli esperti attribuiscono questo deficit a una miscela di fattori: orari di lavoro che si protraggono fino a sera inoltrata, cene tardive, programmi televisivi di prima serata che cominciano ormai dopo le nove e mezza e, sempre più spesso, l'uso degli schermi a letto.",
      "Lungi dall'essere una questione marginale, la mancanza di sonno comporta conseguenze di rilievo: riduce la concentrazione, favorisce gli incidenti sul lavoro e quelli stradali ed è associata a un maggior rischio di malattie cardiovascolari. Paradossalmente, in un Paese la cui immagine internazionale è legata al «dolce far niente», sono pochi quelli che nei giorni feriali possono concedersi una pennichella.",
      "Da anni si discute dell'opportunità di abolire il cambio dell'ora e di scegliere un orario unico per tutto l'anno. Chi vorrebbe mantenere l'ora solare sostiene che ciò armonizzerebbe gli orologi con il ritmo del corpo; gli scettici, invece, obiettano che, a meno che non si razionalizzino anche gli orari di lavoro, spostare le lancette servirebbe a poco.",
    ],
    glossary: { 'di rilievo': 'von Bedeutung, gewichtig', comporta: 'bringt mit sich', favorisce: 'begünstigt', pennichella: 'Mittagsschläfchen', 'ora solare': 'Winterzeit (Normalzeit)', obiettano: 'wenden ein', lancette: 'Uhrzeiger' },
    questions: [
      { id: 'rq-c1x-1', type: 'choice', prompt: "Quale causa della mancanza di sonno NON viene menzionata?", options: ["Le cene tardive", "I lunghi orari di lavoro", "Il caldo estivo", "Gli schermi a letto"], answer: 2 },
      { id: 'rq-c1x-2', type: 'choice', prompt: "Che cosa è paradossale secondo il testo?", options: ["Che gli italiani lavorino poco", "Che pochi possano fare la pennichella nel Paese del «dolce far niente»", "Che la televisione cominci presto", "Che ci siano pochi incidenti"], answer: 1 },
      { id: 'rq-c1x-3', type: 'choice', prompt: "Che cosa pensano gli scettici?", options: ["Che si debba cambiare l'ora al più presto", "Che la riforma dell'ora serva solo se cambiano anche gli orari di lavoro", "Che la pennichella andrebbe vietata", "Che il problema non esista"], answer: 1 },
      { id: 'rq-c1x-4', type: 'choice', prompt: '„la cui immagine“ bezieht sich auf …', options: ['den Mittagsschlaf', 'Italien', 'die Experten', 'die Arbeitszeiten'], answer: 1 },
      { id: 'rq-c1x-5', type: 'translate', direction: 'it-de', prompt: "Lungi dall'essere una questione marginale …", answers: ['Weit davon entfernt, eine nebensächliche Frage zu sein', 'Weit davon entfernt, eine Randfrage zu sein', 'Keineswegs eine nebensächliche Frage', 'Weit entfernt davon, eine Nebensache zu sein', 'Alles andere als eine Nebensache', 'Alles andere als eine Randfrage'] },
    ],
  },
  {
    id: 'r-c2-traduzione', level: 'C2', title: "Elogio della traduzione imperfetta",
    paragraphs: [
      "Si suol dire, con una punta di rassegnazione, che tradurre è tradire. L'adagio «traduttore, traditore» ha il pregio della concisione, ma pecca di ingiustizia: presuppone che esistano un originale intoccabile e una copia che, per forza di cose, lo degrada. Chiunque abbia tentato di volgere in un'altra lingua una lirica di Montale o una terzina di Dante sa che la questione è ben più complessa.",
      "Ogni traduzione è, a rigore, una lettura. E, come ogni lettura, illumina alcuni aspetti del testo a costo di lasciarne altri in penombra. Pretendere un'equivalenza perfetta è tanto chimerico quanto chiedere a un ritratto di respirare. Da ciò non si evince, tuttavia, che una versione valga l'altra: vi sono traduzioni che, pur infedeli alla lettera, risultano sorprendentemente fedeli allo spirito.",
      "Converrà forse, dunque, sostituire alla metafora del tradimento quella dell'ospitalità: il traduttore accoglie in casa propria uno straniero e, quale che sia la sua perizia, la visita non sarà mai identica alla vita che l'ospite conduceva tra le proprie mura. Ciò che conta non è che nulla cambi, bensì che l'ospite resti riconoscibile.",
    ],
    glossary: { 'una punta di': 'ein Anflug von', adagio: 'Sprichwort', 'pecca di': 'krankt an, ist allzu', volgere: 'hier: übertragen', terzina: 'Terzine (dreizeilige Strophe)', penombra: 'Halbschatten', chimerico: 'utopisch', 'si evince': 'folgt daraus', perizia: 'Geschick', ospite: 'Gast (auch: Gastgeber)' },
    questions: [
      { id: 'rq-c2x-1', type: 'choice', prompt: "Che cosa critica l'autore dell'adagio «traduttore, traditore»?", options: ["Che è troppo lungo", "Che presuppone un originale intoccabile e una copia inferiore", "Che è troppo antico", "Che parla di poesia"], answer: 1 },
      { id: 'rq-c2x-2', type: 'choice', prompt: "Quale metafora propone l'autore al suo posto?", options: ["Quella del ritratto", "Quella dell'ospitalità", "Quella dello specchio", "Quella del tradimento"], answer: 1 },
      { id: 'rq-c2x-3', type: 'choice', prompt: '„da ciò non si evince che …“ bedeutet …', options: ['daraus folgt nicht, dass …', 'deshalb vermeidet man nicht, dass …', 'von dort kommt nicht …', 'dadurch gewinnt man nicht …'], answer: 0 },
      { id: 'rq-c2x-4', type: 'choice', prompt: "Quale tipo di traduzione apprezza l'autore?", options: ["Quella letterale", "Quella fedele allo spirito, anche se non alla lettera", "Quella automatica", "Quella che migliora l'originale"], answer: 1 },
      { id: 'rq-c2x-5', type: 'choice', prompt: 'Welche Strukturen kommen im Text vor?', options: ['Nur Indikativ', '„Chiunque abbia tentato …“ und „quale che sia …“ (Congiuntivo)', 'Nur Imperativ', 'Nur Passato remoto'], answer: 1 },
    ],
  },
];
