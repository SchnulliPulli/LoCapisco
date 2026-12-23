import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Kurzschreibweisen (IDs werden pro Thema automatisch als p-<thema>-01 … vergeben) ---------- */
type NoId<T> = Omit<T, 'id'>;
type Draft = NoId<ChoiceEx> | NoId<GapEx> | NoId<TranslateEx> | NoId<OrderEx> | NoId<MatchEx>;

const ch = (prompt: string, options: string[], answer: number, explanation?: string): NoId<ChoiceEx> => ({ type: 'choice', prompt, options, answer, explanation });
const gp = (text: string, answers: string[][], explanation?: string, hint?: string): NoId<GapEx> => ({ type: 'gap', text, answers, explanation, hint });
const tr = (prompt: string, answers: string[], explanation?: string, direction: 'de-it' | 'it-de' = 'de-it'): NoId<TranslateEx> => ({ type: 'translate', direction, prompt, answers, explanation });
const od = (prompt: string, words: string[], explanation?: string): NoId<OrderEx> => ({ type: 'order', prompt, words, explanation });
const mt = (prompt: string, pairs: [string, string][], explanation?: string): NoId<MatchEx> => ({ type: 'match', prompt, pairs, explanation });

/** Varianten ausmultiplizieren: „{a/b} c“ → „a c“, „b c“ */
const expand = (s: string): string[] => {
  const m = /\{([^{}]*)\}/.exec(s);
  if (!m) return [s];
  return m[1].split('/').flatMap((o) => expand(s.slice(0, m.index) + o + s.slice(m.index + m[0].length)));
};
const alt = (...xs: string[]): string[] => [...new Set(xs.flatMap(expand))];

const topic = (key: string, xs: Draft[]): [string, Exercise[]] => [key, xs.map((x, i) => ({ ...x, id: `p-${key}-${String(i + 1).padStart(2, '0')}` }) as Exercise)];

/** Zusatz-Aufgaben (C2) für den Aufgabenpool: Schlüssel = Lektions- oder Grammatik-ID. Pro Durchgang wird zufällig daraus gezogen. */
export const POOL_C2: Record<string, Exercise[]> = Object.fromEntries([
  // ===================== Grammatik =====================
  topic('c2-modalita-epistemica', [
    ch('Was bedeutet „Dev\'essere già partito, non vedo la sua macchina“?', ['Er ist vermutlich schon weggefahren.', 'Er muss sofort wegfahren (Pflicht).', 'Er soll bald wegfahren.', 'Er könnte wegfahren, falls nötig.'], 0, 'dovere + Infinitiv drückt Pflicht oder Vermutung aus; mit essere/avere + Partizip (dev\'essere partito) ist es eine Vermutung über Vergangenes.'),
    ch('„Difficilmente ___ in tempo con questo traffico.“', ['arrivassimo', 'arriveremo', 'arrivare', 'fossimo arrivati'], 1, '„Difficilmente“ ist ein Adverb und löst keinen Congiuntivo aus: Es steht mit Indikativ, meist mit Futur.'),
    ch('Welcher Satz ist im Standard korrekt?', ['È probabile che la relazione viene pubblicata domani.', 'È probabile che la relazione è pubblicata domani.', 'È probabile la relazione venga pubblicata domani.', 'È probabile che la relazione venga pubblicata domani.'], 3, 'Wahrscheinlichkeitsausdrücke (è probabile / possibile che) verlangen den Congiuntivo – und das „che“ darf nicht fehlen.'),
    ch('„Forse ___ (venire, loro) domani.“', ['vengano', 'venissero', 'vengono', 'venire'], 2, '„Forse“ steht mit Indikativ; „può darsi che“ verlangt dagegen den Congiuntivo: Può darsi che vengano.'),
    gp('Secondo fonti giudiziarie, il sindaco ___ ___ (incassare) tangenti per anni. (unbestätigte Meldung, vorzeitig)', [['avrebbe'], ['incassato']], 'Condizionale di dissociazione: Die Presse distanziert sich von unbestätigten Informationen – „soll … kassiert haben“.'),
    gp("C'è la possibilità che il volo ___ (subire) ritardi per la nebbia.", [['subisca']], '„C\'è la possibilità che“ drückt bloße Möglichkeit aus → Congiuntivo.'),
    gp("A quanto pare, l'inflazione ___ (continuare) a scendere nel prossimo trimestre.", [['continuerà', 'continua']], '„A quanto pare“ schwächt die Aussage ab, ist aber nur ein Einschub: Das Verb steht im Indikativ.'),
    gp('___ (essere) ormai le tre di notte quando finalmente squillò il telefono. (Vermutung über die Vergangenheit, Futuro anteriore)', [['Saranno state']], 'Das Futuro anteriore drückt eine Vermutung über die Vergangenheit aus: „Es wird wohl schon drei Uhr gewesen sein“.'),
    tr('Soweit ich mich erinnere, hat sie nie in Bologna gewohnt.', alt('{Che io ricordi/Che io mi ricordi/Per quanto io ricordi/Per quanto ricordi/Per quanto mi ricordi/Per quel che ricordo/Per quello che ricordo/A quanto ricordo}, (lei) non {ha mai abitato/ha mai vissuto/è mai vissuta} a Bologna'), '„Che io ricordi“ funktioniert wie „che io sappia“: fester Congiuntivo im Einschub.'),
    tr('Es ist zu vermuten, dass sich die Verhandlungen noch wochenlang hinziehen werden.', alt("{È da supporre/C'è da supporre/Si può supporre/È presumibile/È probabile} che {le trattative/i negoziati} {si protraggano/si protrarranno/andranno avanti/vadano avanti/dureranno/durino} {ancora per settimane/ancora per diverse settimane/ancora per varie settimane/per settimane/ancora settimane}"), '„È da supporre che“ + Congiuntivo; mit Zukunftsbezug ist auch das Futur möglich.'),
    od('Es ist wenig wahrscheinlich, dass sie unseren Vorschlag annehmen.', ['È', 'poco', 'probabile', 'che', 'accettino', 'la', 'nostra', 'proposta'], '„È poco probabile che“ + Congiuntivo.'),
    mt('Abschwächender Ausdruck → Bedeutung', [['fino a un certo punto', 'bis zu einem gewissen Grad'], ['a quanto pare', 'anscheinend'], ['a mio avviso', 'meines Erachtens'], ['in linea di massima', 'grundsätzlich, im Großen und Ganzen']]),
  ]),

  topic('c2-stile-letterario', [
    ch('„Ascoltava il colore tiepido della sua voce.“ – Welches Stilmittel liegt vor?', ['Anafora', 'Sinestesia', 'Iperbato', 'Chiasmo'], 1, 'Sinestesia: Sinneseindrücke werden vermischt (hören + Farbe + Temperatur).'),
    ch('In welchem Satz ist das Imperfetto ein „imperfetto narrativo“?', ['Da bambino vivevo a Catania.', 'Mentre leggevo, suonò il campanello.', 'Portava sempre il cappello.', 'Due giorni dopo, la squadra vinceva la finale a Wembley.'], 3, 'Ein punktuelles, abgeschlossenes Ereignis im Imperfetto – typisch für Presse und dramatisches Erzählen.'),
    ch('Welcher Satz verwendet das „presente storico“?', ['Nel 1504 Michelangelo termina il David.', 'Domani dipingo la camera.', 'Dipingo un quadro alla settimana.', 'Se dipingo questo, mi annoio.'], 0, 'Präsens für ein vergangenes Ereignis: typisch in Biografien und Chroniken.'),
    ch('Welcher Ausdruck enthält einen „epiteto“ (vorangestelltes, schmückendes Adjektiv)?', ['il tavolo rotondo', 'la macchina rossa del vicino', 'le placide acque del fiume', 'un libro interessante'], 2, 'Das vorangestellte Adjektiv betont eine Eigenschaft, die dem Nomen ohnehin zugeschrieben wird – poetischer Effekt.'),
    gp('Non appena ___ ___ (pronunciare, lei) quelle parole, se ne pentì. (Trapassato remoto)', [['ebbe'], ['pronunciato']], 'Trapassato remoto nach „(non) appena, dopo che, quando“, wenn der Hauptsatz im Passato remoto steht – heute nur noch literarisch.'),
    gp('Nel 1934 Pirandello riceve il Nobel; due anni dopo ___ (morire) a Roma. (Futuro storico)', [['morirà']], 'Futuro storico: In Biografien steht für spätere Ereignisse das Futur, wenn im presente storico erzählt wird.'),
    gp("Si fermò davanti alla porta. Che cosa le ___ (dire) quando l'avesse vista? (erlebte Rede)", [['avrebbe detto']], 'Erlebte Rede: Die Gedanken der Figur werden ohne Redeeinleitung wiedergegeben; Zukunft aus der Vergangenheit → Condizionale passato.'),
    gp('Lei chiuse gli occhi. Ormai non ___ (esserci) più ritorno: il giorno dopo ___ (andarsene) per sempre.', [["c'era"], ['se ne sarebbe andata']], 'Typisch für den discorso indiretto libero: Imperfetto für den Zustand, Condizionale passato für das Kommende.'),
    tr('Sobald er das Testament gelesen hatte, verbrannte er es. (literarisch)', alt('{Appena/Non appena/Dopo che/Quando} ebbe letto il testamento, lo bruciò', '{Una volta letto/Letto/Appena letto/Dopo aver letto/Dopo avere letto} il testamento, lo bruciò'), 'Im literarischen Stil: Trapassato remoto (ebbe letto) oder absolutes Partizip (letto il testamento).'),
    tr('Er sollte nie erfahren, dass sie ihn geliebt hatte.', alt("{Non avrebbe mai saputo/Non avrebbe mai scoperto/Mai avrebbe saputo/Non lo avrebbe mai saputo} che (lei) {lo aveva/l'aveva} amato"), 'Zukunft in der Vergangenheit: Condizionale passato für ein späteres Ereignis aus Sicht der Erzählung.'),
    od('Viele Jahre später sollte sie in jenes Haus zurückkehren.', ['Molti', 'anni', 'dopo', 'sarebbe', 'tornata', 'in', 'quella', 'casa'], 'Condizionale passato als „Zukunft in der Vergangenheit“ – typischer Erzählgestus.'),
    mt('Erzähltechnik → Bedeutung', [['la prolessi', 'die Vorausdeutung'], ['il monologo interiore', 'der innere Monolog'], ['il narratore testimone', 'der beobachtende Erzähler'], ['in medias res', 'mitten im Geschehen beginnend']]),
  ]),

  topic('c2-modi-di-dire', [
    ch('„Smettila di menare il can per ___ e dimmi che cosa è successo.“', ['la strada', "l'aia", 'il prato', 'la coda'], 1, '„Menare il can per l\'aia“ = um den heißen Brei herumreden (wörtlich: den Hund über die Tenne führen).'),
    ch('„Con quel commento hai colto nel ___.“ (den Nagel auf den Kopf treffen)', ['muro', 'chiodo', 'segno', 'martello'], 2, '„Cogliere nel segno“ = genau das Richtige sagen oder treffen.'),
    ch("„Sono tra l'incudine e il martello.“ bedeutet …", ['Ich arbeite als Schmied.', 'Ich fühle mich sicher.', 'Ich bin eingesperrt.', 'Ich stecke in einer Zwickmühle.'], 3, 'Man hat nur zwei schlechte Möglichkeiten – wörtlich „zwischen Amboss und Hammer“.'),
    ch('Welches Sprichwort passt? Jemand verspricht viel, tut aber nichts.', ["Tra il dire e il fare c'è di mezzo il mare.", 'Meglio un uovo oggi che una gallina domani.', 'Chi semina vento raccoglie tempesta.', 'Chi tace acconsente.'], 0, 'Zwischen Reden und Tun liegt „das Meer“, also ein weiter Weg.'),
    gp('Non preoccuparti per me: me ___ ___ (cavarsela, Futuro).', [['la'], ['caverò']], 'Pronominale Wendung mit festem „la“: cavarsela → me la cavo, te la cavi …'),
    gp('Il suo ennesimo ritardo è stato la goccia che ha fatto ___ il vaso.', [['traboccare']], '„La goccia che fa traboccare il vaso“ = der Tropfen, der das Fass zum Überlaufen bringt.'),
    gp('Mi dispiace, ma il tuo piano non sta né in cielo né in ___.', [['terra']], '„Non stare né in cielo né in terra“ = völlig abwegig sein, weder Hand noch Fuß haben.'),
    gp('Il capo ha sbagliato, ma alla fine ci sono ___ di mezzo io. (andare)', [['andato', 'andata']], '„Andarci di mezzo“ = den Kopf hinhalten, die Zeche zahlen (für etwas, das andere verschuldet haben).'),
    tr('Ich schlafe eine Nacht darüber und sage dir morgen Bescheid.', alt('{Ci dormo su/Ci dormo sopra/Ci dormirò su/Ci dormirò sopra} e domani {ti faccio sapere/ti farò sapere/ti dico qualcosa/ti dirò qualcosa/te lo dico/te lo dirò}', '{Ci dormo su/Ci dormo sopra/Ci dormirò su/Ci dormirò sopra} e {ti faccio sapere/ti farò sapere} domani'), '„Dormirci su“ = eine Nacht über etwas schlafen; dazu das Sprichwort „La notte porta consiglio“.'),
    tr('Sie hat immer das Heft in der Hand.', alt('Ha sempre {il/(lei) il} coltello dalla parte del manico', 'Lei ha sempre il coltello dalla parte del manico', 'Tiene sempre il coltello dalla parte del manico'), '„Avere il coltello dalla parte del manico“ = die Kontrolle haben, am längeren Hebel sitzen.'),
    od('Er gibt nie nach.', ['Non', 'dà', 'mai', 'il', 'braccio', 'a', 'torcere'], '„Non dare il braccio a torcere“ = stur bleiben, nicht nachgeben.'),
    mt('Italienisch → deutsche Entsprechung', [['Occhio non vede, cuore non duole.', 'Was ich nicht weiß, macht mich nicht heiß.'], ['Roma non fu fatta in un giorno.', 'Gut Ding will Weile haben.'], ['Raccontala a qualcun altro!', 'Das kannst du deiner Großmutter erzählen.'], ['dormire sugli allori', 'sich auf seinen Lorbeeren ausruhen']]),
  ]),

  topic('c2-ironia-pragmatica', [
    ch('— Hai finito la relazione? — Beh, ho cominciato a pensarci. Was wird angedeutet?', ['Der Bericht ist fertig.', 'Er hat praktisch noch nichts gemacht.', 'Er will nicht darüber reden.', 'Er braucht Hilfe beim Schreiben.'], 1, 'Implikatur: Die Antwort bleibt bewusst unter dem Erwarteten → „nein“.'),
    ch('„Andiamo bene!“ sagt man (mit ironischem Ton), wenn …', ['alles hervorragend läuft.', 'man gesund ist.', 'sich eine Lage gerade verschlechtert hat.', 'man jemanden lobt.'], 2, 'Ironischer Ausruf: „Na, das kann ja heiter werden!“'),
    ch('Welche Bitte ist am stärksten abgeschwächt (höflichste Form)?', ['Dammi la penna.', 'Mi dai la penna?', 'Mi serve la penna.', 'Ti dispiacerebbe prestarmi la penna un attimino?'], 3, 'Mehrere Abschwächungen: Konditional, „dispiacere“-Frage und Diminutiv.'),
    ch('„Dai, ci vediamo giovedì.“ – Funktion von „dai“ hier?', ['Aufforderung zur Eile', 'Abschluss des Gesprächs', 'Überraschung', 'Widerspruch'], 1, '„Dai“ kann auffordern oder überrascht klingen; hier leitet es freundlich das Ende des Gesprächs ein.'),
    gp('— Tuo fratello è un genio. — Beh, genio è una parola ___… è sveglio, tutto ___.', [['grossa'], ['qui', 'lì']], '„… è una parola grossa“ schwächt Widerspruch ab: „Naja, gleich ein Genie …“; „tutto qui“ = mehr nicht.'),
    gp('Ma che ___ sorpresa: la bolletta è raddoppiata! (bello, ironisch)', [['bella']], '„Bello + Nomen“ ist im Ausruf oft ironisch: che bella sorpresa, bell\'amico, bella roba.'),
    gp('Scusi, ___ (volere, io) chiederLe un piccolo favore, se non è troppo disturbo. (Höflichkeitsform)', [['volevo', 'vorrei']], 'Imperfetto di cortesia (volevo) bzw. Konditional (vorrei) mildern die Bitte ab.'),
    gp("— Com'era il film? — Mah… niente di ___.", [['che', 'speciale', 'eccezionale', 'particolare', 'straordinario']], '„Niente di che“ = nichts Besonderes – höfliche Kritik.'),
    tr('Würde es Ihnen etwas ausmachen, das Fenster zu schließen?', alt('Le {dispiacerebbe/dispiace/seccherebbe/darebbe fastidio} chiudere la finestra?', 'Sarebbe così gentile da chiudere la finestra?', 'Le spiacerebbe chiudere la finestra?'), 'Konditional + „dispiacere“: Standardstrategie höflicher Bitten (Lei).'),
    tr('Na toll, jetzt regnet es auch noch! (ironisch)', alt('{Che bello/Benissimo/Fantastico/Perfetto/Ottimo/Magnifico/Bene}, (e) {adesso/ora} {piove pure/piove anche/sta pure piovendo/sta anche piovendo/si mette pure a piovere/si mette anche a piovere/ci si mette pure la pioggia}!', 'Ci mancava solo la pioggia!', 'Ci mancava anche la pioggia!'), 'Ironie durch scheinbar positives Lob – „pure“ verstärkt den Ärger.'),
    od('Naja, so schlimm war es auch wieder nicht.', ['Beh', 'non', 'era', 'poi', 'così', 'grave'], '„Non essere poi così …“ relativiert eine Übertreibung.'),
    mt('Aussage → gemeinte Bedeutung', [['Domani mi alzo presto.', 'Ich komme nicht mit.'], ['Che caldo che fa qui!', 'Mach bitte das Fenster auf.'], ['Ne riparliamo.', 'Das Thema ist nicht erledigt.'], ['Ma lo sai che ore sono?', 'Du bist viel zu spät.']]),
  ]),

  topic('c2-retorica', [
    ch('„Vogliamo scuole dignitose, vogliamo ospedali dignitosi, vogliamo salari dignitosi.“ – Welches Stilmittel dominiert?', ['Chiasmo', 'Antitesi', 'Anafora', 'Eufemismo'], 2, 'Anapher: Wiederholung am Satzanfang (vogliamo …) – zugleich ein Trikolon.'),
    ch('Welche Formulierung ist eine direkte Ansprache des Publikums?', ["Secondo l'ultimo rapporto…", 'Pensate ai vostri figli.', 'In primo luogo…', 'In altre parole…'], 1, 'Appell ans Publikum: Die Zuhörer werden direkt einbezogen (voi).'),
    ch('„Il progetto è costoso; ___, non garantisce nemmeno dei risultati.“ (Steigerung)', ['per di più', 'invece', 'di conseguenza', 'vale a dire'], 0, '„Per di più“ (= obendrein) setzt ein weiteres, stärkeres Argument drauf.'),
    ch('Welcher Satz ist ein „argomento ad hominem“?', ["I dati dell'ISTAT contraddicono la sua tesi.", 'Se applichiamo la sua proposta, il deficit crescerà.', 'Diversi studi sostengono il contrario.', "Che ne può sapere di economia uno che non ha nemmeno finito l'università?"], 3, 'Angegriffen wird die Person, nicht das Argument – ein klassischer Fehlschluss.'),
    gp('Se è vero che la riforma ___ (avere) aspetti positivi, è altrettanto vero che arriva tardi.', [['ha']], '„Se è vero che …, è altrettanto vero che …“ räumt eine Tatsache ein und steht mit Indikativ.'),
    gp("È vero che l'energia nucleare emette pochissima CO₂; ___, le scorie pongono un problema irrisolto.", [['tuttavia', 'ciononostante', 'ciò nonostante', 'nondimeno', 'però', 'eppure', "d'altra parte", 'nonostante ciò']], 'Konzession + Widerlegung: Nach dem Zugeständnis folgt ein Gegenkonnektor.'),
    gp('Se ___ (vietare, noi) tutto ciò che comporta un rischio, ___ (dovere, noi) vietare anche le automobili.', [['vietassimo'], ['dovremmo']], 'Reductio ad absurdum: irreale Bedingung (Congiuntivo imperfetto + Condizionale).'),
    gp('Partiamo dal ___ che tutti i cittadini meritano le stesse opportunità.', [['presupposto', 'principio']], '„Partire dal presupposto che“ = von der Annahme ausgehen, dass.'),
    tr('Wie der Bericht zeigt, ist die Arbeitslosigkeit gestiegen.', alt('Come {mostra/dimostra/evidenzia/indica} {il rapporto/la relazione}, la disoccupazione è {aumentata/cresciuta/salita}', 'Come {il rapporto/la relazione} {mostra/dimostra/evidenzia/indica}, la disoccupazione è {aumentata/cresciuta/salita}'), 'Argument durch Daten: „come mostra / evidenzia …“'),
    tr('So paradox es klingen mag: Weniger ist mehr.', alt('Per quanto {paradossale possa sembrare/possa sembrare paradossale/sembri paradossale/paradossale sembri/possa suonare paradossale}, {meno è meglio/meno è di più/il meno è il più}', 'Per paradossale che {sembri/possa sembrare}, {meno è meglio/meno è di più/il meno è il più}'), '„Per quanto + Adjektiv + Congiuntivo“ = so … auch.'),
    od('Es ist keine Frage des Geldes, sondern des Willens.', ['Non', 'è', 'una', 'questione', 'di', 'soldi', 'ma', 'di', 'volontà'], 'Antithese mit „non … ma …“ (gehoben: bensì).'),
    mt('Fehlschluss → Beschreibung', [["l'argomento fantoccio", 'die Gegenposition verzerren'], ['la falsa dicotomia', 'nur zwei Optionen vorgeben'], ['la china scivolosa', 'unbelegte Kettenfolgen behaupten'], ["l'argomento d'autorità", 'sich nur auf Prestige berufen']]),
  ]),

  topic('c2-congiuntivo-reduplicativo', [
    ch('„___ quel che ___, non cambierò idea.“', ['Dicono / dicono', 'Dicano / dicano', 'Diranno / diranno', 'Dicessero / dicano'], 1, 'Reduplikative Struktur: zweimal dasselbe Verb, beide im Congiuntivo presente.'),
    ch('„Costasse quel che ___, voleva quella casa.“', ['costi', 'costava', 'costò', 'costasse'], 3, 'In der Vergangenheit: beide Verben im Congiuntivo imperfetto.'),
    ch('„Il fatto che il ministro si ___ dimesso non risolve nulla.“', ['sia', 'essere', 'fu', 'sarà'], 0, '„Il fatto che“ bewertet einen bekannten Sachverhalt → meist Congiuntivo.'),
    ch('Was bedeutet „Fosse come fosse, bisognava tentare“?', ['Da es draußen war, versuchte man es.', 'Weil es so war, versuchte man es nicht.', 'Wie auch immer es war, man musste es versuchen.', 'Wenn es anders wäre, müsste man es versuchen.'], 2, '„Fosse come fosse“ ist die Vergangenheitsform von „sia come sia“.'),
    gp("___ (andare) come ___, sarà comunque un'esperienza.", [['Vada'], ['vada']], '„Vada come vada“ = egal, wie es ausgeht (auch: comunque vada).'),
    gp('Dovunque tu ___ (essere), ti manderò una cartolina.', [['sia']], '„Dovunque / ovunque“ + Congiuntivo = wo auch immer.'),
    gp('Chiunque ___ (venire) e a qualunque ora ___ (arrivare), la porta sarà aperta.', [['venga'], ['arrivi']], 'Alle Wörter auf -unque (chiunque, qualunque, dovunque, comunque) stehen im verallgemeinernden Sinn mit Congiuntivo.'),
    gp("Che il progetto ___ (fallire) l'anno scorso non significa che fallirà anche stavolta.", [['sia fallito']], 'Vorangestellter che-Satz als Thema → Congiuntivo; Vergangenes: Congiuntivo passato.'),
    tr('Wo auch immer du wohnst, vergiss deine Wurzeln nicht.', alt('{Dovunque/Ovunque} {tu viva/tu abiti/viva/abiti}, non {dimenticare/scordare} le tue radici', '{Dovunque/Ovunque} {tu viva/tu abiti}, non {dimenticarti delle/scordarti delle} tue radici'), '„Dovunque / ovunque“ + Congiuntivo. „Tu“ macht die Person eindeutig, weil io, tu, lui im Congiuntivo gleich lauten.'),
    tr('Ob sie gewinnen oder verlieren, wir werden ihnen applaudieren.', alt('Che vincano o perdano, {li/le} applaudiremo', 'Che vincano o che perdano, {li/le} applaudiremo', 'Vincano o perdano, {li/le} applaudiremo'), 'Zwei gegensätzliche Verben im Congiuntivo: „che vincano o perdano“. Applaudire steht mit direktem Objekt.'),
    od('Was auch immer sie dir erzählen, glaub es nicht.', ['Qualunque', 'cosa', 'ti', 'raccontino', 'non', 'crederci'], '„Qualunque cosa“ + Congiuntivo; crederci = daran glauben.'),
    mt('Verbinde.', [['chiunque sia', 'wer auch immer es ist'], ['qualunque cosa faccia', 'was auch immer er tut'], ['che piova o no', 'ob es regnet oder nicht'], ['dovunque vadano', 'wohin auch immer sie gehen']]),
  ]),

  topic('c2-reggenze', [
    ch('„Da quando è in pensione, si è dato ___ giardinaggio.“', ['con il', 'al', 'per il', 'nel'], 1, '„Darsi a qualcosa“ = sich einer Sache widmen, mit etwas anfangen.'),
    ch("„Prima dell'inaugurazione resta ancora molto ___ fare.“", ['di', 'per', 'da', 'a'], 2, '„Da + Infinitiv“ = noch zu tun: molto da fare, qualcosa da bere.'),
    ch('Welcher Satz enthält eine falsche Präposition?', ['Mi sono reso conto del mio errore.', 'Ha insistito per accompagnarci.', 'Confido nel tuo aiuto.', 'Dipende di te.'], 3, 'Richtig: dipendere da → Dipende da te.'),
    ch('„Che cosa pensi ___ nuova direttrice?“ (Meinung)', ['della', 'alla', 'con la', 'dalla'], 0, '„Pensare di“ = eine Meinung haben über; „pensare a“ = an jemanden denken.'),
    gp("L'associazione si batte ___ una riforma profonda del sistema d'asilo.", [['per']], '„Battersi per“ = sich einsetzen, kämpfen für.'),
    gp('Il successo del piano consiste ___ far collaborare tutti.', [['nel']], '„Consistere in“ – vor einem Infinitiv meist mit Artikel: nel + Infinitiv.'),
    gp('È un collega prezioso: non possiamo fare a meno ___ lui.', [['di']], '„Fare a meno di“ = auf etwas/jemanden verzichten, ohne … auskommen.'),
    gp('Mi ricordo ___ quando da bambini sognavamo ___ diventare astronauti.', [['di'], ['di']], '„Ricordarsi di“ und „sognare di + Infinitiv“ – feste Präpositionen.'),
    tr('Am Ende haben wir uns für die günstigste Option entschieden.', alt("Alla fine {abbiamo optato per/ci siamo decisi per/abbiamo scelto} {l'opzione/la soluzione} più {economica/conveniente}", "Abbiamo finito per {scegliere/optare per} {l'opzione/la soluzione} più {economica/conveniente}"), '„Optare per“ / „decidersi per“ + Nomen, aber „scegliere“ ohne Präposition.'),
    tr('Dem Bericht fehlt es an Belegen.', alt('Il rapporto {manca di/è privo di/è carente di/difetta di} {prove/riscontri}', 'La relazione {manca di/è priva di/è carente di/difetta di} {prove/riscontri}', '{Al rapporto/Alla relazione} mancano (le) prove'), '„Mancare di“ / „essere privo di“ = ermangeln (gehoben).'),
    od('Halte dich an das, was im Vertrag steht.', ['Attieniti', 'a', 'ciò', 'che', 'dice', 'il', 'contratto'], '„Attenersi a“ = sich halten an; Imperativ tu: attieniti.'),
    mt('Verb + Präposition → Bedeutung', [['metterci molto a', 'lange brauchen, um'], ['incorrere in', '(einen Fehler) begehen, geraten in'], ['fungere da', 'fungieren als'], ['propendere per', 'eher zu etwas neigen']]),
  ]),

  topic('c2-varieta', [
    ch('Wie sagt man in der Toskana umgangssprachlich „dein Vater“?', ['to pare', "il tu' babbo", 'pàteto', 'tò pader'], 1, 'Toskanisch: babbo, dazu verkürztes tu\'. „To pare“ ist Venezianisch, „pàteto“ Neapolitanisch, „tò pader“ Lombardisch.'),
    ch('Süditalienisch „Tengo fame“ entspricht im Standard …', ['Faccio la fame.', 'Tengo duro.', 'Ho fame.', 'Tengo la fame lontana.'], 2, 'Im Süden, vor allem in Kampanien, ersetzt tenere oft avere: tengo fame, tengo due figli.'),
    ch('Wer „la casa“ wie [la ˈhaːsa] ausspricht, praktiziert …', ['il raddoppiamento sintattico', 'la metafonia', 'il troncamento', 'la gorgia toscana'], 3, 'Gorgia toscana: c, t und p werden zwischen Vokalen gehaucht.'),
    ch('Römisch: „Ndo vai?“ entspricht …', ['Dove vai?', 'Quando vai?', 'Come vai?', 'Con chi vai?'], 0, 'Im Romanesco wird „dove“ zu „ndo / indo“ verkürzt.'),
    gp('Sizilien: „Stamattina ___ (mangiare, io) una granita buonissima.“ (Passato remoto)', [['mangiai']], 'Im Süden steht das Passato remoto auch für kurz Zurückliegendes; im Standard: ho mangiato.'),
    gp('Toskana: „Noi stasera ___ ___ (andare) al cinema.“ (statt „andiamo“)', [['si'], ['va']], 'Toskanisch: noi + si + 3. Person Singular.'),
    gp('Mailand: „Dieci anni fa ___ (vedere, io) quel film.“ Standard, schriftlich: „Dieci anni fa ___ (vedere, io) quel film.“ (Vergangenheit)', [['ho visto', 'ho veduto'], ['vidi']], 'Im Norden hat das Passato prossimo das Passato remoto in der gesprochenen Sprache fast ganz verdrängt.'),
    gp('Neapel: „___ (tenere, io) sonno, vado a letto.“ (statt „ho“)', [['Tengo']], 'Süditalien: tenere statt avere.'),
    tr('Übersetze mit toskanischem „noi si …“: Wir fahren morgen ans Meer.', ['Noi domani si va al mare', 'Noi si va al mare domani', 'Domani noi si va al mare', 'Domani si va al mare', 'Si va al mare domani'], 'Toskanisch: noi si va statt noi andiamo.'),
    tr('Ho comandato due pizze con il natel. (Svizzera italiana)', alt('Ich habe {mit dem Handy/mit meinem Handy/per Handy/übers Handy} zwei Pizzen bestellt', 'Ich habe zwei Pizzen {mit dem Handy/mit meinem Handy/per Handy/übers Handy} bestellt', 'Ich bestellte {mit dem Handy/per Handy} zwei Pizzen'), 'Im Tessin heißt bestellen oft „comandare“ (Italien: ordinare) und das Handy „natel“ (Italien: cellulare).', 'it-de'),
    od('Nimm das Eis aus dem Tiefkühler. (sizilianisch-süditalienisch, statt „tira fuori“)', ['Esci', 'il', 'gelato', 'dal', 'congelatore'], 'Im Süden werden uscire, salire und scendere mit direktem Objekt gebraucht: esci il gelato, scendi il cane. Im Standard: tira fuori, porta giù.'),
    mt('Region → typisches Merkmal', [['Toskana', '„la casa“ mit gehauchtem c'], ['Norden', 'Passato prossimo auch für lang Vergangenes'], ['Kampanien', '„tengo“ statt „ho“'], ['Tessin', '„natel“ für „Handy“']]),
  ]),

  // ===================== Lektionen =====================
  topic('c2-u1-idiomatica', [
    ch('„Il piano gli si è ritorto contro.“ bedeutet …', ['Er hat ins Schwarze getroffen.', 'Er hat Glück gehabt.', 'Der Schuss ging nach hinten los.', 'Er hat aufgegeben.'], 2, 'Das Vorhaben hat dem Urheber selbst geschadet.'),
    ch('Wo sagt man traditionell „cocomero“ statt „anguria“ für „Wassermelone“?', ['in Rom und in der Toskana', 'in Mailand', 'in Turin', 'in Triest'], 0, 'Mittelitalien: cocomero; im Norden: anguria. Achtung: In Teilen Norditaliens kann „cocomero“ die Gurke bezeichnen.'),
    ch('„Al matrimonio hanno mangiato a quattro palmenti.“ bedeutet …', ['Sie haben nur wenig gegessen.', 'Sie haben sich den Bauch vollgeschlagen.', 'Sie haben im Stehen gegessen.', 'Sie haben sich schick gemacht.'], 1, '„Mangiare a quattro palmenti“ = gierig und viel essen (palmento = Mühlstein-Paar).'),
    ch('„Tranquillo, sono sul pezzo.“ (ugs.) bedeutet …', ['Ich rede zu viel.', 'Ich bin verrückt.', 'Ich bin pleite.', 'Ich bin voll bei der Sache / auf dem Laufenden.'], 3, '„Essere / stare sul pezzo“ = konzentriert und auf dem neuesten Stand sein.'),
    gp('Gli ho chiesto i soldi che mi deve, ma continua a tenermi sulla ___.', [['corda']], '„Tenere sulla corda“ = jemanden hinhalten, im Ungewissen lassen.'),
    gp('Di quello che dice la gente non me ne importa un ___.', [['fico', 'fico secco', 'tubo', 'cavolo', 'accidente', 'bel niente', 'bel nulla']], '„Non me ne importa un fico (secco)“ = es ist mir völlig egal.'),
    gp("Ha superato l'esame per il ___ della ___.", [['rotto'], ['cuffia']], '„Per il rotto della cuffia“ = mit Ach und Krach, gerade noch.'),
    gp('Firenze: „E te, icché tu ___ (pensare) di tutta questa storia?“', [['pensi']], 'Florentinisch: „te“ als Subjekt, „icché“ für „che cosa“ und ein zusätzliches „tu“ vor dem Verb.'),
    tr('Er hat mich im Stich gelassen.', alt('Mi {ha piantato/ha piantata/ha lasciato/ha lasciata/piantò/lasciò} in asso', 'Mi ha {abbandonato/abbandonata}'), '„Piantare / lasciare in asso“ = im Stich lassen.'),
    tr('Wir müssen den Stier bei den Hörnern packen.', alt('{Dobbiamo/Bisogna/Occorre} {prendere/afferrare} il toro per le corna'), 'Gleiches Bild wie im Deutschen: prendere il toro per le corna.'),
    od('Red nicht um das Problem herum.', ['Non', 'girare', 'intorno', 'al', 'problema'], '„Girare intorno a qualcosa / girarci intorno“ = um den heißen Brei herumreden.'),
    mt('Überregional → Toskana', [['il papà', 'il babbo'], ["l'anguria", 'il cocomero'], ['la stampella (Kleiderbügel)', 'la gruccia'], ['il lavello', "l'acquaio"]]),
  ]),

  topic('c2-k1-letteratura', [
    ch('Ein Gedicht aus 14 Versen (zwei Quartette, zwei Terzette) ist ein …', ['poema', 'sonetto', 'haiku', 'madrigale'], 1, 'Das Sonett entstand im 13. Jahrhundert in Sizilien (Giacomo da Lentini); Petrarca machte es berühmt.'),
    ch('Zu welcher Gattung gehört „I promessi sposi“ von Alessandro Manzoni?', ['il romanzo storico', 'il romanzo giallo', 'il romanzo epistolare', 'il romanzo di fantascienza'], 0, 'Der Roman spielt in der Lombardei des 17. Jahrhunderts und prägte die moderne italienische Schriftsprache.'),
    ch('„Verismo“ (Giovanni Verga) bezeichnet eine Literatur, in der …', ['nur wahre historische Ereignisse vorkommen.', 'Zauberer die Hauptrolle spielen.', 'das Leben einfacher Menschen möglichst objektiv und ungeschönt dargestellt wird.', 'der Erzähler sich ständig an den Leser wendet.'], 2, 'Der Erzähler tritt zurück („impersonalità“); Schauplatz ist oft Sizilien, z. B. in „I Malavoglia“ (1881).'),
    ch('In einer Rezension heißt es: „La trama risulta poco verosimile.“ Gemeint ist:', ['Die Handlung ist sehr spannend.', 'Die Figuren sind schlecht gezeichnet.', 'Der Stil ist zu schlicht.', 'Die Handlung ist wenig glaubwürdig.'], 3, 'verosimile = glaubwürdig, wahrscheinlich.'),
    gp('Il ___ del romanzo è aperto: ogni lettore decide che cosa succede.', [['finale']], 'il finale (aperto) = das (offene) Ende; gehoben auch: l\'epilogo, lo scioglimento.'),
    gp("L'autrice ___ (riuscire) a far sì che il lettore ___ (identificarsi) con un personaggio in apparenza antipatico.", [['riesce'], ['si identifichi']], 'Rezensionen stehen meist im Präsens; „far sì che“ + Congiuntivo.'),
    gp('Una ___ è un racconto breve in prosa, come le cento che compongono il „Decameron“ di Boccaccio.', [['novella']], 'la novella = die Novelle; das Decameron enthält hundert davon, erzählt an zehn Tagen.'),
    gp('Dante ___ (morire) a Ravenna nel 1321, poco dopo aver terminato la Divina Commedia. (presente storico)', [['muore']], 'Presente storico: typisch für Biografien und Literaturgeschichte.'),
    tr('Der Roman spielt im Mailand der Nachkriegszeit.', alt('Il romanzo {si svolge/è ambientato/si ambienta/ha luogo} {nella Milano del dopoguerra/nella Milano del secondo dopoguerra/a Milano nel dopoguerra}'), '„Svolgersi / essere ambientato“ = spielen in. Städtenamen mit näherer Bestimmung sind weiblich: la Milano del dopoguerra.'),
    tr('Der Erzähler ist unzuverlässig: Er verschweigt dem Leser das Wichtigste.', alt("Il narratore {è inaffidabile/non è affidabile/è poco affidabile/è inattendibile}: {nasconde/tace/cela} al lettore {la cosa più importante/l'essenziale/le cose più importanti}", "Il narratore {è inaffidabile/non è affidabile/è poco affidabile/è inattendibile}: {nasconde/tace/cela} {la cosa più importante/l'essenziale/le cose più importanti} al lettore"), 'il narratore inaffidabile = unzuverlässiger Erzähler.'),
    od('Die Geschichte wird aus der Sicht eines Kindes erzählt.', ['La', 'storia', 'è', 'narrata', 'dal', 'punto', 'di', 'vista', 'di', 'un', 'bambino'], 'Passiv mit essere + angeglichenem Partizip; dal punto di vista di = aus der Sicht von.'),
    mt('Fachbegriff → Bedeutung', [['il personaggio piatto', 'eindimensionale Figur'], ["l'assonanza", 'Gleichklang nur der Vokale'], ['lo pseudonimo', 'der Deckname'], ["l'intertestualità", 'Bezug auf andere Texte']]),
  ]),

  topic('c2-k2-dibattito', [
    ch('„Va da sé che …“ bedeutet …', ['Es ist verboten, dass …', 'Man geht weg, weil …', 'Es versteht sich von selbst, dass …', 'Es ist schwer zu sagen, ob …'], 2, '„Andare da sé“ = selbstverständlich sein; auch: è ovvio che, inutile dire che.'),
    ch('„Vorrei ___ quanto ha appena detto: non tutti i giovani la pensano così.“', ['precisare', 'archiviare', 'brandire', 'acclamare'], 0, 'precisare = präzisieren, genauer fassen.'),
    ch('„All\'insegna della trasparenza, pubblicheremo tutti i dati.“ – „all\'insegna di“ heißt …', ['trotz', 'im Zeichen von', 'aus Mangel an', 'anstelle von'], 1, 'Gehoben: „all\'insegna di“ = im Zeichen von, ganz im Sinne von.'),
    ch('Der Moderator unterbricht. Welche Formulierung ist höflich und bestimmt?', ['Stia zitto!', 'Lei non capisce niente.', 'Vabbè, come vuole.', 'Se mi permette, La interrompo un attimo per dare spazio alla replica.'], 3, 'Abschwächung (se mi permette) + klare Handlung (La interrompo).'),
    gp('È innegabile che il dibattito ___ (essere) necessario.', [['sia', 'è']], 'Nach „è innegabile che“ steht im gepflegten Stil meist der Congiuntivo; wer die Gewissheit betont, wählt den Indikativ.'),
    gp('Non credo che la sua posizione ___ (reggere) alla luce dei dati.', [['regga']], '„Non credo che“ + Congiuntivo; reggere = standhalten.'),
    gp('___ ciò, passo al mio secondo argomento.', [['Detto', 'Premesso', 'Chiarito', 'Precisato']], '„Detto ciò / detto questo“ = nachdem dies gesagt ist – leitet den nächsten Schritt ein.'),
    gp('La sua analisi è ___ (voreingenommen): cita solo gli studi che gli ___ (dare) ragione.', [['faziosa', 'di parte', 'tendenziosa', 'parziale'], ['danno', 'diano']], 'fazioso / di parte = einseitig; Indikativ (danno) für konkrete Studien, Congiuntivo (diano) für „nur solche, die ihm womöglich recht geben“.'),
    tr('Wir sollten das Thema ein für alle Mal abschließen.', alt("{Dovremmo/Bisognerebbe} chiudere {la questione/l'argomento/il tema/il discorso} una volta per {tutte/sempre}", "{Dovremmo/Bisognerebbe} chiudere una volta per {tutte/sempre} {la questione/l'argomento/il tema/il discorso}"), '„Chiudere la questione“ = ein Thema endgültig erledigen.'),
    tr('Ich teile Ihre Meinung nur teilweise.', alt("{Condivido solo in parte/Condivido solo parzialmente/Condivido soltanto in parte} {la Sua/la sua} opinione", "Condivido {la Sua/la sua} opinione {solo in parte/solo parzialmente/soltanto in parte}", "{Sono d'accordo con Lei solo in parte/Sono solo in parte d'accordo con Lei/Sono d'accordo con lei solo in parte/Sono solo in parte d'accordo con lei}"), 'Teilweise Zustimmung als Einstieg in eine Gegenposition.'),
    od('Erlauben Sie mir, diesen Punkt zu präzisieren.', ['Mi', 'permetta', 'di', 'precisare', 'questo', 'punto'], '„Permettere a qualcuno di + Infinitiv“; Imperativ Lei: permetta.'),
    mt('Verbinde.', [['ai sensi di', 'gemäß (Gesetz, Vertrag)'], ['con il pretesto di', 'unter dem Vorwand'], ['in fin dei conti', 'letzten Endes'], ['per inciso', 'nebenbei bemerkt']]),
  ]),

  topic('c2-k3-umorismo', [
    ch('„Che faccia tosta! Passa sempre davanti a tutti.“ – „avere la faccia tosta“ heißt …', ['hungrig sein', 'dreist sein', 'schlecht gelaunt sein', 'Glück haben'], 1, '„Avere la faccia tosta“ = unverschämt sein.'),
    ch('„Ho lavorato dodici ore: sono a pezzi.“ bedeutet …', ['Ich bin völlig erledigt.', 'Ich bin schmutzig.', 'Ich bin ausgetrocknet.', 'Ich bin wütend.'], 0, '„Essere a pezzi“ = fix und fertig sein (körperlich oder seelisch).'),
    ch("„Ma va' là!“ drückt aus …", ['Zustimmung', 'Müdigkeit', 'Ungläubigkeit', 'Dank'], 2, "„Ma va' (là)!“ = Ach was! / Das glaubst du doch selbst nicht!"),
    ch('„Quel ragazzo è fuori come un balcone.“ bedeutet …', ['Er ist sehr stur.', 'Er ist oft an der frischen Luft.', 'Er isst viel.', 'Er ist total verrückt.'], 3, '„Essere fuori (di testa)“ = nicht ganz dicht sein; der Vergleich mit dem Balkon macht daraus einen Scherz.'),
    gp("Ahi ahi ahi… stavolta l'hai ___ grossa!", [['fatta', 'combinata']], '„Farla / combinarla grossa“ = etwas gewaltig vermasseln; das Partizip richtet sich nach „la“.'),
    gp('Mio nipote non smette di rompere le ___ con il suo nuovo videogioco.', [['scatole', 'palle']], '„Rompere le scatole“ = auf die Nerven gehen (die Variante mit „palle“ ist vulgär).'),
    gp('Il monologo era così divertente che siamo ___ a ridere. (scoppiare)', [['scoppiati', 'scoppiate']], '„Scoppiare a ridere“ = in Gelächter ausbrechen; mit essere, also Angleichung.'),
    gp("Al concerto c'era gente a ___ e ci siamo divertiti un ___.", [['palate', 'bizzeffe', 'frotte', 'iosa'], ['mondo', 'sacco']], '„A palate / a bizzeffe“ = haufenweise; „divertirsi un mondo / un sacco“ = sich prächtig amüsieren.'),
    tr('Das ist ja nicht zu fassen! (ugs., Überraschung)', alt('{Non ci posso credere/Non ci credo/Non posso crederci/Roba da matti/Cose da pazzi/È incredibile/Incredibile/Non è possibile/Da non credere}!'), '„Roba da matti!“ und „Non ci posso credere!“ sind typische Ausrufe des Staunens.'),
    tr('Sie hat sich lächerlich gemacht.', ['Si è resa ridicola', 'Si è coperta di ridicolo', 'Ha fatto una figuraccia', 'Ha fatto una brutta figura', 'Si è messa in ridicolo'], '„Fare una figuraccia“ = sich blamieren.'),
    od('Du bist ja ganz schön unverschämt!', ['Hai', 'proprio', 'una', 'bella', 'faccia', 'tosta'], '„Bella“ verstärkt hier ironisch: una bella faccia tosta.'),
    mt('Umgangssprache → Bedeutung', [['sclerare', 'ausrasten, durchdrehen'], ['che figata', 'wie cool'], ['che palle', 'wie nervig (vulgär)'], ['in gamba', 'fähig, patent']]),
  ]),

  topic('c2-k4-italianita', [
    ch('In welchem Nachbarland Italiens ist Italienisch Amtssprache des Gesamtstaats?', ['Frankreich', 'Österreich', 'Schweiz', 'Slowenien'], 2, 'Gesprochen wird es dort vor allem im Tessin und in Teilen Graubündens. In Slowenien und Kroatien ist Italienisch nur örtlich (Istrien) zweite Amtssprache.'),
    ch('Aus welcher Sprache stammen „zucchero“, „magazzino“ und „albicocca“?', ['Griechisch', 'Arabisch', 'Französisch', 'Deutsch'], 1, 'Arabische Wörter kamen über Sizilien und den Mittelmeerhandel ins Italienische; auch „ragazzo“ wird oft darauf zurückgeführt.'),
    ch('Welche eigenständige romanische Sprache wird auf Sardinien gesprochen und ist gesetzlich geschützt?', ['Sardisch', 'Ladinisch', 'Friaulisch', 'Zimbrisch'], 0, 'Das Gesetz 482/1999 schützt zwölf Sprachminderheiten, darunter Sardisch, Friaulisch und Ladinisch.'),
    ch("Was bedeutet „mo'“ (Mittel- und Süditalien)?", ['nie', 'jetzt, gleich', 'teuer', 'vielleicht'], 1, "„Mo' vengo“ = Ich komme gleich; Standard: adesso, ora."),
    gp('A Napoli esiste il „___ sospeso“: chi lo paga al bar lo offre a uno sconosciuto.', [['caffè']], 'Beim caffè sospeso zahlt man einen zweiten Espresso für jemanden, der ihn sich nicht leisten kann.'),
    gp('Ticino: Mi presti il ___? Devo chiamare mia madre. (Handy)', [['natel']], 'Handy: natel (Schweiz), cellulare oder telefonino (Italien).'),
    gp('Das Hörnchen zum Frühstück heißt in Rom ___, in Mailand meist ___.', [['cornetto'], ['brioche']], 'Hörnchen: cornetto (Mitte, Süden) / brioche (Norden). In Sizilien ist die „brioche“ dagegen ein weiches Milchbrötchen, das man zur Granita isst.'),
    gp('Svizzera italiana: „Oggi le fragole sono in ___.“ (Sonderangebot, nach dt. „Aktion“)', [['azione']], 'Typischer Helvetismus: In Italien heißt es „in offerta“.'),
    tr('Italienisch ist eine der vier Landessprachen der Schweiz.', alt("L'italiano è una delle {quattro/4} lingue nazionali {della Svizzera/svizzere}"), 'Landessprachen: Deutsch, Französisch, Italienisch, Rätoromanisch.'),
    tr('Giù al paese parlano tutti in dialetto.', alt('{Unten im Dorf/Im Dorf unten/Dort im Dorf/Im Dorf} {sprechen alle Dialekt/reden alle Dialekt/spricht jeder Dialekt/redet jeder Dialekt/sprechen alle im Dialekt/reden alle im Dialekt}'), '„Giù (al paese)“ sagen vor allem aus dem Süden Stammende für ihren Heimatort.', 'it-de'),
    od('Bei uns sagt man das anders.', ['Dalle', 'mie', 'parti', 'si', 'dice', 'in', 'un', 'altro', 'modo'], 'dalle mie parti = in meiner Gegend; unpersönliches „si“.'),
    mt('Region → mundartliches Wort für „Junge“', [['Neapel', 'guaglione'], ['Sizilien', 'picciotto'], ['Venetien', 'toso'], ['Bari', 'uagnone']]),
  ]),
]);
