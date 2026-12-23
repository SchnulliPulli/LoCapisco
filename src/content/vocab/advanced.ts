import type { VocabItem } from '../../types';
import { build } from './b1';

/** Eigener Wortschatz B2–C2, nach Einheiten (siehe course.ts). Format: „italienisch|deutsch“. */
type Topic = [unit: number, topic: string, words: string[]];

const B2: Topic[] = [
  [1, 'Arbeit & Wirtschaft', [
    'il posto di lavoro|die Arbeitsstelle', 'il personale|die Belegschaft, das Personal', 'il contratto a tempo indeterminato|der unbefristete Vertrag', 'il contratto a tempo determinato|der befristete Vertrag', 'il licenziamento|die Kündigung, Entlassung',
    'licenziare|entlassen', 'la disoccupazione|die Arbeitslosigkeit', 'essere disoccupato/-a|arbeitslos sein', 'lo stipendio lordo|das Bruttogehalt', 'lo stipendio netto|das Nettogehalt',
    'l\'orario di lavoro (m.)|die Arbeitszeit', 'la promozione|die Beförderung', 'promuovere qualcuno|jemanden befördern', 'il colloquio di lavoro|das Vorstellungsgespräch', 'l\'imprenditore / l\'imprenditrice|der/die Unternehmer/-in',
    'la startup|das Start-up', 'la concorrenza|die Konkurrenz', 'il profitto|der Gewinn', 'la perdita|der Verlust', 'investire|investieren',
    'l\'investimento (m.)|die Investition', 'il preventivo|der Kostenvoranschlag', 'lo sciopero|der Streik', 'il sindacato|die Gewerkschaft', 'conciliare lavoro e famiglia|Beruf und Familie vereinbaren',
    'il telelavoro|die Telearbeit, das Homeoffice', 'il lavoratore autonomo / la lavoratrice autonoma|der/die Selbstständige',
  ]],
  [2, 'Wissenschaft & Gesundheit', [
    'la ricerca|die Forschung', 'il ricercatore / la ricercatrice|der/die Forscher/-in', 'la scoperta|die Entdeckung', 'lo studio clinico|die klinische Studie', 'il vaccino|der Impfstoff',
    'vaccinarsi|sich impfen lassen', 'la cura|die Behandlung, die Pflege', 'l\'effetto collaterale (m.)|die Nebenwirkung', 'la malattia cronica|die chronische Krankheit', 'il contagio|die Ansteckung',
    'contagiare|anstecken', 'la diagnosi|die Diagnose', 'la prevenzione|die Vorbeugung', 'l\'aspettativa di vita (f.)|die Lebenserwartung', 'la salute mentale|die psychische Gesundheit',
    'il laboratorio|das Labor', 'dimostrare|beweisen', 'l\'ipotesi (f.)|die Hypothese', 'il progresso|der Fortschritt', 'il campione|die Probe, die Stichprobe',
    'il sistema sanitario|das Gesundheitssystem', 'la ricetta medica|das Rezept (Arzt)', 'prescrivere|verschreiben', 'il ricovero|die Aufnahme ins Krankenhaus', 'rimettersi|sich erholen',
  ]],
  [3, 'Umwelt & Nachhaltigkeit', [
    'il cambiamento climatico|der Klimawandel', 'il riscaldamento globale|die Erderwärmung', 'le emissioni (pl.)|die Emissionen', 'l\'impronta di carbonio (f.)|der CO₂-Fußabdruck', 'le energie rinnovabili (pl.)|die erneuerbaren Energien',
    'l\'energia eolica (f.)|die Windenergie', 'l\'energia solare (f.)|die Solarenergie', 'i combustibili fossili (pl.)|die fossilen Brennstoffe', 'la siccità|die Dürre', 'l\'alluvione (f.)|die Überschwemmung',
    'l\'incendio boschivo (m.)|der Waldbrand', 'la deforestazione|die Abholzung', 'la biodiversità|die Artenvielfalt', 'la specie a rischio di estinzione|die vom Aussterben bedrohte Art', 'i rifiuti (pl.)|der Abfall',
    'riciclare|recyceln', 'riutilizzare|wiederverwenden', 'l\'imballaggio (m.)|die Verpackung', 'sostenibile|nachhaltig', 'la sostenibilità|die Nachhaltigkeit',
    'il risparmio energetico|das Energiesparen', 'inquinare|verschmutzen', 'l\'inquinamento (m.)|die Verschmutzung', 'l\'effetto serra (m.)|der Treibhauseffekt', 'il provvedimento|die Maßnahme',
  ]],
  [4, 'Politik & Gesellschaft', [
    'il governo|die Regierung', 'l\'opposizione (f.)|die Opposition', 'le elezioni (pl.)|die Wahlen', 'votare|wählen, abstimmen', 'il voto|die Stimme (Wahl)',
    'il deputato / la deputata|der/die Abgeordnete', 'la Camera dei deputati|die Abgeordnetenkammer (Italien)', 'la legge|das Gesetz', 'approvare una legge|ein Gesetz verabschieden', 'la cittadinanza|die Staatsbürgerschaft; die Bürgerschaft',
    'il diritto|das Recht', 'l\'uguaglianza (f.)|die Gleichheit', 'la disuguaglianza|die Ungleichheit', 'la manifestazione|die Demonstration', 'scendere in piazza|auf die Straße gehen, demonstrieren',
    'la rivendicazione|die Forderung', 'l\'immigrazione (f.)|die Einwanderung', 'l\'integrazione (f.)|die Integration', 'la povertà|die Armut', 'le case popolari (pl.)|die Sozialwohnungen',
    'la corruzione|die Korruption', 'il/la portavoce|der/die Sprecher/-in', 'il sondaggio|die Umfrage', 'l\'accordo (m.)|die Vereinbarung, die Einigung', 'la riforma|die Reform',
  ]],
  [5, 'Kultur & Kunst', [
    'l\'opera d\'arte (f.)|das Kunstwerk', 'il quadro|das Gemälde, das Bild', 'la scultura|die Skulptur', 'la mostra|die Ausstellung', 'il curatore / la curatrice|der/die Kurator/-in',
    'il romanzo|der Roman', 'il/la protagonista|die Hauptfigur', 'la trama|die Handlung', 'il finale|der Ausgang, das Ende', 'la messa in scena|die Inszenierung',
    'la prima|die Premiere', 'debuttare|debütieren, uraufgeführt werden', 'la critica|die Kritik', 'il patrimonio culturale|das Kulturerbe', 'il biglietto d\'ingresso|die Eintrittskarte',
    'la colonna sonora|der Soundtrack', 'le riprese (pl.)|die Dreharbeiten', 'il/la regista|der/die Regisseur/-in', 'la tiratura|die Auflage (Stückzahl)', 'il campione d\'incassi|der Kassenschlager',
    'commovente|bewegend, rührend', 'sconvolgente|erschütternd', 'prevedibile|vorhersehbar', 'l\'avanguardia (f.)|die Avantgarde', 'il/la mecenate|der/die Mäzen/-in',
  ]],
  [6, 'Medien & Kommunikation', [
    'la stampa|die Presse', 'il titolo di giornale|die Schlagzeile', 'la notizia falsa|die Falschmeldung', 'la bufala|die Fake News, die Ente (ugs.)', 'verificare le informazioni|Informationen überprüfen',
    'la fonte|die Quelle', 'il/la giornalista|der/die Journalist/-in', 'il reportage|die Reportage', 'l\'intervista (f.)|das Interview', 'l\'editoriale (m.)|der Leitartikel',
    'gli ascolti (pl.)|die Einschaltquoten', 'l\'emittente (f.)|der Sender', 'trasmettere in diretta|live übertragen', 'i social network (pl.)|die sozialen Netzwerke', 'l\'algoritmo (m.)|der Algorithmus',
    'la privacy|die Privatsphäre, der Datenschutz', 'il/la follower|der/die Follower/-in', 'virale|viral', 'la pubblicità|die Werbung', 'lo spot|der Werbespot',
    'la libertà di stampa|die Pressefreiheit', 'la censura|die Zensur', 'riferire (-isco)|berichten', 'l\'abbonato / l\'abbonata|der/die Abonnent/-in', 'la disinformazione|die Desinformation',
  ]],
];

const C1: Topic[] = [
  [1, 'Recht & Verwaltung', [
    'l\'istanza (f.)|der Antrag, die Eingabe', 'sbrigare (una pratica)|erledigen, bearbeiten (Amtsvorgang)', 'la pratica|der Behördenvorgang, die Formalität', 'il termine|die Frist', 'scadere|ablaufen (Frist, Dokument)',
    'la normativa|die Vorschriften', 'il regolamento|die Verordnung, die Ordnung', 'vigente|geltend, in Kraft', 'abrogare|aufheben (Gesetz)', 'la causa (legale)|die Klage, der Rechtsstreit',
    'citare in giudizio|verklagen, vor Gericht laden', 'l\'avvocato / l\'avvocata|der Anwalt / die Anwältin', 'il processo|der Prozess', 'il tribunale|das Gericht', 'la sentenza|das Urteil',
    'ricorrere in appello|Berufung einlegen', 'l\'imputato / l\'imputata|der/die Angeklagte', 'assolvere|freisprechen', 'la multa|das Bußgeld, der Strafzettel', 'il certificato di residenza|die Meldebescheinigung',
    'l\'attestato (m.)|die Bescheinigung', 'la firma|die Unterschrift', 'il funzionario / la funzionaria|der Beamte / die Beamtin', 'la sovvenzione|der Zuschuss', 'il ricorso|der Einspruch, das Rechtsmittel',
  ]],
  [2, 'Psychologie & Verhalten', [
    'l\'autostima (f.)|das Selbstwertgefühl', 'l\'empatia (f.)|die Empathie', 'il comportamento|das Verhalten', 'la frustrazione|die Frustration', 'lo sfinimento|die völlige Erschöpfung',
    'lo stress cronico|der Dauerstress', 'la resilienza|die Resilienz', 'il pregiudizio|das Vorurteil', 'la timidezza|die Schüchternheit', 'l\'ansia (f.)|die Angst, die innere Unruhe',
    'l\'attaccamento (m.)|die (emotionale) Bindung', 'il tratto caratteriale|der Charakterzug', 'reprimere|unterdrücken', 'sfogarsi|sich Luft machen', 'l\'autocontrollo (m.)|die Selbstbeherrschung',
    'la motivazione intrinseca|die intrinsische Motivation', 'la distorsione cognitiva|die kognitive Verzerrung, der Denkfehler', 'la terapia|die Therapie', 'il legame|die Bindung, das Band', 'avere alti e bassi|Höhen und Tiefen haben',
    'sentirsi sopraffatto/-a|sich überfordert fühlen', 'porre dei limiti|Grenzen setzen', 'la colpa|die Schuld', 'il rimorso|die Reue, der Gewissensbiss', 'l\'invidia (f.)|der Neid',
  ]],
  [3, 'Wissenschaft & Forschung', [
    'il metodo scientifico|die wissenschaftliche Methode', 'il quadro teorico|der theoretische Rahmen', 'la variabile|die Variable', 'il gruppo di controllo|die Kontrollgruppe', 'l\'esito (m.)|das Ergebnis, der Ausgang',
    'confutare|widerlegen', 'corroborare|bestätigen, erhärten', 'la revisione tra pari|das Peer-Review', 'la rivista scientifica|die Fachzeitschrift', 'l\'articolo scientifico (m.)|der Fachartikel',
    'citare|zitieren', 'il plagio|das Plagiat', 'la borsa di ricerca|das Forschungsstipendium', 'il dottorato|die Promotion', 'la tesi di dottorato|die Doktorarbeit',
    'il dottorando / la dottoranda|der Doktorand / die Doktorandin', 'l\'intelligenza artificiale (f.)|die künstliche Intelligenz', 'l\'ingegneria genetica (f.)|die Gentechnik', 'il bias di conferma|der Bestätigungsfehler', 'replicare uno studio|eine Studie wiederholen',
    'attendibile|zuverlässig, glaubwürdig', 'empirico/-a|empirisch', 'la correlazione|die Korrelation', 'la causalità|die Kausalität', 'la divulgazione scientifica|die Wissenschaftsvermittlung',
  ]],
  [4, 'Wirtschaft & Globalisierung', [
    'la globalizzazione|die Globalisierung', 'la delocalizzazione|die Produktionsverlagerung', 'la catena di approvvigionamento|die Lieferkette', 'il libero scambio|der Freihandel', 'il dazio|der Zoll (Abgabe)',
    'l\'inflazione (f.)|die Inflation', 'la recessione|die Rezession', 'il prodotto interno lordo (PIL)|das Bruttoinlandsprodukt', 'il debito pubblico|die Staatsverschuldung', 'il disavanzo|das Defizit',
    'la Borsa|die Börse', 'l\'azione (f.)|die Aktie', 'l\'azionista (m./f.)|der Aktionär / die Aktionärin', 'la multinazionale|der multinationale Konzern', 'la fusione|die Fusion',
    'la domanda e l\'offerta|Angebot und Nachfrage', 'il precariato|die prekäre Beschäftigung', 'il divario salariale|das Lohngefälle', 'il potere d\'acquisto|die Kaufkraft', 'il consumo consapevole|der bewusste Konsum',
    'l\'economia sommersa (f.)|die Schattenwirtschaft', 'l\'evasione fiscale (f.)|die Steuerhinterziehung', 'il commercio equo e solidale|der faire Handel', 'la materia prima|der Rohstoff', 'ripercuotersi su|sich auswirken auf',
  ]],
  [5, 'Sprache & Identität', [
    'la lingua madre|die Muttersprache', 'il bilinguismo|die Zweisprachigkeit', 'il dialetto|der Dialekt', 'l\'accento (m.)|der Akzent', 'il prestito linguistico|das Lehnwort',
    'l\'anglicismo (m.)|der Anglizismus', 'il gergo|der Jargon', 'il registro|das Register (Sprache)', 'l\'identità (f.)|die Identität', 'il senso di appartenenza|das Zugehörigkeitsgefühl',
    'il radicamento|die Verwurzelung', 'lo sradicamento|die Entwurzelung', 'la diaspora|die Diaspora', 'la lingua coufficiale|die kooffizielle Sprache', 'il multiculturalismo|der Multikulturalismus',
    'lo stereotipo|das Stereotyp', 'il luogo comune|der Gemeinplatz, das Klischee', 'il linguaggio inclusivo|die gendergerechte Sprache', 'la norma linguistica|die Sprachnorm', 'l\'Accademia della Crusca (f.)|die Accademia della Crusca (italienische Sprachakademie)',
    'la sfumatura|die Nuance', 'precisare|präzisieren, klarstellen', 'il malinteso|das Missverständnis', 'la convivenza|das Zusammenleben', 'la commistione|die Vermischung',
  ]],
];

const C2: Topic[] = [
  [1, 'Literatur & Ästhetik', [
    'il narratore onnisciente / la narratrice onnisciente|allwissende/-r Erzähler/-in', 'il punto di vista|die Erzählperspektive', 'la trama|die Handlung', 'il finale aperto|das offene Ende', 'l\'analessi (f.)|die Rückblende',
    'il monologo interiore|der innere Monolog', 'la verosimiglianza|die Wahrscheinlichkeit, Glaubwürdigkeit (literarisch)', 'il realismo magico|der magische Realismus', 'il verso|der Vers', 'la strofa|die Strophe',
    'l\'assonanza (f.)|die Assonanz, der Halbreim', 'il sonetto|das Sonett', 'il saggio|der Essay', 'la prosa|die Prosa', 'la metafora|die Metapher',
    'il leitmotiv|das Leitmotiv', 'il canone letterario|der literarische Kanon', 'l\'avanguardia (f.)|die Avantgarde', 'barocco/-a|barock, überladen', 'laconico/-a|lakonisch, wortkarg',
    'ampolloso/-a|schwülstig', 'suggestivo/-a|stimmungsvoll, anregend', 'l\'ambiguità (f.)|die Mehrdeutigkeit', 'la visione del mondo|die Weltanschauung', 'l\'inquietudine (f.)|die Unruhe, das Unbehagen',
  ]],
  [2, 'Debatte & Denken', [
    'la premessa|die Prämisse', 'la fallacia|der Fehlschluss', 'l\'argomento d\'autorità (m.)|das Autoritätsargument', 'la contraddizione|der Widerspruch', 'smentire (-isco)|dementieren, widerlegen',
    'la replica|die Erwiderung', 'addurre un argomento|ein Argument anführen', 'sostenere|vertreten (These)', 'la presa di posizione|die Stellungnahme', 'il dilemma etico|das ethische Dilemma',
    'l\'etica (f.)|die Ethik', 'la morale|die Moral', 'il libero arbitrio|der freie Wille', 'lo scetticismo|die Skepsis', 'il relativismo|der Relativismus',
    'la falsificabilità|die Falsifizierbarkeit', 'in modo inequivocabile|unmissverständlich, eindeutig', 'inconfutabile|unwiderlegbar', 'discutibile|fragwürdig, strittig', 'categorico/-a|kategorisch',
    'ridimensionare un\'affermazione|eine Aussage relativieren', 'mettere in dubbio|in Frage stellen', 'in fin dei conti|letzten Endes', 'in nome di|im Namen, um … willen', 'con il pretesto di|unter dem Vorwand',
  ]],
  [3, 'Umgangssprache & Humor', [
    'sgobbare (ugs.)|schuften', 'il lavoretto|der (kleine) Job', 'fico/-a (ugs.)|cool', 'rimanere a bocca aperta|staunen, baff sein', 'la grana (ugs.)|die Kohle (Geld)',
    'l\'amicone / l\'amicona (ugs.)|Kumpel, dicke/-r Freund/-in', 'essere nei casini (ugs.)|in der Klemme stecken', 'essere giù di corda|niedergeschlagen sein', 'abbuffarsi di|sich vollstopfen mit', 'essere una palla (ugs.)|stinklangweilig sein',
    'rovinare l\'atmosfera|die Stimmung verderben', 'passare il segno|zu weit gehen', 'non chiudere occhio|kein Auge zutun', 'crollare (ugs.)|auf der Stelle einschlafen, umfallen', 'essere fuori di testa (ugs.)|verrückt sein',
    'essere una forza (ugs.)|unglaublich sein, klasse sein', 'la barzelletta|der Witz', 'il gioco di parole|das Wortspiel', 'l\'ironia (f.)|die Ironie', 'il sarcasmo|der Sarkasmus',
    'prendere qualcosa alla leggera|etwas auf die leichte Schulter nehmen', 'fare ridere|zum Lachen bringen', 'ridere a crepapelle|sich kranklachen, lauthals lachen', 'il doppio senso|die Doppeldeutigkeit', 'l\'arguzia (f.)|der geistreiche Witz, die Schlagfertigkeit',
  ]],
  [4, 'Italianità & Varietäten', [
    'la gorgia toscana|die toskanische Hauchung (c wie h)', 'il raddoppiamento fonosintattico|die Verdopplung des Anlautkonsonanten', 'l\'Accademia della Crusca (f.)|die Accademia della Crusca (Sprachakademie in Florenz)', 'il regionalismo|der Regionalismus', 'il sommo poeta|der größte Dichter (Dante)',
    'il natel (Svizzera)|das Handy', 'la riservazione (Svizzera)|die Reservierung', 'l\'azione (f., Svizzera)|das Sonderangebot', 'la gruccia (Toscana)|der Kleiderbügel', 'comandare (Svizzera)|bestellen (Ware, Essen)',
    'il babbo (Toscana)|der Papa', 'l\'anguria (f., Nord)|die Wassermelone', 'daje (Roma)|los, komm schon!', 'garbare (Toscana)|gefallen, zusagen', 'mo (Centro-Sud)|jetzt, gerade',
    'il guaglione / la guagliona (Napoli)|Junge/Mädchen', 'il romanesco|das Romanesco (römischer Dialekt)', 'il ladino|das Ladinische', 'il friulano|das Friaulische', 'il tabarchino|das Tabarchinische (ligurischer Dialekt auf Sardinien)',
    'la minoranza linguistica|die sprachliche Minderheit', 'il fiorentino|das Florentinische', 'la questione della lingua|der Sprachenstreit (Welches Italienisch soll gelten?)', 'la varietà standard|die Standardvarietät', 'il sostrato|das Substrat (Sprachwissenschaft)',
  ]],
];

export const ADVANCED_VOCAB: VocabItem[] = [...build('B2', 'b2k', B2), ...build('C1', 'c1k', C1), ...build('C2', 'c2k', C2)];
