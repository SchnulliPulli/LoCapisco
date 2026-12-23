import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const epist: GrammarTopic = {
  id: 'c2-modalita-epistemica', level: 'C2', title: 'Epistemische Modalität & Hedging',
  summary: 'Grade der Gewissheit ausdrücken und Aussagen abschwächen – zentrale Kompetenz in Wissenschaft, Diplomatie und Debatte.',
  related: ['b2-futuro-anteriore', 'c1-congiuntivo-sfumature', 'c2-ironia-pragmatica'],
  sections: [
    {
      heading: 'Skala der Gewissheit',
      body: "- **Sicher:** senza dubbio, è certo che, è accertato che, è dimostrato che (+ Ind.)\n- **Sehr wahrscheinlich:** con ogni probabilità, tutto lascia pensare che (+ Cong.), è da supporre che, dovere + Inf.\n- **Möglich:** può darsi che + Cong., è possibile che + Cong., non è escluso che + Cong., forse + Ind.\n- **Unwahrscheinlich:** è poco probabile che + Cong., difficilmente + Ind., dubito che + Cong.\n- **Ausgeschlossen:** in nessun modo, è impensabile che + Cong.\n\n**dovere + Inf.** hat zwei Bedeutungen: Pflicht (*Devo partire*) und Vermutung (*Devono essere le otto*). Der Zusammenhang entscheidet.\n\n**Zeiten als Vermutung**: *Saranno le otto.* (Gegenwart: Futuro semplice) · *Sarà uscito. / Avrà avuto trent'anni.* (Vergangenheit: Futuro anteriore)",
    },
    {
      heading: 'Hedging (Abschwächung)',
      body: "- Konditional: *Si potrebbe pensare che … · Si direbbe che …* · Unpersönliches: *È stato ipotizzato che …*\n- **Condizionale der Distanzierung** (Presse): *Il ministro **si sarebbe dimesso*** = soll zurückgetreten sein (unbestätigt).\n- Einschränkende Adverbien: *in una certa misura, fino a un certo punto, apparentemente, presumibilmente*\n- Meta-Kommentar: *se non sbaglio, a mio avviso, per quanto ne so, che io sappia* (+ Cong.)\n- Verben: *sembrare, suggerire, indicare, lasciare supporre*",
      examples: [
        { it: 'Tutto lascia pensare che la crisi stia per finire.', de: 'Alles deutet darauf hin, dass die Krise bald zu Ende geht.' },
        { it: 'Che io sappia, nessuno ha protestato.', de: 'Soweit ich weiß, hat niemand protestiert.' },
        { it: 'Il presunto autore del furto è stato arrestato.', de: 'Der mutmaßliche Täter des Diebstahls wurde festgenommen.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-ep-1', 'Che io ___ (sapere), la riunione è confermata.', [['sappia']]),
    gap('g-c2-ep-2', 'Può darsi che ___ (avere, loro) ragione.', [['abbiano']]),
    gap('g-c2-ep-3', 'Non rispondono: ___ ___ (uscire). (Vermutung, Futuro anteriore)', [['saranno'], ['usciti', 'uscite']]),
    gap('g-c2-ep-4', "Non ho l'orologio, ma ___ (dovere) essere le undici.", [['devono', 'dovrebbero']]),
    ch('g-c2-ep-5', 'Welche Formulierung ist am vorsichtigsten?', ['È evidente che il metodo non funziona.', 'È dimostrato che il metodo non funziona.', 'Si potrebbe pensare che il metodo presenti alcuni limiti.', 'Senza dubbio il metodo non funziona.'], 2),
    mt('g-c2-ep-6', 'Ordne nach Gewissheit.', [['sicher', 'senza ombra di dubbio'], ['wahrscheinlich', 'con ogni probabilità'], ['möglich', 'non è escluso che'], ['unwahrscheinlich', 'dubito fortemente che']]),
    tr('g-c2-ep-7', 'Er dürfte etwa fünfzig gewesen sein.', ["Avrà avuto circa cinquant'anni", "Avrà avuto una cinquantina d'anni", "Avrà avuto più o meno cinquant'anni", "Avrà avuto sui cinquant'anni", "Doveva avere circa cinquant'anni", "Doveva avere una cinquantina d'anni", "Doveva avere più o meno cinquant'anni", "Doveva avere sui cinquant'anni", 'Doveva essere sulla cinquantina', 'Sarà stato sulla cinquantina']),
  ],
};

export const literario: GrammarTopic = {
  id: 'c2-stile-letterario', level: 'C2', title: 'Literarischer Stil & Tempora in der Erzählung',
  summary: 'Erzähltempora (Passato remoto, presente storico, imperfetto narrativo, Trapassato remoto), erlebte Rede und Stilmittel.',
  related: ['c1-gerundio-participio', 'c2-retorica', 'b1-passato-remoto'],
  sections: [
    {
      heading: 'Erzähltempora',
      body: "- **Passato remoto**: das Grundtempus der literarischen Erzählung, das Imperfetto malt den Hintergrund: *Pioveva. Lei aprì la porta e uscì.*\n- **presente storico**: macht Vergangenes lebendig: *Nel 1492 Colombo arriva in America.*\n- **imperfetto narrativo**: punktuelles Ereignis im Imperfetto, dramatisch oder journalistisch: *Alle tre del mattino esplodeva la bomba.*\n- **Zukunft in der Vergangenheit = Condizionale passato**: *Anni dopo **avrebbe ricordato** quel pomeriggio.* · in Biografien auch **futuro storico**: *Dieci anni dopo **scriverà** il suo capolavoro.*\n- **Trapassato remoto** (*ebbe finito, fu uscito*) – nur noch literarisch, nach *appena, dopo che, quando*: *Appena ebbe finito, uscì.*\n- **il fu + Name** = der verstorbene: *Il fu Mattia Pascal* (Roman von Pirandello, 1904).",
    },
    {
      heading: 'Stimme und Stilmittel',
      body: "- **discorso indiretto libero** (erlebte Rede): Gedanken der Figur ohne Redeeinleitung, mit Zeitverschiebung: *Domani glielo avrebbe detto. Come aveva fatto a non accorgersene prima?*\n- **Stilmittel:** metafora, similitudine (*come*), iperbole, personificazione, anafora, iperbato (*O belle a gli occhi miei tende latine*, Tasso), ellissi, sinestesia (*un urlo giallo*), ossimoro (*silenzio assordante*).\n- **Adjektivstellung:** vorangestellt = subjektiv/poetisch (*la bianca neve* – epiteto), nachgestellt = unterscheidend (*la camicia bianca*).",
      examples: [
        { it: 'Quella che era stata la sua casa è oggi un museo.', de: 'Das Haus, das einst ihres gewesen war, ist heute ein Museum.' },
        { it: 'Molti anni dopo, davanti allo specchio, avrebbe ricordato quel pomeriggio.', de: 'Viele Jahre später, vor dem Spiegel, sollte er sich an jenen Nachmittag erinnern.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-li-1', '„Il fu Mattia Pascal“ (Pirandello) – „il fu“ bedeutet hier …', ['der zukünftige', 'der verstorbene', 'der berühmte', 'der angebliche'], 1),
    ch('g-c2-li-2', '„un silenzio assordante“ ist ein …', ['Oxymoron (ossimoro)', 'Vergleich (similitudine)', 'Hyperbaton (iperbato)', 'Anapher (anafora)'], 0),
    ch('g-c2-li-3', 'Welche Zeit ist „fu uscito“ in „Appena fu uscito, cominciò a piovere“?', ['Trapassato prossimo', 'Trapassato remoto', 'Futuro anteriore', 'Condizionale passato'], 1),
    gap('g-c2-li-4', 'Anni dopo, lei ___ (scoprire, Zukunft in der Vergangenheit: Condizionale passato) la verità.', [['avrebbe scoperto']]),
    mt('g-c2-li-5', 'Stilmittel zuordnen.', [['„I suoi occhi erano due stelle“', 'metafora'], ['„Bianco come la neve“', 'similitudine'], ["„Te l'ho detto mille volte“", 'iperbole'], ['„Il vento sussurrava“', 'personificazione']]),
    tr('g-c2-li-6', 'Morgen würde sie es ihm sagen. (erlebte Rede)', ['Domani glielo avrebbe detto', "Domani gliel'avrebbe detto", 'Glielo avrebbe detto domani', "Gliel'avrebbe detto domani", "L'indomani glielo avrebbe detto", "L'indomani gliel'avrebbe detto"]),
  ],
};

export const modismos: GrammarTopic = {
  id: 'c2-modi-di-dire', level: 'C2', title: 'Redewendungen, Sprichwörter & Phraseologie',
  summary: 'Feste Wendungen mit ihrer Bedeutung, ihrem Register und ihrer grammatischen Struktur.',
  related: ['c2-ironia-pragmatica', 'c2-varieta'],
  sections: [
    {
      heading: 'Häufige Redewendungen',
      body: "Redewendungen sind feste Einheiten: Wörter nicht austauschen, aber Verb und Pronomen konjugieren (*mi ha preso in giro, hai fatto una gaffe*).",
      table: { head: ['Wendung', 'Bedeutung'], rows: [
        ['prendere in giro qualcuno', 'jdn. auf den Arm nehmen'], ['fare una gaffe', 'ins Fettnäpfchen treten'], ['avere la testa fra le nuvole', 'geistesabwesend sein'], ['costare un occhio della testa', 'ein Vermögen kosten'],
        ['non avere peli sulla lingua', 'kein Blatt vor den Mund nehmen'], ['darsi una mossa', 'sich ranhalten'], ['vendere lucciole per lanterne', 'jdm. ein X für ein U vormachen'], ['gettare la spugna', 'das Handtuch werfen, aufgeben'],
        ['essere un gioco da ragazzi', 'ein Kinderspiel sein'], ['gettare benzina sul fuoco', 'Öl ins Feuer gießen'], ['averne fin sopra i capelli', 'die Nase voll haben'], ['chiudere un occhio', 'ein Auge zudrücken'],
        ['piovere a catinelle', 'in Strömen regnen'], ['rimanere di sasso', 'wie versteinert sein'], ["cercare il pelo nell'uovo", 'ein Haar in der Suppe suchen'], ['non combinarne una giusta', 'nichts richtig machen'],
      ] },
    },
    {
      heading: 'Sprichwörter & Struktur',
      body: "- *Meglio tardi che mai.* · *A caval donato non si guarda in bocca.* · *Chi troppo vuole nulla stringe.* · *Chi dorme non piglia pesci.* · *Dimmi con chi vai e ti dirò chi sei.* · *Non tutti i mali vengono per nuocere.*\n- Sprichwörter werden oft **nur angedeutet**: *Sai com'è, a caval donato…*\n- Viele Wendungen sind **fest im Pronomen**: *farcela, cavarsela, prendersela con qualcuno, avercela con qualcuno, svignarsela*. Das Pronomen *la* bleibt unverändert: *me la cavo, te la cavi …*\n- Register beachten: *averne le scatole piene* (ugs., derb) vs. *essere stufo* (ugs.-neutral) vs. *essere stanco di qualcosa* (neutral).",
    },
  ],
  exercises: [
    ch('g-c2-mo-1', '„Non credergli, ti sta prendendo in ___.“', ['mano', 'giro', 'testa', 'bocca'], 1),
    ch('g-c2-mo-2', "„Quell'esame è stato un gioco da ___.“", ['signori', 'ragazzi', 'uomini', 'campioni'], 1),
    ch('g-c2-mo-3', '„Fare una gaffe“ heißt …', ['sich beeilen', 'ins Fettnäpfchen treten', 'tanzen', 'sich verlaufen'], 1),
    gap('g-c2-mo-4', 'Meglio tardi che ___.', [['mai']]),
    gap('g-c2-mo-5', 'Non tutti i mali ___ per nuocere.', [['vengono']]),
    mt('g-c2-mo-6', 'Wendung → Bedeutung', [['gettare la spugna', 'aufgeben'], ['chiudere un occhio', 'ein Auge zudrücken'], ['gettare benzina sul fuoco', 'Öl ins Feuer gießen'], ['avere la testa fra le nuvole', 'geistesabwesend sein']]),
    tr('g-c2-mo-7', 'Es regnet in Strömen.', ['Piove a catinelle', 'Sta piovendo a catinelle', 'Piove a dirotto', 'Sta piovendo a dirotto', 'Diluvia', 'Sta diluviando']),
  ],
};

export const ironia: GrammarTopic = {
  id: 'c2-ironia-pragmatica', level: 'C2', title: 'Ironie, Implikaturen & Pragmatik',
  summary: 'Was gemeint ist, aber nicht gesagt wird: Ironie, Höflichkeitsstrategien, Diskursmarker und Intonation.',
  related: ['c2-modalita-epistemica', 'c2-modi-di-dire'],
  sections: [
    {
      heading: 'Ironie und Implikatur',
      body: "- **Ironie** durch Übertreibung oder Gegenteil, oft mit Markern: *Che bello, un'altra riunione! · Andiamo bene! · Ci mancava solo questa!* · ***bello* + Nomen** ist im Ausruf oft ironisch: *Bell'amico che sei! · Bella roba! · Un bel guaio.*\n- **Implikatur**: *— Vieni alla festa? — Domani ho un esame.* (= nein).\n- **Litotes** (Untertreibung durch Verneinung): *Non è niente male* (= sehr gut). *Non è proprio economico* (= teuer).",
    },
    {
      heading: 'Höflichkeit und Diskursmarker',
      body: "- **Abschwächung**: Imperfetto di cortesia (*Volevo chiederLe …*), Diminutiv (*un attimino, un momentino*), *Le dispiacerebbe …?*, *se non è troppo disturbo*.\n- **Zustimmung abschwächen / widersprechen**: *Sì, però … · Beh, insomma … · Beh, genio è una parola grossa …*\n- **Diskursmarker**: *beh* (Zögern/Einschränkung), *allora* (Auftakt), *cioè* (Präzisierung: *È caro, cioè, carissimo*), *anzi* (Korrektur/Steigerung), *insomma* (Fazit oder „so lala“), *vabbè* (Resignation/Abschluss), *ma dai* (Überraschung), *guarda* (Aufmerksamkeit), *dai* (Aufforderung/Abschluss), *magari* („schön wär’s!“).",
      examples: [
        { it: 'Complimenti per la puntualità! (bei einer Stunde Verspätung)', de: 'Na, wie pünktlich! (ironisch)' },
        { it: 'Beh, geniale è una parola grossa… non saprei.', de: 'Naja, gleich genial … ich weiß nicht.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-ir-1', '„Non è esattamente un genio.“ bedeutet …', ['Er ist sehr klug.', 'Er ist nicht besonders klug.', 'Er ist genau ein Genie.', 'Er ist kein Mensch.'], 1),
    ch('g-c2-ir-2', '— Ti aiuto con il trasloco? — Guarda, non mi dispiacerebbe affatto. Bedeutung:', ['Nein danke.', 'Ja, gern.', 'Vielleicht später.', 'Das ist schlecht.'], 1),
    ch('g-c2-ir-3', 'Welcher Ausruf ist (meist) ironisch?', ['Grazie mille!', "Bell'amico che sei!", 'Che gioia vederti!', 'Congratulazioni!'], 1),
    ch('g-c2-ir-4', '„Volevo chiederLe se …“ – das Imperfetto ist hier Ausdruck von …', ['Vergangenheit', 'Höflichkeit', 'Ironie', 'Befehl'], 1),
    mt('g-c2-ir-5', 'Diskursmarker → Funktion', [['cioè', 'Präzisierung'], ['vabbè', 'Resignation'], ['ma dai', 'Überraschung'], ['beh, …', 'Widerspruch abschwächen']]),
    gap('g-c2-ir-6', 'Questo vino non è ___ male. (Litotes = sehr gut)', [['niente', 'affatto', 'mica', 'per niente']]),
  ],
};

export const retorica: GrammarTopic = {
  id: 'c2-retorica', level: 'C2', title: 'Rhetorik & Argumentationsstrategien',
  summary: 'Thesen aufbauen, Gegenargumente einbinden und widerlegen, Publikum überzeugen – Strukturen für Essay, Rede und Debatte.',
  related: ['b2-connettivi', 'c1-registro-formale', 'c2-modalita-epistemica'],
  sections: [
    {
      heading: 'Argumentationsschritte',
      body: "- **These:** *Sostengo che … · La mia tesi è che … · Parto dal presupposto che …*\n- **Konzession + Widerlegung** (stärkstes Muster): *È vero che …; tuttavia, … · Nessuno nega che + Cong.; eppure … · Se è vero che …, è altrettanto vero che …*\n- **Argument durch Autorität/Daten:** *Secondo i dati ISTAT … · Come sottolinea …*\n- **Reductio ad absurdum:** *Se seguissimo questa logica, dovremmo …*\n- **Rhetorische Frage:** *Non meritiamo forse …?*\n- **Steigerung:** *non solo … ma anche … · anzi, … · per di più … · per non parlare di …*\n- **Schluss:** *In definitiva, … · Tutto ciò porta a concludere che …*",
    },
    {
      heading: 'Stilmittel der Rede',
      body: "Anapher (*Vogliamo … vogliamo … vogliamo …*), Trikolon (drei Glieder), Antithese (*non è una spesa, è un investimento*), Chiasmus (*mangiare per vivere, non vivere per mangiare*), Appell ans Publikum (*Pensate a …*).",
      examples: [
        { it: 'Nessuno nega che la tecnologia abbia dei vantaggi; tuttavia, i rischi sono evidenti.', de: 'Niemand bestreitet, dass die Technik Vorteile hat; allerdings sind die Risiken offensichtlich.' },
        { it: 'Non è una spesa, è un investimento.', de: 'Das ist keine Ausgabe, das ist eine Investition.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-re-1', 'Nessuno nega che il provvedimento ___ (essere) necessario; tuttavia, arriva tardi.', [['sia']]),
    gap('g-c2-re-2', 'Non solo è costoso, ___ è anche inefficace.', [['ma']]),
    ch('g-c2-re-3', 'Welche Struktur leitet eine Widerlegung nach einer Konzession ein?', ['Per esempio', 'Tuttavia', 'In primo luogo', 'Vale a dire'], 1),
    ch('g-c2-re-4', '„Mangiare per vivere, non vivere per mangiare“ ist ein …', ['Chiasmus', 'Trikolon', 'Euphemismus', 'Oxymoron'], 0),
    mt('g-c2-re-5', 'Schritt → Formulierung', [['These', 'Sostengo che'], ['Konzession', 'È vero che'], ['Steigerung', 'per di più'], ['Schluss', 'In definitiva']]),
    tr('g-c2-re-6', 'Wenn wir dieser Logik folgten, müssten wir alle Schulen schließen.', ['Se seguissimo questa logica, dovremmo chiudere tutte le scuole', 'Se seguissimo quella logica, dovremmo chiudere tutte le scuole', 'Seguendo questa logica, dovremmo chiudere tutte le scuole', 'Se seguissimo tale logica, dovremmo chiudere tutte le scuole']),
  ],
};
