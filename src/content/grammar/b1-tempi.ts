import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

const P = ['io', 'tu', 'lui/lei/Lei', 'noi', 'voi', 'loro'];

export const futuroSimple: GrammarTopic = {
  id: 'b1-futuro-semplice', level: 'B1', title: 'Futuro semplice: Vorhersagen und Vermutungen',
  summary: 'Bildung (Infinitivstamm + Endung), unregelmäßige Stämme und die drei Hauptfunktionen: Zukunft, Vermutung, Versprechen.',
  related: ['a2-futuro', 'b1-condizionale'],
  sections: [
    {
      heading: 'Bildung',
      body: "**Infinitiv ohne -e + ò, ai, à, emo, ete, anno.** Bei **-are** wird das a zu **e**: *parlare → parler-*. Unregelmäßige Stämme:\n- **ohne Vokal:** **avere → avr-**, **andare → andr-**, **dovere → dovr-**, **potere → potr-**, **sapere → sapr-**, **vedere → vedr-**, **vivere → vivr-**\n- **mit -rr-:** **venire → verr-**, **volere → vorr-**, **rimanere → rimarr-**, **tenere → terr-**, **bere → berr-**\n- **a bleibt:** **fare → far-**, **dare → dar-**, **stare → star-** · **essere → sar-**\n- **Schreibung:** *cercare → cercherò, pagare → pagherò, mangiare → mangerò, cominciare → comincerò*",
      table: { head: ['', 'parlare', 'avere', 'venire'], rows: P.map((p, i) => [p, ['parlerò', 'parlerai', 'parlerà', 'parleremo', 'parlerete', 'parleranno'][i], ['avrò', 'avrai', 'avrà', 'avremo', 'avrete', 'avranno'][i], ['verrò', 'verrai', 'verrà', 'verremo', 'verrete', 'verranno'][i]]) },
    },
    {
      heading: 'Funktionen',
      body: "1. **Vorhersage / Prognose:** *Nel 2050 le macchine saranno elettriche.* Zeitangaben: *fra vent'anni, in futuro, un giorno, l'anno prossimo.*\n2. **Vermutung über die Gegenwart:** *– Dov'è Pietro? – Sarà a casa.* (wird wohl) · *Avrà una quarantina d'anni.*\n3. **Versprechen, Entscheidung, Drohung:** *Ti chiamerò domani. · Lo farò, non ti preoccupare.*\n4. Nach **se** und **quando** (Zukunft): *Se pioverà, resteremo a casa. · Quando arriverò, ti scriverò.*\n\nIm Alltag ersetzt oft das **Presente** das Futuro (*Domani vado a Roma*); das Futuro klingt distanzierter oder drückt eine Vermutung aus.",
      examples: [
        { it: "Fra trent'anni vivremo con i robot.", de: 'In dreißig Jahren werden wir mit Robotern leben.' },
        { it: 'Non risponde; starà dormendo.', de: 'Er geht nicht ran; er schläft wohl.' },
        { it: "Se studierai, supererai l'esame.", de: 'Wenn du lernst, wirst du die Prüfung bestehen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-fs-1', 'In futuro la gente ___ (viaggiare) su Marte.', [['viaggerà']]),
    gap('g-b1-fs-2', 'Domani ___ (avere, io) più tempo.', [['avrò']]),
    gap('g-b1-fs-3', 'Noi ___ (fare) la cena stasera.', [['faremo']]),
    gap('g-b1-fs-4', 'Che ore sono? – ___ (essere) le dieci. (Vermutung)', [['Saranno']]),
    gap('g-b1-fs-5', "Se non studi, non ___ (superare, tu) l'esame.", [['supererai']]),
    gap('g-b1-fs-6', 'Voi ___ (potere) venire domenica, vero?', [['potrete']]),
    gap('g-b1-fs-7', 'Loro ___ (venire) con il prossimo treno.', [['verranno']]),
    ch('g-b1-fs-8', '„Er ist wohl krank.“ (Vermutung)', ['È malato.', 'Sarà malato.', 'È stato malato.', 'Era malato.'], 1),
    tr('g-b1-fs-9', 'In Zukunft werden wir weniger arbeiten.', ['In futuro lavoreremo (di) meno', 'Nel futuro lavoreremo (di) meno', 'Lavoreremo (di) meno in futuro']),
    mt('g-b1-fs-10', 'Ordne Infinitiv und Futurstamm zu.', [['tenere', 'terr-'], ['dovere', 'dovr-'], ['sapere', 'sapr-'], ['volere', 'vorr-'], ['essere', 'sar-']]),
  ],
};

export const condicional: GrammarTopic = {
  id: 'b1-condizionale', level: 'B1', title: 'Condizionale presente: Ratschläge, Höflichkeit, Hypothesen',
  summary: 'Futurstamm + -ei: höflich bitten, Rat geben (al posto tuo …), Wünsche äußern und unbestätigte Nachrichten wiedergeben.',
  related: ['b1-futuro-semplice', 'a2-cortesia-desideri', 'b2-periodo-ipotetico'],
  sections: [
    {
      heading: 'Bildung',
      body: 'Stamm wie im Futuro + **ei, esti, ebbe, emmo, este, ebbero**. Die **unregelmäßigen Stämme sind dieselben wie im Futuro**: avr-, andr-, dovr-, potr-, sapr-, vedr-, verr-, vorr-, rimarr-, far-, dar-, star-, sar-.\n\n**Achtung, ein m Unterschied:** *parleremo* (Futuro: wir werden sprechen) – *parleremmo* (Condizionale: wir würden sprechen).',
      table: { head: ['', 'parlare', 'potere', 'fare'], rows: P.map((p, i) => [p, ['parlerei', 'parleresti', 'parlerebbe', 'parleremmo', 'parlereste', 'parlerebbero'][i], ['potrei', 'potresti', 'potrebbe', 'potremmo', 'potreste', 'potrebbero'][i], ['farei', 'faresti', 'farebbe', 'faremmo', 'fareste', 'farebbero'][i]]) },
    },
    {
      heading: 'Verwendung',
      body: "- **Höflichkeit:** *Potrebbe aprire la finestra? · Vorrei un caffè. · Mi piacerebbe parlare con Lei.*\n- **Rat:** *Al posto tuo parlerei con lei. · Dovresti riposare. · Io non ci andrei.*\n- **Wunsch / Vorstellung:** *Mi piacerebbe vivere al mare.*\n- **Unbestätigte Nachricht** (angeblich, laut …): *Secondo i giornali, il ministro sarebbe malato.*\n- **Zukunft in der Vergangenheit** (indirekte Rede): dafür steht das **Condizionale passato**: *Ha detto che sarebbe venuto alle otto.* (Futuro → Condizionale passato)\n- Hypothese mit unwahrscheinlicher Bedingung kennst du ab B2 (*Se avessi soldi, viaggerei*).",
      examples: [
        { it: 'Al posto tuo accetterei il lavoro.', de: 'An deiner Stelle würde ich den Job annehmen.' },
        { it: 'Mi ha detto che avrebbe chiamato più tardi.', de: 'Er sagte mir, dass er später anrufen würde.' },
        { it: 'Potresti aiutarmi con questo?', de: 'Könntest du mir dabei helfen?' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-co-1', 'Al posto tuo ___ (parlare, io) con il capo.', [['parlerei']]),
    gap('g-b1-co-2', '___ (potere, Lei) ripetere la domanda?', [['Potrebbe']]),
    gap('g-b1-co-3', 'Mi ___ (piacere) viaggiare in Sardegna.', [['piacerebbe']]),
    gap('g-b1-co-4', 'Noi ___ (venire) volentieri, ma dobbiamo lavorare.', [['verremmo']], undefined, 'Condizionale mit -mm-: verremmo (Futuro: verremo).'),
    gap('g-b1-co-5', 'Tu ___ (dovere) riposare di più.', [['dovresti']]),
    gap('g-b1-co-6', "Secondo la stampa, l'attore ___ (avere) una nuova fidanzata. (unbestätigte Nachricht)", [['avrebbe']]),
    ch('g-b1-co-7', 'Wie sagt man „Er sagte, dass er kommen würde“ (indirekte Rede)?', ['Ha detto che viene.', 'Ha detto che verrà.', 'Ha detto che sarebbe venuto.', 'Ha detto che venga.'], 2, 'Zukunft in der Vergangenheit → Condizionale passato.'),
    tr('g-b1-co-8', 'An deiner Stelle würde ich nicht gehen.', ['Al posto tuo non (ci) andrei', 'Al tuo posto non (ci) andrei', 'Io al posto tuo non (ci) andrei', 'Io al tuo posto non (ci) andrei', 'Io non ci andrei al posto tuo', 'Fossi in te non (ci) andrei']),
  ],
};

export const pluscuamperfecto: GrammarTopic = {
  id: 'b1-trapassato-prossimo', level: 'B1', title: 'Trapassato prossimo: die Vorvergangenheit',
  summary: 'avevo / ero + Partizip: Eine Handlung, die vor einer anderen Handlung in der Vergangenheit schon abgeschlossen war.',
  related: ['a2-passato-vs-imperfetto', 'b1-passato-remoto', 'a1-passato-prossimo'],
  sections: [
    {
      heading: 'Bildung',
      body: "**Imperfetto von avere oder essere + Partizip**: *avevo, avevi, aveva, avevamo, avevate, avevano* bzw. *ero, eri, era, eravamo, eravate, erano* + -ato / -uto / -ito. Die Wahl des Hilfsverbs, die Angleichung und die unregelmäßigen Partizipien sind wie im Passato prossimo: *fatto, detto, visto, scritto, aperto, messo, rotto, morto, risolto, preso.* Mit **essere** richtet sich das Partizip nach dem Subjekt: *Lei era già uscita.* Pronomen stehen vor dem Hilfsverb: *Me lo aveva già detto.*",
      table: { head: ['', 'Beispiel'], rows: P.map((p, i) => [p, ['ero arrivato/-a', 'avevi mangiato', 'era uscito/-a', 'avevamo visto', 'avevate fatto', 'erano tornati/-e'][i]]) },
    },
    {
      heading: 'Verwendung',
      body: "Es zeigt, **was vorher schon passiert war**: *Quando sono arrivato alla stazione, il treno era già partito.* (erst Zug weg, dann ich da)\n- Signalwörter: **già, non ancora, mai, prima, fino ad allora, quando, appena**. *già, ancora, mai, appena* stehen meist zwischen Hilfsverb und Partizip.\n- Erzählstruktur: Passato prossimo / remoto (Ereignis), Imperfetto (Hintergrund), Trapassato prossimo (was davor geschah).\n- Im Deutschen sagt man oft einfach Perfekt oder Präteritum; im Italienischen macht das Trapassato das „bereits vorher“ deutlich.",
      examples: [
        { it: 'Non sono andato al cinema perché avevo già visto il film.', de: 'Ich ging nicht ins Kino, weil ich den Film schon gesehen hatte.' },
        { it: 'Non avevo mai mangiato la vera pizza prima di andare a Napoli.', de: 'Ich hatte nie echte Pizza gegessen, bevor ich nach Neapel fuhr.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-pl-1', 'Quando sono arrivato, loro ___ già ___ (uscire).', [['erano'], ['usciti', 'uscite']]),
    gap('g-b1-pl-2', 'Non ___ ancora ___ (cenare, noi) quando hai chiamato.', [['avevamo'], ['cenato']]),
    gap('g-b1-pl-3', 'Non ___ mai ___ (vedere, io) il mare prima di quel viaggio.', [['avevo'], ['visto', 'veduto']]),
    gap('g-b1-pl-4', 'Lei mi ha detto che ___ già ___ (fare) i compiti.', [['aveva'], ['fatto']]),
    gap('g-b1-pl-5', 'Quando ho aperto la porta, il gatto ___ già ___ (rompere) il vaso.', [['aveva'], ['rotto']]),
    ch('g-b1-pl-6', 'Welcher Satz drückt die Vorvergangenheit aus?', ['Quando sono arrivato, cenavano.', 'Quando sono arrivato, avevano già cenato.', 'Quando arrivo, cenano.', 'Quando arriverò, ceneranno.'], 1),
    tr('g-b1-pl-7', 'Ich hatte ihn vorher noch nie gesehen.', ["Non l'avevo mai visto prima", 'Non lo avevo mai visto prima', "Prima non l'avevo mai visto", 'Prima non lo avevo mai visto']),
    ord('g-b1-pl-8', 'Als er ankam, hatte der Film schon begonnen.', ['Quando', 'è', 'arrivato,', 'il', 'film', 'era', 'già', 'cominciato']),
  ],
};

export const acentuacion: GrammarTopic = {
  id: 'b1-accentazione', level: 'B1', title: 'Betonung, Akzente und Doppelkonsonanten',
  summary: 'Welche Silbe man betont, wann der Akzent geschrieben wird, é oder è, einsilbige Wortpaare – und warum nono nicht nonno ist.',
  related: ['a1-aussprache', 'b1-imperativo'],
  sections: [
    {
      heading: 'Betonungsklassen',
      body: "- **Parole tronche** (letzte Silbe betont): **immer mit Akzent geschrieben**: *città, caffè, perché, università, parlerò, così.*\n- **Parole piane** (vorletzte Silbe, die häufigste Klasse): **ohne** Akzent: *amico, parlare, finestra, ragazza.*\n- **Parole sdrucciole** (drittletzte Silbe): **ohne** Akzent: *tavolo, telefono, musica, macchina, facile.*\n- **Parole bisdrucciole** (viertletzte Silbe): vor allem Verben in der 3. Person Plural und Verben mit Pronomen, **ohne** Akzent: *telefonano, abitano, compramelo.*\n\nMerke: Geschrieben wird der Akzent im Italienischen nur am **Wortende**. Wo die Betonung sonst liegt, sagt dir die Schreibung nicht – lerne sie mit dem Wort. In Wörterbüchern und hier steht manchmal zur Hilfe ein Akzent im Wort (*tàvolo*); im Text schreibt man ihn nicht.",
    },
    {
      heading: 'è oder é?',
      body: "Auf a, i, o, u steht am Wortende **immer der Gravis** (à, ì, ò, ù): *città, lunedì, però, virtù*. Nur beim **e** gibt es zwei Zeichen, je nach Aussprache:\n- **è** (offenes e): *è, cioè, caffè, tè, ahimè*\n- **é** (geschlossenes e): *perché, poiché, benché, affinché, finché, né, sé, ventitré*, dazu die 3. Person im Passato remoto (*poté, credé*)\n\n**Faustregel:** alles auf **-ché** und **-tré** mit **é**, das Verb **è** und **caffè** mit **è**. Auch am Satzanfang mit Akzent: *È tardi* (nicht *E' tardi*).",
      table: { head: ['Wort', 'Klasse', 'Akzent geschrieben?'], rows: [['città', 'tronca', 'ja'], ['perché', 'tronca auf geschlossenes e', 'ja, é'], ['amico', 'piana', 'nein'], ['tavolo', 'sdrucciola', 'nein'], ['telefonano', 'bisdrucciola', 'nein'], ['ventitré', 'tronca', 'ja, é (aber: tre)']] },
    },
    {
      heading: 'Einsilbige Wörter und Wortpaare',
      body: "Einsilbige Wörter tragen normalerweise **keinen** Akzent: *qui, qua, so, sto, fa, va, do, su, no, tre, blu*. Ausnahmen:\n- mit zwei Vokalen: *più, può, già, giù, ciò* (aber *qui, qua*)\n- zur **Unterscheidung**: *è* (ist) / *e* (und) · *dà* (er gibt) / *da* (von) · *sì* (ja) / *si* (sich) · *sé* (sich, betont) / *se* (wenn) · *né* (weder/noch) / *ne* (davon) · *là* (dort) / *la* (die) · *lì* (dort) / *li* (sie) · *tè* (Tee) / *te* (dich) · *dì* (Tag) / *di* (von)",
      examples: [{ it: 'Marco mi dà un libro da leggere.', de: 'Marco gibt mir ein Buch zum Lesen. (dà = gibt, da = zu)' }, { it: 'Non so se è già qui.', de: 'Ich weiß nicht, ob er schon hier ist. (so, se, qui ohne Akzent)' }],
    },
    {
      heading: 'Akzent oder Apostroph?',
      body: "Der **Apostroph** zeigt, dass etwas **weggefallen** ist, der **Akzent** zeigt die Betonung:\n- *un po'* (von *poco*) – nicht *~~un pò~~*\n- Imperativ: *di', da', fa', sta', va'* – nicht *~~fà, stà, và~~*\n- *l'amica, un'amica* (feminin), aber *un amico* (maskulin, ohne Apostroph)\n- *qual è* (immer **ohne** Apostroph) · *c'è, dov'è, cos'è* (mit)",
    },
    {
      heading: 'Doppelkonsonanten',
      body: "Doppelkonsonanten spricht man **deutlich länger**, der Vokal davor ist **kurz**; vor einfachem Konsonanten ist der betonte Vokal lang. Der Unterschied ändert die Bedeutung: *nono* (neunter) / *nonno* (Großvater).\n- **Nie doppelt** sind das **z** in **-zione** (*stazione, lezione*), das **g** in **-gione** (*ragione*) und das **b** in **-bile** (*possibile*).\n- **Oft doppelt** nach Vorsilben: *a- → abbassare, arrivare · so- → sopportare · da + vero → davvero · sopra + tutto → soprattutto.*\n- Bei einsilbigen Imperativen verdoppelt das Pronomen: *di' + mi → dimmi, fa' + lo → fallo.*",
      table: { head: ['einfach', 'doppelt', 'Bedeutung'], rows: [['nono', 'nonno', 'neunter / Großvater'], ['pala', 'palla', 'Schaufel / Ball'], ['capello', 'cappello', 'Haar / Hut'], ['sete', 'sette', 'Durst / sieben'], ['pena', 'penna', 'Leid / Stift'], ['caro', 'carro', 'lieb, teuer / Karren']] },
    },
    {
      heading: 'Wenn sich das Wort verändert',
      body: "- **Plural:** Wörter mit Endakzent bleiben unverändert: *la città → le città, il caffè → i caffè, la virtù → le virtù.*\n- **Verben:** In der 3. Person Plural bleibt die Betonung auf derselben Silbe wie im Singular: *àbita → àbitano, telèfona → telèfonano.*\n- **Pronomen am Verb** ändern die Betonung nicht: *compra → compralo → compramelo.* Geschrieben wird kein Akzent.\n- **Adverbien auf -mente** sind immer auf *-men-* betont: *facile → facilmente, vero → veramente.*\n- **Gleich geschrieben, anders betont:** *àncora* (Anker) / *ancóra* (noch) · *prìncipi* (Prinzen) / *princìpi* (Prinzipien) · *sùbito* (sofort) / *subìto* (erlitten).\n- **perché** = warum **und** weil; **il perché** = der Grund: *Non capisco il perché.*",
    },
  ],
  exercises: [
    ch('g-b1-ac-1', 'Welches Wort braucht einen Akzent?', ['amico', 'citta', 'finestra', 'parlare'], 1, 'città – die letzte Silbe ist betont (tronca).'),
    ch('g-b1-ac-2', 'Welches Wort ist korrekt geschrieben?', ['perchè', 'perché', 'pérche', 'perche'], 1, 'Alles auf -ché mit é (geschlossenes e).'),
    ch('g-b1-ac-3', 'Welches Wort braucht keinen Akzent?', ['universita', 'lunedi', 'telefono', 'virtu'], 2, 'telefono ist sdrucciola; università, lunedì, virtù sind tronche.'),
    gap('g-b1-ac-4', 'Il vino ___ (ist) buono ___ (und) costa poco.', [['è'], ['e']], 'Akzent oder nicht?', 'è = ist, e = und.'),
    ch('g-b1-ac-5', '„Ich weiß es nicht.“', ['Non lo sò.', 'Non lo so.', "Non lo so'.", 'Non ló so.'], 1, 'so ist einsilbig → kein Akzent.'),
    ch('g-b1-ac-6', 'Wähle: Mio ___ ha ottant\'anni. (Großvater)', ['nono', 'nonno', 'nonnò', 'nnono'], 1, 'nonno = Großvater, nono = neunter.'),
    ch('g-b1-ac-7', 'Wähle: Vengo alla festa ___ vieni anche tu. (wenn)', ['sé', 'se', 'sè', "se'"], 1),
    mt('g-b1-ac-8', 'Ordne zu.', [['dà', 'er gibt'], ['da', 'von'], ['tè', 'Tee'], ['te', 'dich'], ['né', 'weder / noch']]),
    gap('g-b1-ac-9', 'Mit Akzent schreiben, wo nötig: la ___ (citta) · le ___ (citta)', [['città'], ['città']], 'Plural: unverändert', 'Wörter mit Endakzent ändern sich im Plural nicht.'),
    gap('g-b1-ac-10', 'Drei Zahlen: tre, tredici, ___ (23)', [['ventitré']], undefined, 'tre ist einsilbig (kein Akzent); in Zusammensetzungen betont man die letzte Silbe → -tré.'),
    gap('g-b1-ac-11', "Pronomen anhängen: (di' + mi) ___ · (fa' + lo) ___", [['dimmi'], ['fallo']], undefined, 'Einsilbige Imperative verdoppeln den Konsonanten des Pronomens.'),
    gap('g-b1-ac-12', '___ non vieni? – ___ sono stanco.', [['Perché'], ['Perché']], undefined, 'warum und weil: beides perché, mit é.'),
    ch('g-b1-ac-13', 'Welche Form ist korrekt?', ['Vorrei un pò di pane.', "Vorrei un po' di pane.", 'Vorrei un po di pane.', 'Vorrei un pó di pane.'], 1, "po' ist die Kurzform von poco → Apostroph, kein Akzent."),
    gap('g-b1-ac-14', "L'ha fatto ___ (facile + mente).", [['facilmente']], undefined, 'Das -e fällt nach l weg; betont ist -men-.'),
    ch('g-b1-ac-15', '„Welches ist dein Buch?“', ["Qual'è il tuo libro?", 'Qual è il tuo libro?', 'Qual e il tuo libro?', 'Quall è il tuo libro?'], 1, 'qual è schreibt man ohne Apostroph.'),
    gap('g-b1-ac-16', 'Mia nonna beve un ___ (te, Getränk) e non mangia ___ (piu) dolci.', [['tè'], ['più']], undefined, 'tè = Tee (te = dich); più immer mit Akzent.'),
    ch('g-b1-ac-17', 'Welches Wort ist sdrucciola (drittletzte Silbe betont)?', ['amico', 'tavolo', 'caffè', 'ragazza'], 1),
    gap('g-b1-ac-18', '„vor allem“, in einem Wort: Mi piace la frutta, ___ (sopra + tutto) le pesche.', [['soprattutto']], undefined, 'sopra + tutto → soprattutto: Das t wird verdoppelt.'),
  ],
};
