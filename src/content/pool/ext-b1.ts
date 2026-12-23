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

/* ---------- b1-u10-viaggio ---------- */
const via = topic('b1-u10-viaggio');
const VIAGGIO: Exercise[] = [
  via.ch(1, '„Il biglietto di sola andata“ ist …', ['die einfache Fahrkarte (nur Hinfahrt)', 'die Rückfahrkarte', 'die Monatskarte', 'die Platzreservierung'], 0, "l'andata = die Hinfahrt; Gegenteil: il biglietto di andata e ritorno. die Monatskarte = l'abbonamento mensile."),
  via.ch(2, "Se ___ fretta, prendi un taxi invece dell'autobus.", ['hai', 'abbia', 'avresti', 'avessi'], 0, 'Reale Bedingung: se + Präsens; im Hauptsatz kann auch ein Imperativ stehen (prendi).'),
  via.ch(3, 'Wo kaufst du am Bahnhof eine Fahrkarte?', ['in biglietteria', 'sulla banchina', 'sul binario', 'al casello'], 0, 'la biglietteria = der Fahrkartenschalter; il casello = die Mautstelle.'),
  via.ch(4, 'Se il volo ___ cancellato, la compagnia aerea ti rimborsa il biglietto.', ['viene', 'venga', 'verrebbe', 'venire'], 0, 'Allgemein gültige Regel: se + Präsens, Hauptsatz im Präsens. Nach dem bedingenden se steht nie Congiuntivo presente oder Condizionale.'),
  via.ch(5, '„Scendere dal treno“ bedeutet …', ['aus dem Zug aussteigen', 'in den Zug einsteigen', 'den Zug verpassen', 'mit dem Zug fahren'], 0, 'scendere da = aussteigen; salire su = einsteigen.'),
  via.gp(6, "Se ___ (partire, noi) presto, ___ (evitare, noi) l'ingorgo.", [['partiamo', 'partiremo'], ['eviteremo', 'evitiamo']], 'se + Präsens (partiamo) → Hauptsatz im Futur oder Präsens; auch Futur in beiden Teilen ist möglich.'),
  via.gp(7, 'Sono rimasto senza benzina e sono dovuto andare a piedi al ___ più vicino.', [['distributore', 'benzinaio']], 'il distributore (di benzina) / il benzinaio = die Tankstelle; rimanere senza benzina = kein Benzin mehr haben.', 'Tankstelle'),
  via.gp(8, 'Se non ___ (prenotare, tu) il posto in anticipo, forse ___ (dovere, tu) viaggiare in piedi.', [['prenoti', 'prenoterai'], ['dovrai', 'devi']], 'se + Präsens → Futur (dovrai) oder Präsens; in anticipo = im Voraus.'),
  via.tr(9, 'Wenn es regnet, nehmen wir den Bus.', [
    ...x(['Se piove,', 'Se pioverà,'], ['prendiamo', 'prenderemo'], ["l'autobus", 'il bus']),
    ...x(['Se piove,'], ['andiamo', 'andremo'], ['in autobus']),
    ...x(['Prendiamo', 'Prenderemo'], ["l'autobus", 'il bus'], ['se piove']),
  ], 'se + Präsens (piove), im Hauptsatz Präsens oder Futur.'),
  via.tr(10, 'Der Flug hat zwei Stunden Verspätung.', [
    'Il volo ha due ore di ritardo', 'Il volo è in ritardo di due ore', 'Il volo ha un ritardo di due ore', "L'aereo ha due ore di ritardo", "L'aereo è in ritardo di due ore",
  ], 'avere due ore di ritardo = zwei Stunden Verspätung haben; essere in ritardo = verspätet sein.'),
  via.od(11, 'Ich habe einen Fensterplatz reserviert.', ['Ho', 'prenotato', 'un', 'posto', 'vicino', 'al', 'finestrino'], 'il posto vicino al finestrino = der Fensterplatz (il finestrino = Zug-, Auto-, Flugzeugfenster); il posto corridoio = der Gangplatz.'),
  via.mt(12, 'Ordne zu.', [['la partenza', 'die Abfahrt'], ["l'arrivo", 'die Ankunft'], ['il posto corridoio', 'der Gangplatz'], ["l'autostrada", 'die Autobahn'], ['la corsia', 'die Fahrspur']]),
];

/* ---------- b1-u10b-imprevisti ---------- */
const imp = topic('b1-u10b-imprevisti');
const IMPREVISTI: Exercise[] = [
  imp.ch(1, 'Arrivati in albergo, abbiamo scoperto che non ___ la nostra prenotazione.', ['avevano registrato', 'hanno registrato', 'registreranno', 'registrano'], 0, 'Die Reservierung war schon vor unserer Ankunft nicht eingetragen worden → Trapassato prossimo.'),
  imp.ch(2, '„Mi hanno rubato il portafoglio in metropolitana.“ bedeutet …', ['Man hat mir in der U-Bahn die Brieftasche gestohlen.', 'Ich habe in der U-Bahn die Brieftasche verloren.', 'Ich habe in der U-Bahn eine Brieftasche gefunden.', 'Man hat mir in der U-Bahn die Brieftasche gegeben.'], 0, 'rubare = stehlen; perdere = verlieren. Die 3. Person Plural ohne Subjekt steht für „man“.'),
  imp.ch(3, "Marta ha detto: „Domani andrò all'ambasciata.“ → Marta ha detto che il giorno dopo ___ all'ambasciata.", ['sarebbe andata', 'andrà', 'vada', 'fosse andata'], 0, 'Indirekte Rede in der Vergangenheit: Futuro → Condizionale passato (andrò → sarebbe andata); domani → il giorno dopo.'),
  imp.ch(4, 'Il receptionist: „Quante notti vi fermate?“ → Ci ha chiesto ___ notti ci fermavamo.', ['quante', 'quanto', 'se', 'che'], 0, 'W-Fragen behalten in der indirekten Rede das Fragewort: quante (angeglichen an le notti).'),
  imp.ch(5, '„Abbiamo bucato in autostrada.“ – Was ist passiert?', ['Wir hatten auf der Autobahn einen Platten.', 'Uns ist auf der Autobahn das Benzin ausgegangen.', 'Wir hatten auf der Autobahn einen Unfall.', 'Wir standen auf der Autobahn im Stau.'], 0, 'bucare (una gomma) = einen Platten haben; la gomma = der Reifen.'),
  imp.gp(6, 'Non ___ mai ___ (vedere, noi) un aeroporto così caotico come quello.', [['avevamo'], ['visto', 'veduto']], 'Erfahrung bis zu einem Zeitpunkt in der Vergangenheit → Trapassato prossimo. vedere hat das unregelmäßige Partizip visto.'),
  imp.gp(7, 'La guida ci ha detto che il museo ___ (essere) chiuso il lunedì.', [['era', 'è']], 'ha detto che + Imperfetto (era). Gilt die Aussage noch immer, ist auch das Präsens (è) möglich.'),
  imp.gp(8, 'Al banco mi hanno detto che la mia valigia ___ ___ (arrivare) in un altro aeroporto.', [['era'], ['arrivata']], 'Das Ankommen am falschen Flughafen lag vor der Auskunft → Trapassato prossimo; arrivare mit essere → Partizip angleichen (arrivata).'),
  imp.tr(9, 'Der Taxifahrer hat gesagt, dass der Flughafen geschlossen war.', [
    ...x(['Il tassista'], ['ha detto', 'ci ha detto', 'mi ha detto', 'disse'], ["che l'aeroporto era chiuso"]),
  ], 'Indirekte Rede: ha detto che + Imperfetto (era). il tassista = der Taxifahrer.'),
  imp.tr(10, 'Wir hatten noch nie so lange am Flughafen gewartet.', [
    ...x(['Non avevamo mai aspettato'], ['tanto', 'così tanto', 'così a lungo', 'tanto tempo', 'così tanto tempo'], ['in aeroporto', "all'aeroporto"]),
  ], 'Trapassato prossimo: avevamo + Partizip. mai steht zwischen Hilfsverb und Partizip: non avevamo mai aspettato.'),
  imp.od(11, 'Sie hat mich gefragt, ob ich meinen Pass gefunden hatte.', ['Mi', 'ha', 'chiesto', 'se', 'avevo', 'trovato', 'il', 'mio', 'passaporto'], 'Ja/Nein-Frage in der indirekten Rede: chiedere se … (gehobener: se avessi trovato).'),
  imp.mt(12, 'Was wird in der indirekten Rede (ha detto che …) daraus?', [['„sono stanco“', 'era stanco'], ['„ho perso il treno“', 'aveva perso il treno'], ['„arriverò tardi“', 'sarebbe arrivato tardi'], ['„oggi“', 'quel giorno'], ['„domani“', 'il giorno dopo']], 'Präsens → Imperfetto, Passato prossimo → Trapassato prossimo, Futuro → Condizionale passato; auch Zeitangaben verschieben sich.'),
];

/* ---------- b1-u11-appartamento ---------- */
const app = topic('b1-u11-appartamento');
const APPARTAMENTO: Exercise[] = [
  app.ch(1, '„L\'inquilino“ ist …', ['der Mieter', 'der Vermieter', 'der Nachbar', 'der Hausmeister'], 0, "l'inquilino / l'inquilina = der/die Mieter/in; il padrone di casa / il proprietario = der Vermieter."),
  app.ch(2, 'Spero che il padrone di casa ci ___ presto la caparra.', ['restituisca', 'restituisce', 'restituirebbe', 'restituiva'], 0, 'sperare che + Congiuntivo; restituire (-isc-): restituisca.'),
  app.ch(3, "L'appartamento ___ abito adesso è troppo piccolo.", ['in cui', 'che', 'cui', 'in che'], 0, 'abitare in → die Präposition steht vor dem Relativpronomen: in cui (auch: nel quale, dove).'),
  app.ch(4, 'Sono felice che la cucina ___ così grande.', ['sia', 'è', 'sarebbe', 'era'], 0, 'Ausdruck des Gefühls (essere felice che) + Congiuntivo: sia.'),
  app.ch(5, 'Was ist „un appartamento condiviso“?', ['eine Wohngemeinschaft (WG)', 'eine Eigentumswohnung', 'ein Mehrfamilienhaus', 'eine Ferienwohnung'], 0, 'condividere = teilen; un appartamento condiviso = eine WG; il coinquilino = der Mitbewohner.'),
  app.gp(6, 'Cerchiamo un quartiere in cui ___ (esserci) dei parchi e i bambini ___ (potere) giocare.', [['ci siano'], ['possano']], 'Gesuchter, noch unbekannter Ort → Congiuntivo im Relativsatz (in cui / dove).'),
  app.gp(7, 'Il ragazzo ___ ho affittato la stanza è molto simpatico.', [['a cui', 'al quale', 'cui']], 'affittare qualcosa a qualcuno → Präposition a + Relativpronomen: a cui / al quale (dem).', 'dem'),
  app.gp(8, "Sono molto contento che tu ___ (venire) a vedere l'appartamento con me.", [['venga']], 'essere contento/-a che + Congiuntivo; venire → venga.'),
  app.tr(9, 'Ich hoffe, dass die Wohnung nicht zu teuer ist.', [
    ...x(["Spero che l'appartamento non sia troppo"], ['caro', 'costoso']),
    ...x(['Spero che la casa non sia troppo'], ['cara', 'costosa']),
    ...x(['Spero che'], ["l'appartamento", 'la casa'], ['non costi troppo']),
  ], 'sperare che + Congiuntivo: non sia.'),
  app.tr(10, 'Die Wohnung, die wir gestern gesehen haben, ist sehr hell.', [
    ...x(["L'appartamento"], ['che abbiamo visto ieri', 'che ieri abbiamo visto'], ['è molto luminoso', 'ha molta luce']),
    ...x(['La casa che abbiamo visto ieri'], ['è molto luminosa', 'ha molta luce']),
  ], 'Bekannte, existierende Wohnung → Relativsatz im Indikativ. luminoso = hell; avere molta luce = viel Licht haben.'),
  app.od(11, 'Ich suche ein Zimmer, das möbliert ist.', ['Cerco', 'una', 'stanza', 'che', 'sia', 'ammobiliata'], 'Gesuchtes → che + Congiuntivo (sia); ammobiliata richtet sich nach stanza.'),
  app.mt(12, 'Ordne zu.', [['il quartiere', 'das Stadtviertel'], ['il pianterreno', 'das Erdgeschoss'], ["il contratto d'affitto", 'der Mietvertrag'], ['la camera da letto', 'das Schlafzimmer'], ['il portone', 'die Haustür']]),
];

/* ---------- b1-u11b-convivenza ---------- */
const con = topic('b1-u11b-convivenza');
const CONVIVENZA: Exercise[] = [
  con.ch(1, 'Imperativ (tu) von „dire“: ___ la verità!', ["Di'", 'Dici', 'Dica', 'Dire'], 0, "Unregelmäßiger Imperativ (tu): dire → di' (ebenso: fa', da', sta', va'; avere → abbi, essere → sii). „Dica!“ ist die Lei-Form."),
  con.ch(2, 'Hai restituito il libro ad Anna? – Sì, ___ già restituito.', ["gliel'ho", "le l'ho", 'gliela', "la l'ho"], 0, "le + lo → glielo, vor ho apostrophiert: gliel'ho; lo steht für il libro (maskulin)."),
  con.ch(3, '„Portare fuori la spazzatura“ bedeutet …', ['den Müll rausbringen', 'den Müll trennen', 'aufräumen', 'die Spülmaschine ausräumen'], 0, 'portare fuori = hinausbringen; la spazzatura = der Müll; den Müll trennen = fare la raccolta differenziata.'),
  con.ch(4, 'Ti passo il sale? – Sì, ___, per favore.', ['passamelo', 'passami lo', 'me lo passare', 'passamela'], 0, 'Bejahter Imperativ (tu): Pronomen werden angehängt (passa + me + lo). lo steht für il sale (maskulin!).'),
  con.ch(5, 'Imperativ (voi) von „riordinare“: ___ la vostra camera!', ['Riordinate', 'Riordiniate', 'Riordina', 'Riordinare'], 0, 'Bejahter Imperativ (voi) = Präsensform: riordinate. Verneint: non riordinate.'),
  con.gp(6, 'Non ___ (accendere, tu) la lavatrice di notte, fa troppo rumore.', [['accendere']], 'Verneinter Imperativ (tu) = non + Infinitiv: non accendere.'),
  con.gp(7, 'Hai spiegato le regole ai nuovi coinquilini? – Sì, ___ ho già spiegate.', [['gliele']], 'gli (ihnen) + le (sie = le regole) → gliele; das Partizip richtet sich nach le: spiegate.', 'ihnen + sie'),
  con.gp(8, 'Anna, ___ (fare, tu) il letto e ___ (raccogliere, tu) i tuoi vestiti, per favore.', [["fa'", 'fai'], ['raccogli']], "fare hat den Imperativ fa' (oder fai); raccogliere: raccogli."),
  con.tr(9, 'Deck bitte den Tisch!', ['Apparecchia (la tavola), per favore', 'Per favore, apparecchia (la tavola)', 'Apparecchia il tavolo, per favore'], 'apparecchiare (la tavola) = den Tisch decken; sparecchiare = abräumen. Imperativ (tu): apparecchia.'),
  con.tr(10, 'Ich schicke sie dir morgen. (die Fotos)', [
    ...x(['Te le'], ['mando', 'invio', 'spedisco', 'manderò', 'invierò'], ['domani']),
    ...x(['Domani te le'], ['mando', 'invio', 'spedisco', 'manderò', 'invierò']),
  ], 'ti → te (dir) + le (sie = le foto, feminin) stehen vor dem konjugierten Verb.'),
  con.od(11, 'Sag es ihm bitte nicht!', ['Non', 'glielo', 'dire', 'per', 'favore'], 'Verneinter Imperativ (tu): non + Infinitiv; das Pronomen steht davor (non glielo dire) oder angehängt (non dirglielo). gli + lo → glielo.'),
  con.mt(12, 'Ordne die Hausarbeiten zu.', [['spolverare', 'Staub wischen'], ['rifare il letto', 'das Bett machen'], ['avviare la lavastoviglie', 'die Spülmaschine anstellen'], ['annaffiare le piante', 'die Pflanzen gießen'], ['sparecchiare', 'den Tisch abräumen']]),
];

/* ---------- b1-u12-impiego ---------- */
const lav = topic('b1-u12-impiego');
const IMPIEGO: Exercise[] = [
  lav.ch(1, '„Essere disoccupato“ bedeutet …', ['arbeitslos sein', 'Pause machen', 'krankgeschrieben sein', 'im Urlaub sein'], 0, 'la disoccupazione = die Arbeitslosigkeit; im Urlaub sein = essere in ferie.'),
  lav.ch(2, 'Il colloquio ___ mi sono presentata è stato molto duro.', ['a cui', 'che', 'di cui', 'il quale'], 0, 'presentarsi a qualcosa → a cui (auch: al quale).'),
  lav.ch(3, 'Mia sorella si occupa ___ marketing.', ['di', 'a', 'in', 'con'], 0, 'occuparsi di = sich beschäftigen mit, zuständig sein für. Mit Pronomen: se ne occupa.'),
  lav.ch(4, 'Cerco colleghi ___ possa fidarmi.', ['di cui', 'che', 'a cui', 'cui'], 0, 'fidarsi di qualcuno → di cui (auch: dei quali). Gesuchte Personen → Congiuntivo: possa.'),
  lav.ch(5, "L'uomo ___ ho parlato ieri è il responsabile del personale.", ['con cui', 'che', 'cui', 'con chi'], 0, 'parlare con qualcuno → con cui (auch: con il quale). „con chi“ gibt es nur in Fragen oder ohne Bezugswort.'),
  lav.gp(6, 'Ci ho messo tre settimane ___ trovare lavoro e alla fine ho deciso ___ accettare la prima offerta.', [['a', 'per'], ['di']], 'metterci … a + Infinitiv = … brauchen, um zu; decidere di = beschließen zu (aber: decidersi a).'),
  lav.gp(7, 'Abbiamo bisogno di qualcuno che ___ (avere) la patente e che ___ (sapere) lavorare in gruppo.', [['abbia'], ['sappia']], 'Gesuchte, unbekannte Person → Congiuntivo; sapere → sappia.'),
  lav.gp(8, "Questo è l'ufficio ___ ho lavorato per cinque anni.", [['dove', 'in cui', 'nel quale']], 'Ort im Relativsatz: dove oder in cui / nel quale.'),
  lav.tr(9, 'Ich habe mich für eine Stelle als Krankenpfleger beworben.', [
    ...x(['Mi sono candidato', 'Ho fatto domanda'], ['per un posto', 'per un lavoro', 'per un impiego'], ['da infermiere', 'come infermiere', 'di infermiere']),
    'Mi sono candidato a un posto da infermiere',
  ], "sich bewerben = candidarsi / fare domanda per un posto; l'infermiere = der Krankenpfleger."),
  lav.tr(10, 'Das ist die Kollegin, mit der ich arbeite.', [
    ...x(['Questa è', 'Quella è', 'È', 'Lei è'], ['la collega'], ['con cui', 'con la quale'], ['lavoro']),
  ], 'lavorare con qualcuno → Präposition vor dem Relativpronomen: con cui / con la quale.'),
  lav.od(11, 'Ich interessiere mich für eine Stelle im Marketing.', ['Sono', 'interessato', 'a', 'un', 'posto', 'nel', 'marketing'], 'essere interessato/-a a = interessiert sein an; aber: interessarsi di = sich beschäftigen mit.'),
  lav.mt(12, 'Ordne zu.', [['il colloquio di lavoro', 'das Vorstellungsgespräch'], ['il curriculum', 'der Lebenslauf'], ['la lettera di presentazione', 'das Anschreiben'], ['il contratto a tempo indeterminato', 'der unbefristete Vertrag'], ['il tirocinio', 'das Praktikum']]),
];

/* ---------- b1-u12b-ufficio ---------- */
const uff = topic('b1-u12b-ufficio');
const UFFICIO: Exercise[] = [
  uff.ch(1, 'Condizionale von „venire“ (io):', ['verrei', 'venirei', 'verrò', 'venissi'], 0, 'venire hat im Condizionale (wie im Futuro) den Stamm verr-: verrei.'),
  uff.ch(2, '„La riunione è stata rimandata.“ bedeutet …', ['Die Besprechung wurde verschoben.', 'Die Besprechung wurde abgesagt.', 'Die Besprechung hat begonnen.', 'Die Besprechung wurde verlängert.'], 0, 'rimandare = verschieben; annullare = absagen.'),
  uff.ch(3, "Ti metto in ___ nell'e-mail, così sei informato.", ['copia', 'carta', 'lista', 'conto'], 0, 'mettere qualcuno in copia = jemanden in CC setzen.'),
  uff.ch(4, 'Sei molto stressato. ___ prenderti qualche giorno libero.', ['Dovresti', 'Dovessi', 'Dovrebbe', 'Dovere'], 0, 'Ratschlag: dovresti + Infinitiv = du solltest …'),
  uff.ch(5, 'Secondo alcuni colleghi, la ditta ___ in crisi, ma non è sicuro.', ['sarebbe', 'fosse', 'sia', 'essere'], 0, 'Das Condizionale kennzeichnet auch unbestätigte Informationen: sarebbe in crisi = soll in der Krise sein. Nach secondo steht kein Congiuntivo.'),
  uff.gp(6, "Io al tuo posto ___ (rimanere) in ufficio ancora un'ora.", [['rimarrei']], 'rimanere hat im Condizionale den Stamm rimarr-: rimarrei.'),
  uff.gp(7, 'Con più tempo ___ (fare, io) meglio la relazione e ___ (venire, io) in ufficio meno stressato.', [['farei'], ['verrei']], 'Unregelmäßige Stämme: far-, verr-.'),
  uff.gp(8, 'Mi ___ (piacere) sapere quando ___ (potere, noi) parlare del progetto.', [['piacerebbe'], ['potremmo', 'possiamo', 'potremo']], 'Höflicher Wunsch: mi piacerebbe; im Nebensatz Condizionale (potremmo), Präsens oder Futur.'),
  uff.tr(9, 'Ich würde gern mit dem Chef sprechen.', ['Vorrei parlare con il capo', 'Mi piacerebbe parlare con il capo', 'Vorrei parlare col capo', 'Vorrei parlare con il direttore', 'Parlerei volentieri con il capo'], 'Höflicher Wunsch: vorrei / mi piacerebbe + Infinitiv.'),
  uff.tr(10, 'Könntest du mir die Datei schicken?', [
    ...x(['Potresti'], ['inviarmi', 'mandarmi'], ['il file?']),
    ...x(['Mi potresti'], ['inviare', 'mandare'], ['il file?']),
    ...x(['Mi'], ['manderesti', 'invieresti'], ['il file?']),
  ], 'Höfliche Bitte mit Condizionale: potresti. Das Pronomen hängt am Infinitiv oder steht vor dem konjugierten Verb.'),
  uff.od(11, 'Ich würde gern an der Besprechung teilnehmen.', ['Mi', 'piacerebbe', 'partecipare', 'alla', 'riunione'], 'partecipare a = teilnehmen an.'),
  uff.mt(12, 'Ordne zu.', [['la riunione', 'die Besprechung'], ['la scadenza', 'die Frist'], ['la relazione', 'der Bericht'], ['la fotocopiatrice', 'der Kopierer'], ['il collega di lavoro', 'der Arbeitskollege']]),
];

/* ---------- b1-u13-emozioni ---------- */
const emo = topic('b1-u13-emozioni');
const EMOZIONI: Exercise[] = [
  emo.ch(1, '„Mi mette in imbarazzo.“ bedeutet …', ['Es ist mir peinlich.', 'Es macht mir Angst.', 'Es macht mich wütend.', 'Es freut mich.'], 0, 'mettere in imbarazzo = in Verlegenheit bringen; fare paura = Angst machen; fare rabbia = wütend machen; fare piacere = freuen.'),
  emo.ch(2, 'Mi rende nervoso ___ aspettare tanto.', ['dover', 'che devo', 'di dover', 'a dover'], 0, 'Gleiche Person (ich warte, ich bin nervös) → Infinitiv ohne Präposition: dover(e) aspettare.'),
  emo.ch(3, 'Ai miei genitori fa piacere che voi ___ a trovarli la domenica.', ['andiate', 'andate', 'andrete', 'siete andati'], 0, 'fare piacere che + Congiuntivo bei anderem Subjekt: andare → andiate.'),
  emo.ch(4, '„Essere di cattivo umore“ bedeutet …', ['schlecht gelaunt sein', 'krank sein', 'traurig sein', 'müde sein'], 0, 'essere di buon / cattivo umore = gut / schlecht gelaunt sein.'),
  emo.ch(5, 'Mi dà fastidio che voi ___ sempre delle stesse cose.', ['parliate', 'parlate', 'parlerete', 'parlavate'], 0, 'dare fastidio che + Congiuntivo.'),
  emo.gp(6, 'Mi fa rabbia che la gente non ___ (raccogliere) i propri rifiuti in spiaggia.', [['raccolga']], 'fare rabbia che + Congiuntivo; raccogliere → raccolga.'),
  emo.gp(7, 'Mi fa paura ___ (perdere, io) il lavoro, ma mi fa ancora più paura che il mio compagno ___ (stare) male.', [['perdere'], ['stia']], 'Gleiche Person → Infinitiv; anderes Subjekt → che + Congiuntivo (stia).'),
  emo.gp(8, 'Mio fratello si arrabbia ___ facilità e poi si pente ___ quello che ha detto.', [['con'], ['di']], 'con facilità = leicht, schnell; pentirsi di = bereuen.'),
  emo.tr(9, 'Es macht mich wütend, dass er nie zuhört.', [
    ...x(['Mi fa arrabbiare', 'Mi fa rabbia', 'Mi rende furioso', 'Mi rende furiosa', 'Mi fa infuriare'], ['che (lui)'], ['non ascolti mai']),
  ], 'Ausdruck des Gefühls + che + Congiuntivo: ascolti.'),
  emo.tr(10, 'Es überrascht mich, dass du traurig bist.', ['Mi sorprende che tu sia triste', 'Mi stupisce che tu sia triste', 'Mi meraviglia che tu sia triste', 'Sono sorpreso che tu sia triste', 'Sono sorpresa che tu sia triste'], 'sorprendere / stupire che + Congiuntivo: tu sia.'),
  emo.od(11, 'Ich schäme mich für meinen Fehler.', ['Mi', 'vergogno', 'del', 'mio', 'errore'], 'vergognarsi di = sich schämen für; di + il → del.'),
  emo.mt(12, 'Ordne die Gefühle zu.', [['la gioia', 'die Freude'], ['la gelosia', 'die Eifersucht'], ["l'invidia", 'der Neid'], ['la nostalgia', 'die Sehnsucht, das Heimweh'], ['la paura', 'die Angst']]),
];

/* ---------- b1-u13b-reagire ---------- */
const rea = topic('b1-u13b-reagire');
const REAGIRE: Exercise[] = [
  rea.ch(1, 'Jemand geht zu einem Vorstellungsgespräch. Du sagst: …', ['In bocca al lupo!', 'Buon appetito!', 'Che peccato!', 'Guarisci presto!'], 0, 'In bocca al lupo! (wörtlich: ins Maul des Wolfs) = Viel Glück! Man antwortet: Crepi! oder Crepi il lupo!'),
  rea.ch(2, 'È vero che ___ molto lavoro, ma per te trovo sempre tempo.', ['ho', 'abbia', 'avessi', 'avere'], 0, 'Feststellung (è vero che) → Indikativ.'),
  rea.ch(3, 'Non è vero che Paolo ___ arrabbiato con te.', ['sia', 'è', 'sarebbe', 'essere'], 0, 'Verneinte Gewissheit (non è vero che) → in der Standardsprache Congiuntivo.'),
  rea.ch(4, 'È bello che ___ caldo anche in ottobre!', ['faccia', 'fa', 'farà', 'faceva'], 0, 'Bewertung (è bello che …) → Congiuntivo presente: faccia.'),
  rea.ch(5, 'Ein Freund hat seine Arbeit verloren. Welche Reaktion passt?', ['Oh no, mi dispiace tanto!', 'Che fortuna!', 'Congratulazioni!', 'Che sollievo!'], 0, 'Mi dispiace tanto! = Das tut mir so leid!'),
  rea.gp(6, 'Vi auguro che ___ (passare, voi) una bella serata!', [['passiate']], 'augurare a qualcuno che + Congiuntivo: passiate. Kürzer: Buona serata!'),
  rea.gp(7, 'È meglio che tu ___ (dormire) un po\' e che non ___ (pensare) troppo al problema.', [['dorma'], ['pensi']], 'è meglio che + Congiuntivo: dorma, pensi.'),
  rea.gp(8, 'È ovvio che ___ (essere, lei) contenta, ma è strano che non ___ (dire) niente.', [['è'], ['dica']], 'Gewissheit (è ovvio che) → Indikativ; Bewertung (è strano che) → Congiuntivo.'),
  rea.tr(9, 'Es ist besser, dass du es ihm morgen sagst.', ['È meglio che tu glielo dica domani', 'È meglio che domani tu glielo dica', 'È meglio che tu glielo dica domattina'], 'è meglio che + Congiuntivo (dica); gli + lo → glielo.'),
  rea.tr(10, 'Hoffentlich bekommst du die Stelle!', [
    ...x(['Speriamo che tu', 'Spero che tu'], ['ottenga', 'abbia', 'prenda', 'riceva'], ['il posto!', 'il lavoro!']),
    ...x(['Speriamo che ti diano', 'Spero che ti diano'], ['il posto!', 'il lavoro!']),
  ], 'speriamo che + Congiuntivo: tu ottenga (ottenere wie tenere: tengo → tenga).'),
  rea.od(11, 'Es ist nicht nötig, dass du mir hilfst.', ['Non', 'è', 'necessario', 'che', 'tu', 'mi', 'aiuti'], 'non è necessario che + Congiuntivo: tu aiuti. Das Pronomen tu macht die Person eindeutig.'),
  rea.mt(12, 'Ordne die Wünsche zu.', [['Buon appetito!', 'Guten Appetit!'], ['Buon divertimento!', 'Viel Spaß!'], ['Riposati bene!', 'Ruh dich gut aus!'], ['Buon viaggio!', 'Gute Reise!'], ['Cento di questi giorni!', 'Auf viele weitere Geburtstage!']], 'Viele Wünsche bestehen aus buon/buona + Nomen.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/b1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_B1: Record<string, Exercise[]> = {
  'b1-u10-viaggio': VIAGGIO,
  'b1-u10b-imprevisti': IMPREVISTI,
  'b1-u11-appartamento': APPARTAMENTO,
  'b1-u11b-convivenza': CONVIVENZA,
  'b1-u12-impiego': IMPIEGO,
  'b1-u12b-ufficio': UFFICIO,
  'b1-u13-emozioni': EMOZIONI,
  'b1-u13b-reagire': REAGIRE,
};
