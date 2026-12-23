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

/* ---------- a2-u9-lavoro ---------- */
const lav = topic('a2-u9-lavoro');
const LAVORO: Exercise[] = [
  lav.ch(1, '„Inviare il curriculum a …“ – Was sollst du schicken?', ['den Lebenslauf', 'das Arbeitszeugnis', 'ein Foto', 'die Kündigung'], 0, 'il curriculum (vitae) = der Lebenslauf; oft kurz: il CV (gesprochen „ci-vu“).'),
  lav.ch(2, 'Mia nonna ___ nel 1940 in un paese della Calabria.', ['è nata', 'ha nato', 'è nato', 'nata'], 0, 'nascere bildet das Passato prossimo mit essere; das Partizip richtet sich nach dem Subjekt: mia nonna è nata.'),
  lav.ch(3, "„Costituisce titolo preferenziale l'esperienza nel servizio clienti.“ bedeutet …", ['Erfahrung im Kundenservice ist von Vorteil.', 'Erfahrung im Kundenservice ist Pflicht.', 'Man sammelt Erfahrung im Kundenservice.', 'Der Kundenservice bewertet die Bewerber.'], 0, 'costituisce titolo preferenziale = ist von Vorteil. Pflicht wäre: è indispensabile / è richiesta.'),
  lav.ch(4, 'Vivo a Bologna ___ sei mesi.', ['da', 'durante', 'fa', 'di'], 0, 'da + Zeitraum = seit … (die Handlung dauert noch an, daher Präsens).'),
  lav.ch(5, "Ieri ___ l'offerta di lavoro su Internet. (loro)", ['hanno pubblicato', 'sono pubblicati', 'hanno pubblicati', 'abbiamo pubblicato'], 0, 'pubblicare hat ein direktes Objekt → avere. Das Partizip bleibt hier unverändert: hanno pubblicato.'),
  lav.gp(6, "Mio padre ___ (lavorare) quarant'anni nella stessa fabbrica e ___ (andare) in pensione nel 2020.", [['ha lavorato'], ['è andato']], 'lavorare → avere (ha lavorato), andare → essere (è andato). andare in pensione = in Rente gehen.'),
  lav.gp(7, 'Da quanto ___ cerchi lavoro? – ___ tre mesi.', [['tempo'], ['Da']], 'Da quanto tempo …? = Wie lange schon …? Antwort: da + Zeitraum.'),
  lav.gp(8, 'Mi ___ (interessare) molto il posto di cuoco che ___ (vedere, io) ieri sul giornale.', [['interessa'], ['ho visto']], 'interessare funktioniert wie piacere: mi interessa + Singular. vedere → ho visto (unregelmäßiges Partizip).'),
  lav.tr(9, 'Seit 2021 arbeite ich als Krankenpfleger.', [
    ...x(['Lavoro come infermiere', "Faccio l'infermiere", 'Sono infermiere'], ['dal 2021']),
    ...x(['Dal 2021'], ['lavoro come infermiere', "faccio l'infermiere", 'sono infermiere']),
  ], 'da + Zeitpunkt = seit (dal 2021); die Handlung dauert an → Präsens. Beruf: lavorare come … / fare il …'),
  lav.tr(10, 'Ich habe ein Praktikum in einer Bank gemacht.', [
    ...x(['Ho fatto'], ['uno stage', 'un tirocinio'], ['in (una) banca', 'presso una banca']),
  ], 'Praktikum = lo stage oder il tirocinio. fare → ho fatto (mit avere).'),
  lav.od(11, 'Ich schicke Ihnen meinen Lebenslauf.', ['Le', 'invio', 'il', 'mio', 'curriculum'], 'Le = Ihnen (Lei, indirektes Objekt) steht vor dem konjugierten Verb.'),
  lav.mt(12, 'Ordne zu.', [['il contratto', 'der Vertrag'], ["l'offerta di lavoro", 'das Stellenangebot'], ['il capo', 'der Chef'], ['andare in pensione', 'in Rente gehen'], ['il collega', 'der Arbeitskollege']]),
];

/* ---------- a2-u9b-colloquio ---------- */
const col = topic('a2-u9b-colloquio');
const COLLOQUIO: Exercise[] = [
  col.ch(1, '„Erzählen Sie mir von Ihrer Erfahrung.“ (Lei)', ['Mi parli della Sua esperienza.', 'Parlami della tua esperienza.', 'Parlarmi della Sua esperienza.', 'Mi parli della mia esperienza.'], 0, 'Imperativ für Lei: parli; das Pronomen steht davor → mi parli. Bei tu wird es angehängt: parlami.'),
  col.ch(2, 'Welche Eigenschaft ist eher eine Schwäche?', ['impaziente', 'creativo', 'gentile', 'responsabile'], 0, 'impaziente = ungeduldig. creativo, gentile und responsabile sind Stärken.'),
  col.ch(3, "Il mio difetto più grande è che a volte sono un po' ___: voglio fare tutto alla perfezione.", ['perfezionista', 'pigro', 'ritardatario', 'disordinato'], 0, 'perfezionista ist im Singular gleich für männlich und weiblich.'),
  col.ch(4, 'Quando potrebbe cominciare? – ___ cominciare lunedì prossimo.', ['Potrei', 'Ho potuto', 'Potevo di', 'Potessi'], 0, 'Höfliche Antwort im Condizionale: potrei = ich könnte. Ho potuto ist Vergangenheit.'),
  col.ch(5, 'Piacere di conoscerla. – ___', ['Piacere mio.', 'Di niente.', 'Mi dispiace.', 'Buon appetito!'], 0, 'Piacere mio. = Ganz meinerseits. – die übliche Antwort auf „Piacere (di conoscerla)“.'),
  col.gp(6, 'Nel 2022 ___ (fare, io) un master e poi ___ (andare, io) in Irlanda per migliorare il mio inglese.', [['ho fatto'], ['sono andato', 'sono andata']], 'fare + Objekt → avere: ho fatto; andare → essere mit Angleichung: sono andato / andata.'),
  col.gp(7, '___ (volere, io, höflich) farLe una domanda sulle ferie.', [['Vorrei', 'Volevo']], 'Höfliche Bitte: vorrei / volevo = ich möchte / ich wollte. „Voglio“ klingt direkter.'),
  col.gp(8, 'Perché ___ (lasciare, Lei) il Suo ultimo lavoro? – Perché il contratto ___ (scadere).', [['ha lasciato'], ['è scaduto', 'era scaduto']], 'lasciare + Objekt → avere (Lei: 3. Person: ha lasciato); scadere (ablaufen) → essere: è scaduto.'),
  col.tr(9, 'Ich habe viel Erfahrung im Verkauf.', [
    ...x(['Ho molta esperienza', 'Ho tanta esperienza'], ['nella vendita', 'nelle vendite', 'nel settore delle vendite', 'come venditore', 'come venditrice']),
  ], 'esperienza ist weiblich → molta esperienza. Verkauf = la vendita / le vendite.'),
  col.tr(10, 'Quando ha finito gli studi?', [
    'Wann haben Sie Ihr Studium beendet?',
    'Wann haben Sie das Studium beendet?',
    'Wann haben Sie Ihr Studium abgeschlossen?',
    'Wann haben Sie das Studium abgeschlossen?',
    'Wann haben Sie Ihre Ausbildung beendet?',
    'Wann haben Sie Ihre Ausbildung abgeschlossen?',
    'Wann hat er sein Studium beendet?',
    'Wann hat sie ihr Studium beendet?',
    'Wann hat er sein Studium abgeschlossen?',
    'Wann hat sie ihr Studium abgeschlossen?',
  ], 'finire gli studi = das Studium / die Ausbildung beenden. Im Vorstellungsgespräch: (Lei) ha finito → „Sie“.', 'it-de'),
  col.od(11, 'Vielen Dank für Ihre Zeit.', ['Grazie', 'mille', 'per', 'il', 'Suo', 'tempo'], 'grazie per + Nomen; il Suo tempo = Ihre Zeit (Lei).'),
  col.mt(12, 'Ordne zu.', [['il punto debole', 'die Schwäche'], ['il punto di forza', 'die Stärke'], ['il candidato', 'der Bewerber'], ['la formazione', 'die Ausbildung'], ['assumere', 'einstellen']]),
];

/* ---------- a2-u10-feste ---------- */
const fes = topic('a2-u10-feste');
const FESTE: Exercise[] = [
  fes.ch(1, 'Dein Freund hat morgen eine Prüfung. Du sagst:', ['In bocca al lupo!', 'Buon appetito!', 'Cin cin!', 'Buon Natale!'], 0, 'In bocca al lupo! = Viel Glück! / Hals- und Beinbruch! Antwort: Crepi! oder Grazie!'),
  fes.ch(2, 'Auf einer Hochzeit ruft man:', ['Viva gli sposi!', 'Guarisci presto!', 'Buon appetito!', 'Buon compleanno!'], 0, 'Viva gli sposi! = Hoch lebe das Brautpaar! gli sposi = das Brautpaar.'),
  fes.ch(3, 'Hai comprato le candeline? – Sì, ___ ho comprate stamattina.', ['le', 'la', 'li', 'gli'], 0, 'le candeline (f, Pl.) ist direktes Objekt → le; das Partizip richtet sich danach: comprate.'),
  fes.ch(4, "Domani è l'anniversario dei miei genitori. Che cosa ___ regalo?", ['gli', 'li', 'le', 'si'], 0, 'regalare qualcosa a qualcuno: „ai miei genitori“ ist indirektes Objekt im Plural → gli (= ihnen).'),
  fes.ch(5, "Il giorno dell'Epifania (6 gennaio) in Italia …", ['bringt die Befana den Kindern Süßigkeiten.', 'feiert man Silvester.', 'isst man um Mitternacht Linsen.', 'beginnt die Fastenzeit.'], 0, 'Die Befana, eine alte Frau auf einem Besen, füllt in der Nacht zum 6. Januar die Strümpfe der Kinder – wer nicht brav war, bekommt „Kohle“.'),
  fes.gp(6, "Stasera ___ (guardare, io) i fuochi d'artificio e domani i miei cugini ___ (venire) a pranzo.", [['guarderò'], ['verranno']], 'Futuro semplice: guardare → guarderò; venire ist unregelmäßig: verranno.', 'Futuro semplice'),
  fes.gp(7, 'Tanti auguri! Cento di questi ___!', [['giorni']], 'Feste Glückwunschformel: Cento di questi giorni! = Auf viele weitere Jahre! (wörtlich: hundert solche Tage)'),
  fes.gp(8, 'Il regalo per Anna è già pronto. ___ do domani alla festa.', [['Glielo']], 'le (Anna) + lo (il regalo) → glielo, ein Wort vor dem Verb.', 'ihr + es'),
  fes.tr(9, 'Wir werden am Samstag eine Überraschungsparty machen.', [
    ...x(['Sabato'], ['faremo', 'organizzeremo', 'daremo'], ['una festa a sorpresa']),
    ...x(['Faremo', 'Organizzeremo', 'Daremo'], ['una festa a sorpresa sabato']),
  ], 'Futuro semplice: fare → faremo, organizzare → organizzeremo, dare → daremo. Überraschungsparty = la festa a sorpresa.'),
  fes.tr(10, 'Ich wünsche euch frohe Weihnachten!', [
    ...x(['Vi auguro'], ['(un) buon Natale!', 'un felice Natale!']),
  ], 'augurare qualcosa a qualcuno: euch = vi.'),
  fes.od(11, 'Wir werden ihr eine Schokoladentorte backen.', ['Le', 'prepareremo', 'una', 'torta', 'al', 'cioccolato'], 'Das Pronomen le (= ihr) steht vor dem konjugierten Verb.'),
  fes.mt(12, 'Ordne zu.', [['la torta', 'die Torte'], ['le candeline', 'die Kerzen'], ["i fuochi d'artificio", 'das Feuerwerk'], ['il costume', 'das Kostüm'], ['la vigilia di Natale', 'der Heiligabend']]),
];

/* ---------- a2-u10b-inviti ---------- */
const inv = topic('a2-u10b-inviti');
const INVITI: Exercise[] = [
  inv.ch(1, 'Du lehnst eine Einladung höflich ab:', ['Mi piacerebbe molto, ma quel giorno non posso.', 'Non voglio venire.', 'Certo che sì!', 'La tua festa non mi interessa.'], 0, 'mi piacerebbe molto = ich würde sehr gern – macht eine Absage freundlicher.'),
  inv.ch(2, 'Du triffst abends eine Bekannte auf der Straße:', ['Buonasera! Come sta?', 'Buonanotte! A domani.', 'Arrivederci! Come va?', 'A dopo! Piacere.'], 0, 'buonasera gilt als Begrüßung ab dem (späten) Nachmittag; buonanotte sagt man nur zum Abschied.'),
  inv.ch(3, "Dov'è Gianni? – ___ facendo la doccia, arriva subito.", ['Si sta', 'Sta si', 'Si è', 'È'], 0, 'farsi la doccia + Gerundio: si sta facendo la doccia = sta facendosi la doccia.'),
  inv.ch(4, 'Hai invitato le tue colleghe? – No, non ___ ho invitate.', ['le', 'gli', 'li', 'loro'], 0, 'invitare qualcuno: direktes Objekt, weiblich Plural → le; Partizip: invitate.'),
  inv.ch(5, "Ci vediamo alle otto? – È un po' presto. ___ alle nove?", ['Perché non ci vediamo', 'Perché ci non vediamo', 'Perché non vedersi', 'Perché ci vediamo non'], 0, 'Perché non + Verb? = Warum nicht …? – ein Vorschlag. Reihenfolge: non + ci + Verb.'),
  inv.gp(6, "Adesso non posso uscire, ___ ___ (studiare) per l'esame.", [['sto'], ['studiando']], 'stare + Gerundio = gerade etwas tun. -are → -ando.'),
  inv.gp(7, "Grazie per l'invito. ___ (portare, io) qualcosa? – Non serve, ___ (avere, io) già tutto.", [['Porto'], ['ho']], 'Porto qualcosa? = Soll ich etwas mitbringen? Non serve = nicht nötig.'),
  inv.gp(8, 'Allora, devo andare. Ci vediamo la ___ settimana! – Ciao! ___ (divertirsi, tu)!', [['prossima', 'settimana prossima'], ['Divertiti']], 'la prossima settimana = nächste Woche. Divertiti! = Viel Spaß! (Imperativ mit angehängtem Pronomen).'),
  inv.tr(9, 'Hast du am Freitag Zeit? Wir gehen tanzen.', [
    ...x(['Hai tempo venerdì?', 'Venerdì hai tempo?', 'Sei libero venerdì?', 'Sei libera venerdì?', 'Venerdì sei libero?', 'Venerdì sei libera?'], ['Andiamo a ballare']),
  ], 'Zeit haben = avere tempo / essere libero/-a. „Wir gehen tanzen“ = andiamo a ballare.'),
  inv.tr(10, 'Wenn du Zeit hast, ruf mich an.', ['Se hai tempo, chiamami', 'Chiamami se hai tempo', 'Se hai tempo, telefonami', 'Telefonami se hai tempo', 'Se hai tempo, mi chiami', 'Quando hai tempo, chiamami'], 'Bejahter Imperativ (tu): chiama + mi → chiamami (Pronomen angehängt).'),
  inv.od(11, 'Ich warte vor dem Kino auf dich.', ['Ti', 'aspetto', 'davanti', 'al', 'cinema'], 'aspettare qualcuno = auf jemanden warten (direktes Objekt!); ti steht vor dem Verb. davanti a + il → davanti al.'),
  inv.mt(12, 'Ordne zu.', [['A dopo!', 'Bis später!'], ['Ci vediamo!', 'Wir sehen uns!'], ['Quanto tempo!', 'Lange nicht gesehen!'], ['Benvenuti!', 'Willkommen!'], ['Buon divertimento!', 'Viel Spaß!']]),
];

/* ---------- a2-u11-trasporti ---------- */
const tps = topic('a2-u11-trasporti');
const TRASPORTI: Exercise[] = [
  tps.ch(1, 'Eine Fahrkarte nur für die Hinfahrt ist …', ['un biglietto di sola andata', 'un biglietto di ritorno', 'un biglietto di andata e ritorno', 'un biglietto di seconda classe'], 0, 'di sola andata = einfach (nur hin); di andata e ritorno = hin und zurück.'),
  tps.ch(2, 'Il volo ___ Berlino atterra a Roma alle nove. (Herkunft)', ['da', 'di', 'per', 'a'], 0, 'da = Ausgangspunkt/Herkunft: il volo da Berlino; per = Ziel: il volo per Roma.'),
  tps.ch(3, 'Scusi, il posto 14B è libero? – No, mi dispiace, è ___.', ['occupato', 'occupata', 'libero', 'vuoto'], 0, 'il posto ist männlich → occupato.'),
  tps.ch(4, 'Am Check-in: „Ich möchte den Koffer aufgeben.“', ['Vorrei imbarcare la valigia.', 'Vorrei ritirare la valigia.', 'Vorrei perdere la valigia.', 'Vorrei aprire la valigia.'], 0, 'imbarcare = (Gepäck) aufgeben; ritirare = abholen.'),
  tps.ch(5, 'Im Zug: „Darf man sich hier hinsetzen?“ – Ci si ___ sedere qui?', ['può', 'possono', 'posso', 'potere'], 0, 'Unpersönliches si + 3. Person Singular: si può = man darf / man kann. Bei reflexiven Verben: ci si può sedere.'),
  tps.gp(6, "Questa è la valigia ___ Marta: dentro c'è un regalo ___ te.", [['di'], ['per']], 'di = Besitz (Martas Koffer); per te = für dich (Empfänger).'),
  tps.gp(7, 'Scusi, ___ (sapere, Lei) se questo treno ___ (fermarsi) a Bologna?', [['sa'], ['si ferma', 'ferma']], 'Lei → sa. fermarsi = (an)halten: il treno si ferma (bei Zügen auch einfach: ferma).'),
  tps.gp(8, 'Vorrei cambiare il mio biglietto: mi serve un posto ___ martedì.', [['per']], 'per + Zeitpunkt = für (einen Termin).', 'für'),
  tps.tr(9, 'Wie viel kostet eine Fahrkarte nach Verona?', [
    ...x(['Quanto costa', 'Quanto viene'], ['un biglietto per Verona?', 'il biglietto per Verona?']),
  ], 'Fahrkarte nach … = il biglietto per … Nach dem Preis fragt man mit Quanto costa? oder Quanto viene?'),
  tps.tr(10, 'Wo kann ich ein Taxi nehmen?', ['Dove posso prendere un taxi?', 'Dove si può prendere un taxi?', 'Dove posso trovare un taxi?'], 'Verkehrsmittel nehmen = prendere: prendere un taxi, il treno, la metro.'),
  tps.od(11, 'Wo ist die Gepäckausgabe?', ["Dov'è", 'il', 'ritiro', 'bagagli'], "il ritiro bagagli = die Gepäckausgabe. dove + è → dov'è."),
  tps.mt(12, 'Ordne zu.', [['la partenza', 'die Abfahrt'], ["l'arrivo", 'die Ankunft'], ['il corridoio', 'der Gang'], ["la carta d'imbarco", 'die Bordkarte'], ["l'orario", 'der Fahrplan']]),
];

/* ---------- a2-u11b-imprevisti ---------- */
const imp = topic('a2-u11b-imprevisti');
const IMPREVISTI: Exercise[] = [
  imp.ch(1, 'Welche Form ist das Imperfetto von „essere“ (noi)?', ['eravamo', 'siamo stati', 'siamo', 'saremo'], 0, 'essere ist im Imperfetto unregelmäßig: ero, eri, era, eravamo, eravate, erano.'),
  imp.ch(2, 'Quando ero bambino, ogni estate ___ al mare con i nonni.', ['andavo', 'sono andato', 'vado', 'andrò'], 0, 'Gewohnheit in der Vergangenheit (ogni estate) → Imperfetto.'),
  imp.ch(3, 'Siamo arrivati tre giorni ___ e non abbiamo ancora la valigia.', ['fa', 'da', 'durante', 'per'], 0, 'Zeitraum + fa = vor …: tre giorni fa = vor drei Tagen.'),
  imp.ch(4, "Stavo dormendo quando all'improvviso ___ il telefono.", ['ha squillato', 'squillava', 'squilla', 'squillerà'], 0, 'Laufende Handlung (stavo dormendo) wird durch ein Ereignis unterbrochen → Passato prossimo: ha squillato.'),
  imp.ch(5, '„Mi si è rotta la valigia.“ bedeutet …', ['Mein Koffer ist kaputtgegangen.', 'Ich habe den Koffer verloren.', 'Ich habe den Koffer gepackt.', 'Mein Koffer war schwer.'], 0, 'rompersi = kaputtgehen; mi zeigt, wen es trifft: mi si è rotta la valigia = mir ist der Koffer kaputtgegangen.'),
  imp.gp(6, 'Ieri ___ (perdere, io) il cellulare mentre ___ (essere, io) in metropolitana.', [['ho perso'], ['ero']], 'Ereignis → Passato prossimo (ho perso); Umstand / Situation → Imperfetto (ero).'),
  imp.gp(7, 'Non ___ (potere, noi) visitare il museo perché ___ (essere) chiuso.', [['abbiamo potuto'], ['era']], 'Nicht gelungene Handlung → abbiamo potuto; der Grund als Zustand → era.'),
  imp.gp(8, '___ (fare) molto freddo e non ___ (avere, io) la giacca, così ___ (comprare, io) un maglione.', [['Faceva'], ['avevo'], ['ho comprato']], 'Wetter und Umstände → Imperfetto (faceva, avevo); die Handlung als Folge → Passato prossimo (ho comprato).'),
  imp.tr(9, 'Der Zug hatte zwei Stunden Verspätung.', [
    ...x(['Il treno'], ['aveva', 'ha avuto'], ['due ore di ritardo', 'un ritardo di due ore']),
    'Il treno era in ritardo di due ore',
    'Il treno è arrivato con due ore di ritardo',
  ], 'il ritardo = die Verspätung; „arrivare in ritardo“ = verspätet ankommen.'),
  imp.tr(10, 'Wir standen drei Stunden lang im Stau.', [
    ...x(['Siamo stati', 'Siamo state', 'Siamo rimasti', 'Siamo rimaste'], ['(per) tre ore in coda', '(per) tre ore in un ingorgo', '(per) tre ore nel traffico', 'in coda (per) tre ore', 'in un ingorgo (per) tre ore', 'nel traffico (per) tre ore']),
    'Siamo rimasti bloccati nel traffico (per) tre ore',
    'Siamo rimasti (per) tre ore bloccati nel traffico',
  ], 'Abgeschlossener Zeitraum → Passato prossimo (siamo stati); per kann wegfallen.'),
  imp.od(11, 'Als ich ankam, war das Hotel voll.', ['Quando', 'sono', 'arrivato', "l'albergo", 'era', 'pieno'], 'Ankunft = Ereignis (sono arrivato), Zustand des Hotels = Hintergrund (era).'),
  imp.mt(12, 'Ordne zu.', [['il passaporto', 'der Reisepass'], ['rubare', 'stehlen'], ['il guasto', 'die Panne'], ['il commissariato', 'die Polizeiwache'], ['il reclamo', 'die Beschwerde']]),
];

/* ---------- a2-u12-mercato ---------- */
const mer = topic('a2-u12-mercato');
const MERCATO: Exercise[] = [
  mer.ch(1, 'Wähle: ein Stück Käse', ['un pezzo di formaggio', 'una lattina di formaggio', 'un litro di formaggio', 'una dozzina di formaggio'], 0, 'un pezzo di = ein Stück.'),
  mer.ch(2, 'Questo melone pesa due chili e quello ne pesa tre. Questo è ___ grande di quello.', ['meno', 'più', 'tanto', 'maggiore'], 0, 'meno + Adjektiv + di = weniger … als, hier: kleiner.'),
  mer.ch(3, "L'uva bianca è ___ dolce come quella nera.", ['così', 'quanto', 'più', 'meno'], 0, 'Gleichheit: (così) + Adjektiv + come = genauso … wie; auch: (tanto) … quanto.'),
  mer.ch(4, 'E il pane? ___ compri tu? – Sì, ___ compro io.', ['Lo / lo', 'Gli / gli', 'La / la', 'Li / li'], 0, 'il pane (m, Sg.) ist direktes Objekt → lo.'),
  mer.ch(5, '„Due etti e mezzo“ sind …', ['250 Gramm', '400 Gramm', '25 Gramm', '2,5 Kilo'], 0, 'un etto = 100 g; due etti e mezzo = 250 g.'),
  mer.gp(6, 'Qui le patate costano ___ che al supermercato: solo un euro al chilo.', [['meno']], 'Verb + meno = weniger. Vor einer Präposition (al supermercato) heißt „als“ che.', 'weniger'),
  mer.gp(7, 'Vorrei ___ litro di latte e un ___ di biscotti.', [['un', 'mezzo'], ['pacco', 'pacchetto']], 'un litro / mezzo litro di …; un pacco (pacchetto) di = eine Packung.'),
  mer.gp(8, "Quest'olio è il ___ (gut → der beste) del mercato, ma è anche il più ___ (caro).", [['migliore'], ['caro']], 'Superlativ: il migliore (unregelmäßig), sonst il più + Adjektiv.'),
  mer.tr(9, 'Die Bananen sind reif. Ich nehme ein Kilo.', [
    ...x(['Le banane sono mature.'], ['Ne prendo un chilo', 'Ne vorrei un chilo', 'Me ne dia un chilo', 'Prendo un chilo']),
  ], 'ein Kilo „davon“ → ne: ne prendo un chilo. le banane → mature (f, Pl.).'),
  mer.tr(10, 'Questi pomodori sono più cari di quelli di ieri.', [
    'Diese Tomaten sind teurer als die von gestern',
    'Die Tomaten hier sind teurer als die von gestern',
    'Diese Tomaten sind teurer als die gestern',
    'Diese Tomaten sind teurer als gestern',
  ], 'più + Adjektiv + di = Komparativ. quelli di ieri = die von gestern.', 'it-de'),
  mer.od(11, 'Wie viel kostet ein Kilo Äpfel?', ['Quanto', 'costa', 'un', 'chilo', 'di', 'mele'], 'Mengenangabe + di + Nomen ohne Artikel.'),
  mer.mt(12, 'Ordne zu.', [['il grammo', 'das Gramm'], ['il litro', 'der Liter'], ['il pacco', 'die Packung'], ['il sacchetto', 'die Tüte'], ['la fetta', 'die Scheibe']]),
];

/* ---------- a2-u12b-ristorante ---------- */
const ris = topic('a2-u12b-ristorante');
const RISTORANTE: Exercise[] = [
  ris.ch(1, 'Der Kellner fragt zwei Gäste: „Che cosa ___ da bere?“', ['vi porto', 'voi porto', 'mi porto', 'vi portare'], 0, 'Che cosa vi porto? = Was darf ich Ihnen/euch bringen? Mehrere Personen spricht man mit voi an → vi.'),
  ris.ch(2, 'Welche Bewertung ist positiv? „Questo ristorante mi sembra ___.“', ['ottimo', 'pessimo', 'carissimo', 'noioso'], 0, 'ottimo = ausgezeichnet, pessimo = miserabel. sembrare funktioniert wie piacere: mi sembra …'),
  ris.ch(3, "La carne è un po' ___: non riesco a tagliarla.", ['dura', 'morbida', 'dolce', 'tenera'], 0, 'dura = zäh, hart; tenera = zart.'),
  ris.ch(4, "Secondo me questo ristorante è ___ di quello all'angolo.", ['peggiore', 'più male', 'pessimo', 'il meno'], 0, 'cattivo → peggiore (unregelmäßiger Komparativ).'),
  ris.ch(5, 'Mi porta un altro tovagliolo? – Sì, ___ porto subito.', ['glielo', 'gliela', 'lo le', 'gli'], 0, 'Le (Ihnen) + lo (il tovagliolo) → glielo.'),
  ris.gp(6, 'I dolci di questo locale ___ ___ (piacere) tantissimo. (mir)', [['mi'], ['piacciono']], 'mi piacciono + Plural (i dolci).'),
  ris.gp(7, 'Secondo ___ (io) la zuppa è troppo salata, ma a Luigi ___ (sembrare) perfetta.', [['me'], ['sembra']], 'Meinung: secondo me …; sembrare wie piacere: a Luigi sembra + Singular.'),
  ris.gp(8, 'Scusi, ci ___ (portare, Lei) il conto, per favore? – Certo, ___ ___ porto subito.', [['porta'], ['ve'], ['lo']], 'Lei → porta. vi + lo (il conto) → ve lo.'),
  ris.tr(9, 'Wie hat dir der Fisch geschmeckt?', [
    "Com'era il pesce?",
    'Ti è piaciuto il pesce?',
    'Il pesce ti è piaciuto?',
    'Come ti è sembrato il pesce?',
    'Era buono il pesce?',
    'Il pesce era buono?',
  ], "Nach einer Bewertung fragen: Com'era …? / Ti è piaciuto …? / Come ti è sembrato …?"),
  ris.tr(10, 'Ich finde dieses Restaurant zu teuer.', [
    ...x(['Secondo me', 'Per me', 'A mio parere'], ['questo ristorante è troppo caro']),
    ...x(['Penso che', 'Credo che', 'Trovo che', 'Mi sembra che'], ['questo ristorante sia troppo caro']),
    'Questo ristorante mi sembra troppo caro',
    'Trovo questo ristorante troppo caro',
    'Questo ristorante secondo me è troppo caro',
  ], 'Meinung äußern: secondo me + Indikativ (penso che + Congiuntivo lernst du später). zu = troppo.'),
  ris.od(11, 'Was kostet das Tagesmenü?', ['Quanto', 'costa', 'il', 'menù', 'del', 'giorno'], 'il menù del giorno = das Tagesmenü zum Festpreis.'),
  ris.mt(12, 'Ordne zu.', [['salato', 'salzig'], ['piccante', 'scharf'], ['insipido', 'fade'], ['dolce', 'süß'], ['amaro', 'bitter']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/a2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_A2: Record<string, Exercise[]> = {
  'a2-u9-lavoro': LAVORO,
  'a2-u9b-colloquio': COLLOQUIO,
  'a2-u10-feste': FESTE,
  'a2-u10b-inviti': INVITI,
  'a2-u11-trasporti': TRASPORTI,
  'a2-u11b-imprevisti': IMPREVISTI,
  'a2-u12-mercato': MERCATO,
  'a2-u12b-ristorante': RISTORANTE,
};
