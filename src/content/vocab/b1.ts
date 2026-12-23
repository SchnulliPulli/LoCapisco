import type { VocabItem } from '../../types';

/** Eigener B1-Wortschatz, nach Einheiten (B1-Kursplan, siehe course.ts). Format: „italienisch|deutsch“. */
type Topic = [unit: number, topic: string, words: string[]];
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);

export const build = (level: VocabItem['level'], prefix: string, topics: Topic[]): VocabItem[] =>
  topics.flatMap(([unit, topic, words]) => words.map((w, i) => {
    const [ita, de] = w.split('|');
    return { id: `${prefix}-u${unit}-${i}-${slug(ita)}`, it: ita, de, level, topic, units: [unit] };
  }));

const B1: Topic[] = [
  [1, 'Bildung & Lernen', [
    'l\'apprendimento (m.)|das Lernen', 'l\'insegnamento (m.)|der Unterricht, die Lehre', 'la materia|das Schulfach', 'superare un esame|eine Prüfung bestehen', 'essere bocciato/-a|durchfallen, sitzen bleiben',
    'il voto|die Note', 'la borsa di studio|das Stipendium', 'il titolo di studio|der Bildungsabschluss', 'il corso di laurea|der Studiengang', 'iscriversi a|sich einschreiben, sich anmelden',
    'l\'iscrizione (f.)|die Einschreibung, die Anmeldung', 'il professore universitario / la professoressa universitaria|Universitätsprofessor/-in', 'l\'orario di ricevimento (m.)|die Sprechstunde', 'il libretto universitario|das Studienbuch (mit den Noten)', 'ripassare|wiederholen (Stoff)',
    'memorizzare|sich einprägen', 'l\'autovalutazione (f.)|die Selbstbewertung', 'lo sforzo|die Anstrengung', 'l\'atteggiamento (m.)|die Einstellung, die Haltung', 'l\'attenzione (f.)|die Aufmerksamkeit',
    'la competenza|die Kompetenz', 'la conoscenza|die Kenntnis, das Wissen', 'la formazione|die Ausbildung, die Schulung', 'il liceo|das Gymnasium', 'l\'asilo nido (m.)|die Kinderkrippe, die Kita',
  ]],
  [2, 'Geografie & Umwelt', [
    'l\'affluente (m.)|der Nebenfluss', 'la foce|die Mündung', 'la portata|die Wassermenge (Fluss)', 'la catena montuosa|die Gebirgskette', 'la pianura|die Ebene',
    'la costa|die Küste', 'il clima|das Klima', 'la siccità|die Dürre', 'l\'alluvione (f.)|die Überschwemmung', 'la popolazione|die Bevölkerung',
    'l\'abitante (m./f.)|der/die Einwohner/-in', 'indigeno/-a|indigen, einheimisch', 'l\'emigrazione (f.)|die Auswanderung', 'l\'immigrato / l\'immigrata|der Einwanderer / die Einwanderin', 'la colonia|die Kolonie',
    'il confine|die Grenze', 'l\'inquinamento (m.)|die Verschmutzung', 'l\'ambiente (m.)|die Umwelt', 'riciclare|recyceln', 'i rifiuti (pl.)|die Abfälle',
    'le energie rinnovabili (pl.)|die erneuerbaren Energien', 'il cambiamento climatico|der Klimawandel', 'la specie a rischio di estinzione|die vom Aussterben bedrohte Art', 'risparmiare|sparen', 'atterrare|landen',
  ]],
  [3, 'Freundschaft & Beziehungen', [
    'l\'amicizia (f.)|die Freundschaft', 'il/la conoscente|der/die Bekannte', 'fare amicizia|sich anfreunden', 'andare d\'accordo con|sich gut verstehen mit', 'fidarsi di|vertrauen',
    'la fiducia|das Vertrauen', 'il sostegno|die Unterstützung', 'sostenere|unterstützen', 'litigare|streiten', 'la lite|der Streit',
    'riconciliarsi|sich versöhnen', 'mancare a qualcuno|jemandem fehlen, vermisst werden', 'innamorarsi di|sich verlieben in', 'la coppia|das Paar', 'lasciare qualcuno|jemanden verlassen, Schluss machen mit',
    'sincero/-a|ehrlich, aufrichtig', 'coraggioso/-a|mutig', 'geloso/-a|eifersüchtig', 'essere d\'accordo|einverstanden sein', 'non essere d\'accordo|nicht einverstanden sein',
    'la coincidenza|der Zufall', 'sorpreso/-a|überrascht', 'rifiutare|ablehnen', 'darsi appuntamento|sich verabreden', 'l\'appuntamento (m.)|die Verabredung, der Termin',
  ]],
  [4, 'Lebensphasen & Biografie', [
    'l\'infanzia (f.)|die Kindheit', 'l\'adolescenza (f.)|die Jugend (Pubertät)', 'la gioventù|die Jugend, die Jugendzeit', 'la maturità|das reife Alter; das Abitur', 'la vecchiaia|das Alter (Lebensabend)',
    'nascere|geboren werden', 'crescere|wachsen, aufwachsen', 'svilupparsi|sich entwickeln', 'andare in pensione|in Rente gehen', 'la pensione|die Rente, der Ruhestand',
    'sposarsi con|heiraten', 'divorziare|sich scheiden lassen', 'traslocare|umziehen (Wohnung wechseln)', 'andare a vivere da solo/-a|von zu Hause ausziehen', 'il/la tirocinante|der/die Praktikant/-in',
    'ottenere|erhalten, bekommen', 'la tappa|die Etappe, der Abschnitt', 'l\'avvenimento (m.)|das Ereignis', 'precedente|vorherig', 'successivo/-a|nachfolgend, später',
    'un anno dopo|ein Jahr später', 'nel corso di|im Laufe von', 'l\'esperienza lavorativa (f.)|die Berufserfahrung', 'venire a mancare|versterben', 'il ricordo|die Erinnerung',
  ]],
  [5, 'Wünsche & Pläne', [
    'il desiderio|der Wunsch', 'augurare|wünschen (jemandem)', 'l\'entusiasmo (m.)|die Begeisterung', 'fare piacere|(jemanden) freuen', 'il sogno|der Traum',
    'il traguardo|das Ziel, die Ziellinie', 'l\'obiettivo (m.)|das Ziel (Absicht)', 'proporsi di|sich vornehmen', 'sperare|hoffen', 'speriamo che|hoffentlich',
    'realizzare un sogno|einen Traum verwirklichen', 'il buon proposito per l\'anno nuovo|der Neujahrsvorsatz', 'consigliare|raten, empfehlen', 'suggerire (-isco)|vorschlagen', 'pregare|bitten; beten',
    'pretendere|verlangen, fordern', 'proibire (-isco)|verbieten', 'permettere|erlauben', 'la richiesta|die Bitte, die Anfrage', 'avere voglia di|Lust haben auf',
  ]],
  [6, 'Medien & Meinung', [
    'la notizia|die Nachricht', 'il titolo|die Schlagzeile, der Titel', 'il giornale|die Zeitung', 'la stampa|die Presse', 'il/la giornalista|der/die Journalist/-in',
    'l\'intervista (f.)|das Interview', 'il sondaggio|die Umfrage', 'la fonte|die Quelle', 'informare|informieren', 'pensare di|halten von, meinen zu',
    'il punto di vista|der Standpunkt', 'l\'argomentazione (f.)|das Argument, die Argumentation', 'il vantaggio|der Vorteil', 'l\'inconveniente (m.)|der Nachteil, die Unannehmlichkeit', 'dubitare|zweifeln',
    'supporre|annehmen, vermuten', 'probabile|wahrscheinlich', 'i social (pl.)|die sozialen Netzwerke', 'la bufala|die Falschmeldung (Fake News)', 'verificare le informazioni|Informationen überprüfen',
  ]],
  [7, 'Gesundes Leben', [
    'l\'alimentazione (f.)|die Ernährung', 'l\'alimento (m.)|das Lebensmittel', 'nutrirsi di|sich ernähren von', 'equilibrato/-a|ausgewogen', 'la dieta|die Ernährungsweise, die Diät',
    'il cibo spazzatura|das Junkfood', 'la mensa|die Kantine, die Mensa', 'ingrassare|zunehmen', 'dimagrire (-isco)|abnehmen', 'fare esercizio fisico|sich körperlich betätigen',
    'lo stress|der Stress', 'rilassarsi|sich entspannen', 'fare un pisolino|ein Nickerchen machen', 'l\'abitudine (f.)|die Gewohnheit', 'sano/-a|gesund',
    'dannoso/-a|schädlich', 'la stanchezza|die Müdigkeit', 'la salute mentale|die psychische Gesundheit', 'il medico di base|der Hausarzt / die Hausärztin', 'la ricetta|das Rezept (Arzt/Küche)',
    'essere in forma|fit sein', 'la vitamina|das Vitamin', 'il grasso|das Fett', 'premuroso/-a|aufmerksam, fürsorglich', 'assistere|betreuen, pflegen',
  ]],
  [8, 'Technologie', [
    'il computer|der Computer', 'il computer fisso|der Desktop-PC', 'il portatile|der Laptop', 'lo schermo|der Bildschirm', 'la tastiera|die Tastatur',
    'il mouse|die Maus (Computer)', 'il file|die Datei', 'allegare|anhängen (E-Mail)', 'l\'allegato (m.)|der Anhang', 'scaricare|herunterladen',
    'installare|installieren', 'disinstallare|deinstallieren', 'la password|das Passwort', 'l\'utente (m./f.)|der/die Benutzer/-in', 'l\'app (f.)|die App',
    'la rete|das Netz', 'collegarsi|sich verbinden', 'salvare|speichern; retten', 'cancellare|löschen', 'la copia di sicurezza|die Sicherungskopie',
    'il virus|das Virus', 'il cloud|die Cloud', 'l\'intelligenza artificiale (f.)|die künstliche Intelligenz', 'il dispositivo|das Gerät (elektronisch)', 'l\'apertura (f.)|die Öffnung, die Eröffnung',
  ]],
  [9, 'Gesellschaft & Bewertung', [
    'la società|die Gesellschaft', 'la disuguaglianza|die Ungleichheit', 'la povertà|die Armut', 'la disoccupazione|die Arbeitslosigkeit', 'l\'alloggio (m.)|die Unterkunft, der Wohnraum',
    'l\'affitto (m.)|die Miete', 'la spazzatura|der Müll', 'l\'ingiustizia (f.)|die Ungerechtigkeit', 'il volontariato|das Ehrenamt', 'la solidarietà|die Solidarität',
    'logico/-a|logisch', 'ingiusto/-a|ungerecht', 'un disastro|eine Katastrophe, furchtbar', 'una vergogna|eine Schande', 'indispensabile|unerlässlich',
    'lamentarsi di|sich beschweren über', 'denunciare|anzeigen, anprangern', 'la legge|das Gesetz', 'il diritto|das Recht', 'la responsabilità|die Verantwortung',
  ]],
];

export const B1_VOCAB = build('B1', 'b1', B1);
