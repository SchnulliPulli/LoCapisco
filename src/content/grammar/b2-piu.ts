import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const seAccidental: GrammarTopic = {
  id: 'b2-verbi-pronominali', level: 'B2', title: 'Pronominalverben: farcela, andarsene, cavarsela …',
  summary: 'Verb + feste Pronomen (ce la, me ne, me la) = neue Bedeutung: ce la faccio, me ne vado, me la cavo. Dazu: mi si è rotto … – wenn einem etwas „passiert“.',
  related: ['b1-pronomi-combinati', 'b1-verbi-preposizione-ci-ne', 'a1-riflessivi'],
  sections: [
    {
      heading: 'Bauplan',
      body: "Die Pronomen gehören fest zum Verb und bilden eine neue Bedeutung. Man unterscheidet:\n- **-cela** (*ce la* bleibt in allen Personen gleich): *farcela* → *ce la faccio, ce la fai …*\n- **-sela** (*me la, te la, se la, ce la, ve la, se la*): *cavarsela* → *me la cavo*\n- **-sene** (*me ne, te ne, se ne, ce ne, ve ne, se ne*): *andarsene* → *me ne vado*\n\n**Passato prossimo:** *-cela* mit **avere**, *-sela* und *-sene* mit **essere**. Wegen *la* endet das Partizip auf **-a**: *ce l'ho fatt**a**, me la sono cavat**a**.* Bei *-sene* richtet es sich nach dem Subjekt: *Lucia se n'è andat**a**.*\n**Infinitiv und Imperativ:** Pronomen angehängt: *Non posso farcela. · Vattene! · Non prendertela!*",
      table: { head: ['', 'farcela', 'cavarsela', 'andarsene'], rows: [['io', 'ce la faccio', 'me la cavo', 'me ne vado'], ['tu', 'ce la fai', 'te la cavi', 'te ne vai'], ['lui/lei/Lei', 'ce la fa', 'se la cava', 'se ne va'], ['noi', 'ce la facciamo', 'ce la caviamo', 'ce ne andiamo'], ['voi', 'ce la fate', 've la cavate', 've ne andate'], ['loro', 'ce la fanno', 'se la cavano', 'se ne vanno']] },
    },
    {
      heading: 'Typische Verben',
      body: "- **farcela** (es schaffen) · **avercela con** (sauer sein auf) · **metterci / volerci** (brauchen, dauern): *Ci metto un'ora. · Ci vogliono due ore.*\n- **cavarsela** (zurechtkommen) · **prendersela** (sich ärgern, es übel nehmen) · **sentirsela di** (sich trauen, sich imstande fühlen) · **godersela** (es genießen)\n- **andarsene** (weggehen) · **fregarsene** (darauf pfeifen, ugs.) · **smetterla di** (aufhören mit): *Smettila!*\n- **Mir ist … passiert:** *mi si è rotto il telefono* (mir ist das Handy kaputtgegangen), *mi è caduto il bicchiere*, *mi è venuta in mente un'idea*, *mi è sfuggito il nome*. Das Verb richtet sich nach der Sache: *Mi **si sono rotti gli occhiali**.*",
      examples: [
        { it: "Ce l'abbiamo fatta!", de: 'Wir haben es geschafft!' },
        { it: "Te la sei presa per quello che ho detto?", de: 'Hast du mir übel genommen, was ich gesagt habe?' },
        { it: 'A mio fratello si è rotta la macchina.', de: 'Meinem Bruder ist das Auto kaputtgegangen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sa-1', "L'esame era difficile, ma alla fine ___ (farcela, io).", [["ce l'ho fatta"]], 'Passato prossimo: Partizip auf -a'),
    gap('g-b2-sa-2', 'Lucia era stanca e ___ (andarsene) prima della fine della festa.', [["se n'è andata", 'se ne è andata']], 'Passato prossimo mit essere'),
    gap('g-b2-sa-3', 'Scusa, ___ (rompersi, a me) la tua tazza preferita.', [['mi si è rotta']], 'la tazza → Partizip auf -a'),
    gap('g-b2-sa-4', 'Non parlo bene il francese, ma ___ (cavarsela, io).', [['me la cavo']], 'Presente'),
    ch('g-b2-sa-5', 'Quale frase significa «è successo a me, senza volerlo»?', ['Ho rotto la finestra apposta.', 'Mi si è rotto il telefono.', 'Ho fatto rompere il telefono.', 'Ce la faccio a romperlo.'], 1),
    ch('g-b2-sa-6', 'Ragazzi, perché ___ prendete con me?', ['ve la', 'ce la', 'vi la', 've ne'], 0, 'prendersela con qualcuno = seinen Ärger an jemandem auslassen'),
    ch('g-b2-sa-7', "Per arrivare in centro ___ venti minuti.", ['ci vuole', 'ci vogliono', 'ci mettono', 'se ne vanno'], 1, 'venti minuti ist das Subjekt → Plural'),
    tr('g-b2-sa-8', 'Mir ist eine gute Idee eingefallen.', ["Mi è venuta in mente una buona idea", "Mi è venuta una buona idea", "Mi è venuta in mente una bella idea", "Mi è venuta una bella idea"]),
    tr('g-b2-sa-9', 'Se la prende sempre per niente.', ['Er ärgert sich immer wegen nichts', 'Sie ärgert sich immer wegen nichts', 'Er regt sich immer wegen nichts auf', 'Sie regt sich immer wegen nichts auf', 'Er ist immer wegen nichts beleidigt', 'Sie ist immer wegen nichts beleidigt', 'Er ärgert sich immer über nichts', 'Sie ärgert sich immer über nichts', 'Er regt sich immer grundlos auf', 'Sie regt sich immer grundlos auf'], 'it-de'),
    ord('g-b2-sa-10', 'Uns ist das Auto kaputtgegangen.', ['Ci', 'si', 'è', 'rotta', 'la', 'macchina']),
    mt('g-b2-sa-11', 'Verbinde.', [['farcela', 'es schaffen'], ['cavarsela', 'zurechtkommen'], ['prendersela', 'sich ärgern, es übel nehmen'], ['andarsene', 'weggehen']]),
  ],
};

export const causales: GrammarTopic = {
  id: 'b2-causali-consecutive', level: 'B2', title: 'Grund und Folge: siccome, poiché, sicché, così … che',
  summary: 'Gründe (perché, siccome, dato che, visto che, poiché) und Folgen (quindi, perciò, sicché, così … che) – mit Position, Register und Modus.',
  related: ['b1-connettivi', 'b2-connettivi', 'b2-congiuntivo-subordinate'],
  sections: [
    {
      heading: 'Grund (causali)',
      body: "- **perché**: neutral, steht meist **nach** dem Hauptsatz: *Non sono venuto perché ero malato.*\n- **siccome**: steht **vor** dem Hauptsatz: *Siccome ero malato, non sono venuto.*\n- **dato che / visto che / poiché**: bekannter Grund; vorne oder hinten. *poiché* und *giacché* klingen gehoben.\n- **a causa di / per via di** + Nomen: *a causa della pioggia*.\n- **perché + Congiuntivo** = Zweck („damit“): *Parlo piano perché tu capisca.*\n- **non perché + Congiuntivo**: Grund wird verneint: *Lo faccio non perché mi piaccia, ma perché è necessario.*",
    },
    {
      heading: 'Folge (consecutive)',
      body: "- **quindi / perciò / per questo / pertanto / di conseguenza** + Indikativ: *Pioveva, quindi siamo rimasti a casa.*\n- **sicché / cosicché / tanto che** + Indikativ = Folge · **in modo che + Congiuntivo = Zweck**: *Parla piano, in modo che tutti capiscano.*\n- **così / tanto / talmente + Adj./Adv. + che** · **tanto/-a/-i/-e + Nomen + che** · **Verb + tanto / talmente che**: *Era così stanca che si è addormentata sul divano.*\n- **troppo … per** + Infinitiv: *È troppo tardi per uscire.*\n- Gleiches Subjekt: **così … da** + Infinitiv: *Era così stanca da non riuscire a parlare.*",
      examples: [
        { it: "Siccome non c'erano tavoli liberi, siamo andati in un altro locale.", de: 'Da keine Tische frei waren, gingen wir woanders hin.' },
        { it: 'Visto che sei qui, aiutami.', de: 'Wo du schon mal hier bist, hilf mir.' },
        { it: "C'era così tanta gente che non siamo riusciti a entrare.", de: 'Es waren so viele Leute da, dass wir nicht hineinkamen.' },
      ],
    },
  ],
  exercises: [
    ch('g-b2-cc-1', '___ non avevo soldi, non sono andato al concerto.', ['Quindi', 'Siccome', 'Sicché', 'Per questo'], 1, 'Grund vor dem Hauptsatz: siccome'),
    ch('g-b2-cc-2', 'Pioveva, ___ abbiamo preso un taxi.', ['perché', 'siccome', 'quindi', 'visto che'], 2),
    ch('g-b2-cc-3', 'Spiegalo bene, in modo che tutti lo ___.', ['capiscono', 'capiscano', 'capiranno', 'capivano'], 1, 'Zweck → Congiuntivo'),
    ch('g-b2-cc-4', "L'ha spiegato benissimo, tanto che tutti l'___.", ['hanno capito', 'avessero capito', 'abbiano capito', 'avere capito'], 0, 'Folge → Indikativ'),
    gap('g-b2-cc-5', 'Il film era ___ noioso ___ mi sono addormentato.', [['così', 'tanto', 'talmente'], ['che']]),
    gap('g-b2-cc-6', "C'era ___ (so viel) traffico che siamo arrivati in ritardo.", [['tanto', 'così tanto', 'talmente tanto']]),
    gap('g-b2-cc-7', "Studio l'italiano non perché ___ (essere) obbligatorio, ma perché lo adoro.", [['sia']], 'non perché + Cong.'),
    ch('g-b2-cc-8', 'Welche Verbindung ist am formellsten?', ['perché', 'siccome', 'poiché', 'così'], 2),
    tr('g-b2-cc-9', 'Da du schon mal hier bist, können wir anfangen.', ['Visto che sei qui, possiamo cominciare', 'Visto che sei qui, possiamo iniziare', 'Dato che sei qui, possiamo cominciare', 'Dato che sei qui, possiamo iniziare', 'Siccome sei qui, possiamo cominciare', 'Siccome sei qui, possiamo iniziare', 'Poiché sei qui, possiamo cominciare', 'Poiché sei qui, possiamo iniziare', 'Visto che ci sei, possiamo cominciare', 'Visto che ci sei, possiamo iniziare']),
    tr('g-b2-cc-10', 'Er hat so viel gearbeitet, dass er krank geworden ist.', ['Ha lavorato (così) tanto che si è ammalato', 'Ha lavorato talmente tanto che si è ammalato', 'Ha lavorato talmente che si è ammalato', 'Ha lavorato (così) tanto da ammalarsi', 'Ha lavorato talmente tanto da ammalarsi']),
    mt('g-b2-cc-11', 'Welche Bedeutung passt?', [['poiché', 'da, weil'], ['di conseguenza', 'folglich'], ['a causa di', 'wegen'], ['in modo che (+ Cong.)', 'damit']]),
  ],
};

export const estiloIndAv: GrammarTopic = {
  id: 'b2-discorso-indiretto-avanzato', level: 'B2', title: 'Indirekte Rede in der Vergangenheit: Zeitverschiebung',
  summary: 'Disse / Ha detto che …: Präsens wird Imperfetto, Passato prossimo wird Trapassato, Futur wird Condizionale passato, Imperativ wird di + Infinitiv – plus Orts- und Zeitangaben anpassen.',
  related: ['b1-discorso-indiretto', 'b2-congiuntivo-imperfetto', 'b1-trapassato-prossimo'],
  sections: [
    {
      heading: 'Zeitverschiebung',
      body: "Steht das Einleitungsverb in der Vergangenheit (*ha detto, disse, ha spiegato, mi ha chiesto*), rücken die Zeiten „eine Stufe zurück“. Ist die Aussage noch aktuell, darf man nach dem Passato prossimo auch die Originalzeit behalten: *Ha detto che **è** stanco* (er ist es immer noch). Imperfetto, Trapassato und Condizionale passato ändern sich nicht.",
      table: { head: ['Direkt', 'Indirekt (ha detto che …)'], rows: [['«Sono stanco.»', 'era stanco'], ['«Ho finito.»', 'aveva finito'], ['«Partii all\'alba.»', "era partito all'alba"], ['«Lo farò.»', "l'avrebbe fatto"], ['«Lo farei volentieri.»', "l'avrebbe fatto volentieri"], ['«Vieni!» (Imperativ)', 'di andare (mi ha detto di andare)'], ['«Voglio che tu venga.»', 'voleva che io andassi']] },
    },
    {
      heading: 'Ort, Zeit und Personen anpassen',
      body: "- **oggi → quel giorno · ieri → il giorno prima · domani → il giorno dopo / l'indomani**\n- **adesso → in quel momento / allora · qui → lì · questo → quello · fa → prima**\n- **venire → andare** (je nach Standort)\n- Fragen: *«Dove abiti?» → Mi ha chiesto **dove abitavo / abitassi**.* · Ja/Nein-Fragen mit **se**: *Mi ha chiesto **se** avevo / avessi tempo.* Der Congiuntivo klingt gehobener, beide Formen sind richtig.",
      examples: [
        { it: '«Domani verrò a trovarti.» → Mi ha detto che il giorno dopo sarebbe venuto a trovarmi.', de: 'Er sagte, er würde mich am nächsten Tag besuchen.' },
        { it: '«Chiudi la porta.» → Mi ha chiesto di chiudere la porta.', de: 'Sie bat mich, die Tür zu schließen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-ei-1', '«Ho fame.» → Disse che ___ fame.', [['aveva']]),
    gap('g-b2-ei-2', "«Lo farò domani.» → Disse che lo ___ il giorno dopo.", [['avrebbe fatto']]),
    gap('g-b2-ei-3', '«Ho perso il treno.» → Mi raccontò che ___ il treno.', [['aveva perso']]),
    gap('g-b2-ei-4', '«Chiamami.» → Mi ha chiesto di ___.', [['chiamarlo', 'chiamarla']], 'Imperativ → di + Infinitiv'),
    gap('g-b2-ei-5', '«Vieni alla festa?» → Mi ha chiesto ___ ___ alla festa.', [['se'], ['andavo', 'andassi', 'venivo', 'venissi', 'sarei andato', 'sarei andata']]),
    ch('g-b2-ei-6', '«Oggi sono qui.» → Disse che quel giorno ___ lì.', ['è', 'era', 'fosse', 'sarebbe'], 1),
    ch('g-b2-ei-7', '«Voglio che tu mi aiuti.» → Mi disse che voleva che io lo ___.', ['aiuto', 'aiuti', 'aiutassi', 'aiuterei'], 2),
    ch('g-b2-ei-8', '«Domani» wird in der indirekten Rede (Vergangenheit) zu …', ['ieri', 'il giorno dopo', 'il giorno prima', 'oggi'], 1),
    tr('g-b2-ei-9', 'Sie fragte mich, wo ich arbeitete.', ['Mi ha chiesto dove lavoravo', 'Mi ha chiesto dove lavorassi', 'Mi chiese dove lavoravo', 'Mi chiese dove lavorassi', 'Mi ha domandato dove lavoravo', 'Mi ha domandato dove lavorassi', 'Mi domandò dove lavoravo', 'Mi domandò dove lavorassi']),
    tr('g-b2-ei-10', 'Er sagte, er würde am nächsten Tag kommen.', ['Ha detto che sarebbe venuto il giorno dopo', 'Disse che sarebbe venuto il giorno dopo', 'Ha detto che sarebbe venuto il giorno seguente', 'Disse che sarebbe venuto il giorno seguente', "Ha detto che sarebbe venuto l'indomani", "Disse che sarebbe venuto l'indomani", 'Ha detto che il giorno dopo sarebbe venuto', 'Disse che il giorno dopo sarebbe venuto', 'Ha detto che sarebbe venuto il giorno successivo', 'Disse che sarebbe venuto il giorno successivo']),
  ],
};

export const futProb: GrammarTopic = {
  id: 'b2-futuro-condizionale-ipotesi', level: 'B2', title: 'Futur & Konditional: Vermutung und Hörensagen',
  summary: 'Saranno le dieci = es ist wohl zehn. Sarà uscito = er ist wohl gegangen. Il ministro si sarebbe dimesso = der Minister soll zurückgetreten sein.',
  related: ['b1-futuro-semplice', 'b1-condizionale', 'b2-futuro-anteriore'],
  sections: [
    {
      heading: 'Vermuten und weitergeben',
      body: 'Im Italienischen drückt man Vermutungen oft nur über die Verbform aus – ohne *forse* oder *probabilmente*. **Futur** = eigene Vermutung („wohl“). **Condizionale** = unbestätigte Information aus anderer Quelle („soll“, „angeblich“), typisch für die Presse.',
      table: { head: ['Gewissheit', 'Vermutung (Futur)', 'Hörensagen (Condizionale)'], rows: [['Marco è malato.', 'Marco sarà malato. (ist wohl krank)', 'Marco sarebbe malato. (soll krank sein)'], ['Marco è partito.', 'Marco sarà partito. (ist wohl abgereist)', 'Marco sarebbe partito. (soll abgereist sein)'], ['Era stanco.', 'Sarà stato stanco. (war wohl müde)', 'Sarebbe stato stanco. (soll müde gewesen sein)'], ['Ha vinto.', 'Avrà vinto. (hat wohl gewonnen)', 'Avrebbe vinto. (soll gewonnen haben)']] },
    },
    {
      heading: 'Gebrauch',
      body: "- **Gegenwart → Futuro semplice**, **Vergangenheit → Futuro anteriore**: *Avrà quarant'anni.* · *Avrà avuto quarant'anni.*\n- **Fragen ins Blaue**: *Dove sarà Anna?* (Wo mag Anna wohl sein?) · *Chi sarà stato?*\n- **Einräumen**: *Sarà anche intelligente, ma non sa ascoltare.* (Mag sein, dass er klug ist, aber …)\n- **Nachrichtensprache**: *Secondo la polizia, il ladro sarebbe fuggito in moto. · Le vittime sarebbero tre.*\n- Achtung: *Saranno le dieci* ist **keine** Zukunft – der Kontext entscheidet.",
      examples: [
        { it: 'Non risponde. Sarà in metropolitana.', de: 'Er geht nicht ran. Er ist wohl in der U-Bahn.' },
        { it: 'Ieri non è venuta. Avrà avuto molto lavoro.', de: 'Gestern kam sie nicht. Sie hatte wohl viel Arbeit.' },
        { it: "Secondo i giornali, l'attrice si sarebbe sposata in segreto.", de: 'Den Zeitungen zufolge soll die Schauspielerin heimlich geheiratet haben.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-pr-1', '—Che ore sono? —Non so, ___ (essere) le cinque.', [['saranno']], 'Vermutung'),
    gap('g-b2-pr-2', "Anna non è ancora arrivata. ___ (perdere, lei) l'autobus.", [['avrà perso']], 'Vermutung'),
    gap('g-b2-pr-3', 'Ieri Paolo non ha mangiato niente. ___ (essere) nervoso per l\'esame.', [['sarà stato']], 'Vermutung über die Vergangenheit'),
    gap('g-b2-pr-4', 'Secondo la stampa, il ministro ___ (dare) le dimissioni ieri sera. (soll … eingereicht haben)', [['avrebbe dato']], 'Hörensagen'),
    ch('g-b2-pr-5', 'Dove ___ le mie chiavi? (Vermutung, jetzt)', ['sono', 'saranno', 'sarebbero state', 'furono'], 1),
    ch('g-b2-pr-6', '„Der Sänger soll krank sein.“ (Pressemeldung)', ['Il cantante sarà malato.', 'Il cantante sarebbe malato.', 'Il cantante è malato.', 'Il cantante fosse malato.'], 1),
    ch('g-b2-pr-7', '„Sarà anche ricco, ma …“ bedeutet …', ['Er wird reich werden, aber …', 'Mag sein, dass er reich ist, aber …', 'Er war reich, aber …', 'Wäre er reich …'], 1),
    tr('g-b2-pr-8', 'Er ist wohl krank. (nur mit der Verbform)', ['Sarà malato', 'Starà male', 'Sarà ammalato']),
    tr('g-b2-pr-9', 'Chi sarà stato?', ['Wer ist das wohl gewesen?', 'Wer war das wohl?', 'Wer mag das gewesen sein?', 'Wer ist es wohl gewesen?', 'Wer war es wohl?', 'Wer wird das gewesen sein?'], 'it-de'),
    mt('g-b2-pr-10', 'Verbinde.', [["Ha trent'anni.", 'Er ist dreißig.'], ["Avrà trent'anni.", 'Er ist wohl dreißig.'], ['Avrebbe vinto alla lotteria.', 'Er soll im Lotto gewonnen haben.'], ['Avrà vinto alla lotteria.', 'Er hat wohl im Lotto gewonnen.']]),
  ],
};
