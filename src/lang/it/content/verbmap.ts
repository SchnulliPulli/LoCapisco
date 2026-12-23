/**
 * Inhalte der Verben-Mindmap: je Zeit/Modus Gebrauch, Signalwörter, Bildung und – im Fokus – die unregelmäßigen Formen.
 * Konjugationstabellen werden live aus TENSES erzeugt (Beispielverben in `verbs`).
 */
export interface IrrGroup { title: string; items: string; tip?: string }
export interface TenseInfo {
  id: string; // = TENSES.id
  de: string; // deutsche Entsprechung
  use: string[];
  signal?: string;
  form: string;
  irr: IrrGroup[];
  verbs: string[]; // Beispielverben für die Tabelle (regelmäßig zuerst, dann die wichtigsten unregelmäßigen)
  ex: [string, string];
  grammar?: string; // Grammatikthema
}

export const TENSE_INFO: Record<string, TenseInfo> = {
  // ---------- Indicativo ----------
  pres: {
    id: 'pres', de: 'Präsens',
    use: ['Gegenwart und Gewohnheiten', 'allgemeine Wahrheiten', 'nahe Zukunft mit Zeitangabe (Domani vado a Siena.)', 'mit da: Andauerndes (Abito qui da due anni.)'],
    signal: 'sempre, di solito, tutti i giorni, adesso, oggi',
    form: 'Stamm + -o, -i, -a/-e, -iamo, -ate/-ete/-ite, -ano/-ono',
    irr: [
      { title: '-isc-Verben (nicht bei noi/voi)', items: 'capire → capisco, capisci, capisce, capiamo, capite, capiscono · ebenso: finire, preferire, pulire, spedire, costruire, unire', tip: 'Male die betroffenen Formen in der Tabelle ein – sie bilden einen Stiefel. Der passt gut zu Italien!' },
      { title: 'io und loro auf -go / -gono', items: 'venire → vengo, vengono · tenere → tengo, tengono · rimanere → rimango · salire → salgo · scegliere → scelgo · togliere → tolgo · porre → pongo · spegnere → spengo' },
      { title: 'Vokalwechsel im Stamm (nicht bei noi/voi)', items: 'uscire → esco, esci, esce, usciamo, uscite, escono · dovere → devo, devi, deve, dobbiamo, dovete, devono · sedersi → mi siedo · morire → muoio' },
      { title: 'Kurze Verben', items: 'andare: vado, vai, va, andiamo, andate, vanno · fare: faccio, fai, fa, facciamo, fate, fanno · dare: do, dai, dà, diamo, date, danno · stare: sto, stai, sta … stanno · sapere: so, sai, sa … sanno', tip: 'Die loro-Form hat immer doppeltes n: vanno, fanno, danno, stanno, sanno, hanno.' },
      { title: 'Ganz unregelmäßig', items: 'essere: sono, sei, è, siamo, siete, sono · avere: ho, hai, ha, abbiamo, avete, hanno · potere: posso, puoi, può … possono · volere: voglio, vuoi, vuole … vogliono · dire: dico, dici … dite · bere: bevo, bevi …' },
      { title: 'Rechtschreibung (-care, -gare, -iare)', items: 'giocare → giochi, giochiamo · pagare → paghi, paghiamo · mangiare → mangi, mangiamo · studiare → studi (nur ein i)' },
    ],
    verbs: ['parlare', 'prendere', 'dormire', 'capire', 'andare', 'fare', 'venire', 'uscire', 'potere', 'volere', 'essere', 'avere'],
    ex: ['Di solito mi alzo alle sette.', 'Normalerweise stehe ich um sieben auf.'],
    grammar: 'a1-presente-irregolare',
  },
  perf: {
    id: 'perf', de: 'Perfekt',
    use: ['abgeschlossene Handlungen in der Alltagssprache – auch gestern oder letztes Jahr', 'Erfahrungen (Sei mai stato a Napoli?)', 'Handlungsketten in Erzählungen (Sono uscito, ho preso il tram …)'],
    signal: 'ieri, stamattina, la settimana scorsa, due anni fa, già, non … ancora, mai, una volta',
    form: 'ho, hai, ha, abbiamo, avete, hanno oder sono, sei, è, siamo, siete, sono + Partizip (-ato / -uto / -ito)',
    irr: [
      { title: 'Mit essere: Partizip angleichen!', items: 'andare, venire, arrivare, partire, tornare, uscire, entrare, nascere, morire, diventare, restare, rimanere, essere, stare, piacere, costare – und alle reflexiven Verben (mi sono alzato/-a)', tip: 'Anna è uscita, i ragazzi sono usciti: mit essere verhält sich das Partizip wie ein Adjektiv.' },
      { title: 'Unregelmäßige Partizipien (auswendig lernen!)', items: 'fare → fatto, dire → detto, scrivere → scritto, leggere → letto, vedere → visto, prendere → preso, mettere → messo, chiudere → chiuso, aprire → aperto, chiedere → chiesto, rimanere → rimasto, essere → stato', tip: 'Zusammensetzungen erben die Form: promettere → promesso, sorprendere → sorpreso, descrivere → descritto.' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'andare', 'fare', 'dire', 'vedere', 'prendere', 'scrivere', 'essere', 'alzarsi'],
    ex: ['Questa settimana ho lavorato molto.', 'Diese Woche habe ich viel gearbeitet.'],
    grammar: 'a1-passato-prossimo',
  },
  indef: {
    id: 'indef', de: 'Präteritum (historisch, literarisch)',
    use: ['abgeschlossene, ferne Ereignisse in Literatur, Märchen und Geschichte', 'Biografien historischer Personen', 'in Süditalien und der Toskana auch im Gespräch'],
    signal: "nel 1492, nel Medioevo, molti anni fa, un giorno, allora, all'improvviso",
    form: '-are: -ai, -asti, -ò, -ammo, -aste, -arono · -ere: -ei/-etti, -esti, -é/-ette, -emmo, -este, -erono/-ettero · -ire: -ii, -isti, -ì, -immo, -iste, -irono',
    irr: [
      { title: 'Schema 1-3-3: nur io, lui/lei, loro sind unregelmäßig (-i, -e, -ero)', items: 'avere → ebbi, avesti, ebbe, avemmo, aveste, ebbero · sapere → seppi · venire → venni · volere → volli · tenere → tenni · cadere → caddi', tip: 'Merksatz: Wer io kennt, kennt auch lui/lei (-e) und loro (-ero): venni – venne – vennero.' },
      { title: 's-Stämme', items: 'prendere → presi, mettere → misi, chiudere → chiusi, rimanere → rimasi, rispondere → risposi, chiedere → chiesi, scendere → scesi, correre → corsi' },
      { title: 'ss-Stämme', items: 'dire → dissi, scrivere → scrissi, leggere → lessi, vivere → vissi, discutere → discussi, tradurre → tradussi' },
      { title: 'cqu-Stämme', items: 'nascere → nacqui, piacere → piacque, tacere → tacqui' },
      { title: 'essere', items: 'fui, fosti, fu, fummo, foste, furono' },
      { title: 'fare, dare, stare, vedere', items: 'feci, facesti, fece, facemmo, faceste, fecero · diedi, desti, diede, demmo, deste, diedero · stetti, stesti, stette … · vidi, vedesti, vide …' },
      { title: 'Akzent nicht vergessen', items: 'parlò, credé, finì, andò – aber ohne Akzent bei den starken Formen: fece, disse, venne, fu' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'essere', 'avere', 'fare', 'dire', 'prendere', 'venire', 'vedere', 'nascere', 'scrivere'],
    ex: ['Dante nacque a Firenze nel 1265 e morì a Ravenna.', 'Dante wurde 1265 in Florenz geboren und starb in Ravenna.'],
    grammar: 'b1-passato-remoto',
  },
  impf: {
    id: 'impf', de: 'Präteritum (Beschreibung, Gewohnheit)',
    use: ['Gewohnheiten in der Vergangenheit', 'Beschreibungen von Personen, Orten, Umständen', 'Hintergrund und laufende Handlungen', 'Uhrzeit und Alter in der Vergangenheit'],
    signal: 'prima, da bambino, sempre, ogni estate, quando ero piccolo, mentre',
    form: 'Infinitiv ohne -re + -vo, -vi, -va, -vamo, -vate, -vano',
    irr: [
      { title: 'Nur wenige unregelmäßige Verben!', items: 'essere: ero, eri, era, eravamo, eravate, erano · fare: facevo · dire: dicevo · bere: bevevo · tradurre: traducevo · porre: ponevo', tip: 'Das ist die einfachste Zeit: Fare, dire und bere nehmen nur ihren alten, langen Stamm (fac-, dic-, bev-) – die Endungen sind regelmäßig.' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'essere', 'fare', 'dire', 'bere', 'avere'],
    ex: ['Da piccola vivevo in un paese e giocavo per strada.', 'Als Kind wohnte ich in einem Dorf und spielte auf der Straße.'],
    grammar: 'a2-imperfetto',
  },
  plus: {
    id: 'plus', de: 'Plusquamperfekt',
    use: ['Vorvergangenheit: was vor einem anderen Ereignis schon passiert war'],
    signal: 'già, non … ancora, prima, mai prima, appena',
    form: 'avevo, avevi, aveva, avevamo, avevate, avevano oder ero, eri, era, eravamo, eravate, erano + Partizip',
    irr: [{ title: 'Nur die Partizipien sind unregelmäßig', items: 'fatto, detto, scritto, letto, visto, preso, messo, chiuso, aperto, chiesto, rimasto, stato' }],
    verbs: ['parlare', 'dormire', 'andare', 'fare', 'dire', 'vedere'],
    ex: ['Quando sono arrivato, il film era già cominciato.', 'Als ich ankam, hatte der Film schon angefangen.'],
    grammar: 'b1-trapassato-prossimo',
  },
  fut: {
    id: 'fut', de: 'Futur I',
    use: ['Vorhersagen und Versprechen', 'Vermutungen über die Gegenwart (Saranno le dieci.)', 'offizielle Ankündigungen'],
    signal: "domani, l'anno prossimo, fra due anni, un giorno, probabilmente",
    form: 'Infinitiv ohne -e + -ò, -ai, -à, -emo, -ete, -anno (-are wird zu -er-: parlerò)',
    irr: [
      { title: 'Stamm verliert den Vokal', items: 'andare → andr-, avere → avr-, dovere → dovr-, potere → potr-, sapere → sapr-, vedere → vedr-, vivere → vivr-, cadere → cadr-' },
      { title: 'Doppeltes r', items: 'venire → verr-, volere → vorr-, rimanere → rimarr-, tenere → terr-, bere → berr-, tradurre → tradurr-' },
      { title: 'essere, fare, dare, stare', items: 'essere → sar-, fare → far-, dare → dar-, stare → star-', tip: 'Alle diese Stämme gelten genauso im Condizionale: andrei, verrei, sarei …' },
      { title: 'Rechtschreibung', items: 'cercare → cercherò, pagare → pagherò (h bleibt hart) · mangiare → mangerò, cominciare → comincerò (i fällt weg)' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'essere', 'avere', 'andare', 'venire', 'potere', 'volere', 'fare'],
    ex: ["L'anno prossimo andrò in Sardegna.", 'Nächstes Jahr werde ich nach Sardinien fahren.'],
    grammar: 'b1-futuro-semplice',
  },
  futperf: {
    id: 'futperf', de: 'Futur II',
    use: ['abgeschlossen bis zu einem Zeitpunkt in der Zukunft', 'Vermutung über eben Geschehenes (Avrà perso il treno.)'],
    signal: 'entro maggio, per allora, fra un anno, dopo che, appena, già',
    form: 'avrò, avrai, avrà, avremo, avrete, avranno oder sarò, sarai, sarà, saremo, sarete, saranno + Partizip',
    irr: [{ title: 'Unregelmäßig: die Hilfsverben (avr-, sar-) und die Partizipien', items: 'avrò fatto, avrai detto, sarà rimasto …' }],
    verbs: ['parlare', 'fare', 'andare'],
    ex: ['Entro giugno avrò finito la tesi.', 'Bis Juni werde ich die Abschlussarbeit beendet haben.'],
    grammar: 'b2-futuro-anteriore',
  },
  ant: {
    id: 'ant', de: 'Vorvergangenheit (literarisch)',
    use: ['nur in gehobener Schriftsprache: unmittelbar Vorzeitiges nach dopo che, appena, quando – zusammen mit dem Passato remoto'],
    signal: 'dopo che, (non) appena, quando',
    form: 'ebbi, avesti, ebbe, avemmo, aveste, ebbero oder fui, fosti, fu, fummo, foste, furono + Partizip',
    irr: [{ title: 'Selten – erkennen reicht', items: 'Appena ebbe finito, se ne andò. Im Alltag: Appena ha finito, se n\'è andato.' }],
    verbs: ['parlare', 'fare', 'andare'],
    ex: ['Appena fu sorto il sole, partirono.', 'Kaum war die Sonne aufgegangen, brachen sie auf.'],
    grammar: 'c2-stile-letterario',
  },
  // ---------- Condizionale ----------
  cond: {
    id: 'cond', de: 'Konditional I („würde“)',
    use: ['Höflichkeit (Potresti …?)', 'Ratschläge (Al posto tuo, andrei.)', 'Hypothesen (Se avessi tempo, viaggerei.)', 'Hörensagen (Il ministro sarebbe malato.)'],
    signal: 'al posto tuo, fossi in te, mi piacerebbe, se + Congiuntivo imperfetto',
    form: 'Futurstamm + -ei, -esti, -ebbe, -emmo, -este, -ebbero',
    irr: [{ title: 'Dieselben Stämme wie im Futur', items: 'sarei, avrei, andrei, dovrei, potrei, saprei, vedrei, vivrei, verrei, vorrei, rimarrei, terrei, berrei, farei, darei, starei', tip: 'noi: Futur mit einem m (vorremo), Condizionale mit zwei (vorremmo).' }],
    verbs: ['parlare', 'credere', 'essere', 'avere', 'potere', 'volere', 'fare', 'andare'],
    ex: ['Al posto tuo, parlerei con lei.', 'An deiner Stelle würde ich mit ihr sprechen.'],
    grammar: 'b1-condizionale',
  },
  condperf: {
    id: 'condperf', de: 'Konditional II („hätte … getan“)',
    use: ['irreale Folge in der Vergangenheit', 'Zukunft aus Sicht der Vergangenheit (Ha detto che sarebbe venuto.)', 'unerfüllte Wünsche und unbestätigte Nachrichten'],
    signal: 'se + Congiuntivo trapassato, ha detto che …',
    form: 'avrei, avresti, avrebbe, avremmo, avreste, avrebbero oder sarei, saresti, sarebbe, saremmo, sareste, sarebbero + Partizip',
    irr: [{ title: 'Unregelmäßig: nur die Partizipien', items: 'avrei fatto, avrei detto, sarei rimasto …' }],
    verbs: ['parlare', 'fare', 'andare'],
    ex: ['Se me lo avessi detto, ti avrei aiutato.', 'Wenn du es mir gesagt hättest, hätte ich dir geholfen.'],
    grammar: 'b2-periodo-ipotetico',
  },
  // ---------- Congiuntivo ----------
  spres: {
    id: 'spres', de: 'Konjunktiv Präsens',
    use: ['Meinung und Zweifel (Penso che …, Non credo che …)', 'Wunsch an andere (Voglio che tu venga.)', 'Gefühle und Bewertungen (Sono felice che …, È importante che …)', 'nach affinché, prima che, benché, purché', 'Lei-Imperativ (Venga!)'],
    signal: 'penso che, credo che, voglio che, è possibile che, sebbene, prima che',
    form: '-are → -i, -i, -i, -iamo, -iate, -ino · -ere/-ire → -a, -a, -a, -iamo, -iate, -ano (capire: capisca)',
    irr: [
      { title: 'Alles Unregelmäßige der io-Form wird übernommen', items: 'vengo → venga, faccio → faccia, dico → dica, vado → vada, esco → esca, posso → possa, voglio → voglia, rimango → rimanga, bevo → beva', tip: 'Darum zuerst die io-Form im Präsens sicher können! noi ist immer gleich wie im Indikativ.' },
      { title: 'Eigene Formen', items: 'essere → sia, avere → abbia, sapere → sappia, dare → dia, stare → stia, dovere → debba (selten: deva)' },
      { title: 'noi und voi bleiben beim alten Stamm', items: 'andiamo, andiate · veniamo, veniate · usciamo, usciate (aber: esca, escano)' },
      { title: 'Rechtschreibung', items: 'pagare → paghi, cercare → cerchi, mangiare → mangi, studiare → studi' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'capire', 'essere', 'avere', 'andare', 'fare', 'venire', 'potere', 'dare', 'uscire'],
    ex: ['Spero che domani faccia bel tempo.', 'Ich hoffe, dass morgen schönes Wetter ist.'],
    grammar: 'b1-congiuntivo-presente',
  },
  sperf: {
    id: 'sperf', de: 'Konjunktiv Perfekt',
    use: ['Abgeschlossenes, das bewertet, vermutet oder bezweifelt wird (Sono felice che tu sia venuto.)', 'nach Superlativ (il film più bello che abbia mai visto)'],
    form: 'abbia, abbia, abbia, abbiamo, abbiate, abbiano oder sia, sia, sia, siamo, siate, siano + Partizip',
    irr: [{ title: 'Unregelmäßig: die Hilfsverben und die Partizipien', items: 'abbia fatto, abbia detto, sia rimasto …' }],
    verbs: ['parlare', 'fare', 'andare'],
    ex: ["Non credo che l'abbiano capito.", 'Ich glaube nicht, dass sie es verstanden haben.'],
    grammar: 'b2-congiuntivo-passato-trapassato',
  },
  simpf: {
    id: 'simpf', de: 'Konjunktiv Imperfekt',
    use: ['Auslöser in der Vergangenheit (Volevo che tu venissi.)', 'irreale Bedingungen (Se avessi soldi …)', 'nach vorrei che, mi piacerebbe che', 'nach come se und magari'],
    signal: 'se (irreal), come se, magari, volevo che, vorrei che',
    form: 'Infinitiv ohne -re + -ssi, -ssi, -sse, -ssimo, -ste, -ssero',
    irr: [
      { title: 'Eigene Stämme', items: 'essere → fossi, dare → dessi, stare → stessi', tip: 'Achtung: dessi und stessi, nicht „dassi“ und „stassi“ – diesen Fehler machen auch Italiener:innen.' },
      { title: 'Langer Stamm wie im Imperfetto', items: 'fare → facessi, dire → dicessi, bere → bevessi, tradurre → traducessi' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'essere', 'avere', 'fare', 'dire', 'dare', 'stare'],
    ex: ['Se avessi più tempo, imparerei a suonare la chitarra.', 'Wenn ich mehr Zeit hätte, würde ich Gitarre lernen.'],
    grammar: 'b2-congiuntivo-imperfetto',
  },
  splus: {
    id: 'splus', de: 'Konjunktiv Plusquamperfekt',
    use: ['irreale Vergangenheit (Se avessi saputo …)', 'Bedauern (Magari avessi studiato di più!)', 'Vorzeitiges nach Auslöser in der Vergangenheit (Pensavo che fosse partito.)'],
    form: 'avessi, avessi, avesse, avessimo, aveste, avessero oder fossi, fossi, fosse, fossimo, foste, fossero + Partizip',
    irr: [{ title: 'Unregelmäßig: fossi und die Partizipien', items: 'avessi fatto, avessi detto, fossi rimasto …' }],
    verbs: ['parlare', 'fare', 'andare'],
    ex: ['Se fossimo partiti prima, non avremmo perso il treno.', 'Wären wir früher losgefahren, hätten wir den Zug nicht verpasst.'],
    grammar: 'b2-periodo-ipotetico',
  },
  // ---------- Imperativo ----------
  impa: {
    id: 'impa', de: 'Imperativ (bejaht)',
    use: ['Aufforderungen, Anleitungen, Rezepte, Ratschläge'],
    form: 'tu: -are → -a (parla), -ere/-ire → -i (prendi, dormi) · noi/voi = Präsens (parliamo, parlate) · Lei = Congiuntivo (parli, prenda, dorma)',
    irr: [
      { title: 'Fünf Kurzformen für tu', items: "andare → va', dare → da', fare → fa', stare → sta', dire → di'", tip: 'Auch vai, dai, fai, stai sind richtig. Mit Pronomen verdoppelt sich der Konsonant: dammi, fallo, dimmi, vacci (nur gli nicht: digli).' },
      { title: 'essere, avere, sapere', items: 'sii, siate · abbi, abbiate · sappi, sappiate' },
      { title: 'Pronomen werden angehängt – nur bei Lei davor', items: 'alzati, alziamoci, alzatevi, dimmelo, prendilo – aber: si alzi, me lo dica' },
    ],
    verbs: ['parlare', 'prendere', 'dormire', 'finire', 'dire', 'fare', 'andare', 'essere', 'avere', 'alzarsi'],
    ex: ['Apparecchia la tavola e siediti.', 'Deck den Tisch und setz dich.'],
    grammar: 'b1-imperativo',
  },
  impn: {
    id: 'impn', de: 'Imperativ (verneint)',
    use: ['Verbote und negative Ratschläge'],
    form: 'tu: non + Infinitiv (non parlare) · alle anderen: non + Imperativ (non parliamo, non parlate, non parli)',
    irr: [
      { title: 'tu ist immer regelmäßig', items: 'non dire, non fare, non andare, non essere, non avere paura', tip: 'Beim Verneinen wird es für tu einfacher: immer der Infinitiv.' },
      { title: 'Stellung der Pronomen', items: 'tu: non lo fare / non farlo, non ti preoccupare / non preoccuparti · voi: non preoccupatevi / non vi preoccupate · Lei: nur davor – non si preoccupi, non me lo dica' },
    ],
    verbs: ['parlare', 'dire', 'fare', 'andare', 'essere', 'alzarsi'],
    ex: ['Non ti preoccupare, non è niente.', 'Mach dir keine Sorgen, es ist nichts.'],
    grammar: 'b1-imperativo',
  },
  // ---------- Forme implicite ----------
  ger: {
    id: 'ger', de: 'Gerundium (-end)',
    use: ['laufende Handlung: stare + Gerundio', 'Gleichzeitigkeit („während“, „indem“): Imparo ascoltando.', 'Grund oder Bedingung: Volendo, si può andare a piedi.'],
    form: '-are → -ando · -ere/-ire → -endo',
    irr: [
      { title: 'Langer Stamm wie im Imperfetto', items: 'fare → facendo, dire → dicendo, bere → bevendo, tradurre → traducendo, porre → ponendo' },
      { title: 'Kein Stammwechsel', items: 'capire → capendo (ohne -isc-), uscire → uscendo, venire → venendo, andare → andando' },
      { title: 'Pronomen werden angehängt', items: 'alzandosi, vedendolo – bei stare auch davor: lo sto leggendo / sto leggendolo' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'capire', 'fare', 'dire', 'bere', 'andare'],
    ex: ['Sto leggendo un libro molto interessante.', 'Ich lese gerade ein sehr spannendes Buch.'],
    grammar: 'a2-gerundio',
  },
  gerp: {
    id: 'gerp', de: 'Gerundium der Vorzeitigkeit („nachdem / da … getan“)',
    use: ['Vorzeitiges mit gleichem Subjekt, vor allem als Grund: Avendo mangiato tardi, non ho più fame.', 'eher in Texten; im Gespräch meist siccome + Verb'],
    form: 'avendo + Partizip (avendo parlato) oder essendo + Partizip, angeglichen (essendo partito/-a/-i/-e)',
    irr: [{ title: 'Unregelmäßig: nur die Partizipien', items: 'avendo fatto, avendo detto, avendo visto, essendo rimasto/-a …', tip: 'Pronomen hängen am Hilfsverb: avendolo visto, essendosi alzato.' }],
    verbs: ['parlare', 'fare', 'dire', 'andare'],
    ex: ["Avendo perso l'autobus, sono arrivata in ritardo.", 'Da ich den Bus verpasst hatte, kam ich zu spät.'],
    grammar: 'c1-gerundio-participio',
  },
  part: {
    id: 'part', de: 'Partizip II',
    use: ['zusammengesetzte Zeiten (ho parlato, sono andato)', 'Passiv (è stato costruito)', 'Adjektiv (la porta aperta)', 'verkürzte Nebensätze (Finita la cena, …)'],
    form: '-are → -ato · -ere → -uto · -ire → -ito',
    irr: [
      { title: 'Die wichtigsten 12', items: 'fare → fatto, dire → detto, scrivere → scritto, leggere → letto, vedere → visto, prendere → preso, mettere → messo, chiudere → chiuso, aprire → aperto, chiedere → chiesto, rimanere → rimasto, essere → stato', tip: 'Als Adjektiv und mit essere passt es sich an: la lettera scritta, siamo andati.' },
      { title: 'Weitere häufige', items: 'nascere → nato, morire → morto, vivere → vissuto, perdere → perso, rompere → rotto, rispondere → risposto, offrire → offerto, venire → venuto, bere → bevuto, scegliere → scelto' },
    ],
    verbs: ['parlare', 'credere', 'dormire', 'aprire', 'dire', 'scrivere', 'fare', 'mettere', 'vedere', 'prendere', 'leggere'],
    ex: ['Il negozio è chiuso, ma stamattina era aperto.', 'Der Laden ist geschlossen, aber heute Morgen war er offen.'],
    grammar: 'a1-passato-prossimo',
  },
};

/** Zusätzliche Äste ohne eigene Konjugation: Periphrasen als „Zeit-Ersatz“ */
export const PERIPHRASES: { l2: string; de: string; level: string; grammar: string; ex: [string, string] }[] = [
  { l2: 'stare per + Inf.', de: 'gleich tun', level: 'A2', grammar: 'a2-futuro', ex: ['Aspetta, sto per uscire.', 'Warte, ich gehe gleich los.'] },
  { l2: 'stare + Gerundio', de: 'gerade tun', level: 'A2', grammar: 'a2-gerundio', ex: ["Sto studiando per l'esame.", 'Ich lerne gerade für die Prüfung.'] },
  { l2: 'cominciare a + Inf.', de: 'anfangen', level: 'B1', grammar: 'b1-perifrasi', ex: ['Ha cominciato a piovere.', 'Es hat angefangen zu regnen.'] },
  { l2: 'tornare a + Inf.', de: 'wieder tun', level: 'B1', grammar: 'b1-perifrasi', ex: ['Dopo anni è tornato a suonare il pianoforte.', 'Nach Jahren hat er wieder angefangen, Klavier zu spielen.'] },
  { l2: 'essere solito + Inf.', de: 'gewöhnlich tun', level: 'B1', grammar: 'b1-perifrasi', ex: ['Sono solito fare colazione alle otto.', 'Ich frühstücke gewöhnlich um acht.'] },
  { l2: 'continuare a + Inf.', de: 'weiterhin tun', level: 'B1', grammar: 'b1-perifrasi', ex: ["Continuo a studiare l'italiano ogni giorno.", 'Ich lerne weiterhin jeden Tag Italienisch.'] },
  { l2: 'smettere di + Inf.', de: 'aufhören', level: 'B1', grammar: 'b1-perifrasi', ex: ["Ho smesso di fumare l'anno scorso.", 'Ich habe letztes Jahr aufgehört zu rauchen.'] },
  { l2: 'scoppiare a + Inf.', de: 'plötzlich anfangen', level: 'C1', grammar: 'c1-perifrasi-avanzate', ex: ['Sentendo la notizia, è scoppiata a piangere.', 'Als sie die Nachricht hörte, brach sie in Tränen aus.'] },
];
