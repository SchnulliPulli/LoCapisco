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

/* ---------- c2-u5-memoria ---------- */
const mem = topic('c2-u5-memoria');
const MEMORIA: Exercise[] = [
  mem.ch(1, 'Was bedeutet „voltare pagina“ in der Debatte um Erinnerungskultur?', ['einen Schlussstrich ziehen', 'ein Kapitel neu schreiben', 'Akten fälschen', 'die Geschichte nacherzählen'], 0, 'voltare pagina = das Vergangene hinter sich lassen, einen Schlussstrich ziehen.'),
  mem.ch(2, 'Welche Formulierung drückt die größte Gewissheit aus?', ['Non è escluso che…', 'È da supporre che…', 'È accertato che…', 'Forse…'], 2, '„È accertato che…“ = es steht fest, dass … – die übrigen Formeln drücken nur Möglichkeit oder Vermutung aus.'),
  mem.ch(3, '„Quanti prigionieri ci saranno stati in quel carcere?“ – Was drückt „ci saranno stati“ hier aus?', ['eine Vermutung über die Vergangenheit', 'eine Bedingung', 'eine höfliche Bitte', 'ein Ereignis in der Zukunft'], 0, 'Futuro anteriore der Vermutung: „Wie viele Häftlinge mögen es wohl gewesen sein?“'),
  mem.ch(4, 'Welcher Satz wirkt durch seine Wortstellung literarisch-gehoben?', ['Grigi erano quegli anni del dopoguerra.', 'Quegli anni del dopoguerra erano grigi.', 'Gli anni del dopoguerra erano grigi.', 'Erano grigi gli anni del dopoguerra, no?'], 0, 'Inversion: Das vorangestellte Prädikativ („Grigi erano…“) ist ein typisches Stilmittel literarischer Prosa.'),
  mem.gp(5, 'In assenza di registri completi, gli storici ritengono che le vittime ___ (potere) superare le centomila.', [['possano', 'potrebbero', 'potessero']], 'Vorsichtige Schätzung: ritenere che + Congiuntivo (possano); auch das Konditional der Vermutung (potrebbero) ist möglich.', 'Vermutung'),
  mem.gp(6, 'Può darsi che i documenti ___ (andare) distrutti durante la guerra; sta di fatto che nessuno li ___ mai più ___ (ritrovare).', [['siano andati'], ['ha'], ['ritrovati']], 'Può darsi che + Congiuntivo passato (Vermutung); „sta di fatto che“ leitet eine Tatsache ein → Indikativ. Nach „li“ wird das Partizip angeglichen.'),
  mem.gp(7, "Le famiglie chiedono l'___ delle salme per dare ai loro cari una degna sepoltura.", [['esumazione']], "l'esumazione = die Exhumierung; dare sepoltura = bestatten."),
  mem.gp(8, "Appena ___ (spuntare) l'alba, le truppe entrarono in paese.", [['fu spuntata', 'spuntò', 'era spuntata']], 'Appena + Trapassato remoto (fu spuntata) drückt literarisch die unmittelbare Vorzeitigkeit aus; auch das Passato remoto (spuntò) ist möglich.'),
  mem.tr(9, 'Vermutlich wussten die Behörden davon.', [
    ...x(['Probabilmente', 'Presumibilmente'], ['le autorità'], ['lo sapevano', 'ne erano al corrente', 'ne erano a conoscenza']),
    ...x(['Le autorità'], ['probabilmente', 'presumibilmente'], ['lo sapevano', 'ne erano al corrente', 'ne erano a conoscenza']),
    'Le autorità lo avranno saputo', "Le autorità l'avranno saputo", 'Le autorità dovevano saperlo', 'Le autorità dovevano esserne al corrente',
    ...x(['È probabile che le autorità', 'È presumibile che le autorità'], ['lo sapessero', 'ne fossero al corrente', 'ne fossero a conoscenza']),
  ], 'Vermutung über die Vergangenheit: Adverb + Imperfetto, dovere + Infinitiv oder è probabile che + Congiuntivo imperfetto.'),
  mem.tr(10, 'Das kollektive Gedächtnis ist nie neutral.', ['La memoria collettiva non è mai neutrale', 'La memoria collettiva non è mai neutra', 'Mai la memoria collettiva è neutrale'], 'la memoria collettiva = das kollektive Gedächtnis; non … mai = nie.'),
  mem.od(11, 'Man kann annehmen, dass viele Zeugen geschwiegen haben.', ['Si', 'può', 'supporre', 'che', 'molti', 'testimoni', 'abbiano', 'taciuto'], 'si può supporre che + Congiuntivo passato; tacere = schweigen (Partizip: taciuto).'),
  mem.mt(12, 'Ordne zu.', [['il dopoguerra', 'die Nachkriegszeit'], ['la testimonianza', 'die Zeugenaussage'], ['la fossa comune', 'das Massengrab'], ['la censura', 'die Zensur'], ['la fazione', 'das (verfeindete) Lager']]),
];

/* ---------- c2-u5b-transizione ---------- */
const tra = topic('c2-u5b-transizione');
const TRANSIZIONE: Exercise[] = [
  tra.ch(1, '„Il compromesso costituzionale“ bezeichnet …', ['die Einigung der verschiedenen politischen Lager auf eine gemeinsame Verfassung', 'eine von außen auferlegte Verfassung', 'eine gescheiterte Verfassungsreform', 'ein Dekret des Königs'], 0, 'Christdemokraten, Kommunisten, Sozialisten und Liberale einigten sich 1946–1947 in der Costituente auf einen gemeinsamen Text.'),
  tra.ch(2, 'Da qualunque parte ___, tutti i cittadini sono uguali davanti alla legge.', ['provengano', 'provengono', 'provennero', 'proverranno'], 0, 'qualunque + Nomen + Congiuntivo = egal, woher … (verallgemeinernde Struktur).'),
  tra.ch(3, '„Fu un patto di fiducia, fu un patto di rinunce, fu un patto di paura.“ – Welches Stilmittel liegt vor?', ['Anapher', 'Euphemismus', 'Litotes', 'Oxymoron'], 0, 'Anapher = Wiederholung derselben Wendung am Anfang aufeinanderfolgender Satzteile; sie steigert die Eindringlichkeit.'),
  tra.ch(4, 'Woran erinnert in Italien der Feiertag am 2. Juni?', ['an das Referendum von 1946, bei dem sich die Italiener für die Republik entschieden', 'an das Kriegsende 1945', 'an die Einigung Italiens 1861', 'an den Marsch auf Rom 1922'], 0, 'La Festa della Repubblica. Der 25. April (Festa della Liberazione) erinnert dagegen an die Befreiung 1945.'),
  tra.gp(5, 'Comunque la si ___ (guardare) e da qualunque lato la si ___ (esaminare), quella riforma trasformò il Paese.', [['guardi'], ['esamini']], '„Comunque la si guardi“ = wie man es auch dreht und wendet; comunque/qualunque + Congiuntivo.'),
  tra.gp(6, 'Chiunque ___ (governare), dovrà rispettare la Costituzione.', [['governi']], '„Chiunque governi“ = egal, wer regiert (chiunque + Congiuntivo).'),
  tra.gp(7, 'I partiti rinunciarono a una parte delle loro richieste ___ la democrazia ___ (consolidarsi). (damit)', [['affinché', 'perché'], ['si consolidasse']], 'affinché / perché (final) + Congiuntivo; Vergangenheit im Hauptsatz → Congiuntivo imperfetto.'),
  tra.gp(8, "Se è vero che l'amnistia ___ (permettere) di pacificare il Paese, è ___ vero che lasciò impuniti molti responsabili.", [['permise', 'ha permesso'], ['altrettanto', 'anche', 'pure']], 'Rhetorische Konzession: „Se è vero che …, è altrettanto vero che …“ = So richtig es ist, dass …, so richtig ist auch, dass …'),
  tra.tr(9, 'Wie dem auch sei, die Verfassung hat mehr als siebzig Jahre überdauert.', x(['Sia come sia,', 'Comunque sia,', 'Comunque stiano le cose,'], ['la Costituzione'], ['è durata', 'ha resistito', 'è rimasta in vigore', 'è sopravvissuta'], ["(per) più di settant'anni", "(per) oltre settant'anni"]), '„Sia come sia“ / „comunque sia“ = wie dem auch sei.'),
  tra.tr(10, 'Che lo si voglia o no, la Resistenza resta un punto di riferimento.', x(['Ob man will oder nicht,', 'Ob man es will oder nicht,', 'Ob es einem gefällt oder nicht,'], ['die Resistenza', 'der Widerstand', 'der italienische Widerstand'], ['ist nach wie vor', 'ist immer noch', 'ist noch immer', 'bleibt'], ['ein Bezugspunkt', 'ein Orientierungspunkt', 'ein Referenzpunkt', 'ein Maßstab']), '„Che lo si voglia o no“ = ob man will oder nicht; lo si = es + man.', 'it-de'),
  tra.od(11, 'Komme, was da wolle: Die Demokratie wird nicht zurückweichen.', ['Succeda', 'quel', 'che', 'succeda', 'la', 'democrazia', 'non', 'arretrerà'], '„Succeda quel che succeda“ = komme, was wolle (reduplikativer Congiuntivo).'),
  tra.mt(12, 'Ordne zu.', [['il compromesso', 'der Kompromiss'], ["l'amnistia", 'die Amnestie'], ["l'Assemblea costituente", 'die verfassunggebende Versammlung'], ['il referendum', 'die Volksabstimmung'], ['la rottura', 'der Bruch']]),
];

/* ---------- c2-u6-registro ---------- */
const rcu = topic('c2-u6-registro');
const REGISTRO_COLTO: Exercise[] = [
  rcu.ch(1, '„Una fatica improba“ ist …', ['eine äußerst mühsame Anstrengung', 'eine unehrliche Arbeit', 'eine unnötige Mühe', 'eine unbezahlte Arbeit'], 0, 'improbo = übermäßig, enorm anstrengend (meist mit fatica, lavoro, impresa).'),
  rcu.ch(2, '„La relazione difetta ___ chiarezza.“', ['di', 'da', 'con', 'a'], 0, 'difettare di = einen Mangel an etwas haben (gehoben); neutral: mancare di.'),
  rcu.ch(3, '„Disquisire di qualcosa“ bedeutet …', ['ausführlich und gelehrt über etwas reden', 'etwas untersagen', 'jemanden verhören', 'etwas verschweigen'], 0, 'disquisire di/su (gehoben) = ausführlich, oft spitzfindig erörtern.'),
  rcu.ch(4, 'Welcher Satz enthält einen Fehler bei der Präposition?', ['Abbiamo ovviato il problema.', 'È incline a perdonare.', 'Siamo consapevoli dei rischi.', "Si è accorta dell'errore."], 0, 'Richtig: ovviare a qualcosa → Abbiamo ovviato al problema (= Abhilfe schaffen).'),
  rcu.gp(5, 'Una migliore formazione degli insegnanti andrà ___ vantaggio di tutti.', [['a']], 'andare a vantaggio di qualcuno = jemandem zugutekommen.'),
  rcu.gp(6, "Il testimone è caduto ___ contraddizione, e la giudice ha posto l'accento ___ questo punto nella sentenza.", [['in'], ['su']], "cadere in contraddizione = sich in Widersprüche verwickeln; porre l'accento su = etwas betonen."),
  rcu.gp(7, "È un'usanza così ___ che nessuno osa metterla in discussione.", [['inveterata', 'radicata']], 'inveterato = alteingewurzelt (gehoben); neutral: radicato.', 'alteingewurzelt'),
  rcu.gp(8, 'Il direttore si è mostrato ___ ad accettare qualsiasi modifica al protocollo.', [['restio', 'riluttante', 'recalcitrante', 'refrattario']], 'restio / riluttante a + Infinitiv = abgeneigt, etwas zu tun.', 'abgeneigt'),
  rcu.tr(9, 'Er setzte sich für einen offenen Dialog ein.', x(['Si batté per', 'Si è battuto per', 'Si adoperò per', 'Si è adoperato per', 'Si impegnò per', 'Si è impegnato per', 'Si spese per', 'Si è speso per', 'Si pronunciò a favore di', 'Si è pronunciato a favore di'], ['un dialogo aperto']), 'adoperarsi / spendersi per qualcosa = sich für etwas einsetzen (gehoben).'),
  rcu.tr(10, 'Der Erfolg des Projekts beruht auf der Ausdauer des Teams.', x(['Il successo del progetto'], ['si fonda sulla', 'si basa sulla', 'poggia sulla', 'risiede nella', 'è dovuto alla'], ['costanza', 'perseveranza', 'tenacia'], ['del team', 'della squadra', 'del gruppo']), 'fondarsi su / risiedere in = auf etwas beruhen, in etwas begründet liegen (gehobener als „si basa su“).'),
  rcu.od(11, 'Der Vortrag war so abstrus, dass niemand ihn verstanden hat.', ['La', 'conferenza', 'era', 'così', 'astrusa', 'che', 'nessuno', "l'ha", 'capita'], 'astruso = schwer verständlich, verworren; così … che = so …, dass.'),
  rcu.mt(12, 'Ordne zu.', [['equanime', 'unparteiisch, ausgeglichen'], ['incline a', 'geneigt zu'], ['borioso', 'eingebildet, aufgeblasen'], ['insigne', 'herausragend, angesehen'], ['perspicace', 'scharfsinnig']]),
];

/* ---------- c2-u6b-proverbi ---------- */
const ref = topic('c2-u6b-proverbi');
const PROVERBI: Exercise[] = [
  ref.ch(1, '„Fare una figuraccia“ bedeutet …', ['sich blamieren', 'jemandem ein Bein stellen', 'sich beeilen', 'davonlaufen'], 0, 'fare una figuraccia (oder: una brutta figura) = einen schlechten Eindruck machen, sich blamieren.'),
  ref.ch(2, 'Jemand kommt eine Stunde zu spät, und du sagst: „Complimenti per la puntualità!“ Was ist gemeint?', ['Ironische Kritik an der Verspätung', 'Ein ehrliches Lob', 'Eine Frage nach der Uhrzeit', 'Eine Entschuldigung'], 0, 'Ironie: Das Gesagte ist das Gegenteil des Gemeinten; Kontext und Intonation machen die Kritik deutlich.'),
  ref.ch(3, 'Jemand beschwert sich über ein Geschenk. Welches Sprichwort passt?', ['A caval donato non si guarda in bocca.', 'Meglio un uovo oggi che una gallina domani.', "Il mattino ha l'oro in bocca.", 'Dimmi con chi vai e ti dirò chi sei.'], 0, '„Einem geschenkten Gaul schaut man nicht ins Maul.“'),
  ref.ch(4, '„Non ha peli sulla lingua.“ bedeutet …', ['Sie nimmt kein Blatt vor den Mund.', 'Sie ist sprachlos.', 'Sie lügt ständig.', 'Sie spricht undeutlich.'], 0, 'non avere peli sulla lingua = offen und direkt sagen, was man denkt.'),
  ref.gp(5, "L'orologio era falso: in quel negozio gli hanno venduto lucciole per ___.", [['lanterne']], 'vendere lucciole per lanterne = jemandem ein X für ein U vormachen (wörtlich: Glühwürmchen als Laternen verkaufen).'),
  ref.gp(6, "Non cercare il ___ nell'___: il lavoro è fatto benissimo.", [['pelo'], ['uovo']], "cercare il pelo nell'uovo = ein Haar in der Suppe suchen, übertrieben pedantisch sein."),
  ref.gp(7, 'Quando gli hanno chiesto dei soldi, ha fatto lo ___ e ha cambiato argomento.', [['gnorri', 'scemo', 'smemorato']], 'fare lo gnorri = sich dumm stellen, so tun, als wüsste man von nichts.'),
  ref.gp(8, 'Ne ho le ___ piene di tutte queste riunioni inutili.', [['tasche', 'scatole', 'palle']], 'averne le tasche piene (derber: le scatole piene) = die Nase voll haben.'),
  ref.tr(9, 'Das war ein Kinderspiel.', x(['È stato', 'Fu', 'Era'], ['un gioco da ragazzi', 'un gioco da bambini', "facile come bere un bicchier d'acqua"]).concat(['È stata una passeggiata', 'Era una passeggiata', 'Fu una passeggiata']), 'essere un gioco da ragazzi / essere una passeggiata = ganz einfach sein.'),
  ref.tr(10, 'Du nimmst mich auf den Arm, oder?', [
    ...x(['Mi stai prendendo in giro,', 'Mi prendi in giro,', 'Mi stai prendendo per i fondelli,'], ['vero?', 'no?', 'eh?', 'giusto?']),
    'Mi stai prendendo in giro?', 'Mi prendi in giro?', 'Mi prendi per i fondelli?',
  ], 'prendere in giro qualcuno = jemanden auf den Arm nehmen; umgangssprachlich auch „prendere per i fondelli“.'),
  ref.od(11, 'Reden ist Silber, Schweigen ist Gold.', ['La', 'parola', 'è', "d'argento", 'il', 'silenzio', 'è', "d'oro"], 'Sprichwort: Manchmal ist es klüger, nichts zu sagen.'),
  ref.mt(12, 'Ordne zu.', [['avere la testa fra le nuvole', 'mit den Gedanken woanders sein'], ['costare un occhio della testa', 'ein Vermögen kosten'], ['darsi una mossa', 'sich ranhalten'], ['rimanere di sasso', 'wie versteinert sein'], ['vuotare il sacco', 'auspacken, alles gestehen']]),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/c2.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_C2: Record<string, Exercise[]> = {
  'c2-u5-memoria': MEMORIA,
  'c2-u5b-transizione': TRANSIZIONE,
  'c2-u6-registro': REGISTRO_COLTO,
  'c2-u6b-proverbi': PROVERBI,
};
