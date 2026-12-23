import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

const P = ['io', 'tu', 'lui/lei/Lei', 'noi', 'voi', 'loro'];

export const subjImp: GrammarTopic = {
  id: 'b2-congiuntivo-imperfetto', level: 'B2', title: 'Congiuntivo imperfetto: Bildung und Zeitenfolge',
  summary: 'Aus dem Infinitivstamm + -ssi, -ssi, -sse … gebildet. Steht nach Auslösern in der Vergangenheit und im Konditional sowie in irrealen Bedingungen.',
  related: ['b2-periodo-ipotetico', 'b2-congiuntivo-passato-trapassato', 'b1-congiuntivo-presente'],
  sections: [
    {
      heading: 'Bildung',
      body: "Streiche vom Infinitiv **-re** und hänge **-ssi, -ssi, -sse, -ssimo, -ste, -ssero** an. Der Vokal der Konjugation bleibt: *parla-ssi, vede-ssi, dormi-ssi*. Betonung: *parlàssimo*, *parlàssero* (drittletzte Silbe).\n- Regelmäßig sind auch *avere → avessi*, *potere → potessi*, *andare → andassi*, *venire → venissi*, *sapere → sapessi*, *capire → capissi* (ohne -isc-).\n- **Unregelmäßig** sind nur wenige: essere → *fossi*, dare → *dessi*, stare → *stessi*.\n- **Alter, langer Stamm** (wie im Imperfetto): fare → *facessi*, dire → *dicessi*, bere → *bevessi*, tradurre → *traducessi*, proporre → *proponessi*.\n- *io* und *tu* sind gleich – deshalb steht das Pronomen oft dabei: *Voleva che **tu** venissi.*",
      table: { head: ['', 'parlare', 'avere', 'essere'], rows: P.map((p, i) => [p, ['parlassi', 'parlassi', 'parlasse', 'parlassimo', 'parlaste', 'parlassero'][i], ['avessi', 'avessi', 'avesse', 'avessimo', 'aveste', 'avessero'][i], ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'][i]]) },
    },
    {
      heading: 'Wann?',
      body: "1. **Zeitenfolge:** Steht der Auslöser in einer Vergangenheitszeit oder im Konditional, folgt der Congiuntivo imperfetto: *Voglio che tu venga → Volevo / Vorrei che tu venissi.* · *Pensavo che fosse a casa.*\n2. **Irreale Bedingung (Gegenwart):** *Se avessi tempo, viaggerei di più.*\n3. **come se** (als ob) – immer Congiuntivo imperfetto/trapassato: *Parla come se fosse il capo.*\n4. **Vorschlag:** *E se andassimo al cinema?* (Und wenn wir ins Kino gingen?)\n5. **magari + imperfetto**: Wunsch, der kaum erfüllbar ist: *Magari avessi più tempo!* (habe ich aber nicht).",
      examples: [
        { it: 'I miei genitori volevano che studiassi Giurisprudenza.', de: 'Meine Eltern wollten, dass ich Jura studiere.' },
        { it: 'Mi ha sorpreso che non ci fosse nessuno.', de: 'Es überraschte mich, dass niemand da war.' },
        { it: 'Se fossi ricco, non lavorerei.', de: 'Wenn ich reich wäre, würde ich nicht arbeiten.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-si-1', 'Mia madre voleva che io ___ (studiare) medicina.', [['studiassi']]),
    gap('g-b2-si-2', 'Speravo che Marco mi ___ (dire) la verità.', [['dicesse']]),
    gap('g-b2-si-3', 'Se ___ (avere, io) più tempo, imparerei il giapponese.', [['avessi']]),
    gap('g-b2-si-4', 'Lui parla come se ___ (sapere) tutto.', [['sapesse']]),
    gap('g-b2-si-5', 'Era un peccato che voi non ___ (potere) venire.', [['poteste']]),
    gap('g-b2-si-6', "Magari ___ (essere) estate tutto l'anno!", [['fosse']]),
    ch('g-b2-si-7', 'Mi piacerebbe che tu ___ più spesso.', ['vieni', 'venga', 'venissi', 'verresti'], 2, 'Konditional im Hauptsatz → Congiuntivo imperfetto'),
    tr('g-b2-si-8', 'Ich dachte, dass er müde wäre.', ['Pensavo che (lui) fosse stanco', 'Credevo che (lui) fosse stanco', 'Ho pensato che (lui) fosse stanco']),
  ],
};

export const subjPerf: GrammarTopic = {
  id: 'b2-congiuntivo-passato-trapassato', level: 'B2', title: 'Congiuntivo passato & trapassato',
  summary: 'abbia/sia + Partizip und avessi/fossi + Partizip: abgeschlossene Handlungen im Congiuntivo – Bewertung, Zweifel und irreale Vergangenheit.',
  related: ['b2-congiuntivo-imperfetto', 'b2-periodo-ipotetico', 'b1-trapassato-prossimo'],
  sections: [
    {
      heading: 'Congiuntivo passato: abbia / sia + Partizip',
      body: '**abbia, abbia, abbia, abbiamo, abbiate, abbiano** bzw. **sia, sia, sia, siamo, siate, siano + Partizip.** Für bereits abgeschlossene Handlungen, wenn der Auslöser im Präsens/Futur steht:\n- *Sono contento che tu abbia superato l\'esame.* (du hast bestanden)\n- *Non credo che siano già arrivati.* (mit **essere** Partizip angleichen)\n- Zukunft, die dann abgeschlossen ist: *Aspetto finché non abbia finito.* – nach *quando, appena, dopo che* dagegen Indikativ (Futuro anteriore): *Ti chiamo appena avrò finito.*',
    },
    {
      heading: 'Congiuntivo trapassato: avessi / fossi + Partizip',
      body: "**avessi, avessi, avesse, avessimo, aveste, avessero** bzw. **fossi, fossi, fosse, fossimo, foste, fossero + Partizip.**\n- Vorzeitigkeit nach Vergangenheitsauslöser: *Mi dispiaceva che non mi avessi chiamato.*\n- **Irreale Vergangenheit:** *Se avesse studiato, avrebbe superato l'esame.* (hat er aber nicht)\n- **Bedauern:** *Magari non l'avessi detto!* · **come se** + Vorzeitigkeit: *Mi guardò come se avesse visto un fantasma.*",
      table: { head: ['Auslöser', 'gleichzeitig / später', 'vorher (abgeschlossen)'], rows: [
        ['Präsens / Futur / Imperativ', 'Cong. presente (venga)', 'Cong. passato (sia venuto)'],
        ['Vergangenheit / Konditional', 'Cong. imperfetto (venisse)', 'Cong. trapassato (fosse venuto)'],
      ] },
      examples: [
        { it: 'Spero che vi siate goduti il viaggio.', de: 'Ich hoffe, ihr habt die Reise genossen.' },
        { it: "Se me l'avessi detto prima, ti avrei aiutato.", de: 'Wenn du es mir früher gesagt hättest, hätte ich dir geholfen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sp-1', 'Lucia, sono felice che tu ___ ___ (venire).', [['sia'], ['venuta']]),
    gap('g-b2-sp-2', 'Non credo che lei ___ già ___ (finire).', [['abbia'], ['finito']]),
    gap('g-b2-sp-3', 'Se ___ ___ (uscire, noi) prima, non avremmo perso il treno.', [['fossimo'], ['usciti', 'uscite']]),
    gap('g-b2-sp-4', 'Magari non ___ ___ (dire, io) quella cosa ieri!', [['avessi'], ['detto']]),
    gap('g-b2-sp-5', 'È possibile che tu non ___ ancora ___ (leggere) la relazione?', [['abbia'], ['letto']]),
    ch('g-b2-sp-6', 'Mi sembrava strano che non mi ___ il giorno prima.', ['abbia chiamato', 'avesse chiamato', 'ha chiamato', 'avrebbe chiamato'], 1, 'Auslöser in der Vergangenheit + Vorzeitigkeit → Congiuntivo trapassato'),
    tr('g-b2-sp-7', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', ["Se l'avessi saputo, non sarei venuto", "Se l'avessi saputo, non sarei venuta", 'Se lo avessi saputo, non sarei venuto', 'Se lo avessi saputo, non sarei venuta', 'Se avessi saputo questo, non sarei venuto', 'Se avessi saputo questo, non sarei venuta', "Se l'avessi saputo, non venivo", 'Se lo sapevo, non venivo']),
  ],
};

export const subordinadas: GrammarTopic = {
  id: 'b2-congiuntivo-subordinate', level: 'B2', title: 'Nebensätze: Zweck, Zeit, Konzession, Bedingung',
  summary: 'Die Konjunktionen nach Bedeutung – mit Moduswahl in allen Zeitebenen.',
  related: ['b1-congiuntivo-congiunzioni', 'c1-concessive', 'b2-periodo-ipotetico'],
  sections: [
    {
      heading: 'Übersicht',
      body: "- **Zweck** (immer Cong.): *affinché, perché* (= damit), *in modo che*\n- **Zeit** (Indikativ, auch bei Zukunft – dann Futur!): *quando, appena, dopo che, mentre, una volta che, finché* · immer Cong.: *prima che*\n- **Bedingung** (Cong.): *purché, a patto che, a condizione che* (sofern), *a meno che (non), nel caso (in cui), qualora*\n- **Konzession** (Cong.): *benché, sebbene, nonostante, malgrado, per quanto* · **aber:** *anche se* + **Indikativ** (Tatsache)\n- **Folge** (Ind.): *così, quindi, cosicché, tanto che* · **in modo che** + Cong. = Absicht („so dass, damit“)\n- **senza che** (immer Cong.): *È uscito senza che nessuno lo vedesse.*",
    },
    {
      heading: 'Zeitenfolge',
      body: "In der Vergangenheit wandert der Congiuntivo ins Imperfetto: *Te lo spiego perché tu capisca → Te l'ho spiegato perché tu capissi.* · *Me ne vado prima che arrivi → Me ne sono andato prima che arrivasse.*\n\nBei **gleichem Subjekt** steht der Infinitiv: *per capire, prima di uscire, senza parlare.*",
      examples: [
        { it: 'Ti presto la macchina purché tu me la restituisca domani.', de: 'Ich leihe dir das Auto, sofern du es mir morgen zurückgibst.' },
        { it: 'Per quanto tu insista, non cambierò idea.', de: 'Egal wie sehr du darauf bestehst, ich ändere meine Meinung nicht.' },
        { it: "L'abbiamo fatto senza che nessuno se ne accorgesse.", de: 'Wir taten es, ohne dass jemand es merkte.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sub-1', 'Ti lascio i miei appunti perché tu ___ (studiare).', [['studi']], 'perché = damit'),
    gap('g-b2-sub-2', 'Gli ho dato i miei appunti perché ___ (studiare, lui).', [['studiasse']], 'perché = damit'),
    gap('g-b2-sub-3', 'Andremo in spiaggia a meno che non ___ (piovere).', [['piova']]),
    gap('g-b2-sub-4', 'Benché ___ (essere) tardi, i bambini sono ancora svegli.', [['sia']]),
    gap('g-b2-sub-5', 'Siamo usciti di casa senza che i bambini si ___ (svegliare).', [['svegliassero']]),
    gap('g-b2-sub-6', 'Nel caso in cui Lei ___ (avere) bisogno di aiuto, chiami questo numero.', [['abbia', 'avesse']]),
    ch('g-b2-sub-7', 'Anche se ___ stanco, ha finito il lavoro. (Tatsache: er war müde)', ['fosse', 'era', 'sia', 'sarà'], 1, 'anche se + Tatsache → Indikativ'),
    tr('g-b2-sub-8', 'Ruf mich an, bevor er ankommt.', ['Chiamami prima che (lui) arrivi', 'Telefonami prima che (lui) arrivi', 'Chiamami prima che venga', 'Telefonami prima che venga']),
  ],
};

export const pasiva: GrammarTopic = {
  id: 'b2-passivo', level: 'B2', title: 'Passiv: essere, venire, andare + Partizip und si passivante',
  summary: 'Vier Wege, den Handelnden in den Hintergrund zu rücken – und wann welcher natürlich klingt.',
  related: ['b1-si-impersonale', 'c1-nominalizzazione'],
  sections: [
    {
      heading: 'Die Formen',
      body: "- **essere + Partizip (+ da)** – in allen Zeiten möglich, Partizip passt sich an: *Il duomo è stato costruito nel XIII secolo.* Kann Vorgang oder Zustand sein: *La porta è chiusa.*\n- **venire + Partizip (+ da)** – nur in **einfachen** Zeiten, betont immer den **Vorgang**: *La porta viene chiusa alle otto.*\n- **andare + Partizip** – **Notwendigkeit** („muss … werden“), ohne Agens: *Il modulo va compilato in stampatello.*\n- **si passivante: si + 3. Person** – das Verb richtet sich nach der Sache: *Si costruì un ponte.* · *Si costruirono molti ponti.* – im Alltag sehr häufig, **ohne** Agens.\n- **3. Person Plural**: *Mi hanno rubato la bici.*",
    },
    {
      heading: 'Stilregeln',
      body: "- Der Handelnde steht mit **da** (verschmilzt mit dem Artikel): *Il quadro è stato dipinto **da** Raffaello.* · *L'accordo è stato firmato **dal** ministro.*\n- *si passivante* in zusammengesetzten Zeiten: immer **essere**, Partizip angeglichen: *Si sono venduti molti biglietti.*\n- Oft klingt das Aktiv oder *si* natürlicher als das Passiv. Eine Alternative ist die Voranstellung des Objekts mit Pronomen: *Questo libro l'ha scritto mio nonno.*",
      examples: [
        { it: "L'accordo è stato firmato da entrambi i governi.", de: 'Das Abkommen wurde von beiden Regierungen unterzeichnet.' },
        { it: 'I biglietti si vendono alla cassa.', de: 'Eintrittskarten werden an der Kasse verkauft.' },
        { it: 'Questi pomodori vanno lavati bene.', de: 'Diese Tomaten müssen gut gewaschen werden.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-pa-1', "«I promessi sposi» ___ ___ ___ (scrivere) da Alessandro Manzoni.", [['sono'], ['stati'], ['scritti']], 'Passato prossimo, Passiv'),
    gap('g-b2-pa-2', 'Ogni mattina le finestre ___ ___ (aprire) dal custode alle otto.', [['vengono', 'sono'], ['aperte']]),
    gap('g-b2-pa-3', 'In questo negozio ___ ___ (riparare) biciclette.', [['si'], ['riparano']], 'si passivante'),
    gap('g-b2-pa-4', 'Il modulo ___ ___ (compilare) in ogni sua parte. (muss ausgefüllt werden)', [['va'], ['compilato']]),
    ch('g-b2-pa-5', 'Welcher Satz ist korrekt?', ['Si cercano camerieri.', 'Si cercano camerieri dal capo.', 'Si cerca i camerieri.', 'Sono cercato camerieri.'], 0),
    ch('g-b2-pa-6', 'Was klingt im Alltag am natürlichsten? „Mir wurde das Fahrrad gestohlen.“', ['La bici mi venne stata rubata.', 'Mi hanno rubato la bici.', 'Sono stato rubato la bici.', 'La bici va rubata da qualcuno.'], 1),
    tr('g-b2-pa-7', 'Das Haus wurde 1920 gebaut.', ['La casa è stata costruita nel 1920', 'La casa fu costruita nel 1920', 'La casa venne costruita nel 1920']),
  ],
};

export const futPerf: GrammarTopic = {
  id: 'b2-futuro-anteriore', level: 'B2', title: 'Futuro anteriore & Condizionale passato',
  summary: 'avrò fatto / avrei fatto: Abgeschlossenes in der Zukunft, Vermutungen über die Vergangenheit, irreale Folgen und die Zukunft in der Vergangenheit.',
  related: ['b1-futuro-semplice', 'b1-condizionale', 'b2-periodo-ipotetico'],
  sections: [
    {
      heading: 'Futuro anteriore: avrò / sarò + Partizip',
      body: "- **Abgeschlossen bis zu einem Zeitpunkt in der Zukunft:** *Entro venerdì avrò finito la relazione.*\n- **Vorzeitigkeit nach quando, appena, dopo che:** *Quando avrò finito, ti chiamerò.* (Wenn ich fertig bin …)\n- **Vermutung über Vergangenes:** *—Non risponde. —Si sarà addormentato.* (er ist wohl eingeschlafen)",
    },
    {
      heading: 'Condizionale passato: avrei / sarei + Partizip',
      body: "- **Irreale Folge in der Vergangenheit:** *Se fossi venuto, ti saresti divertito.*\n- **Zukunft in der Vergangenheit:** Anders als im Deutschen („er sagte, er würde kommen“) steht der Condizionale **passato**: *Ha detto che **sarebbe venuto**.*\n- **Nicht erfüllter Wunsch, Vorwurf, Bedauern:** *Io non l'avrei fatto così.* · *Mi sarebbe piaciuto vederti.*\n\nMit **essere** gleicht sich das Partizip an: *Saremmo partiti prima.* Reflexive Verben und *piacere* bilden die Zeit immer mit *essere*.",
      examples: [
        { it: 'Tra un anno avremo risparmiato abbastanza.', de: 'In einem Jahr werden wir genug gespart haben.' },
        { it: 'Avrà perso il treno.', de: 'Er hat wohl den Zug verpasst.' },
        { it: 'Mi sarebbe piaciuto molto conoscerla.', de: 'Ich hätte sie sehr gern kennengelernt.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-fp-1', 'Alle dieci ___ già ___ (cenare, noi).', [['avremo'], ['cenato']]),
    gap('g-b2-fp-2', 'Anna non è venuta; se ne ___ ___ (dimenticare). (Vermutung)', [['sarà'], ['dimenticata']]),
    gap('g-b2-fp-3', 'Se mi avessi avvisato, ti ___ ___ (aspettare, io).', [['avrei'], ['aspettato', 'aspettata']]),
    gap('g-b2-fp-4', 'Mi ___ ___ (piacere) andarci, ma ero malato.', [['sarebbe'], ['piaciuto']]),
    ch('g-b2-fp-5', '„Er hat gesagt, dass er am nächsten Tag kommen würde.“', ['Ha detto che verrà il giorno dopo.', 'Ha detto che sarebbe venuto il giorno dopo.', 'Ha detto che venisse il giorno dopo.', 'Ha detto che sarà venuto il giorno dopo.'], 1, 'Zukunft in der Vergangenheit → Condizionale passato'),
    tr('g-b2-fp-6', 'Bis Juni werde ich mein Studium abgeschlossen haben.', ["Entro giugno avrò finito l'università", 'Entro giugno avrò finito gli studi', 'Entro giugno avrò terminato gli studi', 'Entro giugno avrò concluso gli studi', "Entro giugno avrò terminato l'università", 'Entro giugno mi sarò laureato', 'Entro giugno mi sarò laureata', 'Per giugno avrò finito gli studi']),
  ],
};

export const conectoresB2: GrammarTopic = {
  id: 'b2-connettivi', level: 'B2', title: 'Konnektoren & Textgliederung',
  summary: 'Texte strukturieren: einleiten, aufzählen, ergänzen, entgegensetzen, begründen, folgern und abschließen.',
  related: ['b1-connettivi', 'c1-registro-formale', 'c2-retorica'],
  sections: [
    {
      heading: 'Nach Funktion',
      body: "- **Einleiten:** in primo luogo, innanzitutto, per cominciare, va detto che, per quanto riguarda, quanto a, riguardo a\n- **Ergänzen:** inoltre, anche, per di più, anzi, d'altra parte, perfino\n- **Gegensatz:** tuttavia, però, invece, al contrario, eppure, ciononostante, mentre\n- **Konzession:** anche se, benché, sebbene, nonostante, malgrado\n- **Grund:** dato che, poiché, visto che, siccome, a causa di, per via di\n- **Folge:** quindi, perciò, pertanto, dunque, di conseguenza, per questo\n- **Beispiel / Präzisierung:** per esempio, cioè, vale a dire, ossia, in altre parole, in particolare\n- **Abschluss:** in conclusione, insomma, in sintesi, per concludere, in definitiva, infine",
    },
    {
      heading: 'Achtung',
      body: "- *benché / sebbene / nonostante* verlangen den **Congiuntivo**, *anche se* den **Indikativ**: *Sebbene **sia** caro, lo compro.* · *Anche se **è** caro, lo compro.*\n- *siccome* steht nur **vor** dem Hauptsatz, *dato che / poiché / visto che* vorne oder hinten, kausales *perché* normalerweise dahinter.\n- *infatti* begründet oder bestätigt („nämlich“, „tatsächlich“), *invece* stellt gegenüber („dagegen“, „stattdessen“).\n- *tuttavia* / *però* zwischen Satzzeichen: *…; tuttavia, …*",
      examples: [
        { it: 'Il progetto è costoso; tuttavia, ne vale la pena.', de: 'Das Projekt ist teuer; dennoch lohnt es sich.' },
        { it: 'Dato che mancava il numero legale, la votazione è stata rinviata.', de: 'Da keine Beschlussfähigkeit bestand, wurde die Abstimmung vertagt.' },
      ],
    },
  ],
  exercises: [
    ch('g-b2-cn-1', "È un buon candidato; ___, gli manca l'esperienza.", ['pertanto', 'tuttavia', 'visto che', 'cioè'], 1),
    ch('g-b2-cn-2', '___ non ci sono soldi, annulleremo il viaggio.', ['Visto che', 'Ciononostante', 'Vale a dire', 'Invece'], 0),
    gap('g-b2-cn-3', 'Sebbene i prezzi ___ (essere) alti, la gente continua a comprare.', [['siano']], 'sebbene + Congiuntivo'),
    ch('g-b2-cn-4', 'Welcher Konnektor leitet eine Schlussfolgerung ein?', ['inoltre', 'di conseguenza', 'benché', 'quanto a'], 1),
    mt('g-b2-cn-5', 'Ordne Funktion und Konnektor zu.', [['Ergänzung', 'inoltre'], ['Gegensatz', 'invece'], ['Grund', 'dato che'], ['Abschluss', 'in conclusione']]),
    tr('g-b2-cn-6', 'Mit anderen Worten: Wir brauchen mehr Zeit.', ['In altre parole, abbiamo bisogno di più tempo', 'In altre parole, ci serve più tempo', 'In altri termini, abbiamo bisogno di più tempo', 'In altri termini, ci serve più tempo', 'Cioè, abbiamo bisogno di più tempo', 'Vale a dire, abbiamo bisogno di più tempo']),
  ],
};

export const serEstarAv: GrammarTopic = {
  id: 'b2-aggettivi-posizione', level: 'B2', title: 'Adjektive: Stellung und Bedeutungswechsel',
  summary: 'Die meisten Adjektive stehen hinter dem Nomen. Einige können davor stehen – und bedeuten dann etwas anderes: un grande uomo ist nicht un uomo grande.',
  related: ['a2-comparativi', 'b2-verbi-cambiamento'],
  sections: [
    {
      heading: 'Bedeutungswechsel',
      body: 'Faustregel: **hinter** dem Nomen = wörtlich, unterscheidend, betont · **vor** dem Nomen = übertragen, wertend, selbstverständlich.',
      table: { head: ['Adjektiv', 'vor dem Nomen', 'hinter dem Nomen'], rows: [
        ['grande', 'bedeutend: un grande uomo', 'groß (Körper): un uomo grande'], ['vecchio', 'langjährig: un vecchio amico', 'alt an Jahren: un amico vecchio'], ['povero', 'bedauernswert: un pover\'uomo', 'mittellos: un uomo povero'], ['caro', 'lieb: un caro amico', 'teuer: un vestito caro'],
        ['diverso', 'mehrere (Pl.): diversi libri', 'verschieden: libri diversi'], ['certo', 'gewisse: certe notizie', 'sicher: notizie certe'], ['nuovo', 'neu, weiterer: una nuova macchina', 'fabrikneu: una macchina nuova'], ['unico', 'einzig: l\'unico libro', 'einzigartig: un libro unico'],
        ['semplice', 'bloß: un semplice impiegato', 'schlicht: un impiegato semplice'], ['solo', 'einzig: una sola persona', 'allein: una persona sola'], ['numeroso', 'zahlreiche: numerose famiglie', 'kinderreich: famiglie numerose'], ['vero', 'echt, richtig: un vero amico', 'wahr: una storia vera'],
      ] },
    },
    {
      heading: 'Feste Regeln und Kurzformen',
      body: "- **Immer hinten:** Farben, Nationalität, Form, Material, Partizipien, Adjektive mit *molto* o. Ä.: *una giacca rossa, il cinema italiano, un tavolo rotondo, una casa molto bella*\n- **Meist vorn** (kurz, wertend): *bello, brutto, buono, bravo, lungo* … – betont auch hinten.\n- **bello** vor dem Nomen wie *quello*: *un bel libro, un bell'albero, un bello specchio, bei libri, begli occhi*\n- **buono** vor dem Nomen wie *un*: *un buon amico, un buono studente, una buona idea, una buon'amica*\n- **grande** wird vor Konsonant gern zu **gran**: *un gran caldo, una gran confusione*; vor Vokal auch *grand'*: *un grand'uomo*",
      examples: [
        { it: 'Garibaldi fu un grande uomo, ma non un uomo grande.', de: 'Garibaldi war ein bedeutender Mann, aber kein großer Mann.' },
        { it: "L'ho letto in diversi libri.", de: 'Ich habe es in mehreren Büchern gelesen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-se-1', 'Ho una sorella con due ___ (bello) occhi verdi.', [['begli']], 'wie quegli occhi'),
    gap('g-b2-se-2', 'Paolo è un ___ (buono) amico e anche un ___ (buono) studente.', [['buon'], ['buono']], 'buono verhält sich wie un / uno'),
    gap('g-b2-se-3', 'Io e Carla andavamo a scuola insieme: è una ___ amica. (langjährig)', [['vecchia']]),
    gap('g-b2-se-4', "Che ___ (bello) albero! L'avete piantato voi?", [["bell'"]], 'wie quell\'albero'),
    ch('g-b2-se-5', '„Leonardo war ein bedeutender Mann.“', ['Leonardo era un uomo grande.', 'Leonardo era un grande uomo.', 'Leonardo era un uomo grosso.', 'Leonardo era un uomo alto.'], 1),
    ch('g-b2-se-6', "Ho visto quel film ___.", ['diverse volte', 'volte diverse', 'diverso volte', 'volte diverso'], 0, 'diverso vor dem Nomen = mehrere → „mehrmals“'),
    tr('g-b2-se-7', 'Ich habe ein teures Kleid gekauft.', ['Ho comprato un vestito caro', 'Mi sono comprata un vestito caro', 'Ho comprato un abito caro', 'Mi sono comprato un vestito caro', 'Ho comprato un vestito costoso', 'Ho comprato un abito costoso']),
  ],
};

export const cambio: GrammarTopic = {
  id: 'b2-verbi-cambiamento', level: 'B2', title: 'Verben der Veränderung: diventare, farsi, rendere, rimanere, trasformarsi',
  summary: 'Das deutsche „werden“ hat im Italienischen viele Entsprechungen – je nach Art der Veränderung und danach, wer sie auslöst.',
  related: ['b2-aggettivi-posizione'],
  sections: [
    {
      heading: 'Die Verben',
      body: "- **diventare + Adjektiv/Nomen**: das Allroundverb, mit *essere*: *È diventato rosso / famoso / medico.*\n- **farsi + Adjektiv**: allmählich, oft Tageszeit, Wetter, Lage: *Si fa tardi. · Si è fatto buio. · La situazione si fa seria.* Mit Beruf/Stand: *farsi prete* (Priester werden)\n- **rendere + Objekt + Adjektiv**: jemanden/etwas **zu etwas machen**: *La notizia mi ha reso felice.* (nicht: *diventare* – das hat kein Objekt)\n- **trasformarsi in / trasformare in + Nomen**: Umwandlung: *La città si è trasformata in un centro turistico.*\n- **rimanere / restare + Adjektiv**: Ergebnis eines Ereignisses (oft Verlust oder Überraschung): *È rimasto cieco / vedovo / senza lavoro / sorpreso.*\n- **ridursi a / ridursi male**: Verschlechterung: *Si è ridotto a chiedere soldi a tutti.*\n- **Eigene Verben:** *arrossire* (rot werden), *impallidire* (blass), *invecchiare* (alt), *ingrassare* (dick), *dimagrire* (dünn), *impazzire* (verrückt), *arrabbiarsi* (wütend), *ammalarsi* (krank), *guarire* (gesund)",
      examples: [
        { it: 'Quando ha sentito la notizia, è impallidito.', de: 'Als er die Nachricht hörte, wurde er blass.' },
        { it: 'Con gli anni è diventato più tranquillo.', de: 'Mit den Jahren ist er ruhiger geworden.' },
        { it: 'È rimasta senza parole.', de: 'Ihr fehlten die Worte.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-vc-1', "Quando l'ha vista, lui è ___ (diventare) molto nervoso.", [['diventato']]),
    gap('g-b2-vc-2', 'Dopo tanti anni di sacrifici, Giulia ___ ___ (diventare) avvocata.', [['è'], ['diventata']]),
    gap('g-b2-vc-3', 'Il paese si è ___ (trasformare) in una meta alla moda.', [['trasformato']]),
    gap('g-b2-vc-4', "Dopo l'incidente è ___ (rimanere, lui) senza lavoro.", [['rimasto']]),
    ch('g-b2-vc-5', '„Der Erfolg hat ihn arrogant gemacht.“', ["Il successo l'ha diventato arrogante.", "Il successo l'ha reso arrogante.", "Il successo l'ha rimasto arrogante.", "Il successo si è fatto arrogante."], 1, 'jemanden + Adjektiv + machen → rendere'),
    tr('g-b2-vc-6', 'Es wird spät.', ['Si fa tardi', 'Si sta facendo tardi']),
  ],
};
