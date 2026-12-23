import type { Level } from '../types';

/** Rollenspiele mit der Lernpartnerin. q: 2 = passt perfekt, 1 = verständlich, aber mit Fehler/Stilproblem, 0 = passt nicht. */
export interface Reply { it: string; q: 0 | 1 | 2; why?: string }
export interface Turn { it: string; de: string; replies: Reply[] }
export interface Dialogue { id: string; level: Level; icon: string; title: string; scene: string; role: string; turns: Turn[]; end: { it: string; de: string } }

const r = (ita: string, q: 0 | 1 | 2, why?: string): Reply => ({ it: ita, q, why });

export const DIALOGUES: Dialogue[] = [
  {
    id: 'd-a1-cafe', level: 'A1', icon: '☕', title: "Al bar", role: 'Gina arbeitet in der Bar', scene: 'Du bestellst ein Frühstück und bezahlst.',
    turns: [
      { it: "Ciao! Buongiorno. Che cosa ti porto?", de: 'Hallo! Guten Morgen. Was darf es sein?', replies: [r("Un cappuccino, per favore.", 2), r("Io voglio un cappuccino.", 1, 'Verständlich, aber „voglio“ ohne „per favore“ klingt recht direkt. Höflich: „vorrei“.'), r("Sono un cappuccino.", 0, '„Sono“ heißt „ich bin“ – du bist kein Kaffee 😄 Richtig: „Un cappuccino, per favore.“')] },
      { it: "Altro? Abbiamo cornetti e tramezzini.", de: 'Noch etwas? Wir haben Hörnchen und Sandwiches.', replies: [r("Sì, un cornetto, per favore.", 2), r("Sì, una cornetto, per favore.", 1, '„Cornetto“ ist männlich: „un cornetto“.'), r("No, grazie, sto bene di salute.", 0, '„Sto bene di salute“ = gesundheitlich geht es mir gut. Einfach: „No, grazie, basta così.“')] },
      { it: "Lo mangi qui o lo porti via?", de: 'Isst du es hier oder nimmst du es mit?', replies: [r("Lo porto via, grazie.", 2), r("Qui vicino.", 1, '„Qui vicino“ = hier in der Nähe. Gemeint ist „lo mangio qui“.'), r("Sì.", 0, 'Das ist eine Entweder-oder-Frage – „sì“ passt nicht.')] },
      { it: "Benissimo. Sono tre euro e cinquanta.", de: 'Sehr gut. Das macht 3,50 €.', replies: [r("Ecco a te. Posso pagare con la carta?", 2), r("Quanto costa?", 1, 'Den Preis hat sie gerade genannt: 3,50 €.'), r("Grazie, ciao.", 0, 'Du musst noch bezahlen 😉')] },
    ],
    end: { it: "Grazie a te! Buona giornata!", de: 'Danke dir! Einen schönen Tag!' },
  },
  {
    id: 'd-a1-conocer', level: 'A1', icon: '👋', title: "Nuovi compagni di corso", role: 'Gina ist neu in deinem Kurs', scene: 'Ihr stellt euch einander vor.',
    turns: [
      { it: "Ciao! Sono Gina. E tu, come ti chiami?", de: 'Hallo! Ich bin Gina. Und wie heißt du?', replies: [r("Mi chiamo Alex. Piacere!", 2), r("Mio nome chiamo Alex.", 1, 'Gemischt: entweder „Mi chiamo Alex“ oder „Il mio nome è Alex“.'), r("Ho vent'anni.", 0, 'Sie fragt nach deinem Namen, nicht nach dem Alter.')] },
      { it: "Piacere mio! Di dove sei?", de: 'Freut mich auch! Woher kommst du?', replies: [r("Sono tedesco, di Amburgo.", 2), r("Sono da Amburgo.", 1, 'Herkunft → essere di: „Sono di Amburgo“. (Mit „da“: „Vengo da Amburgo“.)'), r("Abito al secondo piano.", 0, 'Das ist dein Stockwerk, nicht deine Herkunft.')] },
      { it: "Che bello! E che cosa fai nella vita?", de: 'Wie schön! Und was machst du beruflich?', replies: [r("Studio Economia all'università.", 2), r("Sono un studente.", 1, 'Vor s + Konsonant steht „uno“ – und bei Berufen meist gar kein Artikel: „Sono studente“.'), r("Faccio alle nove.", 0, 'Sie fragt nach dem Beruf, nicht nach der Uhrzeit.')] },
      { it: "E perché impari l'italiano?", de: 'Und warum lernst du Italienisch?', replies: [r("Perché voglio fare l'Erasmus a Bologna.", 2), r("Perché mi piaccio molto.", 1, '„Mi piaccio“ = ich gefalle mir. Gemeint ist „mi piace molto“.'), r("Sì, imparo l'italiano.", 0, 'Die Frage war „warum?“.')] },
    ],
    end: { it: "Che bello! Ti divertirai un sacco. A dopo!", de: 'Wie schön! Du wirst viel Spaß haben. Bis später!' },
  },
  {
    id: 'd-a2-finde', level: 'A2', icon: '🏖️', title: "Il fine settimana", role: 'Gina ist eine Freundin', scene: 'Ihr erzählt euch vom Wochenende.',
    turns: [
      { it: "Ciao! Com'è andato il fine settimana? Che cosa hai fatto?", de: 'Hallo! Wie war das Wochenende? Was hast du gemacht?', replies: [r("Sono andato al mare con degli amici e ci siamo divertiti un sacco.", 2), r("Ho andato al mare con degli amici.", 1, '„andare“ bildet das Passato prossimo mit essere: „sono andato/-a“.'), r("Andrò al mare.", 0, 'Das ist Zukunft – sie fragt nach dem vergangenen Wochenende.')] },
      { it: "Che invidia! E che tempo faceva?", de: 'Wie beneidenswert! Und wie war das Wetter?', replies: [r("C'era un sole stupendo, ma l'acqua era fredda.", 2), r("C'è stato il sole e l'acqua è stata fredda.", 1, 'Beschreibung (Wetter, Zustand) → Imperfetto: „c\'era il sole, l\'acqua era fredda“.'), r("Due giorni fa.", 0, 'Das beantwortet nicht die Frage nach dem Wetter.')] },
      { it: "E domenica? Hai riposato un po'?", de: 'Und am Sonntag? Hast du dich ein bisschen ausgeruht?', replies: [r("Sì, sono rimasto a casa e ho guardato una serie.", 2), r("Sì, sono rimasto a casa e guardavo una serie.", 1, 'Zwei abgeschlossene Handlungen → beide im Passato prossimo: „ho guardato“.'), r("Sì, riposo molto tutti i giorni.", 0, 'Präsens – sie fragt nach dem vergangenen Sonntag.')] },
      { it: "Io sono andata al cinema. Hai visto l'ultimo film di Sorrentino?", de: 'Ich war im Kino. Hast du den neuesten Film von Sorrentino gesehen?', replies: [r("Non ancora, ma mi piacerebbe vederlo.", 2), r("No, non ho ancora visto lo.", 1, 'Das Pronomen steht vor dem Hilfsverb: „non l\'ho ancora visto“.'), r("Sì, lo vedrò ieri.", 0, 'Futur und „ieri“ (gestern) passen nicht zusammen.')] },
    ],
    end: { it: "Allora devi vederlo! È bellissimo.", de: 'Dann musst du ihn sehen! Er ist super.' },
  },
  {
    id: 'd-a2-medico', level: 'A2', icon: '🩺', title: "Dal medico", role: 'Gina ist Ärztin', scene: 'Du beschreibst deine Beschwerden.',
    turns: [
      { it: "Buongiorno. Si accomodi, prego. Che disturbi ha?", de: 'Guten Tag. Nehmen Sie bitte Platz. Welche Beschwerden haben Sie?', replies: [r("Da ieri mi fa molto male la gola.", 2), r("Mi fanno male la gola.", 1, '„La gola“ ist Singular → „mi fa male“.'), r("Sto benissimo, grazie.", 0, 'Beim Arztbesuch passt das nicht 😄')] },
      { it: "Ha la febbre?", de: 'Haben Sie Fieber?', replies: [r("Sì, ieri sera avevo trentotto.", 2), r("Sì, ho un po' febbre.", 1, 'Mit Nomen: „un po\' di febbre“.'), r("Sì, sono febbre.", 0, 'Fieber haben = „avere la febbre“.')] },
      { it: "Vediamo, apra la bocca… Ha un'infezione. Le prescrivo un antibiotico.", de: 'Mal sehen, öffnen Sie den Mund … Sie haben eine Infektion. Ich verschreibe Ihnen ein Antibiotikum.', replies: [r("Quante volte al giorno devo prenderlo?", 2), r("Quante volte al giorno devo prenderla?", 1, '„L\'antibiotico“ ist männlich → „prenderlo“.'), r("Posso prenderlo con la birra?", 0, 'Lieber nicht 😉')] },
      { it: "Tre volte al giorno, dopo i pasti. E beva molta acqua.", de: 'Dreimal täglich nach dem Essen. Und trinken Sie viel Wasser.', replies: [r("Grazie mille, dottoressa. Arrivederci.", 2), r("Grazie, ciao!", 1, 'Beim Siezen (Lei) verabschiedet man sich mit „arrivederci“, nicht mit „ciao“.'), r("Bevo l'acqua ogni anno.", 0, '„Jedes Jahr“ – das passt nicht.')] },
    ],
    end: { it: "Prego. Buona guarigione!", de: 'Gern geschehen. Gute Besserung!' },
  },
  {
    id: 'd-b1-estres', level: 'B1', icon: '😵', title: "Un'amica stressata", role: 'Gina hat Prüfungsstress', scene: 'Du zeigst Verständnis und gibst Ratschläge.',
    turns: [
      { it: "Uffa, sto malissimo. La settimana prossima ho tre esami e non dormo per niente.", de: 'Uff, mir geht es furchtbar. Ich habe nächste Woche drei Prüfungen und schlafe gar nicht.', replies: [r("Mi dispiace. Al posto tuo farei un piano di studio.", 2), r("Al posto tuo faccio un piano di studio.", 1, '„Al posto tuo“ + Condizionale: „farei“.'), r("Sono molto contento per te!", 0, 'Unpassend – sie ist gestresst.')] },
      { it: "Credi che serva a qualcosa? Non ho tempo per niente.", de: 'Glaubst du, das bringt was? Ich habe für nichts Zeit.', replies: [r("Ti consiglio di fare una piccola pausa ogni ora.", 2), r("Ti consiglio che fai una piccola pausa.", 1, '„consigliare a qualcuno di“ + Infinitiv: „ti consiglio di fare“.'), r("Ti consiglio di dormire di meno.", 0, 'Weniger Schlaf ist kein guter Rat 😅')] },
      { it: "E che cosa faccio se mi agito durante l'esame?", de: 'Und was mache ich, wenn ich in der Prüfung nervös werde?', replies: [r("Se ti agiti, respira a fondo e comincia dalla domanda più facile.", 2), r("Se ti agiteresti, respira a fondo.", 1, 'Nach „se“ (Bedingung) nie Konditional: „se ti agiti“.'), r("Agitati, è la cosa migliore.", 0, 'Das ist das Gegenteil eines guten Rats.')] },
      { it: "Hai ragione. Speriamo che vada tutto bene.", de: 'Du hast recht. Hoffentlich geht alles gut.', replies: [r("Vedrai che andrà benissimo! Quando avrai finito, ti offro un caffè.", 2), r("Penso che va tutto bene. Dopo ti offro un caffè.", 1, 'Nach „penso che“ → Congiuntivo: „penso che vada“ (oder Futur: „andrà“).'), r("Spero che ti boccino.", 0, 'Das wünscht man niemandem! 😱')] },
    ],
    end: { it: "Affare fatto! Grazie per avermi ascoltata.", de: 'Abgemacht! Danke fürs Zuhören.' },
  },
  {
    id: 'd-b1-piso', level: 'B1', icon: '🏠', title: "Cercasi coinquilino", role: 'Gina zeigt dir ein WG-Zimmer', scene: 'Du besichtigst ein Zimmer und stellst dich vor.',
    turns: [
      { it: "Ciao, sei qui per la stanza? Entra, entra.", de: 'Hallo, kommst du wegen des Zimmers? Komm rein.', replies: [r("Sì, ciao. Ho visto l'annuncio su internet e mi interessa molto.", 2), r("Sì, ciao. Vedevo l'annuncio su internet.", 1, 'Einmaliges Ereignis → Passato prossimo: „ho visto“.'), r("No, sono qui per la pizza.", 0, 'Falsches Gespräch 😄')] },
      { it: "Allora, questa è la stanza. Dà sulla strada ed è molto luminosa. Come ti sembra?", de: 'Also, das ist das Zimmer. Es geht zur Straße und ist sehr hell. Wie findest du es?', replies: [r("La trovo molto bella. Le spese sono comprese?", 2), r("Lo trovo molto bello.", 1, 'Bezug auf „la stanza“ → „la trovo molto bella“.'), r("Mi sembra una stanza.", 0, 'Stimmt – sagt aber nichts aus 😉')] },
      { it: "Sono 450 euro al mese, spese comprese. Cerchiamo qualcuno che sia ordinato e tranquillo.", de: '450 Euro im Monat inklusive Nebenkosten. Wir suchen jemanden, der ordentlich und ruhig ist.', replies: [r("Sono abbastanza ordinato e non faccio quasi mai feste in casa.", 2), r("Sto molto ordinato.", 1, 'Charaktereigenschaft → essere: „sono ordinato“.'), r("Adoro fare festa tutte le sere.", 0, 'Ehrlich – aber genau das Gegenteil von dem, was sie suchen 😄')] },
      { it: "Perfetto. Quando potresti trasferirti?", de: 'Perfekt. Wann könntest du einziehen?', replies: [r("Potrei trasferirmi all'inizio del mese prossimo.", 2), r("Potrei mi trasferire all'inizio del mese prossimo.", 1, 'Das Pronomen hängt am Infinitiv oder steht vor dem Modalverb: „potrei trasferirmi“ / „mi potrei trasferire“.'), r("Mi sono trasferito l'anno scorso.", 0, 'Sie fragt nach der Zukunft.')] },
    ],
    end: { it: "Ottimo! Ne parlo con i miei coinquilini e ti faccio sapere domani.", de: 'Super! Ich spreche mit meinen Mitbewohnern und sage dir morgen Bescheid.' },
  },
  {
    id: 'd-b2-tutoria', level: 'B2', icon: '🎓', title: "A ricevimento dalla professoressa", role: 'Gina ist deine Dozentin', scene: 'Sprechstunde an der Uni: Du besprichst deine Hausarbeit.',
    turns: [
      { it: "Buongiorno. Prego, si accomodi. Come posso aiutarla?", de: 'Guten Tag. Bitte, nehmen Sie Platz. Wie kann ich Ihnen helfen?', replies: [r("Buongiorno, professoressa. Volevo chiederle un chiarimento sulla tesina.", 2, 'Höflich: Imperfetto di cortesia („volevo“) und „Lei“.'), r("Ciao, come va? Ti voglio chiedere una cosa sulla tesina.", 1, 'Gegenüber einer Dozentin „Lei“ und höflicher: „Volevo chiederle…“.'), r("Niente, passavo di qui.", 0, 'In der Sprechstunde solltest du ein Anliegen haben.')] },
      { it: "Certo. Ha già scelto l'argomento?", de: 'Klar. Haben Sie schon ein Thema gewählt?', replies: [r("Sì, mi piacerebbe analizzare l'uso del congiuntivo nella stampa online.", 2), r("Sì, mi piacesse analizzare il congiuntivo.", 1, 'Höflicher Wunsch → Condizionale: „mi piacerebbe“.'), r("No, scelga Lei.", 0, 'Die Themenwahl ist deine Aufgabe.')] },
      { it: "È un tema interessante, anche se molto ampio. Le suggerisco di restringerlo un po'.", de: 'Ein interessantes Thema, aber sehr breit. Ich schlage vor, dass Sie es etwas eingrenzen.', replies: [r("Capisco. Le andrebbe bene se mi concentrassi sui titoli dei giornali?", 2), r("Capisco. Le andrebbe bene se mi concentrerei sui titoli?", 1, 'Nach „se“ kein Konditional, sondern Congiuntivo imperfetto: „se mi concentrassi“.'), r("No, preferisco che sia molto ampio.", 0, 'Grammatisch richtig – aber den Rat der Betreuerin einfach abzulehnen, ist ungeschickt.')] },
      { it: "Mi sembra una buona idea. Per il prossimo ricevimento mi prepari un indice provvisorio.", de: 'Gute Idee. Bereiten Sie mir zur nächsten Sprechstunde eine vorläufige Gliederung vor.', replies: [r("D'accordo. Glielo manderò per e-mail entro giovedì.", 2), r("D'accordo. Le lo manderò per e-mail.", 1, '„le + lo“ wird zu „glielo“.'), r("Va be', poi vediamo.", 0, 'Klingt unverbindlich – besser eine klare Zusage.')] },
    ],
    end: { it: "Perfetto. Buon lavoro con la tesina!", de: 'Perfekt. Viel Erfolg mit der Hausarbeit!' },
  },
  {
    id: 'd-b2-debate', level: 'B2', icon: '⚖️', title: "Dibattito: lavoro da remoto, sì o no?", role: 'Gina vertritt die Gegenposition', scene: 'Ihr diskutiert – du argumentierst differenziert.',
    turns: [
      { it: "Secondo me il lavoro da remoto dovrebbe essere obbligatorio in tutte le aziende. Tu che ne pensi?", de: 'Ich finde, Homeoffice sollte in allen Firmen Pflicht sein. Was meinst du?', replies: [r("Capisco la tua posizione, ma non credo che sia la soluzione migliore per tutti.", 2), r("Capisco, ma non credo che è la soluzione migliore.", 1, 'Nach „non credo che“ → Congiuntivo: „non credo che sia“.'), r("Sì.", 0, 'Zu knapp für eine Debatte – begründe deine Meinung.')] },
      { it: "Perché no? Si risparmiano tempo e soldi e si inquina di meno.", de: 'Warum nicht? Man spart Zeit und Geld und verschmutzt weniger.', replies: [r("È vero; tuttavia, molti lavoratori si sentono isolati a casa.", 2), r("È vero; di conseguenza, molti lavoratori si sentono isolati.", 1, '„Di conseguenza“ = folglich. Gemeint ist ein Gegensatz: „tuttavia“.'), r("Perché non mi piace e basta.", 0, 'Kein Argument.')] },
      { it: "Sì, ma se le aziende organizzassero ogni tanto delle riunioni in presenza, il problema non esisterebbe.", de: 'Ja, aber wenn Firmen ab und zu Präsenztreffen organisierten, gäbe es das Problem nicht.', replies: [r("Può darsi. Se ci fosse un modello misto, ci guadagneremmo tutti.", 2), r("Può darsi. Se ci sarebbe un modello misto, ci guadagneremmo tutti.", 1, 'Nach „se“ nie Konditional: „se ci fosse“.'), r("Le riunioni sono noiose.", 0, 'Weicht vom Argument ab.')] },
      { it: "Va bene, su questo siamo d'accordo. Come riassumeresti?", de: 'Okay, da sind wir uns einig. Wie würdest du es zusammenfassen?', replies: [r("In definitiva, l'ideale sarebbe combinare le due modalità a seconda del lavoro.", 2), r("In definitiva, sarebbe meglio che combiniamo le due modalità.", 1, '„Sarebbe meglio che“ + Congiuntivo imperfetto: „combinassimo“.'), r("All'inizio, il lavoro da remoto.", 0, 'Das ist keine Zusammenfassung.')] },
    ],
    end: { it: "Bel dibattito! Hai argomentato molto bene.", de: 'Gute Debatte! Du hast sehr gut argumentiert.' },
  },
  {
    id: 'd-c1-entrevista', level: 'C1', icon: '💼', title: "Colloquio di lavoro", role: 'Gina leitet das Vorstellungsgespräch', scene: 'Du überzeugst in einem formellen Gespräch.',
    turns: [
      { it: "Buongiorno. Ci dica, perché le interessa questa posizione?", de: 'Guten Tag. Erzählen Sie uns, warum Sie diese Stelle interessiert.', replies: [r("Mi interessa perché unisce la mia formazione economica alla mia esperienza internazionale.", 2), r("Sono interessato per questa posizione perché unisce la mia formazione alla mia esperienza.", 1, 'Feste Präposition: „essere interessato/-a a“ → „a questa posizione“.'), r("Perché ho bisogno di soldi, in sostanza.", 0, 'Ehrlich, aber im Vorstellungsgespräch ungeschickt.')] },
      { it: "Quale ritiene che sia il suo punto debole?", de: 'Was ist Ihrer Meinung nach Ihre Schwäche?', replies: [r("A volte faccio fatica a delegare, anche se sto imparando a fidarmi di più del team.", 2), r("A volte faccio fatica a delegare, anche se sto imparato a fidarmi di più.", 1, 'Verlaufsform: stare + Gerundio → „sto imparando“.'), r("Non ne ho.", 0, 'Wirkt überheblich – nenne eine echte Schwäche mit Lösungsansatz.')] },
      { it: "Immagini che un cliente importante sia molto scontento. Lei che cosa farebbe?", de: 'Stellen Sie sich vor, ein wichtiger Kunde ist sehr unzufrieden. Was würden Sie tun?', replies: [r("Per prima cosa lo ascolterei con attenzione e, una volta analizzato il problema, proporrei una soluzione concreta.", 2), r("Lo ascolterò e proporrò una soluzione.", 1, 'Hypothetische Situation („immagini“) → Condizionale: „lo ascolterei, proporrei“.'), r("Gli direi che non è un problema mio.", 0, 'Damit bekommst du die Stelle sicher nicht 😉')] },
      { it: "Molto bene. Ha qualche domanda per noi?", de: 'Sehr gut. Haben Sie Fragen an uns?', replies: [r("Sì, mi piacerebbe sapere come sarebbe strutturata la formazione iniziale e quali possibilità di crescita offre l'azienda.", 2), r("Quante ferie ho?", 1, 'Legitime Frage – aber als einzige Frage wirkt sie zu direkt.'), r("No, niente.", 0, 'Gar keine Frage wirkt desinteressiert.')] },
    ],
    end: { it: "La ringrazio. La contatteremo la settimana prossima.", de: 'Vielen Dank. Wir melden uns nächste Woche bei Ihnen.' },
  },
  {
    id: 'd-c1-seminario', level: 'C1', icon: '🎤', title: "Relazione al seminario", role: 'Gina moderiert das Seminar', scene: 'Du hältst ein Referat und beantwortest Rückfragen.',
    turns: [
      { it: "Bene, a te la parola. Come hai strutturato la tua relazione?", de: 'Gut, du hast das Wort. Wie hast du dein Referat gegliedert?', replies: [r("In primo luogo presenterò il quadro teorico; in seguito esporrò i risultati e, infine, trarrò alcune conclusioni.", 2), r("In primo luogo presenterei il quadro teorico, poi i risultati.", 1, 'Für einen festen Plan nimmt man das Futur („presenterò“), nicht den Konditional.'), r("Prima parlo un po' e poi si vedrà.", 0, 'Zu unstrukturiert für ein Seminar.')] },
      { it: "Una collega chiede: «Non pensi che il campione sia troppo piccolo?»", de: 'Eine Kommilitonin fragt: „Ist die Stichprobe nicht zu klein?“', replies: [r("È un'osservazione pertinente. Sebbene il campione sia limitato, i risultati coincidono con quelli di studi precedenti.", 2), r("Per quanto il campione è piccolo, i risultati sono validi.", 1, 'Konzessives „per quanto“ + Congiuntivo: „per quanto il campione sia piccolo“.'), r("No, il campione va bene. Prossima domanda.", 0, 'Kritik einfach abzublocken, wirkt unprofessionell.')] },
      { it: "Un altro collega: «Quali implicazioni pratiche ha il tuo studio?»", de: 'Ein Kommilitone: „Welche praktischen Folgen hat deine Studie?“', replies: [r("Verrebbe da pensare che questi dati possano essere utili per progettare materiali didattici.", 2), r("È chiaro che cambierà completamente l'insegnamento dell'italiano.", 1, 'Zu absolut – in der Wissenschaft schwächt man ab (Hedging): „verrebbe da pensare…“.'), r("Boh, non ne ho idea.", 0, 'Unpassend im Seminar.')] },
      { it: "Il tempo sta per finire. Vuoi aggiungere qualcosa per concludere?", de: 'Die Zeit ist gleich um. Möchtest du zum Schluss noch etwas sagen?', replies: [r("Vorrei solo ringraziarvi per le domande; in definitiva, resta ancora molto da indagare in questo campo.", 2), r("Nient'altro. Arrivederci.", 1, 'Etwas abrupt – ein kurzer Dank und Ausblick wirkt besser.'), r("Quello che volevo dire è quello che ho detto.", 0, 'Inhaltsleer.')] },
    ],
    end: { it: "Grazie mille! È stata una relazione molto chiara.", de: 'Vielen Dank! Das war ein sehr klares Referat.' },
  },
  {
    id: 'd-c2-ironia', level: 'C2', icon: '😏', title: "Una giornata da incorniciare", role: 'Gina ist ironisch gelaunt', scene: 'Erkenne Ironie und spiel mit Redewendungen.',
    turns: [
      { it: "Che giornata! Ho perso il treno, mi sono beccata la pioggia e per giunta il bar era chiuso. Una meraviglia!", de: 'Was für ein Tag! Zug verpasst, in den Regen gekommen und obendrein war das Café zu. Wunderbar!', replies: [r("Proprio una giornata da incorniciare! Dai, non ti puoi lamentare… 😉", 2, 'Du hast die Ironie erkannt und spielst mit.'), r("Che giornata! Mi dispiace molto per tu.", 1, 'Nach Präposition: „per te“.'), r("Che bello! Sono contento che tu abbia avuto una giornata meravigliosa.", 0, '„Una meraviglia!“ war ironisch gemeint.')] },
      { it: "E come se non bastasse, il mio capo mi ha detto: «Vediamo se domani arrivi prima».", de: 'Und zu allem Überfluss meinte mein Chef: „Mal sehen, ob du morgen früher kommst.“', replies: [r("Eh già, come se il treno dipendesse da te…", 2), r("Eh già, come se il treno dipende da te…", 1, '„Come se“ + Congiuntivo imperfetto: „dipendesse“.'), r("Ha ragione, dovresti alzarti prima.", 0, 'Grammatisch korrekt, aber wenig einfühlsam 😅')] },
      { it: "Vabbè… ti va di fare qualcosa stasera, così ci penso meno?", de: 'Na ja … hast du Lust, heute Abend etwas zu machen, damit ich weniger daran denke?', replies: [r("Non mi dispiacerebbe affatto. Che ne dici di un aperitivo in centro?", 2, 'Litotes: „non mi dispiacerebbe affatto“ = sehr gern.'), r("Non mi piacerebbe affatto. Un aperitivo?", 1, '„Non mi piacerebbe affatto“ bedeutet das Gegenteil – gemeint ist „non mi dispiacerebbe affatto“.'), r("Sì, che facciamo qualcosa.", 0, 'Unidiomatisch – antworte mit einem Vorschlag.')] },
      { it: "Andata! E stavolta arrivo puntuale… o almeno così dicono.", de: 'Abgemacht! Und diesmal bin ich pünktlich … sagt man jedenfalls.', replies: [r("Sì, sì… Quando gli asini voleranno. 😄", 2, '„Quando gli asini voleranno“ (wenn Esel fliegen) = wenn Ostern und Weihnachten auf einen Tag fallen.'), r("Spero che sei puntuale.", 1, '„Spero che“ + Congiuntivo: „spero che tu sia puntuale“.'), r("Sono sicuro che arriverai puntualissima.", 1, 'Korrekt, aber du lässt die ironische Vorlage liegen.')] },
    ],
    end: { it: "Che lingua tagliente! Ci vediamo alle nove. 😄", de: 'Du hast ja eine spitze Zunge! Wir sehen uns um neun. 😄' },
  },
];
export const dialogueById = (id: string) => DIALOGUES.find((d) => d.id === id);
