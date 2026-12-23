import type { VocabItem } from '../../types';
import { build } from './b1';

/**
 * Wortschatz-Erweiterung B1–C2 (eigene Auswahl). Gleiche Themen/Einheiten wie b1.ts/advanced.ts,
 * id-Präfix b1x usw. – Wörter, die es schon gibt, filtert vocab/index.ts heraus.
 */
type Topic = [unit: number, topic: string, words: string[]];

const B1X: Topic[] = [
  [1, 'Bildung & Lernen', [
    'l\'alunno / l\'alunna|Schüler/-in', 'l\'anno scolastico (m.)|das Schuljahr', 'la valutazione|die Bewertung', 'l\'esame finale (m.)|die Abschlussprüfung', 'gli appunti (pl.)|die Mitschrift, die Notizen',
    'prendere appunti|mitschreiben', 'la ricerca|die Recherche, die Forschung', 'il lavoro di gruppo|die Gruppenarbeit', 'la presentazione|das Referat, die Präsentation', 'la scadenza|die Abgabefrist, das Ablaufdatum',
    'consegnare|abgeben', 'la traduzione|die Übersetzung', 'il dubbio|der Zweifel, die Frage', 'chiarire un dubbio (-isco)|eine Unklarheit beseitigen', 'la facoltà|die Fakultät',
    'il master|der Master (Aufbaustudium)', 'lo scambio|der Austausch', 'la residenza universitaria|das Studentenwohnheim', 'imparare a memoria|auswendig lernen', 'la motivazione|die Motivation',
  ]],
  [2, 'Geografie & Umwelt', [
    'la scogliera|die Klippe, die Felsküste', 'l\'altopiano (m.)|die Hochebene', 'la valle|das Tal', 'la palude|der Sumpf', 'il deserto|die Wüste',
    'la giungla|der Dschungel', 'il ghiaccio|das Eis (gefroren)', 'umido/-a|feucht', 'secco/-a|trocken', 'la temperatura|die Temperatur',
    'il paesaggio|die Landschaft', 'la natura|die Natur', 'l\'ecosistema (m.)|das Ökosystem', 'proteggere|schützen', 'la raccolta differenziata|die Mülltrennung',
    'il bidone|die (Müll-)Tonne', 'il campo|das Feld', 'il borgo|das (alte) Dorf, der Ortskern', 'la biodiversità|die Artenvielfalt', 'il vulcano|der Vulkan',
  ]],
  [3, 'Freundschaft & Beziehungen', [
    'trovarsi bene con qualcuno|sich mit jemandem wohlfühlen', 'la fedeltà|die Treue', 'confidarsi con qualcuno|sich jemandem anvertrauen', 'arrabbiarsi|sich ärgern, wütend werden', 'fare pace|sich (wieder) vertragen',
    'voler bene a qualcuno|jemanden lieb haben', 'il coinquilino / la coinquilina|Mitbewohner/-in', 'il compagno / la compagna|der/die (Lebens-)Partner/-in', 'innamorato/-a|verliebt', 'il fidanzamento|die Verlobung',
    'le nozze (pl.)|die Hochzeit', 'fidanzarsi con|sich verloben mit', 'l\'anniversario di matrimonio (m.)|der Hochzeitstag', 'la gentilezza|die Freundlichkeit', 'frequentare|verkehren mit; (regelmäßig) besuchen',
    'la discussione|die Diskussion, die Auseinandersetzung', 'chiarirsi (-isco)|sich aussprechen', 'il malinteso|das Missverständnis', 'fedele|treu', 'affidabile|zuverlässig',
  ]],
  [4, 'Lebensphasen & Biografie', [
    'la data di nascita|das Geburtsdatum', 'la nascita|die Geburt', 'il giocattolo|das Spielzeug', 'la pubertà|die Pubertät', 'giovanile|jugendlich',
    'maturo/-a|reif', 'invecchiare|altern, alt werden', 'il pensionato / la pensionata|Rentner/-in', 'la svolta|die Wende, der Wendepunkt', 'la crescita|das Wachstum',
    'trasferirsi (-isco)|(an einen anderen Ort) ziehen', 'indipendente|unabhängig, selbstständig', 'avere figli|Kinder haben, Kinder bekommen', 'la fase|die Phase', 'il diario|das Tagebuch',
    'ricordarsi di|sich erinnern an', 'morire|sterben', 'la morte|der Tod', 'il/la nipote|Enkel/-in; Neffe/Nichte', 'la generazione|die Generation',
  ]],
  [5, 'Wünsche & Pläne', [
    'l\'avventura (f.)|das Abenteuer', 'avverarsi|wahr werden', 'il progetto|das Projekt, das Vorhaben', 'l\'aspettativa (f.)|die Erwartung', 'darsi da fare|sich ins Zeug legen',
    'il proposito|der Vorsatz', 'farsi illusioni|sich falsche Hoffnungen machen', 'la curiosità|die Neugier', 'mettere da parte|zur Seite legen, zurücklegen', 'non vedere l\'ora di|es kaum erwarten können',
    'augurarsi che|hoffen, sich wünschen, dass', 'magari|wenn doch nur; vielleicht', 'pianificare|planen', 'il piano|der Plan; das Stockwerk', 'cambiare vita|sein Leben ändern',
    'avere il coraggio di|den Mut haben zu', 'la sfida|die Herausforderung', 'riuscire a|schaffen, gelingen', 'la lista dei desideri|die Wunschliste', 'l\'occasione (f.)|die Gelegenheit',
  ]],
  [6, 'Medien & Meinung', [
    'il quotidiano|die Tageszeitung', 'l\'attualità (f.)|das aktuelle Geschehen', 'la prima pagina|die Titelseite', 'il redattore / la redattrice|Redakteur/-in', 'intervistare|interviewen',
    'la piattaforma|die Plattform', 'pubblicare|veröffentlichen', 'condividere|teilen', 'il giudizio|das Urteil', 'l\'opinione (f.)|die Meinung',
    'dare ragione a qualcuno|jemandem recht geben', 'secondo me|meiner Meinung nach', 'credere che|glauben, dass', 'non essere sicuro/-a che|nicht sicher sein, dass', 'diffondere|verbreiten',
    'informarsi|sich informieren', 'attendibile|glaubwürdig, verlässlich', 'il canale|der Sender, der Kanal', 'la trasmissione|die Sendung', 'la pubblicità|die Werbung',
  ]],
  [7, 'Gesundes Leben', [
    'la dieta mediterranea|die Mittelmeerkost', 'allenarsi|trainieren', 'la vita sedentaria|die sitzende Lebensweise', 'stressato/-a|gestresst', 'riposarsi|sich ausruhen',
    'il sonno|der Schlaf', 'il benessere|das Wohlbefinden', 'smettere di fumare|mit dem Rauchen aufhören', 'il sovrappeso|das Übergewicht', 'il peso|das Gewicht',
    'pesarsi|sich wiegen', 'integrale|Vollkorn-', 'le calorie (pl.)|die Kalorien', 'la porzione|die Portion', 'l\'emicrania (f.)|die Migräne',
    'la tosse|der Husten', 'il termometro|das Thermometer', 'il farmaco|das Arzneimittel', 'la visita medica|die ärztliche Untersuchung', 'sentirsi bene|sich wohlfühlen',
  ]],
  [8, 'Technologie', [
    'il tablet|das Tablet', 'lo smartphone|das Smartphone', 'digitare|eintippen', 'il cursore|der Cursor', 'il link|der Link',
    'caricare|hochladen, laden', 'le impostazioni (pl.)|die Einstellungen', 'il nome utente|der Benutzername', 'la notifica|die Benachrichtigung (Handy)', 'aggiornare|aktualisieren',
    'la batteria|der Akku, die Batterie', 'mettere in carica il cellulare|das Handy laden', 'la presa|die Steckdose', 'la connessione|die Verbindung', 'la posta elettronica|die E-Mail (als Dienst)',
    'la cartella|der Ordner; die Schultasche', 'la memoria|der Speicher; das Gedächtnis', 'il cestino|der Papierkorb', 'digitale|digital', 'la fotocamera|die Kamera (Fotos)',
  ]],
  [9, 'Gesellschaft & Bewertung', [
    'è giusto che|es ist gerecht, dass', 'è ingiusto che|es ist ungerecht, dass', 'è logico che|es ist logisch, dass', 'è un peccato che|es ist schade, dass', 'è incredibile che|es ist unglaublich, dass',
    'il problema|das Problem', 'la soluzione|die Lösung', 'il compromesso|der Kompromiss', 'lo svantaggio|der Nachteil', 'l\'associazione (f.)|der Verein, der Verband',
    'l\'uguaglianza (f.)|die Gleichheit', 'la tolleranza|die Toleranz', 'il rispetto|der Respekt', 'la convivenza|das Zusammenleben', 'il quartiere|das (Stadt-)Viertel',
    'il vicino / la vicina|Nachbar/-in', 'la tradizione|die Tradition', 'l\'usanza (f.)|der Brauch', 'migliorare|(sich) verbessern', 'peggiorare|(sich) verschlechtern',
  ]],
];

const B1Y: Topic[] = [
  [2, 'Reisen & Verkehr', [
    'il biglietto di andata e ritorno|die Hin- und Rückfahrkarte', 'la banchina|der Bahnsteig', 'il binario|das Gleis', 'il ritardo|die Verspätung', 'perdere il treno|den Zug verpassen',
    'la coincidenza (treno)|der Anschluss (Zug)', 'cambiare treno|umsteigen (Zug)', 'l\'ingorgo (m.)|der Stau', 'il distributore di benzina|die Tankstelle', 'il pedaggio|die Maut',
    'l\'autostrada (f.)|die Autobahn', 'il parcheggio|der Parkplatz', 'parcheggiare|parken', 'la patente|der Führerschein', 'la carta d\'imbarco|die Bordkarte',
    'imbarcare la valigia|den Koffer aufgeben', 'il bagaglio a mano|das Handgepäck', 'lo scalo|die Zwischenlandung', 'la sistemazione|die Unterbringung', 'l\'ostello (m.)|die Herberge, das Hostel',
  ]],
  [3, 'Wohnen & Haushalt', [
    'l\'inquilino / l\'inquilina|Mieter/-in', 'affittare|mieten, vermieten', 'il padrone di casa / la padrona di casa|Vermieter/-in; Hausherr/-in', 'la cauzione|die Kaution', 'le spese condominiali (pl.)|die Nebenkosten (Hausgemeinschaft)',
    'arredato/-a|möbliert', 'la ristrutturazione|die Renovierung, der Umbau', 'il trasloco|der Umzug', 'il riscaldamento|die Heizung', 'l\'aria condizionata (f.)|die Klimaanlage',
    'lavare i piatti|abspülen', 'fare la lavatrice|eine Maschine Wäsche waschen', 'stendere i panni|Wäsche aufhängen', 'stirare|bügeln', 'spazzare|fegen',
    'passare l\'aspirapolvere|staubsaugen', 'le faccende domestiche (pl.)|die Hausarbeit', 'l\'elettrodomestico (m.)|das Haushaltsgerät', 'il ripostiglio|der Abstellraum', 'l\'ascensore (m.)|der Aufzug',
  ]],
  [4, 'Arbeit & Beruf', [
    'cercare lavoro|Arbeit suchen', 'il posto di lavoro|der Arbeitsplatz', 'l\'orario di lavoro (m.)|die Arbeitszeit', 'lo stipendio|das Gehalt', 'guadagnare|verdienen',
    'l\'azienda (f.)|die Firma, das Unternehmen', 'il reparto|die Abteilung', 'il/la cliente|Kunde/Kundin', 'servire|bedienen, servieren; nötig sein', 'il turno|die Schicht',
    'lavorare part time|Teilzeit arbeiten', 'lavorare a tempo pieno|Vollzeit arbeiten', 'le ferie pagate (pl.)|der bezahlte Urlaub', 'il lavoratore / la lavoratrice|Arbeitnehmer/-in', 'assumere|einstellen',
    'l\'annuncio di lavoro (m.)|die Stellenanzeige', 'l\'esperienza (f.)|die Erfahrung', 'il requisito|die Voraussetzung', 'la mansione|die Aufgabe (im Beruf)', 'la sfida professionale|die berufliche Herausforderung',
  ]],
  [7, 'Gefühle & Stimmungen', [
    'essere contento/-a di|sich freuen über, froh sein', 'preoccuparsi per|sich Sorgen machen um', 'avere paura di|Angst haben vor', 'essere stufo/-a di|es satthaben', 'annoiarsi|sich langweilen',
    'commuoversi|gerührt sein', 'sentirsi sotto pressione|sich unter Druck fühlen', 'essere di buon umore|gute Laune haben', 'essere di cattivo umore|schlechte Laune haben', 'la tristezza|die Traurigkeit',
    'la gioia|die Freude', 'l\'arrabbiatura (f.)|der Ärger, der Wutanfall', 'la sorpresa|die Überraschung', 'la delusione|die Enttäuschung', 'deludere|enttäuschen',
    'orgoglioso/-a|stolz', 'nervoso/-a|nervös', 'tranquillo/-a|ruhig', 'grato/-a|dankbar', 'dare fastidio a qualcuno|jemanden stören',
  ]],
];

const B2X: Topic[] = [
  [1, 'Arbeit & Wirtschaft', [
    'il curriculum|der Lebenslauf', 'la lettera di presentazione|das Anschreiben', 'l\'offerta di lavoro (f.)|das Stellenangebot', 'il periodo di prova|die Probezeit', 'il tirocinio|das Praktikum',
    'lo/la stagista|der/die Praktikant/-in', 'l\'esperienza lavorativa (f.)|die Berufserfahrung', 'il capo|der Chef', 'il/la collega|der Kollege / die Kollegin', 'la riunione|die Besprechung',
    'la scadenza|die Frist, der Abgabetermin', 'rispettare una scadenza|eine Frist einhalten', 'il certificato medico|das Attest, die Krankschreibung', 'essere in malattia|krankgeschrieben sein', 'il congedo di maternità|der Mutterschaftsurlaub',
    'l\'orario flessibile (m.)|die Gleitzeit', 'gli straordinari (pl.)|die Überstunden', 'licenziarsi|kündigen (selbst)', 'le dimissioni (pl.)|der Rücktritt; die Kündigung (selbst)', 'il mercato del lavoro|der Arbeitsmarkt',
    'il tasso di disoccupazione|die Arbeitslosenquote', 'la crisi economica|die Wirtschaftskrise', 'il debito|die Schuld (Geld)', 'la tassa|die Steuer, die Gebühr', 'il mutuo|der Immobilienkredit, die Hypothek',
  ]],
  [2, 'Wissenschaft & Gesundheit', [
    'l\'epidemia (f.)|die Epidemie', 'la pandemia|die Pandemie', 'il virus|das Virus', 'il batterio|das Bakterium', 'il sintomo|das Symptom',
    'soffrire di|leiden an', 'l\'allergia (f.)|die Allergie', 'le analisi del sangue (pl.)|die Blutuntersuchung', 'la chirurgia|die Chirurgie', 'operare|operieren',
    'l\'anestesia (f.)|die Narkose', 'il pronto soccorso|die Notaufnahme', 'la barella|die Trage', 'l\'infermiere / l\'infermiera|der Krankenpfleger / die Krankenschwester', 'l\'ambulatorio (m.)|die Arztpraxis',
    'la genetica|die Genetik', 'l\'esperimento (m.)|das Experiment', 'l\'invenzione (f.)|die Erfindung', 'lo scienziato / la scienziata|der/die Wissenschaftler/-in', 'il risultato|das Ergebnis',
    'la teoria|die Theorie', 'controllare|überprüfen, kontrollieren', 'il benessere|das Wohlbefinden; der Wohlstand', 'la dipendenza|die Sucht, die Abhängigkeit', 'l\'ansia (f.)|die Angst, die Unruhe',
  ]],
  [3, 'Umwelt & Nachhaltigkeit', [
    'il consumo responsabile|der verantwortungsvolle Konsum', 'il commercio equo e solidale|der faire Handel', 'il prodotto biologico|das Bioprodukt', 'la plastica monouso|das Einwegplastik', 'la discarica|die Mülldeponie',
    'lo strato di ozono|die Ozonschicht', 'lo scioglimento dei ghiacci|das Abschmelzen des Eises', 'il livello del mare|der Meeresspiegel', 'la catastrofe naturale|die Naturkatastrophe', 'l\'uragano (m.)|der Hurrikan',
    'l\'ondata di caldo (f.)|die Hitzewelle', 'l\'esaurimento delle risorse (m.)|die Erschöpfung der Ressourcen', 'l\'acqua potabile (f.)|das Trinkwasser', 'sprecare|verschwenden', 'lo spreco alimentare|die Lebensmittelverschwendung',
    'la mobilità sostenibile|die nachhaltige Mobilität', 'l\'auto elettrica (f.)|das Elektroauto', 'la pista ciclabile|der Radweg', 'il trasporto pubblico|der öffentliche Verkehr', 'la sensibilizzazione|die Sensibilisierung',
    'sensibilizzare|sensibilisieren', 'l\'attivista (m./f.)|der/die Aktivist/-in', 'l\'ecosistema (m.)|das Ökosystem', 'la riserva naturale|das Naturschutzgebiet', 'il parco nazionale|der Nationalpark',
  ]],
  [4, 'Politik & Gesellschaft', [
    'il partito politico|die politische Partei', 'la campagna elettorale|der Wahlkampf', 'il candidato / la candidata|der/die Kandidat/-in', 'la maggioranza assoluta|die absolute Mehrheit', 'la coalizione|die Koalition',
    'il/la presidente|der/die Präsident/-in', 'il ministro / la ministra|der/die Minister/-in', 'il municipio|das Rathaus', 'il sindaco / la sindaca|der/die Bürgermeister/-in', 'la democrazia|die Demokratie',
    'la dittatura|die Diktatur', 'la libertà di espressione|die Meinungsfreiheit', 'i diritti umani (pl.)|die Menschenrechte', 'la discriminazione|die Diskriminierung', 'il razzismo|der Rassismus',
    'il maschilismo|der Sexismus, der Machismo', 'il femminismo|der Feminismus', 'il divario salariale|die Lohnlücke', 'il rifugiato / la rifugiata|der/die Geflüchtete', 'l\'asilo politico (m.)|das politische Asyl',
    'il confine|die Grenze', 'l\'invecchiamento della popolazione (m.)|die Überalterung der Bevölkerung', 'la natalità|die Geburtenrate', 'lo stato sociale|der Sozialstaat', 'la pensione|die Rente',
  ]],
  [5, 'Kultur & Kunst', [
    'il pittore / la pittrice|der/die Maler/-in', 'il ritratto|das Porträt', 'il paesaggio|die Landschaft; das Landschaftsbild', 'il capolavoro|das Meisterwerk', 'il Rinascimento|die Renaissance',
    'il surrealismo|der Surrealismus', 'lo scrittore / la scrittrice|der/die Schriftsteller/-in', 'il poeta / la poetessa|der/die Dichter/-in', 'la poesia|das Gedicht; die Poesie', 'il verso|der Vers',
    'il racconto|die Erzählung', 'il personaggio|die Figur', 'l\'intreccio (m.)|das Handlungsgeflecht, der Plot', 'la comparsa|der/die Statist/-in', 'la sceneggiatura|das Drehbuch',
    'l\'inquadratura (f.)|die Kameraeinstellung, der Bildausschnitt', 'il cast|die Besetzung', 'la biglietteria|die Kasse, der Kartenschalter', 'il cinema d\'essai|das Programmkino', 'l\'orchestra (f.)|das Orchester',
    'la tournée|die Tournee', 'il palco|die Bühne', 'applaudire|klatschen, applaudieren', 'il pubblico|das Publikum', 'avvincente|fesselnd, packend',
  ]],
  [6, 'Medien & Kommunikation', [
    'il quotidiano|die Tageszeitung', 'la stampa scandalistica|die Boulevardpresse', 'l\'articolo di opinione (m.)|der Meinungsartikel', 'la rubrica|die Kolumne, die Rubrik', 'il redattore / la redattrice|der/die Redakteur/-in',
    'la prima pagina|die Titelseite', 'la conferenza stampa|die Pressekonferenz', 'il comunicato|die Mitteilung', 'l\'esclusiva (f.)|die Exklusivmeldung; das Exklusivrecht', 'diffondere|verbreiten',
    'la propaganda|die Propaganda', 'citare|zitieren', 'l\'influencer (m./f.)|der/die Influencer/-in', 'l\'utente (m./f.)|der/die Nutzer/-in', 'di tendenza|angesagt, im Trend',
    'spopolare|viral gehen, der Renner sein', 'l\'intelligenza artificiale (f.)|die künstliche Intelligenz', 'l\'informativa sulla privacy (f.)|die Datenschutzerklärung', 'i dati personali (pl.)|die persönlichen Daten', 'l\'inserzione (f.)|die Anzeige, das Inserat',
    'il podcast|der Podcast', 'l\'ascoltatore / l\'ascoltatrice|der/die Hörer/-in', 'mandare in onda|ausstrahlen, senden', 'oscurare|sperren, verdunkeln (Website, Sender)', 'il/la corrispondente|der/die Korrespondent/-in',
  ]],
];

const B2Y: Topic[] = [
  [1, 'Charakter & Verhalten', [
    'ambizioso/-a|ehrgeizig', 'perfezionista|perfektionistisch', 'distratto/-a|zerstreut', 'testardo/-a|stur', 'comprensivo/-a|verständnisvoll',
    'esigente|anspruchsvoll', 'avaro/-a|geizig', 'generoso/-a|großzügig', 'maleducato/-a|unhöflich, schlecht erzogen', 'ragionevole|vernünftig',
    'ingenuo/-a|naiv', 'furbo/-a|schlau, gerissen', 'presuntuoso/-a|eingebildet', 'umile|bescheiden, demütig', 'pettegolo/-a|klatschsüchtig',
    'lamentarsi di|sich beschweren über', 'vantarsi di|angeben mit', 'mentire|lügen', 'scusarsi|sich entschuldigen', 'mantenere la parola|sein Wort halten',
  ]],
  [4, 'Stadt & Wohnen', [
    'la gentrificazione|die Gentrifizierung', 'il centro storico|die Altstadt', 'la periferia|der Stadtrand', 'la casa vacanze|die Ferienwohnung', 'lo sfratto|die Zwangsräumung',
    'il prezzo delle case|die Wohnungspreise', 'la bolla immobiliare|die Immobilienblase', 'l\'agenzia immobiliare (f.)|das Immobilienbüro', 'l\'inquilino / l\'inquilina|der/die Mieter/-in', 'la zona pedonale|die Fußgängerzone',
    'il rumore|der Lärm, das Geräusch', 'l\'inquinamento acustico (m.)|die Lärmbelästigung', 'l\'area verde (f.)|die Grünfläche', 'il quartiere operaio|das Arbeiterviertel', 'l\'urbanistica (f.)|die Stadtplanung',
    'l\'alloggio a prezzi accessibili (m.)|der bezahlbare Wohnraum', 'condividere un appartamento|in einer WG wohnen', 'l\'esodo rurale (m.)|die Landflucht', 'le aree interne (pl.)|das abgelegene Binnenland (Italiens)', 'l\'infrastruttura (f.)|die Infrastruktur',
  ]],
  [5, 'Reisen & Tourismus', [
    'il turismo di massa|der Massentourismus', 'il turismo rurale|der Landtourismus', 'la meta|das Reiseziel', 'il viaggiatore / la viaggiatrice|der/die Reisende', 'l\'alta stagione (f.)|die Hochsaison',
    'la bassa stagione|die Nebensaison', 'il tutto incluso|das All-inclusive', 'la gita fuori porta|der Ausflug ins Grüne', 'visitare i monumenti|Sehenswürdigkeiten besichtigen', 'l\'attrazione turistica (f.)|die Touristenattraktion',
    'il percorso|die Route, die Strecke', 'viaggiare zaino in spalla|mit dem Rucksack reisen', 'lo shock culturale|der Kulturschock', 'adattarsi a|sich anpassen an', 'il reclamo|die Reklamation, die Beschwerde',
    'il rimborso|die Rückerstattung', 'disdire|stornieren, absagen', 'la prenotazione|die Reservierung', 'l\'assicurazione di viaggio (f.)|die Reiseversicherung', 'la guida turistica|der/die Reiseführer/-in',
  ]],
  [6, 'Verben & Wendungen B2', [
    'portare a termine|zu Ende bringen, durchführen', 'tenere conto di|berücksichtigen', 'dare il via a|in Gang setzen, starten', 'dare per scontato|als selbstverständlich ansehen', 'far fronte a|bewältigen, aufkommen für',
    'trarre vantaggio da|Nutzen ziehen aus', 'prendere provvedimenti|Maßnahmen ergreifen', 'rendere noto|bekannt geben', 'mettere in luce|deutlich machen, ans Licht bringen', 'dare la colpa a|die Schuld geben',
    'rendersi conto di|merken, sich klar werden über', 'porre l\'accento su|betonen, den Schwerpunkt legen auf', 'fare il bastian contrario|aus Prinzip widersprechen', 'avere luogo|stattfinden', 'acquistare importanza|an Bedeutung gewinnen',
    'cavarsela|zurechtkommen, es schaffen', 'avere un vuoto di memoria|ein Blackout haben', 'essere sul punto di|kurz davor sein', 'in seguito a|infolge', 'alla lunga|auf lange Sicht',
  ]],
];

const C1X: Topic[] = [
  [1, 'Recht & Verwaltung', [
    'la burocrazia|die Bürokratie', 'la richiesta|der Antrag, das Gesuch', 'fare domanda|einen Antrag stellen, sich bewerben', 'il termine di presentazione|die Einreichungsfrist', 'il modulo|das Formular',
    'compilare|ausfüllen', 'il pubblico ufficiale|der Amtsträger', 'lo sportello|der Schalter', 'l\'autocertificazione (f.)|die Eigenerklärung (statt amtlicher Bescheinigung)', 'la notifica|die Zustellung, der Bescheid',
    'la marca da bollo|die Gebührenmarke, die Stempelmarke', 'presentare ricorso|Einspruch einlegen', 'la denuncia|die Anzeige (bei der Polizei)', 'denunciare|anzeigen, anprangern', 'il notaio / la notaia|der Notar / die Notarin',
    'l\'udienza (f.)|die Gerichtsverhandlung', 'il/la giudice|der Richter / die Richterin', 'la condanna|die Verurteilung', 'il reato|die Straftat', 'l\'ammenda (f.)|die Geldstrafe',
    'il contratto di locazione|der Mietvertrag', 'la clausola|die Klausel', 'scaduto/-a|abgelaufen', 'il decreto legge|das Gesetzesdekret, die Notverordnung', 'in virtù di|kraft, aufgrund',
  ]],
  [2, 'Psychologie & Verhalten', [
    'la fiducia in sé stessi|das Selbstvertrauen', 'immedesimarsi in|sich hineinversetzen in', 'la suggestione|die Suggestion, die Einbildung', 'il preconcetto|die vorgefasste Meinung', 'l\'insoddisfazione (f.)|die Unzufriedenheit',
    'la capacità di adattamento|die Anpassungsfähigkeit', 'la stanchezza cronica|die chronische Müdigkeit', 'la sindrome da burnout|das Burn-out-Syndrom', 'la seduta|die Sitzung (z. B. Therapie)', 'lo psicologo / la psicologa|der Psychologe / die Psychologin',
    'rimuovere|verdrängen; entfernen', 'confidarsi con|sich anvertrauen', 'il senso di colpa|das Schuldgefühl', 'il rimpianto|das Bedauern (über Versäumtes)', 'la vergogna|die Scham',
    'vergognarsi di|sich schämen für', 'l\'insicurezza (f.)|die Unsicherheit', 'l\'impulsività (f.)|die Impulsivität', 'l\'atteggiamento (m.)|die Haltung, die Einstellung', 'la condotta|das Verhalten, die Führung (formell)',
    'la forza di volontà|die Willenskraft', 'l\'affetto (m.)|die Zuneigung', 'la percezione|die Wahrnehmung', 'l\'inconscio (m.)|das Unbewusste', 'la mania|die Marotte, der Tick',
  ]],
  [3, 'Wissenschaft & Forschung', [
    'la sperimentazione|die Erprobung, der Versuch', 'il presupposto|die Voraussetzung, die Annahme', 'lo stato della ricerca|der Forschungsstand', 'il campione rappresentativo|die repräsentative Stichprobe', 'la costante|die Konstante',
    'la fallacia|der Fehlschluss, der Trugschluss', 'la comunità scientifica|die Fachwelt, die Wissenschaftsgemeinde', 'la pubblicazione|die Veröffentlichung', 'la tesi di laurea|die Studienabschlussarbeit', 'il laureando / la laureanda|der Examenskandidat / die Examenskandidatin',
    'il bando di concorso|die Ausschreibung (Wettbewerb, Stelle)', 'il finanziamento|die Finanzierung', 'il saggio|der Essay, die Abhandlung', 'la riproducibilità|die Reproduzierbarkeit', 'smentire (-isco)|dementieren, widerlegen',
    'avvalorare|untermauern, stützen', 'dedurre|schließen, ableiten', 'la conclusione|die Schlussfolgerung', 'l\'evidenza scientifica (f.)|der wissenschaftliche Nachweis, die Evidenz', 'significativo/-a|signifikant, bedeutsam',
    'il risultato rilevante|der wichtige Befund', 'il brevetto|das Patent', 'il divulgatore / la divulgatrice|der Wissenschaftsvermittler / die Wissenschaftsvermittlerin', 'interdisciplinare|interdisziplinär', 'sperimentale|experimentell',
  ]],
  [4, 'Wirtschaft & Globalisierung', [
    'delocalizzare|(die Produktion) ins Ausland verlagern', 'il fornitore / la fornitrice|der Lieferant / die Lieferantin', 'la società per azioni (S.p.A.)|die Aktiengesellschaft', 'lo scambio commerciale|der Handelsaustausch', 'l\'embargo (m.)|das Embargo',
    'l\'esportazione (f.)|der Export', 'l\'importazione (f.)|der Import', 'il reddito pro capite|das Pro-Kopf-Einkommen', 'il costo della vita|die Lebenshaltungskosten', 'la ripresa economica|die wirtschaftliche Erholung',
    'la crescita economica|das Wirtschaftswachstum', 'la disuguaglianza di reddito|die Einkommensungleichheit', 'il lavoro a chiamata|die Arbeit auf Abruf', 'il lavoro nero|die Schwarzarbeit', 'il paradiso fiscale|die Steueroase',
    'l\'elusione fiscale (f.)|die Steuerumgehung', 'il consumatore / la consumatrice|der Verbraucher / die Verbraucherin', 'la quota di mercato|der Marktanteil', 'il mercato azionario|der Aktienmarkt', 'l\'obbligazione (f.)|die Anleihe; die Verpflichtung',
    'il risparmiatore / la risparmiatrice|der Sparer / die Sparerin', 'la cessione|die Abtretung, die Veräußerung', 'il fallimento|der Bankrott; das Scheitern', 'il semilavorato|das Halbfabrikat', 'il commercio elettronico|der Onlinehandel',
  ]],
  [5, 'Sprache & Identität', [
    'la seconda lingua|die Zweitsprache', 'la diglossia|die Diglossie (Nebeneinander zweier Sprachformen)', 'la lingua ufficiale|die Amtssprache', 'il vernacolo|die örtliche Mundart', 'la cadenza|der Tonfall, die Sprachmelodie',
    'il calco|die Lehnübersetzung', 'il latinismo|der Latinismus', 'il neologismo|der Neologismus', 'il linguaggio giovanile|die Jugendsprache', 'il lessico|der Wortschatz',
    'l\'identità culturale (f.)|die kulturelle Identität', 'le radici (pl.)|die Wurzeln', 'l\'emigrazione (f.)|die Auswanderung', 'la generalizzazione|die Verallgemeinerung', 'la minoranza|die Minderheit',
    'la pluralità|die Vielfalt, die Vielzahl', 'l\'assimilazione (f.)|die Assimilation', 'la terra d\'origine|das Herkunftsland, die Heimat', 'l\'estraneità (f.)|die Fremdheit', 'la lingua minoritaria|die Minderheitensprache',
    'la questione della lingua|die (italienische) Sprachenfrage', 'la norma|die Norm', 'l\'uso (m.)|der Gebrauch', 'il femminile professionale|die weibliche Berufsbezeichnung', 'la varietà|die Varietät; die Vielfalt',
  ]],
];

const C1Y: Topic[] = [
  [1, 'Verben (gehoben)', [
    'affrontare|angehen, behandeln', 'comportare|mit sich bringen, zur Folge haben', 'snellire (-isco)|vereinfachen, beschleunigen (Abläufe)', 'attenuare|abschwächen, dämpfen', 'implicare|beinhalten, bedeuten',
    'ricoprire (una carica)|bekleiden (Amt)', 'scatenare|auslösen, entfesseln', 'debellare|ausrotten, besiegen (Krankheit)', 'promuovere|fördern', 'garantire (-isco)|garantieren',
    'dare impulso a|vorantreiben, ankurbeln', 'compromettere|beeinträchtigen, gefährden', 'alleviare|lindern', 'sollevare (una questione)|aufwerfen, zur Sprache bringen', 'favorire (-isco)|begünstigen',
    'reperire (-isco)|beschaffen, auffinden', 'rettificare|berichtigen', 'suscitare|hervorrufen, wecken', 'ledere|verletzen (Recht, Ehre)', 'addurre|ins Feld führen (Argument)',
  ]],
  [2, 'Gefühle & Nuancen', [
    'lo struggimento|die schmerzliche Sehnsucht', 'la nostalgia|die Nostalgie, das Heimweh', 'l\'inquietudine (f.)|die Unruhe', 'il magone|der Kloß im Hals, der Kummer', 'il rancore|der Groll',
    'il livore|die Missgunst, die Gehässigkeit', 'il disprezzo|die Verachtung', 'la tenerezza|die Zärtlichkeit', 'l\'entusiasmo (m.)|die Begeisterung', 'il disagio|das Unbehagen',
    'travolto/-a|überwältigt, mitgerissen', 'sconcertato/-a|bestürzt, verwirrt', 'rassegnato/-a|resigniert', 'indignato/-a|empört', 'commosso/-a|gerührt',
    'sollevato/-a|erleichtert', 'restio/-a|abgeneigt, widerwillig', 'emozionato/-a|aufgeregt, voller Vorfreude', 'apatico/-a|teilnahmslos', 'euforico/-a|euphorisch',
  ]],
  [5, 'Adjektive & Adverbien', [
    'imprescindibile|unverzichtbar', 'ineludibile|unumgänglich', 'pertinente|zutreffend, sachbezogen', 'esaustivo/-a|erschöpfend, gründlich', 'stringato/-a|knapp, kurz gefasst',
    'ambiguo/-a|mehrdeutig', 'inoppugnabile|unanfechtbar, schlagend', 'controverso/-a|umstritten', 'effimero/-a|vergänglich', 'incipiente|beginnend',
    'graduale|allmählich', 'man mano|nach und nach', 'estremamente|äußerst', 'scrupolosamente|gewissenhaft, genau', 'a grandi linee|in groben Zügen',
    'per certo|mit Sicherheit (wissen)', 'anticipatamente|im Voraus', 'in nome di|im Namen von, um … willen', 'di gran lunga|bei Weitem', 'a stento|mit Mühe und Not',
  ]],
];

const C2X: Topic[] = [
  [1, 'Literatur & Ästhetik', [
    'la sineddoche|die Synekdoche (Teil für das Ganze)', 'la metonimia|die Metonymie', 'l\'iperbole (f.)|die Übertreibung', 'l\'ossimoro (m.)|das Oxymoron', 'l\'allitterazione (f.)|die Alliteration',
    'l\'io narrante (m.)|der Ich-Erzähler', 'il discorso indiretto libero|die erlebte Rede', 'il flusso di coscienza|der Bewusstseinsstrom', 'la digressione|die Abschweifung, der Exkurs', 'la prolessi|die Vorausdeutung',
    'il verismo|der Verismus (ital. Naturalismus)', 'il teatro dell\'assurdo|das absurde Theater', 'il romanzo picaresco|der Schelmenroman', 'la terzina|die Terzine, die dreizeilige Strophe', 'l\'enjambement (m.)|der Zeilensprung',
    'l\'antologia (f.)|die Anthologie, die Auswahl', 'la sospensione dell\'incredulità|die Aussetzung des Zweifels (beim Lesen)', 'il colpo di scena|die überraschende Wendung', 'l\'intertestualità (f.)|die Intertextualität', 'il tono|der Ton',
    'il sublime|das Erhabene', 'il grottesco|das Groteske', 'l\'estetica (f.)|die Ästhetik', 'il correlativo oggettivo|das objektive Korrelat (Ding als Bild eines Gefühls)', 'la prosa poetica|die poetische Prosa',
    'la saggistica|die Essayistik, die Sachliteratur', 'la cronaca|die Chronik, der Bericht',
  ]],
  [2, 'Debatte & Denken', [
    'la petizione di principio|der Zirkelschluss', 'l\'argomento ad hominem (m.)|das Ad-hominem-Argument', 'il postulato|das Postulat', 'desumere|ableiten, folgern', 'il ragionamento|die Argumentation, der Gedankengang',
    'l\'incongruenza (f.)|die Unstimmigkeit', 'il paradosso|das Paradox', 'il dilemma|das Dilemma', 'la deontologia|die Berufsethik', 'il soggettivismo|der Subjektivismus',
    'l\'agnosticismo (m.)|der Agnostizismus', 'contestare|anfechten, infrage stellen', 'puntualizzare|klarstellen, präzisieren', 'la sfumatura|die Nuance', 'confutare|widerlegen, entkräften',
    'la controreplica|die Gegenerwiderung', 'la tesi|die These', 'l\'antitesi (f.)|die Antithese', 'la sintesi|die Synthese', 'il sofisma|der Trugschluss',
    'ponderare|reiflich überlegen', 'soppesare|abwägen', 'chiudere il dibattito|die Debatte beenden', 'il nocciolo della questione|der springende Punkt', 'palesemente|offensichtlich',
    'ragion per cui|weshalb, daher', 'non a caso|nicht umsonst, nicht zufällig',
  ]],
  [3, 'Umgangssprache & Humor', [
    'averne le tasche piene|die Nase voll haben', 'fare una gaffe|ins Fettnäpfchen treten', 'essere un gioco da ragazzi|ein Kinderspiel sein', 'gettare la spugna|das Handtuch werfen', 'avere la testa fra le nuvole|mit den Gedanken woanders sein',
    'non avere peli sulla lingua|kein Blatt vor den Mund nehmen', 'infinocchiare (ugs.)|übers Ohr hauen', 'darsi una mossa (ugs.)|sich ranhalten', 'venire al dunque|auf den Punkt kommen', 'rimanere di sasso|wie versteinert sein',
    'costare un occhio della testa|ein Vermögen kosten', 'dare una mano|helfen, mit anpacken', 'avere una rotella fuori posto|nicht alle Tassen im Schrank haben', 'avere la luna storta|schlechte Laune haben', 'annoiarsi a morte|sich zu Tode langweilen',
    'andare in tilt (ugs.)|den Kopf verlieren, einen Aussetzer haben', 'sfacchinare (ugs.)|schuften, sich abrackern', 'la faticaccia (ugs.)|die Plackerei', 'i quattrini (pl., ugs.)|die Kohle, das Geld', 'gasare (ugs.)|begeistern, anstacheln',
    'la figata (ugs.)|die coole Sache', 'lo sfigato / la sfigata (ugs.)|Loser, Pechvogel', 'la barzelletta sporca|der schmutzige Witz', 'l\'umorismo nero (m.)|der schwarze Humor', 'la presa in giro|die Verarschung, der Spott',
    'dire per ridere|im Spaß sagen', 'morire dal ridere|sich kaputtlachen',
  ]],
  [4, 'Italianità & Varietäten', [
    'il volgare|die Volkssprache (im Mittelalter)', 'il purismo|der Sprachpurismus', 'la zeta sonora|das stimmhafte z', 'risciacquare i panni in Arno|seine Sprache am Florentinischen schulen', 'il veneto|das Venetische',
    'il napoletano|das Neapolitanische', 'il siciliano|das Sizilianische', 'il sardo|das Sardische', 'l\'itanglese (m.)|das mit Englisch durchsetzte Italienisch', 'il griko|das Griko (Griechisch in Süditalien)',
    'il cocomero (Centro)|die Wassermelone', 'l\'autopostale (m., Svizzera)|der Postbus', 'la cassa malati (Svizzera)|die Krankenkasse', 'il classatore (Svizzera)|der Ordner (Akten)', 'parcare (Svizzera)|parken',
    'gli schei (pl., Veneto)|das Geld', 'bellino/-a (Toscana)|hübsch, niedlich', 'ganzo/-a (Toscana)|toll, klasse', 'mica (ugs., Nord)|gar nicht, etwa', 'la schiscetta (Milano)|das mitgebrachte Mittagessen, die Lunchbox',
    'il caruggio (Genova)|die enge Gasse', 'il campiello (Venezia)|der kleine Platz', 'salire qualcosa (Sud)|etwas hochtragen', 'l\'italianità (f.)|das Italienischsein, die italienische Identität', 'la mescolanza|die Vermischung (Kulturen)',
    'la lingua minoritaria|die Minderheitensprache', 'l\'arbëresh (m.)|das Arbëresh (Albanisch in Süditalien)',
  ]],
];

const C2Y: Topic[] = [
  [2, 'Gehobener Ausdruck', [
    'eludere|umgehen, ausweichen', 'appurare|ermitteln, klären', 'succinto/-a|bündig', 'prolisso/-a|weitschweifig', 'ineffabile|unbeschreiblich',
    'acerrimo/-a|erbittert', 'vituperare|schmähen', 'incensare|beweihräuchern, in den Himmel loben', 'inficiare|beeinträchtigen, entwerten', 'ovviare a|abhelfen, beheben',
    'perentorio/-a|gebieterisch, keinen Widerspruch duldend', 'surrettizio/-a|erschlichen, durch die Hintertür', 'futile|belanglos, nichtig', 'architettare|aushecken', 'lo spessore|die Tiefe, die Substanz',
    'avvezzo/-a a|gewohnt an, vertraut mit', 'strenuo/-a|unermüdlich, tapfer', 'sottrarsi a|sich entziehen', 'occultare|verbergen, unterschlagen', 'parco/-a di parole|wortkarg',
  ]],
  [3, 'Redewendungen', [
    'cercare il pelo nell\'uovo|das Haar in der Suppe suchen', 'prendere il coraggio a due mani|sich ein Herz fassen', 'chiudere la stalla quando i buoi sono scappati|den Brunnen erst zudecken, wenn das Kind hineingefallen ist', 'non azzeccarne una|nichts richtig machen', 'menare il can per l\'aia|um den heißen Brei herumreden',
    'piovere sul bagnato|ein Unglück kommt selten allein', 'avere il coltello dalla parte del manico|am längeren Hebel sitzen', 'essere un altro paio di maniche|etwas ganz anderes sein', 'essere tra l\'incudine e il martello|in der Zwickmühle stecken', 'gettare benzina sul fuoco|Öl ins Feuer gießen',
    'non bersela (ugs.)|jemandem etwas nicht abkaufen', 'non importare un fico secco (ugs.)|völlig egal sein', 'cogliere nel segno|den Nagel auf den Kopf treffen', 'non badare a spese|keine Kosten scheuen', 'non si sa mai|für alle Fälle, man weiß ja nie',
    'averla vinta|seinen Kopf durchsetzen', 'parlare a macchinetta|wie ein Wasserfall reden', 'fare una scorpacciata di|sich den Bauch vollschlagen mit', 'vedersela brutta|Schlimmes durchmachen, gerade noch davonkommen', 'non avere né capo né coda|weder Hand noch Fuß haben',
  ]],
  [4, 'Geschichte & Gesellschaft', [
    'il Risorgimento|das Risorgimento (ital. Einigungsbewegung)', 'la colonizzazione|die Kolonisierung', 'il Regno delle Due Sicilie|das Königreich beider Sizilien', 'l\'Unità d\'Italia (f.)|die Einigung Italiens', 'la Resistenza|der italienische Widerstand (1943–45)',
    'il ventennio fascista|die zwanzig Jahre des Faschismus', 'il referendum istituzionale|das Referendum über die Staatsform', 'la memoria storica|das historische Gedächtnis', 'l\'esilio (m.)|das Exil', 'la repressione|die Unterdrückung',
    'il duce|der Duce (Mussolini), der Führer', 'la Costituzione del 1948|die Verfassung von 1948', 'la repubblica parlamentare|die parlamentarische Republik', 'lo statuto speciale|das Sonderstatut (autonomer Regionen)', 'il nazionalismo|der Nationalismus',
    'il separatismo|der Separatismus, die Unabhängigkeitsbewegung', 'la strategia della tensione|die Strategie der Spannung (Terror ab 1969)', 'i caduti (pl.)|die Gefallenen', 'la riconciliazione|die Versöhnung', 'il lascito|das Erbe, das Vermächtnis',
  ]],
];

export const MORE_VOCAB: VocabItem[] = [
  ...build('B1', 'b1x', B1X),
  ...build('B1', 'b1y', B1Y),
  ...build('B2', 'b2x', B2X),
  ...build('B2', 'b2y', B2Y),
  ...build('C1', 'c1x', C1X),
  ...build('C1', 'c1y', C1Y),
  ...build('C2', 'c2x', C2X),
  ...build('C2', 'c2y', C2Y),
];
