import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<lektionsid>-<nn> folgen. */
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

/* ---------- b2-u7-carattere ---------- */
const car = topic('b2-u7-carattere');
const CARATTERE: Exercise[] = [
  car.ch(1, 'Ha tanti soldi, ma nessuno gli vuole bene: in fondo è solo ___.', ['un uomo povero', "un pover'uomo"], 1, "„un uomo povero“ = ein armer, mittelloser Mann; „un pover'uomo“ = ein bedauernswerter Mann (er kann durchaus reich sein)."),
  car.ch(2, 'Le ho telefonato ___, ma non ha mai risposto.', ['diverse volte', 'volte diverse'], 0, '„diverso“ vor dem Nomen = mehrere, etliche; nach dem Nomen = verschieden, anders (persone diverse).'),
  car.ch(3, "Con l'età mio zio ___ molto brontolone.", ['è diventato', 'ha diventato', 'ha reso', 'si è trasformato'], 0, '„diventare“ + Adjektiv, Perfekt mit „essere“. „brontolone“ = griesgrämig, Brummbär.'),
  car.ch(4, 'Tutto questo stress ___ nervoso.', ['mi rende', 'mi diventa', 'diventa', 'mi trasforma'], 0, '„rendere qualcuno + Adjektiv“ = jemanden … machen; „diventare“ hat kein Objekt.'),
  car.gp(5, 'Abbiamo visto un ___ (bello) spettacolo in un ___ (bello) teatro.', [['bello'], ['bel']], 'Vor dem Nomen verhält sich „bello“ wie der bestimmte Artikel: lo spettacolo → bello spettacolo, il teatro → bel teatro.', 'Form vor dem Nomen'),
  car.gp(6, 'Marco è un ___ (buono) amico, e anche un ___ (grande) lavoratore.', [['buon'], ['gran', 'grande']], 'Vor dem Nomen: „buono“ wird zu „buon“ (wie un/uno), „grande“ kann vor Konsonant zu „gran“ verkürzt werden.', 'Form vor dem Nomen'),
  car.gp(7, 'Sentendo la notizia, è ___ pallido ed è ___ senza parole.', [['diventato'], ['rimasto', 'restato']], 'diventare: plötzliche Veränderung; rimanere / restare: Endzustand (sprachlos, blind, allein …).'),
  car.gp(8, "Mia nonna ___ ___ vedova a ottant'anni.", [['è'], ['rimasta', 'restata']], '„rimanere“ + Adjektiv: bleibender Zustand als Ergebnis, oft ein Verlust (rimanere vedovo, orfano, cieco, solo).', 'Passato prossimo: Verb für einen bleibenden Zustand'),
  car.tr(9, 'Mein alter Freund Paolo ist ein sehr schüchterner Mensch.', x(['Il mio vecchio amico Paolo è'], ['una persona molto timida', 'un uomo molto timido', 'molto timido']), '„vecchio amico“ = langjähriger Freund. Adjektive mit „molto“ stehen nach dem Nomen: una persona molto timida.'),
  car.tr(10, 'Sie ist Ärztin geworden, weil sie den Menschen helfen wollte.', x(['(Lei) è diventata'], ['medico', 'medica', 'dottoressa'], ['perché voleva aiutare'], ['la gente', 'le persone', 'gli altri']), '„diventare“ + Beruf ohne Artikel; „aiutare“ hat ein direktes Objekt: aiutare la gente.'),
  car.od(11, 'Er ist ein guter Junge, aber ein sehr sturer Mensch.', ['È', 'un', 'bravo', 'ragazzo', 'ma', 'una', 'persona', 'molto', 'testarda'], 'Häufige, kurze Adjektive wie „bravo“ stehen vor dem Nomen; Adjektive mit „molto“ stehen danach.'),
  car.mt(12, 'Vor oder nach dem Nomen? Ordne die Bedeutung zu.', [["un grand'uomo", 'ein bedeutender Mann'], ['un uomo grande', 'ein großer, kräftiger Mann'], ["un pover'uomo", 'ein bedauernswerter Mann'], ['un uomo povero', 'ein mittelloser Mann']], 'Manche Adjektive ändern ihre Bedeutung je nach Stellung: davor eher übertragen, danach eher wörtlich.'),
];

/* ---------- b2-u7b-convivenza ---------- */
const con = topic('b2-u7b-convivenza');
const CONVIVENZA: Exercise[] = [
  con.ch(1, 'Il mio coinquilino: „Chiudi la porta quando esci!“ → Mi ha detto ___ la porta quando uscivo.', ['di chiudere', 'che chiudevo', 'a chiudere', 'che chiuderei'], 0, 'Imperativ in der indirekten Rede → „di“ + Infinitiv (oder „che“ + Congiuntivo imperfetto: che chiudessi).'),
  con.ch(2, 'Luigi: „Ieri ho litigato con il mio coinquilino.“ → Luigi ha raccontato che ___ aveva litigato con il suo coinquilino.', ['il giorno prima', 'il giorno dopo', 'questa settimana', 'domani'], 0, '„ieri“ wird in der indirekten Rede zu „il giorno prima“; Passato prossimo → Trapassato prossimo.'),
  con.ch(3, 'Dopo la lite, i due coinquilini hanno fatto ___.', ['pace', 'paci', 'una pace', 'il pace'], 0, '„fare pace“ (auch: fare la pace) = sich versöhnen.'),
  con.ch(4, 'Mia sorella: „Mi presti il caricabatterie?“ → Mia sorella mi ha chiesto se le ___ il caricabatterie.', ['presto', 'prestavo', 'prestare', 'presterò'], 1, 'Indirekte Ja/Nein-Frage mit se; Presente → Imperfetto (gehobener: Congiuntivo imperfetto prestassi).'),
  con.ch(5, '„Ne ho fin sopra i capelli delle tue scuse.“ bedeutet …', ['Ich habe die Nase voll von deinen Ausreden.', 'Ich glaube deine Ausreden.', 'Deine Ausreden bringen mich zum Lachen.', 'Ich verstehe deine Ausreden.'], 0, '„averne fin sopra i capelli di qualcosa“ = die Nase voll haben (umgangssprachlich).'),
  con.gp(6, 'Il mio coinquilino: „Non ho mai lasciato la porta aperta.“ → Il mio coinquilino ha giurato che non ___ mai ___ la porta aperta.', [['aveva'], ['lasciato']], 'Passato prossimo → Trapassato prossimo. „giurare che“ + Indikativ, wenn etwas behauptet wird.'),
  con.gp(7, "Raffaella: „Dov'è la mia tazza?“ → Raffaella ha chiesto dove ___ la sua tazza.", [['era', 'fosse']], 'Indirekte W-Frage: Fragewort bleibt, Presente → Imperfetto (era) oder gehobener Congiuntivo imperfetto (fosse).'),
  con.gp(8, 'Quando gli ho chiesto dei soldi che mi doveva, ha fatto finta ___ niente.', [['di']], '„fare finta di niente“ = so tun, als ob nichts wäre; ebenso: fare il finto tonto = sich dumm stellen.'),
  con.tr(9, 'Sie hat mich gefragt, ob ich am nächsten Tag Zeit hätte.', [
    ...x(['(Lei) mi ha chiesto se'], ['avevo', 'avessi', 'avrei avuto'], ['tempo'], ['il giorno dopo', 'il giorno seguente', 'il giorno successivo']),
    ...x(['(Lei) mi ha chiesto se'], ['il giorno dopo', 'il giorno seguente', 'il giorno successivo'], ['avevo', 'avessi', 'avrei avuto'], ['tempo']),
  ], 'Indirekte Ja/Nein-Frage mit se; „domani“ → „il giorno dopo“.'),
  con.tr(10, 'La mia coinquilina mi ha rinfacciato di non pulire mai il bagno.', x(['Meine Mitbewohnerin'], ['warf mir vor,', 'hat mir vorgeworfen,'], ['dass ich'], ['nie das Bad', 'das Bad nie', 'nie das Badezimmer', 'das Badezimmer nie'], ['putze', 'putzte', 'putzen würde', 'sauber mache', 'sauber machte']), '„rinfacciare qualcosa a qualcuno“ = jemandem etwas vorwerfen.', 'it-de'),
  con.od(11, 'Er hat mir versprochen, dass er nicht mehr zu spät kommen würde.', ['Mi', 'ha', 'promesso', 'che', 'non', 'sarebbe', 'più', 'arrivato', 'in', 'ritardo'], 'Zukunft aus Sicht der Vergangenheit → Condizionale passato: sarebbe arrivato.'),
  con.mt(12, 'Ordne die Wendungen zu.', [['dare ragione a qualcuno', 'jemandem recht geben'], ['fare una gaffe', 'ins Fettnäpfchen treten'], ['non darla vinta', 'nicht nachgeben'], ['venire al dunque', 'zur Sache kommen']], 'Nützliche Wendungen für Streit und Versöhnung im Alltag.'),
];

/* ---------- b2-u8-abitare ---------- */
const abi = topic('b2-u8-abitare');
const ABITARE: Exercise[] = [
  abi.ch(1, 'Abito in un appartamento che ___ una splendida vista sul mare.', ['ha', 'abbia', 'avesse', 'avere'], 0, 'Bekanntes, existierendes Bezugswort → Relativsatz im Indikativ.'),
  abi.ch(2, "In questo quartiere non c'è nessun appartamento che ___ meno di mille euro.", ['costa', 'costi', 'costerà', 'costava'], 1, "Verneintes Bezugswort (non c'è nessun …) → Relativsatz im Congiuntivo."),
  abi.ch(3, 'Vi diamo le chiavi a condizione che ___ la caparra.', ['versate', 'versiate', 'verserete', 'versereste'], 1, '„a condizione che“ + Congiuntivo. „la caparra“ = die Kaution.'),
  abi.ch(4, 'Das Geld, das man beim Einzug als Sicherheit hinterlegt, heißt …', ['la caparra', 'il mutuo', 'le spese condominiali', 'la bolletta'], 0, '„la caparra“ (auch: la cauzione) = die Kaution; „il mutuo“ = das Hypothekendarlehen.'),
  abi.ch(5, 'Ti lascio le chiavi perché tu ___ annaffiare le piante mentre sono via.', ['puoi', 'possa', 'potrai', 'potresti'], 1, '„perché“ + Congiuntivo = damit (Zweck; auch: affinché). Mit Indikativ bedeutet „perché“ weil.'),
  abi.gp(6, 'Nonostante i lavori non ___ (essere) ancora finiti, ci siamo già trasferiti.', [['siano', 'fossero']], '„nonostante“ (= obwohl) + Congiuntivo.'),
  abi.gp(7, 'Purché tu ___ (rispettare) le regole di casa, ___ (potere, tu) restare quanto vuoi.', [['rispetti'], ['puoi', 'potrai']], '„purché“ (= sofern, vorausgesetzt, dass) + Congiuntivo; im Hauptsatz Präsens oder Futur.'),
  abi.gp(8, 'Abbiamo firmato il mutuo prima che la banca ___ (alzare) i tassi.', [['alzasse']], '„prima che“ + Congiuntivo; Hauptsatz in der Vergangenheit → Congiuntivo imperfetto.'),
  abi.tr(9, 'Ich leihe dir das Auto, damit du umziehen kannst.', x(['Ti presto'], ['la macchina', "l'auto"], ['perché tu possa', 'affinché tu possa'], ['traslocare', 'fare il trasloco', 'trasferirti', 'cambiare casa']), 'Verschiedene Subjekte → „perché / affinché“ + Congiuntivo (possa).'),
  abi.tr(10, 'Wir haben eine kleinere Wohnung gemietet, um Geld zu sparen.', x(['Abbiamo'], ['affittato', 'preso in affitto'], ['un appartamento più piccolo', 'una casa più piccola'], ['per risparmiare', 'per risparmiare soldi', 'per risparmiare denaro', 'per poter risparmiare']), 'Gleiches Subjekt → „per“ + Infinitiv (nicht „perché“ + Congiuntivo).'),
  abi.od(11, 'Wir ziehen nicht um, bevor die Kinder die Schule beenden.', ['Non', 'traslochiamo', 'prima', 'che', 'i', 'bambini', 'finiscano', 'la', 'scuola'], '„prima che“ steht immer mit Congiuntivo: finiscano.'),
  abi.mt(12, 'Ordne zu.', [['il padrone di casa', 'der Vermieter'], ["il contratto d'affitto", 'der Mietvertrag'], ['il mutuo', 'das Hypothekendarlehen'], ['le spese condominiali', 'das Hausgeld'], ['arredato', 'möbliert']], 'Wortschatz rund um Miete und Kauf.'),
];

/* ---------- b2-u8b-citta ---------- */
const cit = topic('b2-u8b-citta');
const CITTA: Exercise[] = [
  cit.ch(1, 'Le nuove piste ciclabili ___ progettate da un gruppo di architetti olandesi.', ['sono state', 'hanno', 'si sono', 'sono stati'], 0, 'Passiv: essere + Partizip, beides angeglichen (le piste → sono state progettate), + da (Urheber).'),
  cit.ch(2, 'Si ___ chiuse al traffico diverse strade del centro.', ['è', 'sono', 'hanno', 'ha'], 1, 'Si passivante: Das Verb richtet sich nach dem Subjekt „diverse strade“ (Plural); Perfekt mit essere.'),
  cit.ch(3, 'Il mercato del quartiere ha chiuso ___ mancanza di clienti.', ['a causa della', 'siccome', 'quindi', 'poiché'], 0, '„a causa di“ + Nomen (auch: per mancanza di); „siccome“ und „poiché“ verlangen einen ganzen Satz.'),
  cit.ch(4, "L'affitto in centro è carissimo, ___ mi trasferirò in periferia.", ['quindi', 'dato che', 'poiché', 'siccome'], 0, '„quindi“ (= also, deshalb; auch: perciò, sicché) leitet eine Folge ein; die anderen nennen einen Grund.'),
  cit.ch(5, '„la periferia“ bedeutet …', ['die Außenbezirke', 'die Innenstadt', 'die Fußgängerzone', 'die Hauptstraße'], 0, '„vivere in periferia“ = am Stadtrand wohnen.'),
  cit.gp(6, 'La vecchia fabbrica ___ stata ___ (trasformare) in un centro culturale nel 2019.', [['è', 'era'], ['trasformata']], 'Passiv: essere + Partizip; das Partizip richtet sich nach „la fabbrica“ (f. Sg.).'),
  cit.gp(7, '___ che gli abitanti hanno protestato, i lavori sono stati fermati.', [['Dato', 'Visto', 'Dal momento', 'Considerato']], '„dato che / visto che / dal momento che“ = da, weil (Grund).', 'Kausalkonjunktion'),
  cit.gp(8, 'Il quartiere è ___ ben collegato ___ tutti vogliono viverci.', [['così', 'talmente', 'tanto'], ['che']], '„così / talmente + Adjektiv/Adverb + che“ drückt eine Folge aus.'),
  cit.tr(9, 'Die Fußgängerzone wurde letztes Jahr erweitert.', ["La zona pedonale è stata ampliata l'anno scorso", "L'anno scorso la zona pedonale è stata ampliata", "L'anno scorso è stata ampliata la zona pedonale", "La zona pedonale è stata allargata l'anno scorso", "La zona pedonale è stata estesa l'anno scorso", "La zona pedonale venne ampliata l'anno scorso"], 'Passiv im Passato prossimo: è stata + Partizip, angeglichen an „la zona“.'),
  cit.tr(10, 'Da es keine Parkplätze gibt, fahren wir mit dem Fahrrad.', x(['Siccome', 'Dato che', 'Visto che', 'Poiché', 'Dal momento che'], ['non ci sono parcheggi,', "non c'è parcheggio,", 'non ci sono posti auto,'], ['andiamo in'], ['bicicletta', 'bici']), 'Vorangestellter Grund → „siccome“ (oder dato che / visto che / poiché).'),
  cit.od(11, 'Der Verein wurde von den Bewohnern des Viertels gegründet.', ["L'associazione", 'è', 'stata', 'fondata', 'dagli', 'abitanti', 'del', 'quartiere'], "Passiv: essere + Partizip (fondata, angeglichen an „l'associazione“) + da; da + gli → dagli."),
  cit.mt(12, 'Ordne zu.', [['la pista ciclabile', 'der Radweg'], ['i mezzi pubblici', 'der öffentliche Nahverkehr'], ["l'area verde", 'die Grünfläche'], ['il terreno edificabile', 'das Baugrundstück'], ["l'ingorgo", 'der Stau']], 'Wortschatz zur Stadtentwicklung.'),
];

/* ---------- b2-u9-imprevisti ---------- */
const imp = topic('b2-u9-imprevisti');
const IMPREVISTI: Exercise[] = [
  imp.ch(1, 'Laura, per favore, ___ di lamentarti del ritardo!', ['smettila', 'smettiti', 'smettine', 'smetterla'], 0, '„smetterla (di)“ = aufhören (mit etwas Nervigem); Imperativ (tu): smettila.'),
  imp.ch(2, "— Perché c'è tanta fila al controllo? — Non lo so, ___ qualche problema con lo scanner.", ['ci sarà', 'ci sia', 'ci fosse', 'ci sarebbe'], 0, 'Vermutung über die Gegenwart → Futuro semplice.'),
  imp.ch(3, 'Non so a che ora siamo arrivati in albergo: ___ le due di notte.', ['saranno state', 'saranno', 'siano', 'sarebbero'], 0, 'Vermutung über die Vergangenheit → Futuro anteriore: saranno state le due = es war wohl zwei Uhr.'),
  imp.ch(4, 'Questo posto non mi piace: io ___!', ['ne vado', 'me ne vado', 'mi ne vado', 'me vado'], 1, '„andarsene“ = weggehen: me ne vado. Vor „ne“ wird „mi“ zu „me“.'),
  imp.gp(5, "In agosto ci ___ (volere) molta pazienza per trovare un albergo.", [['vuole']], '„volerci“ = nötig sein; das Verb richtet sich nach „molta pazienza“ (Singular) → ci vuole.'),
  imp.gp(6, 'La camera era sbagliata e noi ___ ___ siamo presa con il receptionist.', [['ce'], ['la']], '„prendersela con qualcuno“ = sich über jemanden ärgern, es an jemandem auslassen: ce la siamo presa.', 'prendersela'),
  imp.gp(7, 'Il volo doveva partire alle otto e sono già le otto e un quarto: ___ (esserci) qualche problema.', [['ci sarà']], 'Vermutung über die Gegenwart → Futuro semplice: „ci sarà qualche problema“ = es gibt wohl ein Problem.'),
  imp.gp(8, 'Hai una chiamata persa da un numero sconosciuto. Chi ti ___ ___ (chiamare)?', [['avrà'], ['chiamato']], 'Vermutung über Vergangenes → Futuro anteriore.'),
  imp.tr(9, 'Mach dir keine Sorgen, ich komme allein zurecht.', [
    ...x(['Non preoccuparti,', 'Non ti preoccupare,'], ['me la cavo', 'me la caverò', 'ce la faccio'], ['da solo', 'da sola']),
  ], '„cavarsela“ = zurechtkommen; „farcela“ = es schaffen.'),
  imp.tr(10, 'Er wird wohl den Bus verpasst haben.', [
    ...x(['(Lui) avrà perso'], ["l'autobus", 'il bus', 'il pullman']),
  ], 'Vermutung über Vergangenes → Futuro anteriore.'),
  imp.od(11, 'Wir haben es geschafft, den letzten Zug zu erwischen.', ['Ce', "l'abbiamo", 'fatta', 'a', 'prendere', "l'ultimo", 'treno'], "„farcela a + Infinitiv“: ce l'abbiamo fatta – das Partizip steht immer auf -a."),
  imp.mt(12, 'Ordne zu.', [['perdere il volo', 'den Flug verpassen'], ['imbarcare i bagagli', 'das Gepäck aufgeben'], ["la carta d'imbarco", 'die Bordkarte'], ['il ritardo', 'die Verspätung'], ['il deposito bagagli', 'die Gepäckaufbewahrung']], 'Wortschatz für Flughafen und Reise.'),
];

/* ---------- b2-u9b-reclami ---------- */
const rec = topic('b2-u9b-reclami');
const RECLAMI: Exercise[] = [
  rec.ch(1, "Se Lei ___ il modulo di reclamo, l'albergo dovrà risponderLe entro un mese.", ['compila', 'compilasse', 'compili', 'compilerebbe'], 0, 'Realer Bedingungssatz: se + Presente (oder Futuro), Hauptsatz im Futuro.'),
  rec.ch(2, 'Se non ___ tanto turismo di massa, le città sarebbero più vivibili.', ['ci fosse', "c'è", 'ci sarebbe', 'ci sia'], 0, 'Irreale Gegenwart: se + Congiuntivo imperfetto, Hauptsatz im Condizionale presente.'),
  rec.ch(3, 'Chiediamo un risarcimento ___ il volo è arrivato con sei ore di ritardo.', ['dato che', 'a meno che', 'purché', 'a patto che'], 0, '„dato che“ nennt einen Grund (+ Indikativ); die anderen sind Bedingungskonjunktionen mit Congiuntivo.'),
  rec.ch(4, "Ti avrei avvisato ___ che l'albergo era così lontano dal centro.", ['se avessi saputo', 'se avrei saputo', 'se saprei', 'se abbia saputo'], 0, 'Irreale Vergangenheit: se + Congiuntivo trapassato. Nach dem bedingenden „se“ steht nie Condizionale.'),
  rec.ch(5, 'Wenn eine Fluggesellschaft mehr Tickets verkauft, als es Sitze gibt, spricht man von …', ["l'overbooking", 'lo scalo', 'la coincidenza', "l'imbarco"], 0, "„l'overbooking“ (seltener: la sovraprenotazione) = Überbuchung."),
  rec.gp(6, 'Se ___ (viaggiare, noi) in bassa stagione, risparmieremmo molti soldi.', [['viaggiassimo']], 'Hypothetische Bedingung: se + Congiuntivo imperfetto.'),
  rec.gp(7, "Se l'albergo non ci ___ (cambiare) la camera, ___ (presentare, noi) un reclamo.", [['cambia', 'cambierà'], ['presenteremo', 'presentiamo']], 'Realer Bedingungssatz: se + Presente oder Futuro (nie Congiuntivo presente), Hauptsatz im Futuro oder Presente.'),
  rec.gp(8, 'Non avremmo perso la coincidenza se il primo volo non ___ ___ (partire) in ritardo.', [['fosse'], ['partito']], 'Irreale Vergangenheit: se + Congiuntivo trapassato; partire mit essere → fosse partito.'),
  rec.tr(9, 'Wenn das Zimmer nicht sauber ist, beschweren Sie sich an der Rezeption.', x(['Se la'], ['camera', 'stanza'], ['non è pulita,'], ['si lamenti', 'reclami', 'protesti', 'faccia reclamo', 'presenti un reclamo'], ['alla reception']), 'Realer Bedingungssatz + Imperativ (Lei): si lamenti, faccia reclamo.'),
  rec.tr(10, 'Se tutti viaggiassimo in modo più sostenibile, il pianeta ci ringrazierebbe.', x(['Wenn wir alle nachhaltiger'], ['reisen würden,', 'reisten,'], ['würde der Planet es uns danken', 'würde es uns der Planet danken', 'würde uns der Planet danken', 'würde der Planet uns danken', 'würde uns der Planet dafür danken', 'wäre uns der Planet dankbar']), 'Irreale Gegenwart: se + Congiuntivo imperfetto + Condizionale presente.', 'it-de'),
  rec.od(11, 'Wenn ich du wäre, würde ich eine Beschwerde einreichen.', ['Se', 'fossi', 'in', 'te', 'presenterei', 'un', 'reclamo'], 'Ratschlag mit irrealem Bedingungssatz: se fossi in te … + Condizionale.'),
  rec.mt(12, 'Ordne zu.', [['il modulo di reclamo', 'das Beschwerdeformular'], ['il risarcimento', 'die Entschädigung'], ['il turismo sostenibile', 'der nachhaltige Tourismus'], ["l'impronta di carbonio", 'der CO₂-Fußabdruck'], ["l'agenzia di viaggi", 'das Reisebüro']], 'Wortschatz zu Reklamationen und verantwortungsvollem Reisen.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/b2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_B2: Record<string, Exercise[]> = {
  'b2-u7-carattere': CARATTERE,
  'b2-u7b-convivenza': CONVIVENZA,
  'b2-u8-abitare': ABITARE,
  'b2-u8b-citta': CITTA,
  'b2-u9-imprevisti': IMPREVISTI,
  'b2-u9b-reclami': RECLAMI,
};
