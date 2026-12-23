import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<themaid>-<nn> folgen. */
function topic(t: string) {
  const id = (n: number) => `p-${t}-${nn(n)}`;
  return {
    ch: (n: number, prompt: string, options: string[], answer: number, explanation?: string): ChoiceEx => ({ id: id(n), type: 'choice', prompt, options, answer, explanation }),
    gp: (n: number, text: string, answers: string[][], explanation?: string, hint?: string): GapEx => ({ id: id(n), type: 'gap', text, answers, explanation, hint }),
    tr: (n: number, prompt: string, answers: string[], explanation?: string, direction: 'de-it' | 'it-de' = 'de-it'): TranslateEx => ({ id: id(n), type: 'translate', direction, prompt, answers, explanation }),
    od: (n: number, prompt: string, words: string[], explanation?: string): OrderEx => ({ id: id(n), type: 'order', prompt, words, explanation }),
    mt: (n: number, prompt: string, pairs: [string, string][], explanation?: string): MatchEx => ({ id: id(n), type: 'match', prompt, pairs, explanation }),
  };
}
/** Kreuzprodukt von Satzbausteinen (mit Leerzeichen verbunden) → alle zulässigen Varianten */
const x = (...parts: string[][]): string[] => parts.reduce<string[]>((acc, p) => acc.flatMap((a) => p.map((b) => (a ? `${a} ${b}` : b))), ['']);

/* ---------- a1-u9-casa ---------- */
const casa = topic('a1-u9-casa');
const CASA: Exercise[] = [
  casa.ch(1, 'Wie sagst du „rechts von der Bank“?', ['a destra della banca', 'a destra di la banca', 'in destra della banca', 'alla destra la banca'], 0, 'a destra di = rechts von; di + la wird immer zu della.'),
  casa.ch(2, "Il supermercato è ___ all'ospedale. (gegenüber)", ['di fronte', 'vicino', 'lontano', 'accanto'], 0, 'di fronte a = gegenüber von; vicino a = in der Nähe von, lontano da = weit weg von, accanto a = neben.'),
  casa.ch(3, 'Du suchst irgendeine Bäckerei in der Nähe. Was fragst du?', ["C'è una panetteria qui vicino?", 'È una panetteria qui vicino?', 'Ha una panetteria qui vicino?', 'Sta una panetteria qui vicino?'], 0, "Etwas Unbestimmtes (una panetteria) → c'è. Für einen bestimmten Ort: Dov'è la panetteria?"),
  casa.ch(4, 'Vada sempre ___ e poi giri a destra.', ['dritto', 'sinistra', 'vicino', 'lontano'], 0, 'sempre dritto = immer geradeaus. vada, giri = höfliche Aufforderung (Lei).'),
  casa.gp(5, 'Il mio appartamento ___ al quarto piano e ___ un piccolo balcone.', [['è', 'si trova'], ['ha']], 'Lage → essere (è); Ausstattung → avere (ha).'),
  casa.gp(6, "La fermata dell'autobus è davanti ___ casa di Marco.", [['alla']], 'davanti a = vor; a + la = alla.', 'a + la = ?'),
  casa.gp(7, "___ il mercato? – ___ un po' lontano, a venti minuti a piedi.", [["Dov'è", 'Dove è', 'Dove si trova'], ['È']], 'Ein bestimmter Ort (il mercato) → essere. a piedi = zu Fuß.', 'Wo ist …? – Er ist …'),
  casa.gp(8, 'Abito ___ un piccolo paese ___ nord Italia.', [['in'], ['nel', 'del']], 'in un paese = in einem Dorf; in Norditalien = nel nord Italia.'),
  casa.tr(9, 'Das Krankenhaus ist weit von hier.', ["L'ospedale è lontano da qui", "L'ospedale è molto lontano da qui", "L'ospedale si trova lontano da qui"], 'lontano da = weit weg von; Lage → essere.'),
  casa.tr(10, 'Gibt es hier in der Nähe einen Supermarkt?', x(["C'è"], ['un supermercato'], ['qui vicino?', 'da queste parti?', 'nelle vicinanze?', 'qua vicino?', 'vicino?']).concat("Qui vicino c'è un supermercato?"), "Frage nach etwas Unbestimmtem → c'è. qui vicino / da queste parti = hier in der Nähe."),
  casa.od(11, 'Wo ist die Bushaltestelle?', ["Dov'è", 'la', 'fermata', "dell'autobus"], "Bestimmter Ort → dov'è; la fermata dell'autobus = die Bushaltestelle."),
  casa.mt(12, 'Ordne zu.', [['la stazione', 'der Bahnhof'], ['la panetteria', 'die Bäckerei'], ['il municipio', 'das Rathaus'], ['la piazza', 'der Platz'], ['la chiesa', 'die Kirche']]),
];

/* ---------- a1-u9b-hotel ---------- */
const hot = topic('a1-u9b-hotel');
const HOTEL: Exercise[] = [
  hot.ch(1, 'Ein Zimmer für eine Person ist eine camera …', ['singola', 'doppia', 'tripla', 'matrimoniale'], 0, 'camera singola = Einzelzimmer; doppia = Doppelzimmer; matrimoniale = mit Doppelbett.'),
  hot.ch(2, "L'albergo ha ___ camere con vista sul mare.", ['molte', 'molto', 'molti', 'molta'], 0, 'Vor Nomen richtet sich molto nach dem Nomen: le camere → molte.'),
  hot.ch(3, 'La colazione ___ dalle sette alle dieci.', ['è', 'sta', 'ha', "c'è la"], 0, 'Wann etwas stattfindet → essere.'),
  hot.ch(4, "Wie sagst du „Die Klimaanlage funktioniert nicht“?", ["L'aria condizionata non funziona.", "L'aria condizionata non lavora.", 'Il aria condizionata non funziona.', "L'aria condizionata non è funziona."], 0, "funzionare = funktionieren (Geräte); lavorare = arbeiten (Menschen). l'aria condizionata ist feminin."),
  hot.ch(5, 'La camera ___ sporca. Potete pulirla, per favore?', ['è', 'sta', 'ha', "c'è"], 0, 'Zustand (schmutzig) → essere.'),
  hot.gp(6, 'Buonasera, ___ (avere, voi) camere libere per stanotte?', [['avete']], 'avere: voi avete. Im Hotel spricht man das Personal oft mit voi an.'),
  hot.gp(7, 'La reception ___ aperta 24 ore su 24.', [['è']], 'Zustand (geöffnet) → essere: è aperta. 24 ore su 24 = rund um die Uhr.'),
  hot.gp(8, 'La pensione è ___ economica, ma non ha ___ servizi. (sehr / viele)', [['molto'], ['molti']], 'molto + Adjektiv (unveränderlich); vor dem Nomen angeglichen: i servizi → molti.'),
  hot.tr(9, 'Ich möchte ein Doppelzimmer für zwei Nächte.', x(['Vorrei', 'Voglio', 'Mi serve'], ['una camera doppia', 'una stanza doppia', 'una camera matrimoniale'], ['per due notti(, per favore)']), 'Höflicher als „voglio“ ist „vorrei“.'),
  hot.tr(10, 'Das Zimmer hat kein Fenster.', ['La camera non ha finestre', 'La camera non ha una finestra', 'La camera non ha nessuna finestra', 'La camera non ha la finestra', 'La stanza non ha finestre', 'La stanza non ha una finestra', 'La stanza non ha nessuna finestra', 'La stanza non ha la finestra'], 'Ausstattung → avere; „kein Fenster“ heißt oft einfach: non ha finestre.'),
  hot.od(11, 'Das Zimmer ist sehr hell.', ['La', 'camera', 'è', 'molto', 'luminosa'], 'Eigenschaft → essere; luminoso/-a = hell (viel Licht).'),
  hot.mt(12, 'Ordne zu.', [['la chiave', 'der Schlüssel'], ['la reception', 'die Rezeption'], ['la doccia', 'die Dusche'], ["l'asciugamano", 'das Handtuch'], ["l'ascensore", 'der Aufzug']]),
];

/* ---------- a1-u10-tempo-libero ---------- */
const lib = topic('a1-u10-tempo-libero');
const TEMPO_LIBERO: Exercise[] = [
  lib.ch(1, 'La domenica mi alzo ___ dieci.', ['alle', 'nelle', 'dei', 'sulle'], 0, "Uhrzeit: all'una, alle due, alle dieci …"),
  lib.ch(2, 'Mia sorella ___ molto: tre libri al mese.', ['legge', 'leggi', 'legga', 'leggiamo'], 0, 'leggere: leggo, leggi, legge … – al mese = pro Monat.'),
  lib.ch(3, '„tutti i giorni“ bedeutet …', ['jeden Tag', 'alle zwei Tage', 'manchmal', 'nie'], 0, 'tutti i giorni = jeden Tag; a volte = manchmal; mai = nie.'),
  lib.ch(4, 'La sera (io) ___ spesso un tè.', ['bevo', 'bero', 'beve', 'beviamo'], 0, 'bere hat den Stamm bev-: bevo, bevi, beve …'),
  lib.gp(5, 'Il martedì ___ (io, andare) a lezione di ballo e poi ___ (uscire) con gli amici.', [['vado'], ['esco']], 'andare → vado; uscire → esco.'),
  lib.gp(6, 'La sera i miei figli ___ (fare) i compiti e poi ___ (stare) sul divano.', [['fanno'], ['stanno']], 'fare → fanno; stare → stanno (beide mit Doppel-n).'),
  lib.gp(7, 'Mia madre ___ (fare) trekking quasi tutti i fine settimana.', [['fa']], 'fare: faccio, fai, fa … – fare trekking = wandern.'),
  lib.gp(8, 'Oggi non ___ (io, potere) venire, ___ (rimanere) a casa.', [['posso'], ['rimango']], 'potere → posso; rimanere → rimango.'),
  lib.tr(9, 'Ich lese jeden Abend ein bisschen.', [
    ...x(["Leggo un po'"], ['ogni sera', 'tutte le sere']),
    ...x(['Ogni sera', 'Tutte le sere'], ["leggo un po'"]),
  ], "jeden Abend = ogni sera / tutte le sere; ein bisschen = un po' (mit Apostroph)."),
  lib.tr(10, 'A volte gioco a carte con i miei nonni.', ['Manchmal spiele ich mit meinen Großeltern Karten', 'Manchmal spiele ich Karten mit meinen Großeltern', 'Ab und zu spiele ich mit meinen Großeltern Karten', 'Ab und zu spiele ich Karten mit meinen Großeltern'], 'a volte = manchmal; giocare a carte = Karten spielen.', 'it-de'),
  lib.od(11, 'Ich gehe fast nie ins Theater.', ['Non', 'vado', 'quasi', 'mai', 'a', 'teatro'], 'quasi mai = fast nie; vor dem Verb steht „non“.'),
  lib.mt(12, 'Ordne zu.', [['correre', 'laufen, joggen'], ['cucinare', 'kochen'], ['ogni tanto', 'ab und zu'], ["l'escursione", 'die Wanderung'], ['la serie', 'die Serie']]),
];

/* ---------- a1-u10b-appuntamento ---------- */
const app = topic('a1-u10b-appuntamento');
const APPUNTAMENTO: Exercise[] = [
  app.ch(1, 'Mi piace il jazz. E a te? – ___ a me!', ['Anche', 'Neanche', 'Sì', 'No'], 0, 'Zustimmung zu einer positiven Aussage: anche a me = mir auch.'),
  app.ch(2, 'Non mi piace il calcio. – ___ a me. È noioso.', ['Neanche', 'Anche', 'Sì', 'Niente'], 0, 'Zustimmung zu einer verneinten Aussage: neanche a me = mir auch nicht.'),
  app.ch(3, 'A che ora comincia la partita? – ___ sette e un quarto.', ['Alle', 'Nelle', 'Le', 'È le'], 0, 'Antwort auf „A che ora …?“ → alle …'),
  app.ch(4, 'Wie sagt man „um Viertel vor neun“?', ['alle nove meno un quarto', 'alle otto meno un quarto', 'alle nove e un quarto', 'alle otto e un quarto'], 0, 'Viertel vor = meno un quarto, Viertel nach = e un quarto.'),
  app.gp(5, 'A Carlo ___ (piacere) molto ballare il tango.', [['piace']], 'Mit Infinitiv immer Singular: a Carlo piace ballare.'),
  app.gp(6, '___ (tu, potere) venire giovedì pomeriggio? – No, giovedì ___ (avere) lezione.', [['puoi'], ['ho']], 'potere → puoi; avere → ho.'),
  app.gp(7, '___ (io, preferire) il teatro, ma il mio ragazzo ___ (preferire) il cinema.', [['preferisco'], ['preferisce']], 'preferire hat -isc-: preferisco, preferisce.'),
  app.gp(8, 'Ci ___ (piacere) molto i musei, ma non ci ___ (piacere) fare shopping.', [['piacciono'], ['piace']], 'i musei (Plural) → piacciono; Infinitiv (fare shopping) → piace.'),
  app.tr(9, 'Heute kann ich nicht, ich habe keine Zeit.', ['Oggi non posso, non ho tempo', 'Non posso oggi, non ho tempo', 'Oggi non posso perché non ho tempo', 'Oggi non posso, mi dispiace, non ho tempo'], 'potere → posso; „keine Zeit haben“ = non avere tempo.'),
  app.tr(10, 'Mir gefallen die Bilder von Caravaggio sehr.', ['Mi piacciono molto i quadri di Caravaggio', 'A me piacciono molto i quadri di Caravaggio', 'I quadri di Caravaggio mi piacciono molto', 'Mi piacciono molto i dipinti di Caravaggio', 'Mi piacciono tantissimo i quadri di Caravaggio'], 'i quadri (Plural) → mi piacciono.'),
  app.od(11, 'Mir gefällt das Theater nicht.', ['Non', 'mi', 'piace', 'il', 'teatro'], 'Verneinung: non steht vor dem Pronomen: non mi piace.'),
  app.mt(12, 'Ordne zu.', [['Che bella idea!', 'Was für eine schöne Idee!'], ['Mi dispiace.', 'Es tut mir leid.'], ['A che ora?', 'Um wie viel Uhr?'], ['Dove ci vediamo?', 'Wo treffen wir uns?'], ["D'accordo.", 'Einverstanden.']]),
];

/* ---------- a1-u11-mercato ---------- */
const mer = topic('a1-u11-mercato');
const MERCATO: Exercise[] = [
  mer.ch(1, 'Wie sagt man 15?', ['quindici', 'cinquanta', 'cinque', 'quattordici'], 0, '15 = quindici; 50 = cinquanta; 14 = quattordici.'),
  mer.ch(2, 'Questo pecorino è buonissimo. – Bene, ___ prendo!', ['lo', 'la', 'li', 'gli'], 0, 'il pecorino (maskulin, Singular) → lo.'),
  mer.ch(3, 'E i limoni? – No, oggi non ___ compro.', ['li', 'le', 'lo', 'gli'], 0, 'i limoni (maskulin, Plural) → li.'),
  mer.ch(4, "Quant'è? – Sono ___ euro. (28 €)", ['ventotto', 'ventiotto', 'venteotto', 'venti e otto'], 0, 'Vor uno und otto verliert der Zehner den Endvokal: ventuno, ventotto.'),
  mer.gp(5, 'Le fragole costano ___ euro e ___. (6,90 €)', [['sei'], ['novanta']], '6 = sei, 90 = novanta: sei euro e novanta.'),
  mer.gp(6, "Quest'uva è molto dolce. ___ vuole assaggiare?", [['la']], "l'uva (die Trauben) ist im Italienischen Singular und feminin → la; vor dem konjugierten Verb."),
  mer.gp(7, 'Mi dia un ___ di prosciutto, per favore. (100 g)', [['etto']], "un etto = 100 Gramm. So bestellt man in Italien Wurst und Käse.", '100 Gramm = ein …'),
  mer.gp(8, "Quanto ___ (costare) un chilo di ciliegie? – ___ (costare) otto euro.", [['costa'], ['costa']], 'un chilo (Singular) → costa.'),
  mer.tr(9, 'Ich nehme zwei Flaschen Wasser und eine Packung Reis.', x(['Prendo', 'Compro'], ["due bottiglie d'acqua", 'due bottiglie di acqua'], ['e un pacco di riso', 'e una confezione di riso', 'e un pacchetto di riso']), "Menge + di + Produkt: due bottiglie d'acqua, un pacco di riso."),
  mer.tr(10, 'Die Tomaten? Ich nehme sie für den Salat.', ["I pomodori? Li prendo per l'insalata", "I pomodori li prendo per l'insalata"], 'i pomodori (maskulin, Plural) → li, vor dem Verb.'),
  mer.od(11, 'Wie viel kostet ein Kilo Kirschen?', ['Quanto', 'costa', 'un', 'chilo', 'di', 'ciliegie'], 'Das Subjekt ist „un chilo“ (Singular) → costa.'),
  mer.mt(12, 'Ordne zu.', [['la bottiglia', 'die Flasche'], ['la dozzina', 'das Dutzend'], ['la lattina', 'die Dose'], ['il pacco', 'die Packung'], ['il sacchetto', 'die Tüte']]),
];

/* ---------- a1-u11b-bar ---------- */
const bar = topic('a1-u11b-bar');
const BAR: Exercise[] = [
  bar.ch(1, '___ di questi due dolci è più leggero?', ['Quale', 'Che cosa', 'Come', 'Dove'], 0, 'Auswahl aus einer bestimmten Gruppe (di questi due) → quale.'),
  bar.ch(2, "___ è un „tramezzino“? – Un panino triangolare di pane bianco.", ["Che cos'", 'Quale', 'Chi', 'Quanto'], 0, "Frage nach einer Definition → Che cos'è …?"),
  bar.ch(3, 'Der Kellner bringt uns die Karte: Il cameriere ___ porta il menù.', ['ci', 'vi', 'gli', 'mi'], 0, 'uns = ci (indirektes Objekt), steht vor dem Verb.'),
  bar.ch(4, 'Wie bestellst du höflich ein Bier?', ['Vorrei una birra, per favore.', 'Voglio una birra!', 'Dammi una birra.', 'Una birra mi vuole.'], 0, '„Vorrei …, per favore“ ist die übliche höfliche Bestellformel.'),
  bar.gp(5, 'E come secondo? – Come secondo ___ (io, prendere) il pesce alla griglia.', [['prendo']], 'prendere ist im Präsens regelmäßig: prendo. alla griglia = gegrillt.'),
  bar.gp(6, 'La zuppa è fredda. ___ può riscaldare, per favore?', [['la', 'me la']], 'la zuppa (feminin) → la; das Pronomen steht vor dem konjugierten Verb.', 'sie (die Suppe)'),
  bar.gp(7, '___ sono i dolci di oggi? – Tiramisù, panna cotta e gelato.', [['quali']], 'Plural von quale → quali.'),
  bar.gp(8, 'La cameriera è molto gentile. ___ lasciamo sempre la mancia. (ihr)', [['le']], 'Wem? (der Kellnerin) → indirektes Objekt: le.'),
  bar.tr(9, 'Haben Sie einen Tisch für vier Personen?', x(['Avete', 'Ha', "C'è"], ['un tavolo'], ['per quattro (persone)?']), 'il tavolo = der Tisch; im Restaurant fragt man meist im Plural: avete.'),
  bar.tr(10, 'Kann ich mit Karte bezahlen?', ['Posso pagare con la carta?', 'Posso pagare con carta?', 'Si può pagare con la carta?', 'Si può pagare con carta?', 'Posso pagare con la carta di credito?', 'Posso pagare con il bancomat?', 'Posso pagare con carta di credito?'], 'la carta = die (Bank-)Karte; il menù = die Speisekarte.'),
  bar.od(11, 'Was ist die Spezialität des Hauses?', ['Qual', 'è', 'la', 'specialità', 'della', 'casa'], 'Vor „è“ + Nomen fragt man mit qual: Qual è …? – ohne Apostroph.'),
  bar.mt(12, 'Ordne zu.', [['il cucchiaio', 'der Löffel'], ['la forchetta', 'die Gabel'], ['il coltello', 'das Messer'], ['il bicchiere', 'das Glas'], ['il tovagliolo', 'die Serviette']]),
];

/* ---------- a1-u12-tempo ---------- */
const met = topic('a1-u12-tempo');
const TEMPO: Exercise[] = [
  met.ch(1, 'In inverno le giornate sono ___ corte.', ['molto', 'molte', 'molta', 'molti'], 0, 'Vor einem Adjektiv (corte) ist molto unveränderlich.'),
  met.ch(2, 'In estate porto ___ e sandali.', ['i pantaloncini', 'un cappotto', 'una sciarpa', 'i guanti'], 0, 'Im Sommer: i pantaloncini = kurze Hosen; cappotto, sciarpa, guanti sind Winterkleidung.'),
  met.ch(3, '„Sta piovendo.“ bedeutet …', ['Es regnet gerade.', 'Es schneit gerade.', 'Es ist sonnig.', 'Es hat geregnet.'], 0, 'stare + Gerundio = gerade passieren; piovere = regnen.'),
  met.ch(4, 'Dir ist kalt. Was sagst du?', ['Ho freddo.', 'Sono freddo.', 'Faccio freddo.', 'Sto freddo.'], 0, 'Körperempfinden → avere: ho freddo / ho caldo. Wetter → fare: fa freddo.'),
  met.gp(5, "Oggi ___ bel tempo, ma ___ un po' di vento.", [['fa', "c'è"], ["c'è"]], "fa bel tempo = das Wetter ist schön; c'è vento = es ist windig."),
  met.gp(6, "Prendo l'ombrello perché ___ (piovere).", [['piove', 'sta piovendo']], 'piovere → piove; gerade jetzt: sta piovendo.'),
  met.gp(7, 'Mi metto la ___ e i guanti perché fa molto freddo.', [['sciarpa']], 'la sciarpa = der Schal; i guanti = die Handschuhe.', 'Schal'),
  met.tr(8, 'Mir ist sehr heiß.', ['Ho molto caldo', 'Ho tanto caldo'], 'Körperempfinden → avere: ho caldo; „sehr“ = molto.'),
  met.tr(9, 'Im Herbst regnet es oft in Venedig.', [
    ...x(['In autunno', "D'autunno"], ['piove spesso a Venezia', 'a Venezia piove spesso']),
    ...x(['A Venezia'], ['piove spesso in autunno', 'in autunno piove spesso']),
    'Piove spesso a Venezia in autunno', 'Piove spesso in autunno a Venezia',
  ], 'oft = spesso, direkt nach dem Verb.'),
  met.od(10, 'Meine Schwester trägt einen roten Mantel.', ['Mia', 'sorella', 'porta', 'un', 'cappotto', 'rosso'], 'Kleidung tragen = portare; das Farbadjektiv steht nach dem Nomen.'),
  met.mt(11, 'Ordne zu.', [['il berretto', 'die Mütze'], ['gli stivali', 'die Stiefel'], ["l'ombrello", 'der Regenschirm'], ['il temporale', 'das Gewitter'], ['la maglietta', 'das T-Shirt']]),
  met.gp(12, 'Oggi il cielo ___ grigio e ___ molta nebbia.', [['è'], ["c'è"]], "Zustand des Himmels → essere; la nebbia (etwas Unbestimmtes) → c'è molta nebbia."),
];

/* ---------- a1-u12b-compleanno ---------- */
const com = topic('a1-u12b-compleanno');
const COMPLEANNO: Exercise[] = [
  com.ch(1, "Quand'è il tuo compleanno? – ___ il 3 maggio.", ['È', 'Sta', 'Ha', 'Sono'], 0, 'Datum eines Ereignisses → essere: È il 3 maggio. Datum mit Artikel il, ohne Präposition.'),
  com.ch(2, 'Compri tu la torta? – Sì, ___ compro io.', ['la', 'lo', 'le', 'li'], 0, 'la torta (feminin, Singular) → la.'),
  com.ch(3, 'Hai già ___ il regalo? – Sì, è bellissimo!', ['aperto', 'aprito', 'aprendo', 'aprire'], 0, 'aprire hat ein unregelmäßiges Partizip: aperto.'),
  com.ch(4, 'Was ruft man beim Anstoßen?', ['Cin cin!', 'Buonanotte!', 'Scusa!', 'Prego!'], 0, 'Cin cin! / Salute! = Prost! / Zum Wohl!'),
  com.ch(5, 'Che cosa ___ regalato i tuoi genitori? – Una bicicletta.', ['ti hanno', 'ti ha', 'ti sono', 'hanno ti'], 0, 'i tuoi genitori = loro → hanno; „dir“ → ti, vor dem Hilfsverb.'),
  com.gp(6, 'Stamattina ___ (io, scrivere) un biglietto per mia nonna.', [['ho scritto']], 'scrivere hat ein unregelmäßiges Partizip: scritto.'),
  com.gp(7, 'È il compleanno di mio padre: ___ regalo una cravatta. (ihm)', [['gli']], 'Wem? (a mio padre) → gli; la cravatta = die Krawatte.'),
  com.gp(8, '___ (voi, fare) una festa? – Sì, ___ (noi, invitare) venti persone.', [['avete fatto'], ['abbiamo invitato']], 'fare → fatto (unregelmäßig); invitare → invitato. Beide mit avere.'),
  com.tr(9, 'Wir haben Pietro ein Buch geschenkt.', ['Abbiamo regalato un libro a Pietro', 'A Pietro abbiamo regalato un libro', 'Abbiamo regalato a Pietro un libro'], 'Passato prossimo: abbiamo regalato; jemandem = a: a Pietro.'),
  com.tr(10, 'Hast du die Einladung bekommen?', ["Hai ricevuto l'invito?", "Ti è arrivato l'invito?", "L'invito l'hai ricevuto?"], "ricevere → ricevuto; l'invito = die Einladung."),
  com.od(11, 'Meine Freunde haben eine Überraschungsparty organisiert.', ['I', 'miei', 'amici', 'hanno', 'organizzato', 'una', 'festa', 'a', 'sorpresa'], 'i miei amici = loro → hanno organizzato; una festa a sorpresa = eine Überraschungsparty.'),
  com.mt(12, 'Ordne zu.', [['la torta', 'die Torte'], ['la candelina', 'die (kleine) Kerze'], ["l'invito", 'die Einladung'], ['la sorpresa', 'die Überraschung'], ['il palloncino', 'der Luftballon']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/a1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_A1: Record<string, Exercise[]> = {
  'a1-u9-casa': CASA,
  'a1-u9b-hotel': HOTEL,
  'a1-u10-tempo-libero': TEMPO_LIBERO,
  'a1-u10b-appuntamento': APPUNTAMENTO,
  'a1-u11-mercato': MERCATO,
  'a1-u11b-bar': BAR,
  'a1-u12-tempo': TEMPO,
  'a1-u12b-compleanno': COMPLEANNO,
};
