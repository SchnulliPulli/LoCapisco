import type { ReadingText } from '../../types';
import { MORE_READINGS } from './more';
import { parseTexts } from './parse';
import a1 from './texte/a1';
import a2 from './texte/a2';
import b1 from './texte/b1';
import b2 from './texte/b2';
import c1 from './texte/c1';
import c2 from './texte/c2';

const BASE_READINGS: ReadingText[] = [
  {
    id: 'r-a1-lettera', level: 'A1', title: "Una lettera alla mia amica tedesca",
    paragraphs: [
      "Cara Lena, mi chiamo Paolo e ho ventidue anni. Sono di Siena, ma adesso abito a Bologna, in un appartamento con due coinquilini. Studio Storia all'università e il pomeriggio lavoro in una libreria.",
      "La mia città è piccola e molto bella. C'è una cattedrale grande e ci sono molti bar in centro. Il fine settimana vado in montagna con i miei amici o guardo dei film a casa. Mi piace molto la musica, ma non mi piace cucinare. E tu? Com'è la tua città? Un abbraccio, Paolo.",
    ],
    glossary: { appartamento: 'Wohnung', libreria: 'Buchladen', coinquilini: 'Mitbewohner', cattedrale: 'Kathedrale', montagna: 'Berge, Gebirge' },
    questions: [
      { id: 'rq-a1-1', type: 'choice', prompt: "Dove abita Paolo adesso?", options: ["A Siena", "A Bologna", "In una libreria", "In montagna"], answer: 1 },
      { id: 'rq-a1-2', type: 'choice', prompt: "Che cosa fa Paolo il pomeriggio?", options: ["Studia all'università", "Cucina", "Lavora in una libreria", "Va in cattedrale"], answer: 2 },
      { id: 'rq-a1-3', type: 'choice', prompt: "Che cosa non piace a Paolo?", options: ["La musica", "Cucinare", "I film", "La montagna"], answer: 1 },
      { id: 'rq-a1-4', type: 'choice', prompt: 'Richtig oder falsch? „Paolo abita da solo.“', options: ['Richtig', 'Falsch – er wohnt mit zwei Mitbewohnern'], answer: 1 },
    ],
  },
  {
    id: 'r-a1-giornata', level: 'A1', title: "Una giornata normale di Marta",
    paragraphs: [
      "Marta si alza alle sette e mezza. Fa colazione con un cappuccino e un cornetto in un bar vicino a casa sua. Lavora in un ufficio dalle nove alle cinque. All'una pranza con i suoi colleghi.",
      "Il pomeriggio va in palestra due volte alla settimana. Oggi ha fatto la spesa al supermercato e ha cucinato una lasagna. Stasera cena con il suo ragazzo. Va a letto tardi, a mezzanotte.",
    ],
    glossary: { cornetto: 'Hörnchen, Croissant', 'fare la spesa': 'Lebensmittel einkaufen', palestra: 'Fitnessstudio' },
    questions: [
      { id: 'rq-a1-5', type: 'choice', prompt: "A che ora si alza Marta?", options: ["Alle sette", "Alle sette e mezza", "Alle nove", "A mezzanotte"], answer: 1 },
      { id: 'rq-a1-6', type: 'choice', prompt: "Con chi pranza Marta?", options: ["Con il suo ragazzo", "Con la sua famiglia", "Con i suoi colleghi", "Da sola"], answer: 2 },
      { id: 'rq-a1-7', type: 'choice', prompt: "Che cosa ha fatto oggi?", options: ["È andata in palestra", "Ha fatto la spesa e ha cucinato", "È andata a Roma", "Ha cenato al ristorante"], answer: 1 },
    ],
  },
  {
    id: 'r-a2-mercato', level: 'A2', title: "Una mattina al mercato",
    paragraphs: [
      "Ogni sabato Marta va al mercato del suo quartiere. Lì compra frutta, verdura e pesce fresco.",
      "Le piace parlare con i venditori perché sono molto simpatici. Oggi ha comprato un chilo di pomodori e due meloni.",
    ],
    glossary: { venditori: 'Verkäufer', pesce: 'Fisch', quartiere: 'Stadtviertel' },
    questions: [
      { id: 'rq-a2-1', type: 'choice', prompt: "Quando va Marta al mercato?", options: ["Ogni domenica", "Ogni sabato", "Tutti i giorni", "Una volta al mese"], answer: 1 },
      { id: 'rq-a2-2', type: 'choice', prompt: "Perché le piace parlare con i venditori?", options: ["Sono economici", "Sono simpatici", "Sono veloci", "Sono suoi parenti"], answer: 1 },
    ],
  },
  {
    id: 'r-b2-telelavoro', level: 'B2', title: "Il successo del lavoro da remoto",
    paragraphs: [
      "Dopo la pandemia il lavoro da remoto, che in Italia molti chiamano «smart working», ha smesso di essere un'eccezione ed è diventato un'opzione abituale in numerosi settori. Sebbene molti dipendenti apprezzino la flessibilità, altri avvertono che il confine tra vita professionale e vita privata si sta sfumando.",
      "Gli esperti raccomandano che le aziende stabiliscano regole chiare sul diritto alla disconnessione, in modo che il riposo non venga compromesso. Inoltre, sottolineano l'importanza di favorire la comunicazione tra colleghi, poiché l'isolamento può incidere sul rendimento.",
    ],
    glossary: { sfumarsi: 'verschwimmen', disconnessione: 'Abschalten/Nichterreichbarkeit', rendimento: 'Leistung' },
    questions: [
      { id: 'rq-b2-1', type: 'choice', prompt: "Di che cosa avvertono alcuni dipendenti?", options: ["Che il lavoro da remoto è caro", "Che si perde il confine tra lavoro e vita privata", "Che manca la tecnologia", "Che guadagnano di meno"], answer: 1 },
      { id: 'rq-b2-2', type: 'choice', prompt: 'Welche Funktion hat „inoltre“ im 2. Absatz?', options: ['Gegensatz', 'Ergänzung (außerdem)', 'Folge', 'Bedingung'], answer: 1 },
    ],
  },
  {
    id: 'r-a2-biografia', level: 'A2', title: "La vita di Lucia",
    paragraphs: [
      "Lucia è nata nel 1994 a Genova. Da piccola abitava con i genitori e la nonna in un appartamento vicino al mare, e ogni estate passava qualche settimana nel paese del nonno. Le lingue le sono sempre piaciute.",
      "Nel 2013 ha cominciato l'università e ha studiato Traduzione per quattro anni. Al terzo anno ha ottenuto una borsa di studio ed è andata in Germania. Lì ha conosciuto Jonas, che le ha insegnato a cucinare e ad andare in bicicletta. Un anno più tardi è tornata in Italia, ma non ha dimenticato la Germania.",
      "Oggi lavora in una casa editrice a Milano e abita nello stesso quartiere da tre anni. Due mesi fa ha comprato un appartamento piccolo e luminoso. Non ha ancora i mobili, ma è molto contenta.",
    ],
    glossary: { 'borsa di studio': 'Stipendium', 'casa editrice': 'Verlag', luminoso: 'hell', mobili: 'Möbel', ottenere: 'erhalten, bekommen' },
    questions: [
      { id: 'rq-a2k-1', type: 'choice', prompt: "Dov'è nata Lucia?", options: ["A Milano", "A Genova", "In Germania", "In un piccolo paese"], answer: 1 },
      { id: 'rq-a2k-2', type: 'choice', prompt: "Per quanto tempo ha studiato all'università?", options: ["Per due anni", "Per tre anni", "Per quattro anni", "Per un anno"], answer: 2 },
      { id: 'rq-a2k-3', type: 'choice', prompt: "Che cosa ha ottenuto al terzo anno?", options: ["Un appartamento", "Una borsa di studio", "Un lavoro", "Un viaggio a Milano"], answer: 1 },
      { id: 'rq-a2k-4', type: 'choice', prompt: "Che cosa ha fatto due mesi fa?", options: ["Si è trasferita in Germania", "Ha cominciato l'università", "Ha comprato un appartamento", "Ha conosciuto Jonas"], answer: 2 },
      { id: 'rq-a2k-5', type: 'choice', prompt: 'Warum steht „abitava“ (Absatz 1) im Imperfetto?', options: ['Es war ein einmaliges Ereignis.', 'Es beschreibt eine Gewohnheit / einen Zustand in der Kindheit.', 'Es ist die Zukunft.', 'Es ist eine Anweisung.'], answer: 1 },
    ],
  },
  {
    id: 'r-a2-prima', level: 'A2', title: "Prima e adesso",
    paragraphs: [
      "Mio nonno racconta che, quando era giovane, la vita era molto diversa. Nelle case non c'era la televisione e la sera la gente usciva in piazza per parlare. I bambini giocavano per strada finché non faceva buio e le madri cucinavano ogni giorno, perché non esistevano i piatti pronti.",
      "Un giorno, molti anni fa, ha avuto un incidente in bicicletta mentre tornava dal lavoro. È stato una settimana in ospedale e lì, mentre riposava, ha conosciuto mia nonna, che ci lavorava come infermiera. Si sono sposati due anni dopo.",
      "Oggi mio nonno dice che non sente la mancanza di tutto, ma che allora la gente aveva più tempo per chiacchierare.",
    ],
    glossary: { 'fare buio': 'dunkel werden', infermiera: 'Krankenschwester', 'sentire la mancanza di': 'vermissen', chiacchierare: 'plaudern', esistevano: 'gab es (esistere)' },
    questions: [
      { id: 'rq-a2k-6', type: 'choice', prompt: "Che cosa faceva la gente la sera, una volta?", options: ["Guardava la TV", "Usciva in piazza a parlare", "Lavorava", "Viaggiava"], answer: 1 },
      { id: 'rq-a2k-7', type: 'choice', prompt: "Quanto tempo è stato in ospedale il nonno?", options: ["Un giorno", "Una settimana", "Un mese", "Due anni"], answer: 1 },
      { id: 'rq-a2k-8', type: 'choice', prompt: "Dove ha conosciuto la sua futura moglie?", options: ["In piazza", "A una festa", "In ospedale", "Nel negozio dove lavorava lei"], answer: 2 },
      { id: 'rq-a2k-9', type: 'choice', prompt: 'Welche Zeit steht für das Ereignis „ha avuto un incidente“?', options: ['Imperfetto', 'Passato prossimo', 'Presente', 'Futuro'], answer: 1 },
    ],
  },
  {
    id: 'r-b1-futuro', level: 'B1', title: "Come vivremo fra trent'anni?",
    paragraphs: [
      "Nessuno sa con certezza come sarà il mondo nel 2055, ma molti esperti osano fare previsioni. Secondo la maggior parte di loro, vivremo in città più grandi e più verdi, ed è probabile che l'auto privata perda importanza rispetto ai mezzi pubblici e alla bicicletta.",
      "Alcuni ricercatori credono che l'intelligenza artificiale cambierà profondamente il lavoro: molti compiti ripetitivi spariranno e nasceranno professioni che oggi non immaginiamo nemmeno. Altri, invece, non credono che le macchine possano sostituire la creatività umana.",
      "Una cosa è chiara: il cambiamento climatico segnerà la nostra vita. Se non ridurremo le emissioni, ci saranno più siccità e alluvioni. Per questo è indispensabile che governi e cittadini agiscano subito.",
    ],
    glossary: { previsione: 'Prognose', osare: 'sich trauen, wagen', compiti: 'Aufgaben', sostituire: 'ersetzen', siccità: 'Dürre', alluvioni: 'Überschwemmungen' },
    questions: [
      { id: 'rq-b1k-1', type: 'choice', prompt: "Secondo il testo, che cosa perderà importanza?", options: ["I mezzi pubblici", "L'auto privata", "La bicicletta", "Le città"], answer: 1 },
      { id: 'rq-b1k-2', type: 'choice', prompt: "Che cosa pensano alcuni della creatività?", options: ["Che le macchine la sostituiranno presto", "Che le macchine non la possono sostituire", "Che non esiste più", "Che è un problema"], answer: 1 },
      { id: 'rq-b1k-3', type: 'choice', prompt: 'Warum steht „perda“ im Congiuntivo?', options: ['Wegen „è probabile che“', 'Wegen „la maggior parte“', 'Es ist ein Imperativ', 'Wegen „rispetto a“'], answer: 0 },
      { id: 'rq-b1k-4', type: 'choice', prompt: '„Se non ridurremo le emissioni, ci saranno …“ – welcher Satztyp?', options: ['Irreale Bedingung', 'Reale Bedingung (se + Futur, Futur)', 'Indirekte Rede', 'Relativsatz'], answer: 1 },
    ],
  },
  {
    id: 'r-b1-amicizia', level: 'B1', title: "Un'amicizia a distanza",
    paragraphs: [
      "Ho conosciuto Irene durante uno scambio a Lione, quando avevamo tutte e due vent'anni. Siamo andate d'accordo fin dal primo giorno: lei era appena arrivata da Palermo e io ero arrivata una settimana prima, perciò le ho fatto vedere la città.",
      "Alla fine del semestre ognuna è tornata nel proprio Paese. All'inizio parlavamo quasi tutti i giorni, ma a poco a poco abbiamo smesso di scriverci. Due anni fa, all'improvviso, mi ha telefonato: si sposava e voleva che io fossi al suo matrimonio.",
      "Da allora ci vediamo almeno una volta all'anno. Sono molto felice che abbiamo ritrovato la nostra amicizia e spero che non perdiamo mai più i contatti.",
    ],
    glossary: { scambio: 'Austausch', ritrovare: 'wiederfinden', matrimonio: 'Hochzeit' },
    questions: [
      { id: 'rq-b1k-5', type: 'choice', prompt: "Chi è arrivata prima a Lione?", options: ["Irene", "La narratrice", "Sono arrivate insieme", "Non si sa"], answer: 1 },
      { id: 'rq-b1k-6', type: 'choice', prompt: "Che cosa è successo dopo il semestre?", options: ["Sono andate a vivere insieme", "A poco a poco hanno smesso di scriversi", "Hanno litigato", "Irene si è trasferita a Lione"], answer: 1 },
      { id: 'rq-b1k-7', type: 'choice', prompt: "Perché Irene le ha telefonato due anni fa?", options: ["Per chiederle dei soldi", "Per invitarla al suo matrimonio", "Perché era malata", "Per uno scambio"], answer: 1 },
      { id: 'rq-b1k-8', type: 'choice', prompt: '„ero arrivata una settimana prima“ ist …', options: ['Trapassato prossimo', 'Imperfetto', 'Passato prossimo', 'Condizionale'], answer: 0 },
    ],
  },
  {
    id: 'r-b2-scienza', level: 'B2', title: "Un vaccino in tempi record",
    paragraphs: [
      "Per decenni, sviluppare un vaccino ha richiesto dai dieci ai quindici anni. Per questo ha sorpreso tutti che, in meno di un anno, diversi laboratori fossero riusciti a produrre vaccini efficaci contro un virus completamente nuovo.",
      "Gli esperti insistono sul fatto che non si è trattato di un miracolo. La tecnologia utilizzata veniva studiata da anni, e i governi hanno investito somme enormi affinché gli studi clinici potessero svolgersi in parallelo e non uno dopo l'altro.",
      "Ciononostante, molti cittadini diffidavano. «Se mi avessero spiegato meglio come funzionava, mi sarei vaccinata prima», ammette un'infermiera in pensione. In vista della prossima crisi, gli scienziati chiedono che la divulgazione sia rapida quanto la ricerca.",
    ],
    glossary: { 'in tempi record': 'in Rekordzeit', 'studi clinici': 'klinische Studien', diffidare: 'misstrauen', divulgazione: 'allgemein verständliche Vermittlung' },
    questions: [
      { id: 'rq-b2k-1', type: 'choice', prompt: "Perché è stato possibile sviluppare il vaccino così in fretta?", options: ["Per puro caso", "Perché la tecnologia era già studiata e ci sono stati grandi investimenti", "Perché sono stati saltati gli studi clinici", "Perché il virus era già noto"], answer: 1 },
      { id: 'rq-b2k-2', type: 'choice', prompt: "Che cosa dice l'infermiera in pensione?", options: ["Che non si vaccinerà mai", "Che con informazioni migliori si sarebbe vaccinata prima", "Che il vaccino non funziona", "Che ha lavorato in laboratorio"], answer: 1 },
      { id: 'rq-b2k-3', type: 'choice', prompt: '„fossero riusciti“ ist …', options: ['Congiuntivo trapassato', 'Condizionale passato', 'Trapassato prossimo (Indicativo)', 'Futuro anteriore'], answer: 0 },
      { id: 'rq-b2k-4', type: 'choice', prompt: "Che cosa chiedono gli scienziati?", options: ["Più soldi per sé", "Che la divulgazione sia altrettanto rapida", "Meno studi clinici", "Di vietare i vaccini"], answer: 1 },
    ],
  },
  {
    id: 'r-b2-borgo', level: 'B2', title: "Ritorno al borgo",
    paragraphs: [
      "Cinque anni fa Silvia faceva la grafica in un'agenzia di Milano. Guadagnava bene, ma passava due ore al giorno sui mezzi pubblici e vedeva a malapena i suoi amici. «Ero diventata una persona che lavorava e basta», ricorda.",
      "Quando l'azienda le ha proposto di lavorare da remoto, non ci ha pensato due volte: si è trasferita in un borgo del Molise di 300 abitanti. All'inizio i vicini la guardavano con curiosità; oggi organizza un festival del cinema che ogni estate attira migliaia di visitatori.",
      "Non tutto è idilliaco. La connessione a internet salta spesso e l'ospedale più vicino è a 40 chilometri. Eppure Silvia ha le idee chiare: «Anche se mi offrissero il doppio, non tornerei in città».",
    ],
    glossary: { borgo: 'altes, kleines Dorf', 'a malapena': 'kaum', 'non pensarci due volte': 'nicht lange überlegen', idilliaco: 'idyllisch' },
    questions: [
      { id: 'rq-b2k-5', type: 'choice', prompt: "Perché Silvia ha lasciato Milano?", options: ["È stata licenziata", "Passava troppo tempo tra lavoro e spostamenti", "Si è sposata", "Voleva studiare cinema"], answer: 1 },
      { id: 'rq-b2k-6', type: 'choice', prompt: "Che cosa ha creato Silvia nel borgo?", options: ["Un'agenzia di grafica", "Un festival del cinema", "Un ospedale", "Una scuola"], answer: 1 },
      { id: 'rq-b2k-7', type: 'choice', prompt: "Quale problema viene menzionato nel testo?", options: ["I vicini sono ostili", "Internet spesso non funziona", "Non c'è lavoro", "Fa troppo caldo"], answer: 1 },
      { id: 'rq-b2k-8', type: 'choice', prompt: '„Anche se mi offrissero il doppio“ drückt aus …', options: ['eine Tatsache', 'eine unwahrscheinliche Annahme', 'eine Bitte', 'eine Vergangenheit'], answer: 1 },
    ],
  },
  {
    id: 'r-c1-bilinguismo', level: 'C1', title: "Il cervello bilingue",
    paragraphs: [
      "Per buona parte del Novecento si è creduto che crescere un bambino in due lingue contemporaneamente gli creasse confusione. Oggi, tuttavia, sono pochi gli specialisti che sostengono questa idea. Ciò che invece appare chiaro è che il bilinguismo non trasforma nessuno in un genio, per quanto lo promettano certe pubblicità di scuole di lingue.",
      "Diversi studi segnalano che le persone bilingui tendono a passare da un compito all'altro con maggiore facilità, sebbene altri lavori non siano riusciti a replicare tali risultati. La comunità scientifica discute da anni se il cosiddetto «vantaggio bilingue» esista o se si tratti di un bias di pubblicazione: gli studi dai risultati eclatanti vengono pubblicati; quelli che non trovano nulla, di rado.",
      "Quello che nessuno mette in discussione è il valore sociale e affettivo del parlare la lingua dei nonni, si tratti del cinese, dell'arabo o di un dialetto. Perderla, fanno notare gli psicologi, può essere vissuto come una forma di sradicamento. Mantenerla, al contrario, rafforza il senso di appartenenza, anche quando il bambino risponde in un'altra lingua.",
    ],
    glossary: { crescere: 'hier: aufziehen', eclatante: 'aufsehenerregend', 'bias di pubblicazione': 'Publikationsbias', affettivo: 'emotional', sradicamento: 'Entwurzelung' },
    questions: [
      { id: 'rq-c1k-1', type: 'choice', prompt: "Che cosa pensa oggi la maggior parte degli specialisti?", options: ["Che il bilinguismo confonda i bambini", "Che il bilinguismo non crei confusione", "Che trasformi i bambini in geni", "Che sia meglio aspettare l'adolescenza"], answer: 1 },
      { id: 'rq-c1k-2', type: 'choice', prompt: "Perché si dubita del «vantaggio bilingue»?", options: ["Perché nessuno lo ha studiato", "Perché alcuni risultati non sono stati replicati", "Perché è illegale studiarlo", "Perché i bambini bilingui parlano peggio"], answer: 1 },
      { id: 'rq-c1k-3', type: 'choice', prompt: '„sebbene altri lavori non siano riusciti …“ – sebbene bedeutet hier …', options: ['wenn', 'obwohl/wenngleich', 'sobald', 'weil'], answer: 1 },
      { id: 'rq-c1k-4', type: 'choice', prompt: 'Laut Text stärkt die Sprache der Großeltern vor allem …', options: ['die Mathematiknoten', 'das Zugehörigkeitsgefühl', 'die Aussprache', 'das Gedächtnis'], answer: 1 },
    ],
  },
  {
    id: 'r-c1-consumo', level: 'C1', title: "La trappola della moda veloce",
    paragraphs: [
      "Una maglietta a cinque euro sembra un affare. Sennonché, dietro quel prezzo si nasconde una filiera che attraversa diversi continenti e nella quale, non di rado, vengono violati diritti elementari dei lavoratori. La delocalizzazione della produzione ha permesso di abbattere i costi; quel che di solito non si racconta è chi paga la differenza.",
      "L'industria tessile è responsabile di una quota considerevole delle emissioni globali e del consumo d'acqua. Per quanto i grandi marchi annuncino collezioni «sostenibili», gli esperti avvertono che il problema di fondo non è il materiale, bensì il volume: si producono molti più capi di quanti se ne indossino.",
      "Di fronte a tutto ciò crescono i negozi dell'usato e le piattaforme di scambio. Il loro impatto resta tuttavia limitato, finché comprare vestiti nuovi risulterà più economico e più comodo che ripararli.",
    ],
    glossary: { affare: 'hier: Schnäppchen', sennonché: 'allerdings, nur dass', filiera: 'Lieferkette', violare: 'verletzen (Recht)', abbattere: 'senken', 'di fondo': 'grundlegend' },
    questions: [
      { id: 'rq-c1k-5', type: 'choice', prompt: "Qual è, secondo gli esperti, il problema principale?", options: ["Il materiale dei vestiti", "L'enorme quantità di vestiti prodotti", "I prezzi alti", "La mancanza di negozi"], answer: 1 },
      { id: 'rq-c1k-6', type: 'choice', prompt: "Che cosa ha permesso la delocalizzazione?", options: ["Di aumentare gli stipendi", "Di ridurre i costi", "Di migliorare i diritti dei lavoratori", "Di ridurre le emissioni"], answer: 1 },
      { id: 'rq-c1k-7', type: 'choice', prompt: "Perché l'usato ha un impatto limitato?", options: ["Perché è illegale", "Perché comprare il nuovo è più economico e comodo", "Perché i vestiti usati sono di cattiva qualità", "Perché non ci sono piattaforme"], answer: 1 },
      { id: 'rq-c1k-8', type: 'choice', prompt: '„Sennonché“ leitet ein …', options: ['eine Einschränkung', 'ein Beispiel', 'eine Zusammenfassung', 'eine Zeitangabe'], answer: 0 },
    ],
  },
  {
    id: 'r-c2-lettere', level: 'C2', title: "Le lettere in soffitta",
    paragraphs: [
      "Le trovò un martedì di pioggia, legate con un nastro che un tempo doveva essere stato azzurro. Erano lettere di sua nonna, già maestra in un paese dell'Appennino prima della guerra, ed erano indirizzate a un uomo il cui nome nessuno, in famiglia, aveva mai pronunciato.",
      "Lesse la prima in piedi, accanto alla finestra; la seconda, ormai seduta sul pavimento polveroso. La grafia, fitta ed elegante, parlava di libri prestati, di passeggiate lungo il fiume, di un futuro dato per scontato. Com'era possibile che non le avessero mai raccontato nulla? Che sua madre lo sapesse?",
      "Anni dopo avrebbe scritto un romanzo su quella storia, cambiando però i nomi e, soprattutto, il finale. «La realtà», avrebbe detto in un'intervista, «non è sempre verosimile; la letteratura non può permettersi questo lusso».",
    ],
    glossary: { soffitta: 'Dachboden', nastro: 'Band', 'dare per scontato': 'als selbstverständlich betrachten', verosimile: 'glaubwürdig' },
    questions: [
      { id: 'rq-c2k-1', type: 'choice', prompt: '„già maestra in un paese dell\'Appennino“ bedeutet …', options: ['die Lehrerin werden wollte', 'die früher Lehrerin gewesen war', 'die vielleicht Lehrerin war', 'die heute noch Lehrerin ist'], answer: 1 },
      { id: 'rq-c2k-2', type: 'choice', prompt: '„Che sua madre lo sapesse?“ – Welche Technik wird verwendet?', options: ['Direkte Rede', 'Erlebte Rede (discorso indiretto libero)', 'Dialog', 'Zitat'], answer: 1 },
      { id: 'rq-c2k-3', type: 'choice', prompt: '„doveva essere stato azzurro“ drückt aus …', options: ['eine Pflicht', 'eine Vermutung', 'einen Befehl', 'einen Wunsch'], answer: 1 },
      { id: 'rq-c2k-4', type: 'choice', prompt: "Che cosa cambiò l'autrice nel suo romanzo?", options: ["Nulla", "I nomi e il finale", "Solo il titolo", "L'epoca"], answer: 1 },
    ],
  },
  {
    id: 'r-c2-ia', level: 'C2', title: "Le macchine pensano?",
    paragraphs: [
      "Di tanto in tanto riaffiora la stessa domanda, con rinnovata drammaticità: le macchine pensano? Prima di rispondere conviene mettere in discussione la domanda stessa. Se per «pensare» intendiamo manipolare simboli con efficacia, la risposta è, con tutta evidenza, affermativa; se pretendiamo coscienza, intenzione o esperienza soggettiva, la questione si fa assai più spinosa.",
      "Gli entusiasti brandiscono la raffinatezza dei risultati; gli scettici ribattono che imitare non equivale a comprendere. Entrambi gli schieramenti incorrono, a mio modo di vedere, nella stessa fallacia: confondere il comportamento osservabile con ciò che accade «dentro». Nessuno nega che il dibattito abbia un interesse filosofico; è altrettanto vero, però, che le decisioni urgenti sono di altra natura.",
      "Chi risponde degli errori, chi trae vantaggio dai dati, chi viene sostituito: sono queste le domande che, con ogni probabilità, segneranno i prossimi decenni. Disquisire se la macchina «pensi» eludendo tali questioni è un po' come discutere del sesso degli angeli con la casa in fiamme.",
    ],
    glossary: { spinoso: 'heikel', 'incorrere in': 'verfallen in', fallacia: 'Trugschluss', eludere: 'umgehen', 'il sesso degli angeli': 'eine müßige Frage' },
    questions: [
      { id: 'rq-c2k-5', type: 'choice', prompt: 'Laut Autor/-in begehen beide Lager welchen Fehler?', options: ['Sie ignorieren die Technik.', 'Sie verwechseln beobachtbares Verhalten mit innerem Erleben.', 'Sie sind zu optimistisch.', 'Sie lesen keine Philosophie.'], answer: 1 },
      { id: 'rq-c2k-6', type: 'choice', prompt: 'Welche Fragen hält der Text für dringender?', options: ['Ob Maschinen träumen', 'Verantwortung, Daten und Ersetzung von Arbeit', 'Die Geschichte der Informatik', 'Welche Firma die beste KI hat'], answer: 1 },
      { id: 'rq-c2k-7', type: 'choice', prompt: '„discutere del sesso degli angeli“ bedeutet …', options: ['über Religion streiten', 'eine müßige, nutzlose Diskussion führen', 'einen wichtigen Streit lösen', 'eine Feuerwehrübung machen'], answer: 1 },
      { id: 'rq-c2k-8', type: 'choice', prompt: 'Welche Argumentationsstruktur nutzt der zweite Absatz?', options: ['Konzession + Einwand (Nessuno nega che …; è altrettanto vero, però, che …)', 'Nur Beispiele', 'Chronologische Erzählung', 'Definition'], answer: 0 },
    ],
  },
];

/** Alle Texte; Hörtexte (Gespräche, Vorträge) erkennt man an `voices` */
export const READINGS: ReadingText[] = [...BASE_READINGS, ...MORE_READINGS,
  ...parseTexts('A1', a1), ...parseTexts('A2', a2), ...parseTexts('B1', b1), ...parseTexts('B2', b2), ...parseTexts('C1', c1), ...parseTexts('C2', c2)];
export const READ_TEXTS = READINGS.filter((r) => !r.voices);
/** zum Hören: erst die echten Hörtexte, dann die Lesetexte */
export const LISTEN_TEXTS = [...READINGS.filter((r) => r.voices), ...READ_TEXTS];
