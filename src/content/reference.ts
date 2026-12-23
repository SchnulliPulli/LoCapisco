import type { CurriculumEntry, GrammarSection, Level } from '../types';

/** Kompakte Spickzettel für die Nachschlage-Grammatik (alle Niveaus). */
export interface Sheet extends GrammarSection { id: string; level: Level; area: CurriculumEntry['area']; keywords?: string }

export const SHEETS: Sheet[] = [
  {
    id: 'ref-acentos', level: 'A2', area: 'Sonstiges', heading: 'Akzente & Apostroph auf einen Blick', keywords: 'accento apostrofo grave acuto tronca piana sdrucciola elisione troncamento',
    body: "1. Ist der **letzte Vokal** eines mehrsilbigen Wortes betont? → Akzent. · 2. Sonst: kein Akzent.\n- **parola tronca** (letzte Silbe betont): immer Akzent → *città, caffè, perché, così, però, virtù, parlerò*\n- **parola piana** (vorletzte): kein Akzent → *casa, amico, parlare*\n- **parola sdrucciola** (drittletzte): kein Akzent → *musica, tavolo, telefono, parlano*\n- **Grave oder Acuto?** *à, ì, ò, ù* immer mit Gravis · **é** (geschlossen): *perché, poiché, finché, né, sé, ventitré* · **è** (offen): *è, cioè, caffè, tè*\n- **Einsilbig**: meist ohne (*so, sto, fa, va, qui, qua, su, no*), aber: *è/e · dà/da · sì/si · né/ne · lì/li · là/la · sé/se · tè/te*; dazu *può, più, già, giù, ciò*\n- **Verben**: *parlò* (Passato remoto) · *parlerò, parlerà* (Futuro)\n- **Apostroph** = ein Vokal ist weggefallen: *l'amico, dell'acqua, un'amica, c'è, dov'è* · gekürzt: *po' (poco), va', fa', da', di'*\n- **Kein Apostroph**: *un amico, qual è, buon anno, nessun altro*",
    table: { head: ['Wort', 'Silben', 'Klasse', 'Akzent'], rows: [['città', 'cit·TÀ', 'tronca', '✓'], ['perché', 'per·CHÉ', 'tronca, geschlossenes e', '✓'], ['amico', 'a·MI·co', 'piana', '–'], ['tavolo', 'TA·vo·lo', 'sdrucciola', '–'], ['telefonano', 'te·LE·fo·na·no', 'bisdrucciola', '–'], ['parlerò', 'par·le·RÒ', 'tronca', '✓']] },
  },
  {
    id: 'ref-terminologia', level: 'A1', area: 'Sonstiges', heading: 'Grammatische Fachbegriffe (it – de)', keywords: 'terminologia fachbegriffe sostantivo verbo modo tempo frase subordinata uni',
    body: 'Die italienischen Termini, die in Lehrwerken, Uni-Kursen und in der Vorbereitung auf CILS, CELI und PLIDA verwendet werden. Tipp: Lern sie mit – Dozent:innen erklären Grammatik oft auf Italienisch.',
    table: { head: ['italiano', 'deutsch', 'Beispiel'], rows: [
      ['il sostantivo / il nome', 'Nomen / Substantiv', 'la casa'], ["l'articolo determinativo / indeterminativo", 'bestimmter / unbestimmter Artikel', 'il / un'], ["l'aggettivo", 'Adjektiv', 'alto'], ["l'avverbio", 'Adverb', 'rapidamente'],
      ['il pronome (atono / tonico)', 'Pronomen (unbetont / betont)', 'lo / lui'], ['la preposizione (semplice / articolata)', 'Präposition (einfach / mit Artikel)', 'di / del'], ['la congiunzione', 'Konjunktion', 'benché, perché'],
      ['il verbo (regolare / irregolare)', 'Verb (regelmäßig / unregelmäßig)', 'parlare / avere'], ["l'infinito", 'Infinitiv / Grundform', 'mangiare'], ['il gerundio', 'Gerundium', 'mangiando'], ['il participio passato', 'Partizip Perfekt', 'mangiato'],
      ['il modo indicativo / congiuntivo / condizionale / imperativo', 'Indikativ / Konjunktiv / Konditional / Imperativ', 'vieni / venga / verresti / vieni!'], ['il tempo verbale', 'Tempus / Zeitform', 'presente, futuro'],
      ['il passato remoto', 'historisches Perfekt', 'andai'], ["l'imperfetto", 'Imperfekt', 'andavo'], ['il passato prossimo', 'Perfekt', 'sono andato'], ['il trapassato prossimo', 'Plusquamperfekt', 'ero andato'],
      ['il condizionale (presente / passato)', 'Konditional I / II', 'andrei / sarei andato'], ['la perifrasi verbale', 'Verbalperiphrase', 'stare per + inf., stare + ger.'],
      ['il passivo / il si passivante', 'Passiv / Passiv mit si', 'è stato costruito / si vende'], ['il soggetto / il predicato', 'Subjekt / Prädikat', ''], ['il complemento oggetto (diretto) / di termine (indiretto)', 'direktes / indirektes Objekt (Akk./Dat.)', 'lo / gli'],
      ['la frase principale / subordinata', 'Haupt- / Nebensatz', ''], ['la frase relativa', 'Relativsatz', 'il libro che leggo'], ['la frase ipotetica / concessiva / finale', 'Konditional- / Konzessiv- / Finalsatz', 'se…, benché…, affinché…'],
      ['il discorso diretto / indiretto', 'direkte / indirekte Rede', 'ha detto che…'], ['la concordanza (dei tempi)', 'Kongruenz / Zeitenfolge', ''], ["l'accento grafico", 'Akzentzeichen', 'città'], ['la sillaba tonica', 'betonte Silbe', 'CA-sa'],
      ['il registro (formale / colloquiale)', 'Register / Sprachebene', 'Lei / tu'], ['il segnale discorsivo / il connettivo', 'Diskursmarker / Konnektor', 'tuttavia'],
    ] },
  },
  {
    id: 'ref-articulos', level: 'A1', area: 'Nomen & Artikel', heading: 'Artikel & Genus', keywords: "il lo l' la i gli le un uno una genere articolo",
    body: "- **-o** meist männlich (*il libro*), **-a** meist weiblich (*la casa*), **-e** beides (*il ristorante, la notte*)\n- Ausnahmen: *il problema, il tema, il sistema, il clima, il programma, il cinema* · *la mano, la radio, la foto, la moto, l'auto*\n- **-zione, -sione, -tà, -tù, -trice, -tudine** → weiblich · **-ore, -aggio, -ame** → meist männlich\n- **lo / uno / gli** vor s + Konsonant, z, gn, ps, pn, x, y: *lo studente, lo zaino, lo gnomo, lo psicologo, lo yogurt*\n- **l'** vor Vokal: *l'amico, l'amica* · unbestimmt: *un amico*, aber *un'amica*",
    table: { head: ['', 'männlich', 'weiblich'], rows: [['bestimmt Sg.', "il / lo / l'", "la / l'"], ['bestimmt Pl.', 'i / gli', 'le'], ['unbestimmt Sg.', 'un / uno', "una / un'"], ['unbestimmt Pl. (Teilungsartikel)', 'dei / degli', 'delle']] },
  },
  {
    id: 'ref-plural', level: 'A1', area: 'Nomen & Artikel', heading: 'Plural & Adjektive', keywords: 'plurale aggettivi concordanza accordo',
    body: "- **-o → -i** (*libro → libri*) · **-a → -e** (*casa → case*) · **-e → -i** (*notte → notti*) · männlich **-a → -i** (*problema → problemi*)\n- Unveränderlich: Wörter mit Endakzent, auf Konsonant und Kurzformen (*la città → le città, il bar → i bar, la foto → le foto*)\n- **-ca/-ga → -che/-ghe** (*amica → amiche*) · **-co/-go** meist **-chi/-ghi** (*parco → parchi*), aber *amico → amici, medico → medici*\n- Sonderfälle: *l'uomo → gli uomini · la mano → le mani · l'uovo → le uova · il braccio → le braccia · il dito → le dita*\n- Adjektive richten sich nach Genus und Numerus: *un ragazzo alto / una ragazza alta / dei ragazzi alti / delle ragazze alte*\n- Adjektive auf **-e**: nur Numerus (*verde, verdi*); unveränderlich: *blu, rosa, viola*\n- Vor dem Nomen: *buono* wie *un* (*buon giorno, buona sera*), *bello* und *quello* wie der bestimmte Artikel (*bel libro, bello zaino, bell'uomo, bei fiori, begli occhi*); *gran(de)* (*un gran giorno*)",
  },
  {
    id: 'ref-pronombres', level: 'A2', area: 'Pronomen', heading: 'Pronomen – Gesamtübersicht', keywords: 'pronomi mi ti lo la li le gli ne ci si me te sé',
    body: "Reihenfolge: **indirekt vor direkt**, i wird zu e: *me lo, te la, ce li, ve ne*; **gli/le + lo → glielo**. Pronomen stehen vor dem konjugierten Verb oder hängen an Infinitiv, Gerundio und Imperativ (*dirlo, facendolo, dammelo*) – nicht an der Lei-Form (*me lo dia*).",
    table: { head: ['Subjekt', 'direktes O.', 'indirektes O.', 'reflexiv', 'nach Präposition'], rows: [
      ['io', 'mi', 'mi', 'mi', 'me (con me)'], ['tu', 'ti', 'ti', 'ti', 'te (con te)'], ['lui / lei / Lei', 'lo / la / La', 'gli / le / Le', 'si', 'lui / lei / Lei / sé'],
      ['noi', 'ci', 'ci', 'ci', 'noi'], ['voi', 'vi', 'vi', 'vi', 'voi'], ['loro', 'li / le', 'gli (formell: loro)', 'si', 'loro / sé'],
    ] },
  },
  {
    id: 'ref-posesivos', level: 'A1', area: 'Pronomen', heading: 'Possessiv & Demonstrativ', keywords: 'mio tuo suo nostro vostro loro questo quello',
    body: "Possessiva stehen **mit Artikel** (*la mia casa*), außer bei Verwandten im Singular (*mia madre*, aber *le mie sorelle, la loro madre, la mia sorellina*).\n\n**Demonstrativ:** *questo/questa/questi/queste* (hier) · *quello* (dort) – vor dem Nomen wie der Artikel: *quel libro, quello zaino, quell'amico, quella casa, quei libri, quegli zaini, quelle case* · neutral *questo, quello, ciò*.",
    table: { head: ['', 'männlich Sg. / Pl.', 'weiblich Sg. / Pl.'], rows: [['io', 'il mio / i miei', 'la mia / le mie'], ['tu', 'il tuo / i tuoi', 'la tua / le tue'], ['lui / lei / Lei', 'il suo / i suoi', 'la sua / le sue'], ['noi', 'il nostro / i nostri', 'la nostra / le nostre'], ['voi', 'il vostro / i vostri', 'la vostra / le vostre'], ['loro', 'il loro / i loro', 'la loro / le loro']] },
  },
  {
    id: 'ref-tiempos', level: 'A2', area: 'Verben', heading: 'Alle Zeiten im Überblick (Indicativo & Condizionale)', keywords: 'tempi presente passato prossimo imperfetto passato remoto futuro condizionale trapassato',
    body: 'Formen jedes Verbs findest du im **Konjugator** oben.',
    table: { head: ['Zeit', 'Beispiel', 'Gebrauch'], rows: [
      ['Presente', 'parlo', 'Gegenwart, Gewohnheit, nahe Zukunft'],
      ['Passato prossimo', 'ho parlato', 'abgeschlossene Handlung im Alltag (oggi, ieri, una volta, già, mai)'],
      ['Passato remoto', 'parlai', 'abgeschlossene, ferne Handlung: Literatur, Geschichte, Süditalien'],
      ['Imperfetto', 'parlavo', 'Beschreibung, Gewohnheit, Hintergrund (prima, sempre, mentre)'],
      ['Trapassato prossimo', 'avevo parlato', 'Vorvergangenheit'],
      ['Futuro semplice', 'parlerò', 'Zukunft, Vermutung über die Gegenwart'],
      ['Futuro anteriore', 'avrò parlato', 'bis dahin abgeschlossen; Vermutung über Vergangenes'],
      ['Condizionale presente', 'parlerei', 'Höflichkeit, Rat, Irreales, Hörensagen'],
      ['Condizionale passato', 'avrei parlato', 'irreale Folge in der Vergangenheit; Zukunft in der Vergangenheit'],
      ['stare per + Inf.', 'sto per parlare', 'unmittelbar bevorstehend'],
      ['stare + Gerundio', 'sto parlando', 'Handlung im Verlauf'],
    ] },
  },
  {
    id: 'ref-indef-imp', level: 'A2', area: 'Verben', heading: 'Passato prossimo oder Imperfetto?', keywords: 'passato prossimo imperfetto raccontare vergangenheit',
    body: '**Faustregel:** Imperfetto = *Bühne/Kulisse*, Passato prossimo = *Handlung auf der Bühne*. *Ero a casa quando è suonato il telefono.*',
    table: { head: ['Passato prossimo', 'Imperfetto'], rows: [['abgeschlossen, einmalig', 'Gewohnheit, Wiederholung'], ['Abfolge von Ereignissen', 'Beschreibung (Personen, Wetter, Uhrzeit, Alter)'], ["ieri, ieri sera, l'anno scorso, nel 2015, all'improvviso, un giorno", 'prima, sempre, spesso, tutti i giorni, da bambino, mentre'], ['plötzlich eintretende Handlung', 'laufende Hintergrundhandlung']] },
  },
  {
    id: 'ref-ser-estar', level: 'A1', area: 'Verben', heading: "essere, stare, avere, c'è", keywords: "essere stare avere c'è ci sono esserci",
    table: { head: ['essere', 'stare', 'avere', "c'è / ci sono"], rows: [['Identität, Beruf, Herkunft (*Sono medico, di Berlino*)', 'Befinden (*Sto bene*)', 'Besitz (*Ho una bici*)', "Existenz, unbestimmt (*C'è una banca*)"], ['Eigenschaft und Zustand (*È alto, è stanco*)', 'bleiben (*Sto a casa*)', 'Alter (*Ho vent\'anni*)', 'Plural: *Ci sono due banche*'], ['Uhrzeit, Datum (*Sono le tre*)', 'stare + Gerundio (*Sta piovendo*)', 'fame, sete, sonno, freddo, caldo, paura, fretta, ragione', ''], ['Ort (*Il libro è qui*)', 'stare per + Inf. (*Sto per uscire*)', 'mal di testa, la febbre', '']] },
    body: "Achtung bei Temperatur: *ho freddo* (mir ist kalt) · *fa freddo* (es ist kalt) · *è freddo* (etwas fühlt sich kalt an). *stare* für den Wohnort oder die Lage ist typisch für Süditalien und Rom.",
  },
  {
    id: 'ref-subjuntivo', level: 'B1', area: 'Modus', heading: 'Wann Congiuntivo? (Auslöser)', keywords: 'congiuntivo modo che penso affinché benché magari',
    body: 'Der Congiuntivo steht fast immer im **che-Nebensatz** mit **anderem Subjekt** (gleiches Subjekt → Infinitiv: *Voglio andare* / *Voglio che tu vada*).',
    table: { head: ['Auslöser', 'Beispiele'], rows: [
      ['Meinung, Zweifel, Vermutung', 'penso che, credo che, dubito che, mi sembra che, non sono sicuro che'],
      ['Wunsch, Bitte, Hoffnung', 'voglio che, chiedo che, spero che, magari (+ Congiuntivo imperfetto)'], ['Gefühl, Bewertung', 'sono felice che, mi dispiace che, è un peccato che, è importante che'],
      ['Zweck', 'affinché, perché (= damit)'],
      ['Zeit', 'prima che'], ['Bedingung, Konzession', 'purché, a condizione che, a meno che non, benché, sebbene, nonostante'],
      ['Unbekanntes im Relativsatz', 'Cerco qualcuno che sappia…'], ['Ohne Auslöser: Indikativ!', 'so che, è vero che, è chiaro che, secondo me, anche se, perché (= weil), quando, dopo che'],
    ] },
  },
  {
    id: 'ref-consecutio', level: 'B2', area: 'Modus', heading: 'Zeitenfolge im Congiuntivo', keywords: 'concordanza dei tempi consecutio temporum zeitenfolge',
    body: 'Der Hauptsatz bestimmt die Zeit im Nebensatz. Nach dem Condizionale von Wunschverben steht der Congiuntivo imperfetto: *Vorrei che tu venissi.*',
    table: { head: ['Hauptsatz', 'gleichzeitig', 'vorzeitig', 'nachzeitig'], rows: [['Gegenwart, Zukunft (*penso, penserò*)', 'Cong. presente (*che venga*)', 'Cong. passato (*che sia venuto*)', 'Futuro oder Cong. presente (*che verrà / venga*)'], ['Vergangenheit (*pensavo, ho pensato*)', 'Cong. imperfetto (*che venisse*)', 'Cong. trapassato (*che fosse venuto*)', 'Condizionale passato (*che sarebbe venuto*)'], ['Condizionale (*vorrei, mi piacerebbe*)', 'Cong. imperfetto (*che venisse*)', 'Cong. trapassato (*che fosse venuto*)', 'Cong. imperfetto (*che venisse*)']] },
  },
  {
    id: 'ref-si', level: 'B1', area: 'Satzbau', heading: 'Bedingungssätze (se)', keywords: 'se periodo ipotetico irreale',
    body: 'Niemals **se + Condizionale/Congiuntivo presente** in Bedingungssätzen! Umgangssprachlich in der Vergangenheit auch doppeltes Imperfetto: *Se lo sapevo, venivo.*',
    table: { head: ['Typ', 'se-Satz', 'Hauptsatz', 'Beispiel'], rows: [['real', 'Presente / Futuro', 'Presente / Futuro / Imperativo', 'Se piove, resto a casa.'], ['möglich / irreal Gegenwart', 'Cong. imperfetto', 'Condizionale presente', 'Se avessi tempo, viaggerei.'], ['irreal Vergangenheit', 'Cong. trapassato', 'Condizionale passato', "Se avessi studiato, avrei superato l'esame."], ['gemischt', 'Cong. trapassato', 'Condizionale presente', 'Se avessi studiato, ora avrei un lavoro.']] },
  },
  {
    id: 'ref-por-para', level: 'A2', area: 'Sonstiges', heading: 'di, da oder per?', keywords: 'di da per preposizioni',
    table: { head: ['di', 'da', 'per'], rows: [['Besitz (*la macchina di Anna*)', 'Ausgangspunkt (*Vengo da Milano*)', 'Zweck, Ziel (*per imparare*)'], ['Herkunft mit essere (*Sono di Bari*)', 'bei / zu Personen (*Vado dal medico*)', 'Reiseziel (*Parto per Roma*)'], ['Material, Inhalt (*di legno, un bicchiere di vino*)', 'seit (*da due anni*)', 'Dauer (*per due anni*), Frist (*per lunedì*)'], ['Thema (*parlare di politica*)', 'Verwendungszweck (*occhiali da sole*)', 'Grund (*per la pioggia*), Empfänger (*per te*)'], ['Vergleich (*più alto di me*), Tageszeit (*di sera*)', 'Handelnder im Passiv (*scritto da Dante*)', 'Mittel (*per telefono*), durch (*passare per il parco*)']] },
    body: 'Feste Wendungen: *di solito, di nuovo, di fretta* · *da solo, da bambino, qualcosa da bere* · *per favore, per esempio, per fortuna, per caso, per sempre*.',
  },
  {
    id: 'ref-preposiciones', level: 'A1', area: 'Sonstiges', heading: 'Wichtige Präpositionen', keywords: 'a di da in con su per tra fra preposizioni articolate al del nel',
    body: "- **a**: Stadt (*a Roma*), Uhrzeit (*alle tre*), Empfänger (*a Maria*), *a casa, a piedi*\n- **in**: Land/Region (*in Italia*), Verkehrsmittel (*in treno*), Räume (*in cucina*), Monat/Jahr (*in/a maggio, nel 2020*)\n- **di**: Besitz, Herkunft, Material (*di mia madre, di Berlino, di legno*) · **da**: von … her, seit, bei Personen\n- **con / senza**: mit / ohne · **da … a**: von … bis · **tra / fra**: zwischen, in (Zukunft: *tra due giorni*)\n- **su**: auf, über (Thema) · **verso**: Richtung, gegen (Zeit) · **secondo**: laut\n- Verben mit fester Präposition: *pensare a, sognare di, dipendere da, ricordarsi di, cominciare a, smettere di, cercare di, consistere in*",
    table: { head: ['+', 'il', 'lo', "l'", 'la', 'i', 'gli', 'le'], rows: [['a', 'al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle'], ['di', 'del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle'], ['da', 'dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle']] },
  },
  {
    id: 'ref-acentos', level: 'A1', area: 'Sonstiges', heading: 'Aussprache & Betonung', keywords: 'pronuncia accento c g gli gn sc doppie',
    body: "- **c, g** vor e/i weich: *cena* [tsch], *gelato* [dsch] · vor a, o, u, h hart: *casa, chi, gatto, spaghetti* · *ciao, giorno*: das i ist stumm\n- **sc** vor e/i = sch (*pesce, uscire*), sonst sk (*scuola, schiuma*) · **gli** ≈ lj (*famiglia*) · **gn** ≈ nj (*bagno*) · **h** ist stumm (*ho, hanno*)\n- **qu** = ku (*quando*) · **z** = ts oder ds (*pizza, zero*) · **v** = w (*vino*) · **r** gerollt\n- **Doppelkonsonanten** lang sprechen: *pala/palla, nono/nonno, sete/sette*\n- Betonung meist auf der vorletzten Silbe (*casa, amico*), öfter auch auf der drittletzten (*musica, telefono, facile*) – ohne Akzentzeichen, also mitlernen\n- Betonung auf dem letzten Vokal → **immer** Akzent (*città, caffè, perché*)",
  },
  {
    id: 'ref-preguntas', level: 'A1', area: 'Satzbau', heading: 'Fragewörter & Verneinung', keywords: 'chi che cosa come dove quando perché niente nessuno mai neanche',
    body: "**Fragen** haben meist dieselbe Wortstellung wie Aussagen: *Chi? Che cosa? / Cosa? Quale/-i? Come? Dove? Di dove? Da dove? Quando? Quanto/-a/-i/-e? Perché?* (Antwort ebenfalls mit *perché*)\n\n**Doppelte Verneinung** ist Pflicht, wenn das Negationswort nach dem Verb steht: *Non vedo niente. Non viene nessuno. Non ci vado mai.* · Vor dem Verb ohne *non*: *Nessuno viene. Niente funziona.*\n- qualcosa ↔ niente/nulla · qualcuno ↔ nessuno · sempre ↔ mai · anche ↔ neanche/nemmeno · ancora ↔ non … più · già ↔ non … ancora",
  },
  {
    id: 'ref-comparativos', level: 'A2', area: 'Satzbau', heading: 'Vergleiche & Superlativ', keywords: 'più di più che meno come tanto quanto il più issimo comparativo superlativo',
    body: "- **più/meno + Adj. + di** vor Nomen, Pronomen, Zahlen: *È più alto di me. Più di cento persone.*\n- **più/meno … che** beim Vergleich von zwei Eigenschaften, Verben, Mengen oder vor Präpositionen: *più bello che utile, più a Roma che a Milano*\n- Gleichheit: **(così) … come** (*alto come me*) · **(tanto) … quanto**\n- Unregelmäßig: *migliore, peggiore, maggiore, minore* · Adverbien: *meglio, peggio, di più, di meno*\n- Superlativ: **il/la più + Adj. (+ di)**: *la città più bella del mondo*\n- Absolut: **-issimo**: *carissimo, buonissimo/ottimo, cattivissimo/pessimo* (mit h: *ricchissimo, lunghissimo*)",
  },
  {
    id: 'ref-numeros', level: 'A1', area: 'Sonstiges', heading: 'Zahlen, Uhrzeit, Datum', keywords: 'numeri ora data',
    body: "- 0–16: *zero, uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci, undici, dodici, tredici, quattordici, quindici, sedici* · 17–19: *diciassette, diciotto, diciannove*\n- 20–90: *venti, trenta, quaranta, cinquanta, sessanta, settanta, ottanta, novanta* · zusammengeschrieben: *ventidue* · Vokal fällt weg vor uno/otto: *ventuno, trentotto* · Akzent: *ventitré*\n- 100 *cento* · 200 *duecento* · 1000 *mille* · 2000 *duemila* · 1 000 000 *un milione (di)*\n- **Uhrzeit:** *È l'una. Sono le tre e un quarto / e mezza / meno un quarto.* · *È mezzogiorno / mezzanotte.* · *A che ora? – Alle otto.*\n- **Datum:** *Oggi è il 5 maggio 2025.* (nur der Erste: *il primo maggio*) · Jahreszahl: *duemilaventicinque*",
  },
  {
    id: 'ref-imperativo', level: 'B1', area: 'Verben', heading: 'Imperativ', keywords: 'imperativo comando',
    body: "- **tu**: -are → **-a** (*parla*), -ere/-ire → **-i** (*prendi, dormi, finisci*); unregelmäßig: *abbi, sii, sappi, va', fa', da', sta', di'*\n- **noi/voi** = Präsens (*parliamo, parlate*); Ausnahmen: *abbiate, siate, sappiate*\n- **Lei** = Congiuntivo presente (*parli, prenda, finisca, vada, faccia, dica*)\n- **Verneint**: tu → *non + Infinitiv* (*non parlare*), sonst *non* + Imperativ (*non parlate, non parli*)\n- Pronomen: angehängt (*alzati, dimmelo, fallo, vacci*), bei Lei davor (*si accomodi, me lo dica*); bei *non + Infinitiv* beides (*non farlo / non lo fare*)",
  },
  {
    id: 'ref-perifrasis', level: 'B1', area: 'Verben', heading: 'Verbalperiphrasen', keywords: 'perifrasi stare per cominciare a smettere di continuare a tornare a riuscire a',
    body: 'Das erste Verb wird konjugiert, das zweite bleibt Infinitiv oder Gerundio.',
    table: { head: ['Periphrase', 'Bedeutung', 'Beispiel'], rows: [
      ['stare per + Inf.', 'gleich etwas tun', 'Sto per uscire.'], ['avere/essere appena + Part.', 'gerade getan haben', 'Sono appena arrivato.'], ['cominciare/mettersi a + Inf.', 'anfangen', 'Si è messo a piovere.'],
      ['smettere di + Inf.', 'aufhören', 'Ho smesso di fumare.'], ['tornare a + Inf.', 'wieder tun', 'È tornata a chiamare.'], ['essere solito + Inf.', 'gewöhnlich tun', 'Sono solito alzarmi presto.'],
      ['dovere + Inf.', 'müssen', 'Devo andare.'], ['bisogna + Inf.', 'man muss', 'Bisogna riciclare.'], ['stare + Ger.', 'gerade tun', 'Sta leggendo.'],
      ['continuare a + Inf.', 'weiterhin tun', 'Continua a lavorare.'], ['riuscire a + Inf.', 'es schaffen', 'Non riesco a dormire.'], ['finire per + Inf.', 'schließlich doch tun', 'Ha finito per accettare.'],
    ] },
  },
  {
    id: 'ref-conectores', level: 'B1', area: 'Register & Stil', heading: 'Konnektoren nach Funktion', keywords: 'connettivi inoltre tuttavia quindi anche se',
    table: { head: ['Funktion', 'Konnektoren'], rows: [
      ['Aufzählen', "in primo luogo, poi, infine, da un lato … dall'altro"], ['Ergänzen', 'inoltre, anche, perfino, per di più'],
      ['Gegensatz', 'ma, però, tuttavia, invece, bensì (nach Verneinung)'], ['Einräumen', 'anche se, benché / sebbene (+ Cong.), nonostante'],
      ['Grund', 'perché, siccome (Satzanfang), dato che, poiché, a causa di'], ['Folge', 'quindi, perciò, così, pertanto, di conseguenza'],
      ['Beispiel/Erklärung', 'per esempio, cioè, ossia'], ['Schluss', 'insomma, in conclusione, in definitiva'],
    ] },
    body: '*ma* vs. *bensì*: *Non è caro, ma/bensì economico* (Korrektur nach Verneinung; *bensì* klingt gehoben). *anzi* berichtigt steigernd: *Non è brutto, anzi!*',
  },
  {
    id: 'ref-relativos', level: 'B1', area: 'Pronomen', heading: 'Relativpronomen', keywords: 'che cui chi il quale dove ciò che',
    body: '- **che**: Subjekt und direktes Objekt, Personen und Sachen (*il libro che leggo*)\n- **Präposition + cui**: *la ragazza con cui ho parlato, la casa in cui vivo*\n- **il quale / la quale / i quali / le quali**: gehoben oder zur Klarstellung (*la figlia di Marco, la quale…*)\n- **quello che / ciò che**: das, was (*Quello che dici è vero*) · **il che**: was (bezogen auf den ganzen Satz)\n- **il cui / la cui / i cui / le cui**: dessen/deren – der Artikel richtet sich nach dem Besitz (*l\'autore la cui opera…*)\n- **chi**: wer, derjenige, der (*Chi dorme non piglia pesci*) · **dove**: Ort',
  },
];
