import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const matices: GrammarTopic = {
  id: 'c1-congiuntivo-sfumature', level: 'C1', title: 'Congiuntivo vs. Indicativo: Nuancen',
  summary: 'Wo beide Modi möglich sind, ändert sich die Bedeutung: Relativsätze, il fatto che, Verben mit doppeltem Sinn, Fragen und Verneinung.',
  related: ['b1-indicativo-vs-congiuntivo', 'c1-concessive', 'b1-relativi'],
  sections: [
    {
      heading: 'Bedeutungsunterschiede',
      body: "- **Relativsatz:** bekannt → Ind. *Cerco il ragazzo che parla russo* · unbekannt/gewünscht → Cong. *Cerco qualcuno che parli russo.* Ebenso nach Superlativ: *È il libro più bello che abbia mai letto.*\n- **Verben mit doppelter Bedeutung:** *capire* (merken → Ind., Verständnis haben → Cong.): *Ho capito che sei stanco / Capisco che tu sia stanco.* · *ammettere* (zugeben → Ind., annehmen → Cong.): *Ammetto che hai ragione / Ammettiamo che tu abbia ragione.* · *dire* (mitteilen → Ind., auffordern → Cong. oder di + Infinitiv): *Dice che vieni / Dice che tu venga subito, Dice di venire.*\n- **che am Satzanfang**: immer Cong., weil bekannte Information bewertet wird: *Che tu non lo sappia mi sorprende.* Nach **il fatto che** sind beide Modi möglich, der Congiuntivo ist häufiger.\n- **Verneinung**: *Non dico che sia falso.* · *Non è che non voglia, è che non posso.* **Indirekte Fragen** (*Non so se …*) erlauben beide: *Non so se è / se sia vero* – der Congiuntivo betont die Ungewissheit und klingt gepflegter.\n- **Vielleicht:** *forse, probabilmente, magari* + Ind.: *Forse viene.* Aber **può darsi che** + Cong.: *Può darsi che venga.* Und **magari** + Cong. imperfetto = „wenn doch nur“: *Magari venisse!*",
      examples: [
        { it: "Non c'è nessuno che lo sappia.", de: 'Es gibt niemanden, der es weiß.' },
        { it: 'Voleva che lo chiamassi.', de: 'Er wollte, dass ich ihn anrufe.' },
        { it: 'Capisco che tu sia arrabbiato.', de: 'Ich verstehe, dass du verärgert bist.' },
      ],
    },
    {
      heading: '„Egal …“: qualunque, chiunque und feste Doppelungen',
      body: '**qualunque / qualsiasi, chiunque, (d)ovunque, comunque + Cong.** = „egal …“: *Qualunque cosa dicano, lo farò.* · *Chiunque sia, non aprire.* · *Dovunque tu vada, ti troverò.*\n\nDazu feste Wendungen mit verdoppeltem Congiuntivo: *Costi quel che costi.* · *Succeda quel che succeda.* · *Vada come vada.* · *Sia come sia.*',
    },
  ],
  exercises: [
    gap('g-c1-m-1', 'Cerchiamo un appartamento che ___ (avere) una terrazza, ma non ne troviamo.', [['abbia']]),
    gap('g-c1-m-2', 'Abitiamo in un appartamento che ___ (avere) una terrazza.', [['ha']]),
    gap('g-c1-m-3', 'Il medico voleva che io ___ (riposare) di più. (Aufforderung)', [['riposassi', 'mi riposassi']]),
    gap('g-c1-m-4', 'Che lui non ___ (rispondere) alle mail è preoccupante.', [['risponda', 'abbia risposto']]),
    gap('g-c1-m-5', '___ (succedere) quel che ___ (succedere), andremo avanti.', [['Succeda'], ['succeda']]),
    gap('g-c1-m-6', 'Forse ___ (venire, loro) domani.', [['vengono', 'verranno']]),
    ch('g-c1-m-7', '„Ich habe Verständnis dafür, dass du nicht kommen kannst.“', ['Ho capito che non puoi venire.', 'Capisco che tu non possa venire.', 'Capisco tu non possa venire.', 'Capivo che non potresti venire.'], 1),
    ch('g-c1-m-8', 'Welcher Satz drückt Zweifel aus?', ['Sono sicuro che ha ragione.', 'È evidente che ha ragione.', 'Non è detto che abbia ragione.', 'So che ha ragione.'], 2),
    tr('g-c1-m-9', 'Was auch immer sie sagen, ich gehe.', ['Qualunque cosa dicano, (io) vado', 'Qualsiasi cosa dicano, (io) vado', 'Qualunque cosa dicano, (io) ci vado', 'Qualsiasi cosa dicano, (io) ci vado', 'Qualunque cosa dicano, (io) me ne vado', 'Qualsiasi cosa dicano, (io) me ne vado', 'Dicano quel che dicano, (io) vado', 'Dicano quello che vogliono, (io) vado']),
  ],
};

export const concesivas: GrammarTopic = {
  id: 'c1-concessive', level: 'C1', title: 'Konzessivsätze',
  summary: 'benché, sebbene, nonostante, per quanto, anche se, pur + Gerundio – Moduswahl und Register.',
  related: ['b2-congiuntivo-subordinate', 'c1-congiuntivo-sfumature'],
  sections: [
    {
      heading: 'Moduswahl',
      body: "- **benché / sebbene / nonostante (che) / malgrado** + **immer Cong.**, auch bei Tatsachen: *Benché piova, esco.*\n- **anche se** + **Ind.** bei Tatsachen: *Anche se piove, esco* · + **Cong. imperfetto**: unwahrscheinlich (*Anche se piovesse, uscirei*) · + **Cong. trapassato**: irreal in der Vergangenheit (*Anche se avesse piovuto, sarei uscito*). Nie mit Congiuntivo presente!\n- **per quanto** + Cong.: *Per quanto ci provi, non ci riesce.* · **per quanto + Adj. + essere**: *Per quanto intelligente sia, non sa tutto.*\n- **pur + Gerundio** (gleiches Subjekt): *Pur essendo caro, l'ha comprato* · **nonostante / malgrado + Nomen**: *nonostante la pioggia*\n- **quand'anche + Cong.** (gehoben) = selbst wenn: *Quand'anche avesse ragione, non cambierebbe nulla.* · **ancorché, quantunque + Cong.** (sehr formell)\n- **se è vero che …, è altrettanto vero che …** (argumentierend, Ind.) = zwar …, aber\n- **e dire che / e pensare che** (gesprochen, Ind.) = dabei, und das, obwohl: *È stato bocciato, e dire che aveva studiato molto.*\n- **con tutto quello che + Ind.** (Vorwurf): *Con tutto quello che ho fatto per te, mi tratti così!*",
      examples: [
        { it: 'Per quanto ci provi, non ci riesce.', de: 'So sehr er es auch versucht, er schafft es nicht.' },
        { it: 'Sebbene il piano sia ambizioso, è realizzabile.', de: 'Zwar ist der Plan ehrgeizig, aber er ist umsetzbar.' },
        { it: 'Pur sapendo la verità, è rimasto zitto.', de: 'Obwohl er die Wahrheit kannte, schwieg er.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-co-1', 'Anche se ___ (essere, io) stanchissimo, ho finito il lavoro. (Tatsache)', [['ero']]),
    gap('g-c1-co-2', 'Anche se me lo ___ (chiedere) il re, non lo farei.', [['chiedesse']]),
    gap('g-c1-co-3', 'Per quanto difficile ___ (sembrare), non è impossibile.', [['sembri', 'possa sembrare']]),
    gap('g-c1-co-4', 'Per quanto ___ (correre, noi), non siamo arrivati in tempo.', [['corressimo', 'abbiamo corso', 'avessimo corso']]),
    gap('g-c1-co-5', "Non ha superato l'esame, e dire che ___ (studiare) tutta la notte.", [['aveva studiato', 'ha studiato']]),
    ch('g-c1-co-6', 'Welcher Konnektor gehört ins formelle Register?', ['e dire che', 'ancorché', 'con tutto quello che', 'anche se'], 1),
    ch('g-c1-co-7', "Anche se l'anno scorso ___ più soldi, non avrei comprato quella macchina.", ['avessi', 'avessi avuto', 'ho', 'avrei avuto'], 1),
    tr('g-c1-co-8', 'Auch wenn du es nicht glaubst, es ist wahr.', ['Anche se non ci credi, è vero', 'Anche se non lo credi, è vero', 'Anche se non ci credi, è la verità', 'Benché tu non ci creda, è vero', 'Sebbene tu non ci creda, è vero']),
  ],
};

export const perifC1: GrammarTopic = {
  id: 'c1-perifrasi-avanzate', level: 'C1', title: 'Fortgeschrittene Periphrasen & Aspekt',
  summary: 'Verbalperiphrasen für Beginn, Verlauf, Ergebnis und Notwendigkeit: scoppiare a, stare per, andare + Ger., andare + Part., finire per, dare per + Part. u. a.',
  related: ['b1-perifrasi', 'c1-gerundio-participio'],
  sections: [
    {
      heading: 'Infinitiv-Periphrasen',
      body: "- **mettersi a / scoppiare a** + Inf.: (plötzlicher) Beginn (*Si mise a correre. È scoppiata a piangere.*)\n- **stare per / essere sul punto di / essere in procinto di** + Inf.: kurz davor (*Il treno sta per partire.*)\n- **arrivare a** + Inf.: Höhepunkt, „sogar“ (*È arrivato a pensare che fosse colpa sua.*)\n- **finire per / finire con il** + Inf.: schließlich (*Ha finito per accettare.*)\n- **tornare a** + Inf.: wieder (*È tornato a fumare.*)\n- **essere da** + Inf.: noch zu tun (*La casa è ancora da pulire.*) · **avere da** + Inf.: etwas zu tun haben (*Ho da fare.*)\n- **avere un bel** + Inf.: vergeblich (*Hai un bel dire, nessuno ti ascolta.*)\n- **non fare (altro) che** + Inf.: ständig (*Non fa che lamentarsi.*)",
    },
    {
      heading: 'Gerundium- und Partizip-Periphrasen',
      body: "- **stare + Ger.**: gerade dabei (*Sto leggendo.*)\n- **andare + Ger.**: allmählich, immer mehr (*La situazione va migliorando.*)\n- **venire + Ger.**: Entwicklung bis zu einem Punkt, gehoben (*Si viene formando una nuova idea di città.*)\n- **andare + Part.** (angeglichen): Notwendigkeit im Passiv (*Questi moduli vanno compilati.*) – bei *perdere, distruggere, smarrire* dagegen Verlust (*I documenti andarono perduti.*)\n- **dare per + Part./Adj.**: als … betrachten (*Do per conclusa la riunione. Lo do per scontato.*)\n- **rimanere / restare + Part.**: Ergebnis (*È rimasto ferito.*)\n\n**Dauer bis jetzt** drückt Italienisch ohne Periphrase aus: *Aspettiamo da due ore* oder betonter *Sono due ore che aspettiamo.*",
      examples: [
        { it: 'Sono due ore che aspettiamo.', de: 'Wir warten schon seit zwei Stunden.' },
        { it: 'Metà degli esami è ancora da correggere.', de: 'Die Hälfte der Prüfungen muss noch korrigiert werden.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-pe-1', 'Sentendo la barzelletta, tutti ___ a ridere. (sofort und laut)', [['sono scoppiati', 'scoppiarono', 'si sono messi', 'si misero']]),
    gap('g-c1-pe-2', '___ (essere) sei mesi che studio per questo esame.', [['Sono']]),
    gap('g-c1-pe-3', 'Tutte queste domande vanno ___ (consegnare) entro venerdì.', [['consegnate']]),
    gap('g-c1-pe-4', 'Hai un ___ dire: tanto non ti ascolta nessuno.', [['bel']]),
    gap('g-c1-pe-5', "Alla fine ___ (finire, lui) per accettare l'offerta.", [['ha finito', 'finì']]),
    mt('g-c1-pe-6', 'Ordne zu.', [['plötzlicher Beginn', 'scoppiare a'], ['kurz davor', 'stare per'], ['allmähliche Entwicklung', 'andare + Ger.'], ['Notwendigkeit', 'andare + Part.']]),
    tr('g-c1-pe-7', 'Ich habe seit Wochen nicht geschlafen.', ['Sono settimane che non dormo', 'È da settimane che non dormo', 'Non dormo da settimane', 'Da settimane non dormo']),
  ],
};

export const nominal: GrammarTopic = {
  id: 'c1-nominalizzazione', level: 'C1', title: 'Nominalisierung & Informationsstruktur',
  summary: 'Verben und Sätze in Nomen verwandeln – typisch für Presse, Wissenschaft und Verwaltung. Dazu: Thema/Rhema und Satzstellung.',
  related: ['c1-registro-formale', 'b2-passivo'],
  sections: [
    {
      heading: 'Nominalisierung',
      body: "Häufige Suffixe: **-zione/-sione** (ridurre → riduzione, decidere → decisione), **-mento** (cambiare → cambiamento), **-tà** (libero → libertà), **-ezza** (bello → bellezza), **-ura** (aprire → apertura), **-aggio** (atterrare → atterraggio), **-enza/-anza** (preferire → preferenza), **Partizipformen** (salire → la salita, scendere → la discesa) und der **Infinitiv mit Artikel** (*il fumare*).\n\n*Il governo ha deciso di abbassare le tasse* → *La decisione del governo di abbassare le tasse …* → *La riduzione delle tasse decisa dal governo …*\n\nVorteil: dichter, unpersönlicher Stil. Gefahr: „Nominalstil“ wird schwerfällig – in Reden und E-Mails sparsam einsetzen.",
    },
    {
      heading: 'Informationsstruktur',
      body: "- Bekanntes (Thema) vorne, Neues (Rhema) hinten: *A Maria hanno regalato un libro* vs. *Il libro l'hanno regalato a Maria.*\n- **Vorangestelltes Objekt wird mit Pronomen wiederaufgenommen**: *Quel film l'ho già visto.*\n- **Subjekt nach dem Verb** bei neuen Informationen: *Ha chiamato tua sorella.* · *Sono arrivati gli ospiti.*",
      examples: [
        { it: "L'aumento dei prezzi preoccupa i consumatori.", de: 'Der Anstieg der Preise beunruhigt die Verbraucher.' },
        { it: 'La costruzione del ponte è durata sei anni.', de: 'Der Bau der Brücke dauerte sechs Jahre.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-no-1', 'crescere → la ___', [['crescita']]),
    gap('g-c1-no-2', 'ridurre → la ___', [['riduzione']]),
    gap('g-c1-no-3', "aprire (un negozio) → l'___", [['apertura']]),
    gap('g-c1-no-4', 'povero → la ___', [['povertà']]),
    gap('g-c1-no-5', 'Quei romanzi ___ ho già letti.', [['li']]),
    mt('g-c1-no-6', 'Verb → Nomen', [['atterrare', "l'atterraggio"], ['preferire', 'la preferenza'], ['arrestare', "l'arresto"], ['salire', 'la salita']]),
    ch('g-c1-no-7', 'Nominalisiere: „È stato vietato fumare nei bar.“', ['Il divieto di fumare nei bar', 'Il vietare di fumare nei bar', 'La vietata di fumare nei bar', 'Il vietamento di fumare'], 0),
    tr('g-c1-no-8', 'Die Einführung der neuen Regeln war umstritten.', ["L'introduzione delle nuove regole è stata controversa", "L'introduzione delle nuove norme è stata controversa", "L'introduzione delle nuove regole è stata contestata", "L'introduzione delle nuove norme è stata contestata", "L'introduzione delle nuove regole è stata molto discussa", "L'introduzione delle nuove regole fu controversa", "L'introduzione delle nuove norme fu controversa", "L'introduzione delle nuove regole era controversa", "L'introduzione delle nuove norme era controversa"]),
  ],
};

export const formal: GrammarTopic = {
  id: 'c1-registro-formale', level: 'C1', title: 'Formelles Register: Verwaltung, Wissenschaft, Recht',
  summary: 'Typische Strukturen und Formeln förmlicher Texte – und ihre alltagssprachlichen Entsprechungen.',
  related: ['c1-nominalizzazione', 'b2-connettivi', 'b2-passivo'],
  sections: [
    {
      heading: 'Merkmale',
      body: "- **Lei** (in Briefen groß: *La, Le, Suo*), an mehrere **voi** (sehr förmlich: *Loro*), Konditional und *vorrei* zur Abschwächung: *Le sarei grato se mi inviasse …*\n- **Passiv & si**: *Si prega di arrivare puntuali. È vietato … / È fatto divieto di …*\n- **Gehobene Verben statt Alltagsverben**: fare → *effettuare / realizzare* · dare → *conferire / concedere* · dire → *dichiarare / affermare / segnalare* · cominciare → *avviare* · finire → *concludere / ultimare* · mettere → *stabilire* · chiedere → *richiedere* · guardare → *esaminare* · avere → *disporre di*\n- **Feste Formeln**: *Con la presente …* · *In riferimento alla Sua lettera …* · *In attesa di un Suo cortese riscontro …* · *Distinti saluti / Cordiali saluti*\n- **Präpositionalgruppen**: *al fine di, ai sensi di, in virtù di, in conformità a, per quanto concerne*\n- **Wissenschaft**: *va osservato che, si osserva che, i risultati indicano, nel presente lavoro*",
      table: { head: ['Alltag', 'formell'], rows: [['Voglio chiedere una borsa di studio.', 'Con la presente intendo richiedere una borsa di studio.'], ['Vi mando il foglio.', 'Si trasmette in allegato il documento.'], ['Bisogna pagare prima del 5.', 'Il versamento dovrà essere effettuato entro il giorno 4.'], ['Non vale più.', 'Ha cessato di avere efficacia.']] },
    },
  ],
  exercises: [
    ch('g-c1-rf-1', 'Formell für „chiedere“ (z. B. un documento):', ['richiedere', 'implorare', 'beccare', 'mandare'], 0),
    ch('g-c1-rf-2', 'Formeller Briefschluss:', ['Ci vediamo!', 'Un bacione', 'In attesa di un Suo riscontro, porgo distinti saluti', 'A presto, ciao'], 2),
    gap('g-c1-rf-3', 'Le ___ (essere, io) grato se mi inviasse la documentazione. (Condizionale)', [['sarei']]),
    gap('g-c1-rf-4', 'La riunione si ___ (tenere / Presente) nella sala B.', [['tiene', 'terrà']]),
    mt('g-c1-rf-5', 'Alltag → formell', [['fare', 'effettuare'], ['cominciare', 'avviare'], ['dire', 'dichiarare'], ['avere', 'disporre di']]),
    tr('g-c1-rf-6', 'Im Anhang sende ich Ihnen meinen Lebenslauf.', ['In allegato Le invio il mio curriculum (vitae)', 'Le invio in allegato il mio curriculum (vitae)', 'Le allego il mio curriculum (vitae)', 'Allego il mio curriculum (vitae)', 'In allegato Vi invio il mio curriculum (vitae)', 'Vi invio in allegato il mio curriculum (vitae)', 'Vi allego il mio curriculum (vitae)', 'In allegato Le mando il mio curriculum (vitae)', 'Le mando in allegato il mio curriculum (vitae)', 'In allegato trova il mio curriculum (vitae)']),
  ],
};

export const loNeutro: GrammarTopic = {
  id: 'c1-frase-scissa', level: 'C1', title: 'Hervorhebung: Spaltsatz & Dislokation',
  summary: "Spaltsätze (È stata Anna a dirmelo), Links- und Rechtsversetzung (Il caffè lo prendo dopo) und c'è … che, um etwas zu betonen.",
  related: ['b1-relativi', 'c1-nominalizzazione'],
  sections: [
    {
      heading: 'Spaltsätze (frasi scisse)',
      body: "Ein Element wird mit **essere … che** hervorgehoben. Anders als im Deutschen steht immer **che**, auch bei Ort, Zeit und Art:\n\n- Subjekt → **a + Infinitiv** oder **che**: *È stata Anna a dirmelo / che me l'ha detto.*\n- Objekt → **che**: *È la pazienza che ti manca.*\n- mit Präposition → Präposition bleibt beim Element: *È con te che voglio parlare.*\n- Ort: *È a Siena che ci siamo conosciuti.* · Zeit: *È nel 2010 che si sono trasferiti.*\n- Art: *È così che si fa.*\n- Dauer: *È da due anni che lo aspetto.*\n\n*essere* richtet sich nach dem hervorgehobenen Subjekt: *Sono stati loro a chiamare.*\n\nVariante mit **quello che / ciò che** (das, was): *Quello che mi manca è il tempo.*",
    },
    {
      heading: "Dislokation und c'è … che",
      body: "- **Linksversetzung (dislocazione a sinistra)**: Das Bekannte kommt nach vorn und wird mit Pronomen wiederaufgenommen: *Il caffè **lo** prendo senza zucchero.* · *A Roma **ci** vado domani.* · *Di politica non **ne** parlo.* Das Partizip gleicht sich an lo/la/li/le an: *Quella canzone l'ho già sentita.*\n- **Rechtsversetzung (a destra)**: Das Pronomen kommt zuerst, das Nomen als Nachtrag: *Lo prendi, il caffè?* – typisch gesprochen.\n- **c'è … che (c'è presentativo)** führt etwas Neues ein: *C'è un signore che ti cerca.*",
      examples: [
        { it: 'Quello che mi dà fastidio è il rumore.', de: 'Was mich stört, ist der Lärm.' },
        { it: 'Le chiavi le ho lasciate in macchina.', de: 'Die Schlüssel habe ich im Auto gelassen.' },
        { it: 'È stata mia nonna a insegnarmi a cucinare.', de: 'Es war meine Großmutter, die mir das Kochen beibrachte.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-lo-1', 'È stata Anna ___ dirmelo.', [['a']]),
    gap('g-c1-lo-2', 'Il caffè ___ prendo sempre senza zucchero.', [['lo']]),
    gap('g-c1-lo-3', 'È a Siena ___ ho conosciuto il mio compagno.', [['che']]),
    gap('g-c1-lo-4', '___ ___ i miei fratelli a organizzare la festa di ieri. (essere, Passato prossimo)', [['Sono'], ['stati']]),
    gap('g-c1-lo-5', "___'è un signore ___ ti cerca. (etwas Neues einführen)", [['C'], ['che']]),
    ch('g-c1-lo-6', 'È la mancanza di tempo ___ mi preoccupa.', ['chi', 'che', 'dove', 'quando'], 1),
    tr('g-c1-lo-7', 'Es war Marco, der die Torte gemacht hat. (Spaltsatz)', ['È stato Marco a fare la torta', 'È stato Marco che ha fatto la torta', 'È stato Marco a preparare la torta', 'È stato Marco che ha preparato la torta', 'È Marco che ha fatto la torta']),
  ],
};

export const gerPart: GrammarTopic = {
  id: 'c1-gerundio-participio', level: 'C1', title: 'Gerundio, participio & absolute Konstruktionen',
  summary: 'Satzverkürzungen mit Gerundium und Partizip – und die typischen Fehler (falsches Subjekt, Gerundium als Attribut).',
  related: ['a2-gerundio', 'c1-perifrasi-avanzate', 'c2-stile-letterario'],
  sections: [
    {
      heading: 'Gerundio als Adverbial',
      body: "Das **Gerundio presente** ist gleichzeitig, das **Gerundio passato** (*avendo fatto, essendo arrivato*) vorzeitig. Es kann bedeuten:\n\n- Art: *È entrato correndo.* · Mittel: *Ho imparato studiando.* · Grund: *Essendo tardi, siamo andati via.* · Bedingung: *Partendo ora, arriviamo in tempo.* · Konzession: *Pur avendo soldi, vive modestamente.*\n- **Absolut** mit eigenem Subjekt (nachgestellt): *Stando così le cose, rinuncio.* · *tempo permettendo* (feste Wendung)\n\nPronomen werden angehängt: *pensandoci, vedendolo.*\n\n**Fehler:** Das Subjekt muss dasselbe sein wie im Hauptsatz: ✗ *Uscendo di casa, il telefono ha squillato* (besser: *Mentre uscivo …*). Und das Gerundium ist kein Attribut: ✗ *una scatola contenendo libri* (richtig: *che contiene* oder *contenente libri*).",
    },
    {
      heading: 'Participio assoluto',
      body: 'Partizip + Nomen (Angleichung!) = abgeschlossene Vorhandlung: *Finita la riunione, tutti se ne sono andati.* · *Una volta approvata la legge, …* · *Detto questo, …* · *Date le circostanze, …*\n\nBei Verben mit *essere* richtet sich das Partizip nach dem Subjekt: *Arrivati a casa, abbiamo cenato.* Auch: *appena + Partizip* (*Appena arrivata, ha telefonato*).',
      examples: [
        { it: 'Pensandoci bene, hai ragione.', de: 'Wenn ich es mir recht überlege, hast du recht.' },
        { it: 'Firmato il contratto, sono iniziati i lavori.', de: 'Nachdem der Vertrag unterschrieben war, begannen die Bauarbeiten.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-gp-1', '___ (finire) le lezioni, siamo partiti per le vacanze. (Participio)', [['Finite']]),
    gap('g-c1-gp-2', "___ (arrivare) tardi, ci siamo persi l'inizio. (Grund, Gerundio passato)", [['Essendo arrivati']]),
    gap('g-c1-gp-3', '___ (dire) questo, passiamo al punto successivo. (Participio)', [['Detto']]),
    gap('g-c1-gp-4', 'Una volta ___ (approvare) le modifiche, inizieranno i lavori.', [['approvate']]),
    ch('g-c1-gp-5', 'Welcher Satz ist normgerecht?', ['Ho ricevuto un pacco contenendo libri.', 'Uscendo di casa, il telefono ha squillato.', 'Pensandoci bene, preferisco restare.', 'È una ragazza parlando tre lingue.'], 2),
    tr('g-c1-gp-6', 'Nachdem das Problem gelöst war, gingen wir essen.', ['Risolto il problema, siamo andati a mangiare', 'Una volta risolto il problema, siamo andati a mangiare', 'Risolto il problema, siamo andate a mangiare', 'Una volta risolto il problema, siamo andate a mangiare', 'Risolto il problema, andammo a mangiare', 'Una volta risolto il problema, andammo a mangiare']),
  ],
};

export const leismo: GrammarTopic = {
  id: 'c1-pronomi-norma', level: 'C1', title: 'Pronomen zwischen Norm und Umgangssprache',
  summary: 'gli für le und loro, „a me mi“, lui/lei als Subjekt, che polivalente – was heute akzeptiert ist und was als Fehler gilt.',
  related: ['a2-pronomi-diretti-indiretti', 'b1-pronomi-combinati'],
  sections: [
    {
      heading: 'Norm und Gebrauch',
      body: "**Direkt:** lo, la, li, le · **indirekt:** gli (ihm), le (ihr), Le (Ihnen), loro/gli (ihnen).\n\n- **gli statt loro** (ihnen): *Ho visto i ragazzi e gli ho parlato.* Heute **Standard**, auch schriftlich; *ho parlato loro* klingt formell.\n- **gli statt le** (ihr): ✗ *Ho visto Anna e gli ho parlato* → *le ho parlato.* Gesprochen verbreitet, gilt aber in gepflegter Sprache als **Fehler**.\n- **lui, lei, loro als Subjekt**: völlig normal; *egli, ella, essi* sind auf sehr formelle und literarische Texte beschränkt.\n- **a me mi**: *A me mi piace* verdoppelt das Pronomen zur Betonung. In lockerer Rede laut Accademia della Crusca vertretbar, in formellen Texten zu vermeiden → *A me piace.*\n- **che polivalente**: *che* als Universal-Relativpronomen: ✗ *il ragazzo che gli ho prestato il libro* → *a cui ho prestato il libro.* Akzeptiert ist *che* bei Zeitangaben: *il giorno che ci siamo conosciuti* (neben *in cui*).\n- **te als Subjekt**: *Vieni anche te?* ist regional (v. a. Toskana und Norden) → Norm: *Vieni anche tu?*\n\nAchtung, Rektion anders als im Deutschen: *aiutare, ascoltare, ringraziare, seguire* sind direkt (*la aiuto*), *telefonare, chiedere* indirekt (*le telefono, le chiedo*).",
    },
  ],
  exercises: [
    gap('g-c1-le-1', 'Ho visto Maria e ___ ho regalato dei fiori. (indirekt, Norm)', [['le']]),
    gap('g-c1-le-2', 'Maria ha bisogno di aiuto: ___ aiuto io! (direkt)', [['la']]),
    gap('g-c1-le-3', 'Ho incontrato i vicini e ___ ho raccontato tutto. (heutiger Standard, ein Wort vor dem Verb)', [['gli']]),
    ch('g-c1-le-4', 'Welcher Satz ist normgerecht?', ['Ho visto Carla e gli ho detto di venire.', 'A me mi piace il gelato.', 'Ho visto Carla e le ho detto di venire.', 'La ragazza che ci ho parlato è Carla.'], 2),
    ch('g-c1-le-5', '„Ho visto i ragazzi e gli ho detto tutto.“ – „gli“ (= ihnen) ist …', ['heute allgemein akzeptiert', 'ein „che polivalente“', 'nur im Dialekt möglich', 'grammatisch unmöglich'], 0),
    ch('g-c1-le-6', 'Korrigiere: „È un amico che gli puoi chiedere tutto.“', ['È un amico chi puoi chiedere tutto.', 'È un amico a cui puoi chiedere tutto.', 'È un amico che puoi chiedere tutto.', 'È un amico di cui gli puoi chiedere tutto.'], 1),
    tr('g-c1-le-7', 'Ich habe ihr (der Direktorin) die Wahrheit gesagt.', ['Le ho detto la verità', 'Ho detto la verità alla direttrice', 'Alla direttrice ho detto la verità', 'Le dissi la verità']),
  ],
};
