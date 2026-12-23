import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<themaid>-<nn> folgen. */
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


/* ---------- c1-u1-registro ---------- */
const reg = topic('c1-u1-registro');
const REGISTRO: Exercise[] = [
  reg.ch(1, 'Welche Bitte ist gegenüber einer unbekannten Person am höflichsten?', ['Passami la cucitrice.', 'Mi passi la cucitrice?', 'Sarebbe così gentile da passarmi la cucitrice?', 'Dai, dammi la cucitrice.'], 2, '„Sarebbe così gentile da …?“ – Konditional + Höflichkeitsformel: deutlich distanzierter und höflicher als Imperativ oder Präsensfrage.'),
  reg.ch(2, 'Welches Verb passt ins gehobene Register? „Le misure mirano ad ___ gli effetti della crisi.“', ['attenuare', "aggiustare un po'", 'arrangiare', 'accomodare'], 0, 'attenuare = lindern, abmildern (gehoben). aggiustare = reparieren, arrangiare = improvisieren.'),
  reg.ch(3, '„La tua casa nuova è una figata pazzesca.“ – Welches Register ist das?', ['formell', 'neutral-schriftlich', 'umgangssprachlich', 'juristisch'], 2, 'una figata (= etwas Tolles) und pazzesco sind typisch für die Umgangssprache.'),
  reg.ch(4, "„Non me l'ha detto apertamente, ma l'ha lasciato intendere.“ – lasciare intendere bedeutet …", ['andeuten', 'befehlen', 'leugnen', 'wiederholen'], 0, 'lasciare intendere = andeuten, durchblicken lassen.'),
  reg.gp(5, 'La prego di ___ (scusare + mi) per il disagio arrecato.', [['scusarmi']], 'pregare qualcuno di + Infinitiv; das Pronomen „mi“ wird angehängt: scusarmi.'),
  reg.gp(6, 'Resto in ___ di un Suo cortese riscontro.', [['attesa']], 'Feste Schlussformel: „Resto in attesa di un Suo riscontro“ = Ich freue mich auf Ihre Antwort.'),
  reg.gp(7, 'Benché in pubblico non lo ___ (ammettere, lui), ___ (sapere, lui) benissimo di aver sbagliato.', [['ammetta'], ['sa']], 'benché verlangt immer den Congiuntivo, auch bei Tatsachen; der Hauptsatz steht im Indikativ.'),
  reg.gp(8, 'Mi ha fatto i complimenti, ma a mezza ___: si vedeva che non ne era convinto.', [['bocca']], 'dire qualcosa a mezza bocca = etwas halbherzig, ohne Überzeugung sagen.'),
  reg.tr(9, 'Könnten Sie mir bitte sagen, wo sich das Sekretariat befindet?', x(['Potrebbe dirmi', 'Mi potrebbe dire', 'Potrebbe indicarmi', 'Mi potrebbe indicare', 'Mi saprebbe dire', 'Saprebbe dirmi'], ['dove si trova la segreteria(, per favore)?', "dov'è la segreteria(, per favore)?", 'per favore dove si trova la segreteria?', "per favore dov'è la segreteria?"]), 'Höfliche indirekte Frage: Konditional „potrebbe“ + dove.'),
  reg.tr(10, 'Der Bericht ist, gelinde gesagt, unvollständig.', [...x(['La relazione è,'], ['a dir poco,', 'per usare un eufemismo,', 'per non dire altro,', 'a dire poco,'], ['incompleta']), ...x(['Il rapporto è,'], ['a dir poco,', 'per usare un eufemismo,', 'per non dire altro,', 'a dire poco,'], ['incompleto'])], '„gelinde gesagt“ lässt sich mit a dir poco oder per usare un eufemismo wiedergeben.'),
  reg.od(11, 'Ich wende mich an Sie, um eine Auskunft zu erbitten.', ['Mi', 'rivolgo', 'a', 'Lei', 'per', 'richiedere', "un'informazione"], 'rivolgersi a qualcuno = sich an jemanden wenden; richiedere = erbitten (formell für chiedere).'),
  reg.mt(12, 'Ordne dem umgangssprachlichen Ausdruck die gehobene Entsprechung zu.', [['beccare', 'sorprendere'], ['fregarsene', 'disinteressarsi'], ['un sacco di soldi', 'una somma ingente'], ['un casino', 'una situazione caotica']]),
];

/* ---------- c1-k1-amministrazione ---------- */
const adm = topic('c1-k1-amministrazione');
const AMMINISTRAZIONE: Exercise[] = [
  adm.ch(1, "„l'iscrizione all'anagrafe“ ist …", ['die Anmeldung beim Einwohnermeldeamt', 'die Steuererklärung', 'die Kündigung', 'die Vollmacht'], 0, "l'anagrafe = das Einwohnermeldeamt; die dort eingetragene Meldeadresse heißt la residenza."),
  adm.ch(2, 'Welche Formulierung passt in einen Widerspruch an eine Behörde?', ['Non ne posso più di aspettare.', 'Con la presente esprimo il mio dissenso in merito al provvedimento.', 'Che pizza, davvero.', 'Me ne frego di quello che dite.'], 1, 'esprimere il proprio dissenso = seine Ablehnung zum Ausdruck bringen; il provvedimento = der Bescheid, die Maßnahme.'),
  adm.ch(3, '„Il contratto sarà ___ se non verrà firmato entro il 15.“', ['privo di effetto', 'in effetti', 'con effetto', "d'effetto"], 0, "privo di effetto = unwirksam. in effetti = tatsächlich, d'effetto = wirkungsvoll."),
  adm.ch(4, 'Was ist eine „procura notarile“?', ['eine notarielle Vollmacht', 'die Notarkammer', 'eine Gerichtsgebühr', 'ein Gerichtsvollzieher'], 0, 'la procura = die Vollmacht (auch: die Staatsanwaltschaft); conferire una procura = eine Vollmacht erteilen.'),
  adm.gp(5, 'Il ___ (sottoscrivere → „der Unterzeichnende“) dichiara che i dati sono veritieri.', [['sottoscritto']], 'Feste Formel in Erklärungen: „Il sottoscritto … / La sottoscritta …“ = Der/Die Unterzeichnende …'),
  adm.gp(6, 'In allegato alla presente Le ___ (trasmettere, io) copia del contratto.', [['trasmetto']], 'trasmettere = übermitteln (formell für mandare/inviare).'),
  adm.gp(7, "Ai ___ dell'articolo 5, la domanda ___ (essere, Presente) respinta.", [['sensi'], ['è', 'viene']], 'ai sensi di = gemäß (Gesetz, Artikel). respingere una domanda = einen Antrag ablehnen.'),
  adm.gp(8, "La domanda va presentata ___ (persönlich) all'ufficio immigrazione.", [['personalmente', 'di persona']], 'personalmente / di persona = persönlich.'),
  adm.tr(9, 'Hiermit beantrage ich die Verlängerung meiner Aufenthaltsgenehmigung.', x(['Con la presente'], ['chiedo', 'richiedo'], ['il rinnovo', 'la proroga'], ['del (mio) permesso di soggiorno']), "il rinnovo = die Verlängerung (eines Dokuments), la proroga = die Fristverlängerung; il permesso di soggiorno = die Aufenthaltsgenehmigung."),
  adm.tr(10, 'Das Urteil ist noch nicht rechtskräftig.', ['La sentenza non è ancora definitiva', 'La sentenza non è ancora passata in giudicato'], 'Eine sentenza passata in giudicato ist ein rechtskräftiges Urteil, gegen das kein ordentliches Rechtsmittel mehr möglich ist.'),
  adm.od(11, 'Die Unterlagen müssen innerhalb der festgesetzten Frist eingereicht werden.', ['La', 'documentazione', 'dovrà', 'essere', 'presentata', 'entro', 'il', 'termine', 'stabilito'], 'Verwaltungsstil: Futur „dovrà“ + Passiv.'),
  adm.mt(12, 'Ordne zu.', [['il ricorso', 'der Widerspruch, das Rechtsmittel'], ['la pratica', 'die Akte, der Vorgang'], ['la multa', 'das Bußgeld'], ['lo sportello', 'der Schalter']]),
];

/* ---------- c1-k2-psicologia ---------- */
const psi = topic('c1-k2-psicologia');
const PSICOLOGIA: Exercise[] = [
  psi.ch(1, "„Capisco che tu ___ nervoso prima dell'esame.“ (Verständnis zeigen)", ['sei', 'sia', 'sarai', 'eri'], 1, 'capire che im Sinne von „Verständnis haben“ → Congiuntivo.'),
  psi.ch(2, 'Welcher Satz ist normgerecht? (Es geht um eine Patientin.)', ['La psicologa gli ha consigliato una terapia.', 'La psicologa le ha consigliato una terapia.', 'La psicologa la ha consigliato una terapia.', 'A lei la psicologa ha consigliatola una terapia.'], 1, 'consigliare qualcosa a qualcuno → indirektes Objekt, weiblich → le. „gli“ für eine Frau gilt in gepflegter Sprache als Fehler.'),
  psi.ch(3, '„È una persona molto permalosa.“ bedeutet …', ['Sie ist schnell beleidigt.', 'Sie ist sehr großzügig.', 'Sie ist sehr ängstlich.', 'Sie ist sehr ehrgeizig.'], 0, 'permaloso = leicht gekränkt, überempfindlich. nachtragend = rancoroso.'),
  psi.ch(4, '„Non è che ___ triste, è che sono esausto.“', ['sono', 'sia', 'sarò', 'ero'], 1, '„Non è che + Congiuntivo“ weist eine Erklärung zurück; danach folgt mit „è che + Indikativ“ der wahre Grund.'),
  psi.gp(5, 'Le dà fastidio che la gente non ___ (rispettare) i suoi limiti.', [['rispetti']], 'Gefühlsäußerung (dare fastidio che) → Congiuntivo.'),
  psi.gp(6, 'Mi sorprende che tu ___ (superare) così in fretta la rottura.', [['abbia superato']], 'Bewertung einer abgeschlossenen Handlung: Congiuntivo passato (abbia superato).'),
  psi.gp(7, 'Qualora tu ___ (sentirsi) sopraffatto, prova a ___ (sfogarsi) con qualcuno di fiducia.', [['ti sentissi', 'ti senta'], ['sfogarti']], 'qualora → Congiuntivo; nach provare a folgt der Infinitiv mit angehängtem Pronomen.'),
  psi.gp(8, 'Magari ___ (imparare, io) prima a mettere dei limiti!', [['avessi imparato']], 'Unerfüllbarer Wunsch über die Vergangenheit: magari + Congiuntivo trapassato.'),
  psi.tr(9, 'Es ist nicht so, dass ich dir nicht vertraue.', ['Non è che (io) non mi fidi di te', 'Non è che (io) non abbia fiducia in te'], 'Non è che + Congiuntivo. fidarsi di / avere fiducia in = vertrauen.'),
  psi.tr(10, 'Sie hat ein geringes Selbstwertgefühl.', ["Ha una bassa autostima", "Ha un'autostima bassa", 'Ha poca autostima', 'Ha scarsa autostima', 'Ha una scarsa autostima', 'La sua autostima è bassa'], "l'autostima (f.) = das Selbstwertgefühl."),
  psi.od(11, 'Ich fühle mich schuldig, weil ich sie angelogen habe.', ['Mi', 'sento', 'in', 'colpa', 'per', 'averle', 'mentito'], 'mentire a qualcuno → indirektes Objekt le (Norm), angehängt an den Infinitiv: per averle mentito.'),
  psi.mt(12, 'Ordne zu.', [["l'ansia", 'die Angst, innere Unruhe'], ['sentirsi sopraffatto', 'sich überfordert fühlen'], ['la resilienza', 'die Widerstandsfähigkeit'], ["l'attaccamento", 'die Bindung']]),
];

/* ---------- c1-k3-ricerca ---------- */
const inv = topic('c1-k3-ricerca');
const RICERCA: Exercise[] = [
  inv.ch(1, "„I ricercatori sono arrivati a ___ in dubbio l'intera teoria.“", ['mettere', 'mettendo', 'messo', 'mettano'], 0, 'arrivare a + Infinitiv = so weit gehen, dass …: „Sie stellten sogar die ganze Theorie infrage.“'),
  inv.ch(2, 'Welche Formulierung passt am besten in einen wissenschaftlichen Text?', ['I dati dicono che funziona.', 'I dati suggeriscono che il trattamento risulti efficace.', 'Pare che funzioni e basta.', 'È chiarissimo che va bene.'], 1, 'Wissenschaftlicher Stil: vorsichtig (suggerire) und präzise (risultare efficace).'),
  inv.ch(3, "„Una volta ___ i dati, si è proceduto all'analisi statistica.“", ['raccolti', 'raccogliendo', 'raccogliere', 'raccolte'], 0, 'Participio assoluto: Das Partizip richtet sich nach „i dati“ (m. Pl.).'),
  inv.ch(4, '„I campioni vanno ___ entro 24 ore.“ (= müssen analysiert werden)', ['analizzati', 'analizzando', 'analizzate', 'analizzare'], 0, 'andare + Partizip (angeglichen an i campioni) = müssen, im Passiv.'),
  inv.gp(5, 'Negli ultimi anni ___ (andare) affermandosi una nuova teoria.', [['va', 'è andata']], 'andare + Gerundio: allmähliche Entwicklung („setzt sich nach und nach durch“).', 'andare + Gerundio'),
  inv.gp(6, 'La settimana scorsa ___ (dare, noi) per concluso lo studio.', [['abbiamo dato', 'demmo']], 'dare per + Partizip = als … betrachten: „Wir haben die Studie für abgeschlossen erklärt.“'),
  inv.gp(7, '___ (analizzare) i risultati, ___ (giungere, noi – Passato prossimo) a una conclusione sorprendente.', [['Analizzati'], ['siamo giunti', 'siamo giunte']], 'Participio assoluto (Analizzati i risultati = nachdem die Ergebnisse analysiert waren) + Passato prossimo.'),
  inv.gp(8, 'Dopo vari fallimenti, il dottorando ___ (finire) per abbandonare la tesi.', [['ha finito', 'finì']], 'finire per + Infinitiv = schließlich etwas tun; Hilfsverb avere.'),
  inv.tr(9, 'Wir haben noch drei Artikel zu schreiben.', ['Abbiamo ancora tre articoli da scrivere', 'Abbiamo da scrivere ancora tre articoli', 'Ci restano (ancora) tre articoli da scrivere', 'Ci rimangono (ancora) tre articoli da scrivere', 'Dobbiamo ancora scrivere tre articoli', 'Dobbiamo scrivere ancora tre articoli'], 'avere … da + Infinitiv = etwas noch zu tun haben.'),
  inv.tr(10, 'Die Studie wurde einem Peer-Review unterzogen.', ['Lo studio è stato sottoposto a (una) revisione paritaria', 'Lo studio è stato sottoposto a peer review', 'Lo studio è stato sottoposto a (una) revisione tra pari', 'Lo studio è stato sottoposto alla revisione paritaria', 'Lo studio fu sottoposto a (una) revisione paritaria', 'Lo studio fu sottoposto a peer review'], 'la revisione paritaria (oft auch la peer review) = das Peer-Review.'),
  inv.od(11, 'Nach Abschluss der Messungen wurden die Daten ausgewertet.', ['Terminate', 'le', 'misurazioni,', 'i', 'dati', 'sono', 'stati', 'analizzati'], 'Participio assoluto am Satzanfang, danach Passiv.'),
  inv.mt(12, 'Ordne zu.', [['il campione', 'die Stichprobe'], ['la scoperta', 'die Entdeckung'], ['il finanziamento', 'die Finanzierung'], ['il gruppo di controllo', 'die Kontrollgruppe']]),
];

/* ---------- c1-k4-globalizzazione ---------- */
const glo = topic('c1-k4-globalizzazione');
const GLOBALIZZAZIONE: Exercise[] = [
  glo.ch(1, "„Nonostante le esportazioni ___ l'anno scorso, il deficit resta alto.“", ['siano cresciute', 'sono cresciute', 'cresceranno', 'crescerebbero'], 0, 'nonostante verlangt den Congiuntivo, auch wenn es um eine Tatsache geht.'),
  glo.ch(2, '„il debito estero“ bedeutet …', ['die Auslandsverschuldung', 'der Außenhandel', 'die Außenpolitik', 'das Handelsdefizit'], 0, 'il debito = die Schuld(en); estero = Auslands-.'),
  glo.ch(3, 'Welcher Satz formuliert einen Einwand im gehobenen Register korrekt?', ["Sebbene l'apertura commerciale abbia creato occupazione, ha anche reso precari molti posti.", 'Ha creato lavoro, e dire che ha reso precari un sacco di posti.', 'Sebbene ha creato lavoro, rende tutto precario.', 'Con tutto che ha creato lavoro, rende precari.'], 0, 'sebbene + Congiuntivo räumt einen Punkt ein, bevor das Gegenargument folgt.'),
  glo.ch(4, "„Anche se ___ i dazi, l'azienda non trasferirebbe la produzione.“ (unwahrscheinlich)", ['aumentassero', 'aumentano', 'sono aumentati', 'aumentino'], 0, 'Unwahrscheinliche Annahme: anche se + Congiuntivo imperfetto, Hauptsatz im Konditional.'),
  glo.gp(5, 'Per quanto redditizia ___ (essere) la delocalizzazione, ha un alto costo sociale.', [['sia', 'possa essere']], 'per quanto + Adjektiv + Congiuntivo.'),
  glo.gp(6, 'Pur ___ (ricevere) aiuti pubblici, la fabbrica ha chiuso.', [['ricevendo', 'avendo ricevuto']], 'pur + Gerundio = obwohl (konzessiv).'),
  glo.gp(7, "Anche se l'anno scorso l'economia ___ (crescere) del 3 %, la disoccupazione non ___ (diminuire). (Passato prossimo)", [['è cresciuta'], ['è diminuita']], 'anche se + Indikativ bei Tatsachen.'),
  glo.gp(8, 'Il marchio continua a guadagnare quote di mercato, e dire che i suoi prodotti ___ (essere) più cari.', [['sono']], 'e dire che (gesprochen) + Indikativ = „dabei …, und das, obwohl“.'),
  glo.tr(9, 'Trotz der Krise sind die Exporte gestiegen.', x(['Nonostante la crisi,', 'Malgrado la crisi,'], ['le esportazioni'], ['sono aumentate', 'sono cresciute', 'sono salite', 'aumentarono', 'crebbero']), 'nonostante / malgrado + Nomen = trotz.'),
  glo.tr(10, 'So viel man auch exportieren mag, das Handelsdefizit bleibt bestehen.', x(['Per quanto si esporti,', 'Per quanto si possa esportare,'], ['il deficit commerciale'], ['persiste', 'resta', 'rimane', 'permane', 'continua a esistere']), 'per quanto + Congiuntivo = so viel/sehr … auch.'),
  glo.od(11, 'Obwohl er die Risiken kannte, investierte er alles.', ['Pur', 'conoscendo', 'i', 'rischi,', 'ha', 'investito', 'tutto'], 'pur + Gerundio bei gleichem Subjekt.'),
  glo.mt(12, 'Ordne zu.', [['il libero scambio', 'der Freihandel'], ['la catena di approvvigionamento', 'die Lieferkette'], ['il PIL', 'das BIP'], ['la competitività', 'die Wettbewerbsfähigkeit']]),
];

/* ---------- c1-k5-identita ---------- */
const ide = topic('c1-k5-identita');
const IDENTITA: Exercise[] = [
  ide.ch(1, '„___ il mio accento a tradirmi.“ (= Es war mein Akzent, der mich verriet.)', ['È stato', 'È stata', 'Sono stato', 'Ha stato'], 0, 'Spaltsatz: essere richtet sich nach dem hervorgehobenen Subjekt (il mio accento, m. Sg.).'),
  ide.ch(2, "„È a quarant'anni ___ ha deciso di imparare il sardo.“", ['che', 'quando', 'chi', 'come'], 0, 'Im italienischen Spaltsatz steht auch bei Zeitangaben che.'),
  ide.ch(3, '„Il dialetto lo parlo solo con i nonni.“ – Was leistet „lo“ hier?', ['Es nimmt das vorangestellte Objekt wieder auf.', 'Es ist der Artikel zu „parlo“.', 'Es bezieht sich auf „i nonni“.', 'Es macht den Satz zur Frage.'], 0, 'Dislocazione a sinistra: Il dialetto steht als Thema vorn und wird mit lo wiederaufgenommen.'),
  ide.ch(4, '„Tornato nel mio Paese, mi sono sentito sradicato.“ – sradicato bedeutet …', ['entwurzelt', 'überlegen', 'verstanden', 'gelangweilt'], 0, 'la radice = die Wurzel → sradicato = entwurzelt.'),
  ide.gp(5, 'Le mie radici non ___ ho mai dimenticate.', [['le']], 'Vorangestelltes Objekt (f. Pl.) → le; das Partizip gleicht sich an: dimenticate.'),
  ide.gp(6, 'È così ___ si mantiene viva una lingua: parlandola in casa.', [['che']], 'Spaltsatz mit Art und Weise → che (È così che …).'),
  ide.gp(7, '___ ___ (das Schöne) di vivere tra due culture è che non ti annoi mai.', [['Il'], ['bello']], 'Artikel + Adjektiv: il bello = das Schöne.', 'il + Adjektiv'),
  ide.gp(8, 'A Lugano ___ torno ogni estate: è lì che sono cresciuta.', [['ci']], 'Vorangestellte Ortsangabe wird mit ci wiederaufgenommen.'),
  ide.tr(9, 'Du weißt nicht, wie wichtig mir meine Muttersprache ist.', x(['Non sai quanto'], ['sia importante per me', 'è importante per me', 'sia per me importante', 'mi sta a cuore', 'mi stia a cuore'], ['la mia lingua madre', 'la mia lingua materna', 'la mia madrelingua']).concat(x(['Non sai quanto la mia lingua madre'], ['sia importante per me', 'è importante per me'])), 'quanto + Verb + Adjektiv = wie (sehr).'),
  ide.tr(10, 'Es war meine Lehrerin, die mich zum Studieren ermutigte.', x(['È stata la mia insegnante', 'È stata la mia professoressa', 'Fu la mia insegnante', 'Fu la mia professoressa'], ['a incoraggiarmi a studiare', 'ad incoraggiarmi a studiare', 'che mi ha incoraggiato a studiare', 'che mi ha incoraggiata a studiare', "a incoraggiarmi ad andare all'università", 'a spingermi a studiare', 'che mi ha spinto a studiare', 'che mi ha spinta a studiare']), 'Spaltsatz mit Subjekt: È stata … a + Infinitiv / che …'),
  ide.od(11, 'Das Schwierigste war, den Akzent abzulegen.', ['La', 'cosa', 'più', 'difficile', 'è', 'stata', 'perdere', "l'accento"], 'la cosa più + Adjektiv = das …ste.'),
  ide.mt(12, 'Ordne zu.', [['la lingua minoritaria', 'die Minderheitensprache'], ['il prestito linguistico', 'das Lehnwort'], ["l'appartenenza", 'die Zugehörigkeit'], ['il regionalismo', 'der regionale Ausdruck']]),
];

/* ---------- c1-congiuntivo-sfumature ---------- */
const mat = topic('c1-congiuntivo-sfumature');
const SFUMATURE: Exercise[] = [
  mat.ch(1, '„Mi ha scritto che il treno ___ alle otto.“ (Er teilte es mit.)', ['arrivava', 'arrivasse', 'arrivi', 'arrivassi'], 0, 'Verben des Mitteilens (dire, scrivere) → Indikativ; als Aufforderung → Congiuntivo.'),
  mat.ch(2, '„Ammetto che Luca ___ ragione.“ (Ich gebe es zu.)', ['ha', 'abbia', 'avesse', 'avere'], 0, 'ammettere = zugeben → Indikativ; ammettere = annehmen → Congiuntivo (Ammettiamo che abbia ragione).'),
  mat.ch(3, '„Dubito che Paolo ___ davvero ragione.“', ['abbia', 'ha', 'aveva', 'avrà'], 0, 'dubitare che drückt Zweifel aus → Congiuntivo.'),
  mat.ch(4, '„Che il ministro si ___ dimesso non sorprende nessuno.“', ['sia', 'è', 'era', 'sarà'], 0, 'che am Satzanfang (bekannte, bewertete Information) → Congiuntivo.'),
  mat.gp(5, 'Capisco che tu ___ (volere) cambiare lavoro; è comprensibile.', [['voglia']], 'capire che = Verständnis haben → Congiuntivo.'),
  mat.gp(6, "All'improvviso ho capito che non ___ (esserci) più niente da fare.", [["c'era"]], 'capire che = begreifen, erkennen → Indikativ.'),
  mat.gp(7, '___ (andare) come ___ (andare), ci avremo provato.', [['Vada'], ['vada']], 'Verdoppelter Congiuntivo: vada come vada = egal, wie es ausgeht.'),
  mat.gp(8, 'Può darsi che ___ (avere, loro) ragione, ma ne dubito molto.', [['abbiano']], 'può darsi che (= vielleicht) + Congiuntivo; forse stünde mit Indikativ.'),
  mat.tr(9, 'Wie dem auch sei, wir müssen eine Lösung finden.', x(['Sia come sia,', 'Comunque sia,', 'Comunque stiano le cose,'], ['dobbiamo trovare una soluzione', 'bisogna trovare una soluzione']), 'sia come sia / comunque sia = wie dem auch sei.'),
  mat.tr(10, 'Ich glaube nicht, dass er mich heute noch anruft.', ['Non credo che (lui) mi chiami (ancora) oggi', 'Non credo che oggi mi chiami (ancora)', 'Non credo che (lui) mi telefoni (ancora) oggi', 'Non credo che oggi mi telefoni', 'Non penso che (lui) mi chiami (ancora) oggi', 'Non penso che oggi mi chiami', 'Non penso che (lui) mi telefoni (ancora) oggi'], 'Verneintes Meinungsverb → Congiuntivo.'),
  mat.od(11, 'Ich suche jemanden, der mir beim Umzug hilft.', ['Cerco', 'qualcuno', 'che', 'mi', 'aiuti', 'con', 'il', 'trasloco'], 'Unbestimmte, gesuchte Person → Congiuntivo im Relativsatz.'),
  mat.mt(12, 'Ordne Satz und Bedeutung zu.', [['Dice che vieni.', 'Er teilt mit, dass du kommst.'], ['Dice che tu venga.', 'Er fordert dich auf zu kommen.'], ['Ammetto che piove.', 'Ich gebe zu, dass es regnet.'], ['Ammettiamo che piova.', 'Nehmen wir an, es regnet.']]),
];

/* ---------- c1-concessive ---------- */
const con = topic('c1-concessive');
const CONCESSIVE: Exercise[] = [
  con.ch(1, '„Sebbene ___ a dirotto, usciamo lo stesso.“', ['piova', 'piove', 'pioverà', 'pioverebbe'], 0, 'sebbene verlangt den Congiuntivo, auch wenn es tatsächlich regnet.'),
  con.ch(2, '„Con tutto quello che ___ studiato, ti hanno bocciato!“', ['hai', 'abbia', 'avessi', 'avere'], 0, 'con tutto quello che + Indikativ drückt Vorwurf oder Enttäuschung aus.'),
  con.ch(3, 'Was bedeutet „Anche se fossi uscito prima, non sarei arrivato in tempo“?', ['Ich ging früh los und kam pünktlich an.', 'Selbst wenn ich früher losgegangen wäre, wäre ich nicht pünktlich gewesen.', 'Obwohl ich früher losging, kam ich zu spät.', 'Ich gehe früher los, damit ich pünktlich bin.'], 1, 'anche se + Congiuntivo trapassato = irreal in der Vergangenheit.'),
  con.ch(4, '„Pur ___ esausta, ha continuato a lavorare.“', ['essendo', 'era', 'sia', 'essere'], 0, 'pur + Gerundio bei gleichem Subjekt.'),
  con.gp(5, "Quand'anche ___ (avere, lui) ragione, non dovrebbe parlare così a nessuno.", [['avesse']], "quand'anche (gehoben) + Congiuntivo = selbst wenn."),
  con.gp(6, 'Per ___ tu ti sforzi, non potrai accontentare tutti.', [['quanto']], 'per quanto + Congiuntivo = so sehr … auch.'),
  con.gp(7, 'Nonostante ieri ___ (fare) un freddo terribile, ___ (uscire, noi) a correre.', [['facesse'], ['siamo usciti', 'siamo uscite', 'uscimmo']], 'nonostante + Congiuntivo imperfetto (gleichzeitig in der Vergangenheit).'),
  con.gp(8, 'Per quanto ___ (buono) siano i tuoi voti, hai bisogno anche di esperienza.', [['buoni']], 'Das Adjektiv richtet sich nach „i voti“ (m. Pl.).'),
  con.tr(9, 'Obwohl wir uns beeilt hatten, verpassten wir den Zug.', x(['Benché ci fossimo', 'Sebbene ci fossimo', 'Nonostante ci fossimo', 'Malgrado ci fossimo', 'Anche se ci eravamo', 'Pur essendoci'], ['sbrigati,', 'sbrigate,', 'affrettati,', 'affrettate,'], ['abbiamo perso il treno', 'perdemmo il treno']), 'benché / sebbene / nonostante + Congiuntivo trapassato; anche se + Indikativ; bei gleichem Subjekt auch pur + Gerundio passato.'),
  con.tr(10, 'So müde ich auch bin, ich komme zu deiner Feier.', x(['Per quanto (io) sia stanco,', 'Per quanto (io) sia stanca,', 'Per quanto stanco (io) sia,', 'Per quanto stanca (io) sia,'], ['verrò alla tua festa', 'vengo alla tua festa']), 'per quanto + Congiuntivo = so … auch.'),
  con.od(11, 'Obwohl die Wohnung klein ist, ist sie sehr hell.', ['Sebbene', "l'appartamento", 'sia', 'piccolo,', 'è', 'molto', 'luminoso'], 'sebbene + Congiuntivo.'),
  con.mt(12, 'Ordne Konstruktion und Bedeutung zu.', [['anche se + Indicativo', 'Tatsache'], ['anche se + Cong. imperfetto', 'unwahrscheinliche Annahme'], ['anche se + Cong. trapassato', 'irreal in der Vergangenheit'], ['pur + Gerundio', 'verkürzt, bei gleichem Subjekt']]),
];

/* ---------- c1-perifrasi-avanzate ---------- */
const per = topic('c1-perifrasi-avanzate');
const PERIFRASI: Exercise[] = [
  per.ch(1, '„Durante la crisi è arrivato a dormire per strada.“ bedeutet …', ['Während der Krise schlief er sogar auf der Straße.', 'Während der Krise kam er an, um auf der Straße zu schlafen.', 'Während der Krise schlief er fast auf der Straße.', 'Während der Krise hörte er auf, auf der Straße zu schlafen.'], 0, 'arrivare a + Infinitiv = so weit kommen, dass …; sogar (Höhepunkt).'),
  per.ch(2, '„Quando ha visto il voto, la bambina è ___ a piangere.“', ['scoppiata', 'smessa', 'finita', 'rimasta'], 0, 'scoppiare a + Infinitiv = plötzlich anfangen (nur piangere und ridere).'),
  per.ch(3, '„Anna va ___ in giro che lascerà il lavoro.“', ['dicendo', 'detto', 'a dire', 'dire'], 0, 'andare + Gerundio = wiederholt, hier und da (oft leicht abwertend).'),
  per.ch(4, '„La cucina è ancora ___ pulire.“ (Sie muss noch geputzt werden.)', ['da', 'per', 'a', 'di'], 0, 'essere da + Infinitiv = noch zu erledigen sein.'),
  per.gp(5, 'La situazione economica ___ (andare) migliorando a poco a poco.', [['va']], 'andare + Gerundio = allmähliche Entwicklung.'),
  per.gp(6, 'Non ___ (fare, tu) che lamentarti da stamattina!', [['fai', 'hai fatto']], 'non fare (altro) che + Infinitiv = ständig etwas tun.'),
  per.gp(7, '___ (dare, io) per ___ (concludere) la seduta di oggi.', [['Do'], ['conclusa']], 'dare per + Partizip (angeglichen an „la seduta“) = für beendet erklären.'),
  per.gp(8, 'Dopo dieci anni è ___ (tornare) a vivere con i suoi genitori: lui dice che è solo per poco.', [['tornato']], 'tornare a + Infinitiv = wieder etwas tun.'),
  per.tr(9, 'Wir warten seit einer halben Stunde auf den Bus.', [...x(["È mezz'ora che", "È da mezz'ora che"], ['aspettiamo', 'stiamo aspettando'], ["l'autobus", 'il bus']), ...x(['Aspettiamo', 'Stiamo aspettando'], ["l'autobus", 'il bus'], ["da mezz'ora"]), ...x(["Da mezz'ora"], ['aspettiamo', 'stiamo aspettando'], ["l'autobus", 'il bus']), ...x(["Aspettiamo da mezz'ora", "Stiamo aspettando da mezz'ora"], ["l'autobus", 'il bus'])], 'È + Zeitangabe + che + Presente oder Presente + da = seit … (bis jetzt).'),
  per.tr(10, 'Schließlich hat er das Angebot doch angenommen. (finire per)', x(['(Alla fine) ha finito', '(Alla fine) finì'], ["per accettare l'offerta", "per accettare la proposta", "con l'accettare l'offerta"]), 'finire per + Infinitiv = am Ende (doch) etwas tun.'),
  per.od(11, 'Der Zug wollte gerade abfahren, als wir ankamen.', ['Il', 'treno', 'stava', 'per', 'partire', 'quando', 'siamo', 'arrivati'], 'stare per + Infinitiv = im Begriff sein, kurz davor.'),
  per.mt(12, 'Ordne Periphrase und Bedeutung zu.', [['andare + Gerundio', 'allmählich'], ['stare per + Infinitiv', 'kurz davor'], ['dare per + Partizip', 'als erledigt betrachten'], ['andare + Partizip', 'müssen (Passiv)']]),
];

/* ---------- c1-nominalizzazione ---------- */
const nom = topic('c1-nominalizzazione');
const NOMINALIZZAZIONE: Exercise[] = [
  nom.ch(1, 'scegliere → ?', ['la scelta', 'lo sceglimento', 'la sceglienza', 'la sceltura'], 0, 'scegliere → la scelta (Wahl), gebildet aus dem Partizip.'),
  nom.ch(2, 'Nominalisiere: „I prezzi sono aumentati bruscamente.“', ['Il brusco aumento dei prezzi', "L'aumentare brusco prezzi", "L'aumentazione dei prezzi", "L'aumentamento brusco di prezzi"], 0, "aumentare → l'aumento; das Adverb wird zum Adjektiv (bruscamente → brusco)."),
  nom.ch(3, '– Chi ha chiamato? Welche Antwort stellt die neue Information ans Satzende?', ['Ha chiamato tua sorella.', 'Tua sorella ha chiamato.', 'Ha tua sorella chiamato.', 'Chiamato ha tua sorella.'], 0, 'Neue Information (Rhema) steht hinten → das Subjekt folgt dem Verb.'),
  nom.ch(4, '„I lavoratori hanno protestato contro ___ di cinquanta colleghi.“', ['il licenziamento', 'la licenza', 'il licenzio', 'la licenziatura'], 0, 'il licenziamento = die Entlassung; la licenza = die Lizenz, Genehmigung.'),
  nom.gp(5, 'scarso → la ___', [['scarsità', 'scarsezza']], 'scarso → la scarsità (Knappheit).'),
  nom.gp(6, "adempiere (a un obbligo) → l'___", [['adempimento']], "-mento: adempiere → l'adempimento (Erfüllung)."),
  nom.gp(7, "Hanno consegnato la merce in ritardo. → Il ___ nella ___ ha causato problemi.", [['ritardo'], ['consegna']], 'ritardare → il ritardo; consegnare → la consegna.'),
  nom.gp(8, 'debole → la ___', [['debolezza']], '-ezza: debole → la debolezza (Schwäche).'),
  nom.tr(9, 'Der Anstieg der Arbeitslosigkeit beunruhigt die Regierung.', x(["L'aumento", "L'incremento", 'La crescita'], ['della disoccupazione'], ['preoccupa', 'inquieta', 'allarma'], ['il governo', 'il Governo']), "Nominalstil: l'aumento / l'incremento + di."),
  nom.tr(10, 'Die Schließung des Werks wurde gestern bekanntgegeben.', [...x(['La chiusura della fabbrica', 'La chiusura dello stabilimento'], ['è stata annunciata ieri', 'è stata comunicata ieri', 'è stata resa nota ieri', 'fu annunciata ieri']), ...x(['Ieri è stata annunciata', 'Ieri è stata comunicata', 'Ieri è stata resa nota'], ['la chiusura della fabbrica', 'la chiusura dello stabilimento'])], 'chiudere → la chiusura.'),
  nom.od(11, 'Die Eröffnung des Museums ist für Mai geplant.', ["L'inaugurazione", 'del', 'museo', 'è', 'prevista', 'per', 'maggio'], "inaugurare → l'inaugurazione; essere previsto per = geplant sein für."),
  nom.mt(12, 'Ordne das passende Nomen zu.', [['malato', 'la malattia'], ['costruire', 'la costruzione'], ['cadere', 'la caduta'], ['ricco', 'la ricchezza']]),
];

/* ---------- c1-registro-formale ---------- */
const rf = topic('c1-registro-formale');
const REGISTRO_FORMALE: Exercise[] = [
  rf.ch(1, 'Formell für „mettere (una regola)“:', ['stabilire', 'infilare', 'piazzare', 'piantare'], 0, 'mettere una regola → stabilire una regola.'),
  rf.ch(2, 'Formell für „dare (un premio)“:', ['conferire', 'passare', 'mollare', 'buttare'], 0, 'dare un premio → conferire / assegnare un premio.'),
  rf.ch(3, 'Welche Formel bezieht sich im Brief auf ein früheres Schreiben?', ['In riferimento alla Sua lettera del 3 maggio, …', 'Su quello che mi hai detto, …', "Senti, per quella cosa dell'altro giorno …", 'Allora, dicevamo …'], 0, 'In riferimento alla Sua lettera … = Bezug nehmend auf Ihr Schreiben …'),
  rf.ch(4, 'Welcher Satz passt in eine wissenschaftliche Arbeit?', ['Va osservato che il campione è ridotto.', 'Occhio che il campione è piccolino.', 'Il campione è minuscolo, eh?', 'Beh, il campione non è un granché.'], 0, 'va osservato che = es ist darauf hinzuweisen, dass (unpersönlich, wissenschaftlich).'),
  rf.gp(5, 'È severamente ___ (vietare) fumare nei locali.', [['vietato']], 'Unpersönliches Passiv in Verboten: È (severamente) vietato …'),
  rf.gp(6, 'Si ___ (pregare) i partecipanti di spegnere i cellulari.', [['pregano']], 'Si-Passiv in Hinweisen: Das Verb richtet sich nach „i partecipanti“ → Si pregano …'),
  rf.gp(7, 'In ___ di un Suo riscontro, porgo ___ saluti. (mit freundlichen Grüßen)', [['attesa'], ['distinti', 'cordiali']], 'Feste Schlussformel: In attesa di un Suo riscontro, porgo distinti saluti.'),
  rf.gp(8, 'In ___ a quanto stabilito nel contratto, il pagamento avverrà in due rate.', [['conformità', 'base', 'ottemperanza']], 'in conformità a = gemäß, in Übereinstimmung mit.'),
  rf.tr(9, 'Wir verfügen über langjährige Erfahrung.', x(['Disponiamo di', 'Vantiamo', 'Abbiamo'], ["un'esperienza pluriennale", 'una lunga esperienza', "un'esperienza di molti anni", 'una pluriennale esperienza', 'molti anni di esperienza']), 'avere → disporre di / vantare (formell).'),
  rf.tr(10, 'Die Zahlung muss vor dem 10. März erfolgen.', x(['Il pagamento', 'Il versamento'], ['dovrà essere effettuato', 'deve essere effettuato', "dev'essere effettuato", 'va effettuato', 'dovrà avvenire', 'deve avvenire'], ['prima del 10 marzo']), 'fare → effettuare; Futur „dovrà“ ist typisch für Vorschriften.'),
  rf.od(11, 'Wir bitten Sie, uns die Unterlagen zuzusenden.', ['La', 'preghiamo', 'di', 'inviarci', 'la', 'documentazione'], 'pregare qualcuno di + Infinitiv; pregare ist direkt → La.'),
  rf.mt(12, 'Ordne zu.', [['al fine di', 'um … zu'], ['in virtù di', 'kraft, aufgrund von'], ['ai sensi di', 'gemäß (Gesetz)'], ['per quanto concerne', 'was … betrifft']]),
];

/* ---------- c1-frase-scissa ---------- */
const fs = topic('c1-frase-scissa');
const FRASE_SCISSA: Exercise[] = [
  fs.ch(1, '„È stata mia sorella ___ il conto.“', ['a pagare', 'di pagare', 'pagando', 'chi ha pagato'], 0, 'Spaltsatz mit hervorgehobenem Subjekt: essere + Subjekt + a + Infinitiv (oder che ha pagato).'),
  fs.ch(2, '„È stato lunedì ___ abbiamo firmato il contratto.“', ['che', 'quando', 'chi', 'cui'], 0, 'Spaltsatz mit Zeitangabe → im Italienischen che, nicht quando.'),
  fs.ch(3, '„È così ___ si prepara un buon risotto.“', ['che', 'dove', 'quando', 'chi'], 0, 'Spaltsatz mit Art und Weise → che.'),
  fs.ch(4, '„Le lasagne ___ ha fatte mia nonna.“', ['le', 'la', 'li', 'ne'], 0, 'Dislocazione a sinistra: Das vorangestellte Objekt (f. Pl.) wird mit le wiederaufgenommen.'),
  fs.gp(5, 'A Venezia non ___ sono mai stata.', [['ci']], 'Vorangestellte Ortsangabe → Wiederaufnahme mit ci.'),
  fs.gp(6, "___'hai già preso, il caffè?", [['L']], 'Dislocazione a destra: Das Pronomen steht vorn, das Nomen folgt als Nachtrag – typisch gesprochen.'),
  fs.gp(7, 'È nel 1998 ___ si sono trasferiti, ed è stata Anna ___ organizzare tutto.', [['che'], ['a', 'ad']], 'Spaltsätze: Zeit → che; Subjekt → a + Infinitiv.'),
  fs.gp(8, 'Di questo problema non ___ voglio più parlare.', [['ne']], 'Vorangestellte Ergänzung mit di → Wiederaufnahme mit ne.'),
  fs.tr(9, 'Nicht ich habe angerufen. (Spaltsatz)', ['Non sono stato io a chiamare', 'Non sono stata io a chiamare', 'Non sono stato io a telefonare', 'Non sono stata io a telefonare', 'Non sono stato io che ho chiamato', 'Non sono stata io che ho chiamato', 'Non sono io che ho chiamato', 'Non sono io ad aver chiamato'], 'essere richtet sich nach dem hervorgehobenen Subjekt: sono stato/-a io a …'),
  fs.tr(10, 'Was mich stört, ist sein Ton.', x(['Quello che', 'Ciò che', 'Quel che'], ['mi dà fastidio', 'mi disturba', 'mi infastidisce'], ['è il suo tono', 'è il tono che usa', 'è il suo tono di voce']), 'quello che / ciò che … è … hebt das Satzende hervor.'),
  fs.od(11, 'Da ist eine Dame, die mit dir sprechen möchte.', ["C'è", 'una', 'signora', 'che', 'vuole', 'parlare', 'con', 'te'], "c'è … che führt eine neue Person oder Sache ein (c'è presentativo)."),
  fs.mt(12, 'Ordne Satz und Konstruktion zu.', [['È Marco che cerco.', 'Spaltsatz'], ['Marco lo cerco io.', 'Linksversetzung'], ['Lo prendi, il caffè?', 'Rechtsversetzung'], ["C'è un certo Marco che ti cerca.", "c'è presentativo"]]),
];

/* ---------- c1-gerundio-participio ---------- */
const gp = topic('c1-gerundio-participio');
const GERUNDIO_PARTICIPIO: Exercise[] = [
  gp.ch(1, '„___ la cena, siamo usciti a passeggiare.“', ['Finita', 'Finito', 'Finendo', 'Finire'], 0, 'Participio assoluto: Das Partizip richtet sich nach „la cena“.'),
  gp.ch(2, 'Welcher Satz verwendet das Gerundium normgerecht?', ['È uscito dalla stanza sbattendo la porta.', 'Ho visto un cartello indicando la strada.', 'Gli hanno mandato una lettera contenendo la sentenza.', 'Tornando a casa, la pioggia mi ha sorpreso.'], 0, 'Gerundium der Art und Weise mit gleichem Subjekt ist korrekt; als Attribut oder mit anderem Subjekt als im Hauptsatz gilt es als Fehler.'),
  gp.ch(3, "„Studiando un po' di più, supereresti l'esame.“ – Das Gerundium drückt hier aus:", ['eine Bedingung', 'eine Konzession', 'Nachzeitigkeit', 'einen Ort'], 0, 'Studiando di più = Se studiassi di più.'),
  gp.ch(4, '„Visti i risultati, …“ bedeutet …', ['Angesichts der Ergebnisse …', 'Wie man an den Ergebnissen sehen wird, …', 'Um die Ergebnisse zu sehen, …', 'Trotz der Ergebnisse …'], 0, 'Participio assoluto: visto/-a/-i/-e + Nomen = angesichts, in Anbetracht.'),
  gp.gp(5, 'Una volta ___ (firmare) gli accordi, inizierà la seconda fase.', [['firmati']], 'una volta + Partizip, angeglichen an „gli accordi“.'),
  gp.gp(6, "___ (sapere) che non sarebbe venuto, non l'abbiamo aspettato.", [['Sapendo']], 'Gerundio mit kausaler Bedeutung = da wir wussten …'),
  gp.gp(7, 'Pur ___ (avere) la febbre, ___ (andare, lei – Passato prossimo) al lavoro.', [['avendo'], ['è andata']], 'pur + Gerundio = obwohl.'),
  gp.gp(8, '___ (fare) i compiti, i bambini sono usciti a giocare. (Participio)', [['Fatti']], 'Participio assoluto mit unregelmäßigem Partizip: fare → fatto; angeglichen an „i compiti“ → fatti.'),
  gp.tr(9, 'Wenn man es sich recht überlegt, ist das keine schlechte Idee.', x(['Pensandoci bene,', 'A pensarci bene,', 'Ripensandoci,', 'Riflettendoci bene,'], ['non è una cattiva idea', "non è un'idea cattiva", 'non è una brutta idea', "non è un'idea malvagia", 'non è male come idea']), 'Pensandoci bene = wenn man es sich recht überlegt; ci steht für „darüber“.'),
  gp.tr(10, 'Als die Gäste gegangen waren, räumten wir auf.', x(['Andati via gli ospiti,', 'Una volta andati via gli ospiti,', 'Quando gli ospiti se ne sono andati,', 'Quando gli ospiti sono andati via,', 'Dopo che gli ospiti se ne erano andati,', 'Dopo che gli ospiti sono andati via,', 'Partiti gli ospiti,'], ['abbiamo messo in ordine', 'abbiamo rimesso in ordine', 'abbiamo riordinato', 'abbiamo messo a posto', 'abbiamo sistemato tutto']), 'Auch als Participio assoluto möglich: Andati via gli ospiti, …'),
  gp.od(11, 'Wenn du jetzt losgehst, kommst du pünktlich an.', ['Partendo', 'ora,', 'arriverai', 'in', 'orario'], 'Gerundio mit konditionaler Bedeutung.'),
  gp.mt(12, 'Welche Bedeutung hat das Gerundium?', [['È entrato cantando.', 'Art und Weise'], ['Sbagliando si impara.', 'Mittel'], ['Essendo festa, siamo chiusi.', 'Grund'], ['Pur essendo stanco, esco.', 'Konzession']]),
];

/* ---------- c1-pronomi-norma ---------- */
const pn = topic('c1-pronomi-norma');
const PRONOMI_NORMA: Exercise[] = [
  pn.ch(1, '„Ho visto mia nonna e ___ ho fatto gli auguri.“ (Norm)', ['le', 'gli', 'la', 'lo'], 0, 'fare gli auguri a qualcuno → indirektes Objekt; weiblich → le. „gli“ hört man oft, gilt aber als Fehler.'),
  pn.ch(2, '„Le mie cugine ___ ho invitate al matrimonio.“', ['le', 'gli', 'li', 'loro'], 0, 'invitare qualcuno → direktes Objekt; weiblich Plural → le, das Partizip gleicht sich an.'),
  pn.ch(3, 'Was versteht man unter „che polivalente“?', ['che als Universal-Relativpronomen, z. B. statt a cui oder con cui', 'che mit Congiuntivo', 'che als Fragewort', 'che nach einem Komparativ'], 0, '✗ il ragazzo che gli ho parlato → il ragazzo con cui ho parlato. Gesprochen verbreitet, schriftlich ein Fehler.'),
  pn.ch(4, "„Signora, ___ accompagno all'uscita?“ (Höflichkeitsform)", ['La', 'Le', 'Gli', 'Lo'], 0, 'accompagnare qualcuno ist direkt → La (Höflichkeitsform, für Frauen und Männer).'),
  pn.gp(5, 'Ho messo a letto i bambini e ___ ho raccontato una storia. (ein Wort)', [['gli']], 'gli für „ihnen“ ist heute Standard; formell: ho raccontato loro una storia.'),
  pn.gp(6, 'Vieni anche ___ alla festa? (du, Norm)', [['tu']], 'Subjekt → tu. „anche te“ ist regional (v. a. Toskana und Norditalien).'),
  pn.gp(7, 'Quando incontro la mia vicina, ___ saluto e ___ chiedo come sta.', [['la'], ['le']], 'salutare qualcuno → direkt (la); chiedere a qualcuno → indirekt (le).'),
  pn.gp(8, 'La collega a ___ ho prestato il libro è in ferie. (statt „che le ho prestato il libro“)', [['cui']], 'Schriftsprachlich: Präposition + cui (oder: alla quale) statt che polivalente.'),
  pn.tr(9, 'Ich habe ihr (meiner Schwester) ein Buch geschenkt.', ['Le ho regalato un libro', 'Ho regalato un libro a mia sorella', 'A mia sorella ho regalato un libro', 'Le regalai un libro'], 'regalare qualcosa a qualcuno → indirektes Objekt, weiblich → le.'),
  pn.tr(10, 'Ich habe meine Nachbarinnen getroffen und ihnen geholfen.', ['Ho incontrato le mie vicine e le ho aiutate', 'Ho incontrato le mie vicine e gli ho dato una mano', 'Ho incontrato le mie vicine e ho dato loro una mano', 'Ho incontrato le mie vicine (di casa) e le ho aiutate', 'Ho visto le mie vicine e le ho aiutate'], 'aiutare qualcuno ist im Italienischen direkt → le ho aiutate; dare una mano a → gli / loro.'),
  pn.od(11, 'Gestern habe ich es meiner Mutter erzählt.', ['Ieri', "l'ho", 'raccontato', 'a', 'mia', 'madre'], "Mit nachgestelltem „a mia madre“ genügt in der Norm das direkte Pronomen: l'ho raccontato."),
  pn.mt(12, 'Ordne Satz und Phänomen zu.', [['A me mi piace.', 'doppeltes Pronomen (umgangssprachlich)'], ['Ho visto Anna e gli ho parlato.', 'gli statt le (nicht normgerecht)'], ['È un tipo che gli piace scherzare.', 'che polivalente (nicht normgerecht)'], ['Ho visto i ragazzi e gli ho parlato.', 'gli statt loro (akzeptiert)']]),
];

/* ---------- c1-condizioni-alternative ---------- */
const ca = topic('c1-condizioni-alternative');
const CONDIZIONI: Exercise[] = [
  ca.ch(1, '„___ in te, lo denuncerei.“', ['Fossi', 'Sono', 'Sarei', 'Sia'], 0, 'Congiuntivo imperfetto ohne se: Fossi in te = An deiner Stelle.'),
  ca.ch(2, '„Andremo in bici, a meno che non ___ troppo vento.“', ['ci sia', "c'è", 'ci sarà', "c'era"], 0, 'a meno che (non) = es sei denn → immer Congiuntivo.'),
  ca.ch(3, "„Basta che tu ___ l'esame, il voto non conta.“", ['superi', 'superare', 'supererai', 'superato'], 0, 'basta che + Congiuntivo = Minimalbedingung („Es genügt, wenn …“).'),
  ca.ch(4, '„___ a toccare di nuovo le mie cose e lo dico alla mamma!“', ['Prova', 'Provando', 'Provare', 'Provato'], 0, 'Imperativ + e = Drohung/Warnung: „Fass … noch einmal an, und …“'),
  ca.gp(5, 'Ti aiuto con il trasloco a patto che tu mi ___ (invitare) a cena.', [['inviti']], 'a patto che + Congiuntivo = vorausgesetzt, dass.'),
  ca.gp(6, 'Fai una copia di sicurezza, casomai ___ (rompersi) il computer.', [['si rompesse']], 'casomai + Congiuntivo imperfetto = für den Fall, dass.'),
  ca.gp(7, '___ (sapere, io) che eri malato, ___ (venire, io) a trovarti. (ohne se)', [['Avessi saputo'], ['sarei venuto', 'sarei venuta']], 'Congiuntivo trapassato ohne se = irreale Bedingung in der Vergangenheit.'),
  ca.gp(8, 'Non firmare niente, a meno che tu non ___ (leggere) prima le clausole scritte in piccolo.', [['abbia letto', 'legga']], 'a meno che (non) + Congiuntivo = es sei denn.'),
  ca.tr(9, 'Falls du mich brauchst, ruf mich an.', x(['Se hai bisogno di me,', 'Nel caso in cui (tu) abbia bisogno di me,', 'Nel caso (tu) abbia bisogno di me,', 'Nel caso in cui (tu) avessi bisogno di me,', 'Nel caso (tu) avessi bisogno di me,', 'Qualora (tu) avessi bisogno di me,', 'Qualora (tu) abbia bisogno di me,', 'Se avessi bisogno di me,'], ['chiamami', 'telefonami']), 'nel caso in cui / qualora + Congiuntivo; se + Indikativ.'),
  ca.tr(10, 'Wenn wir so weitermachen, gehen wir pleite.', x(['Continuando così,', 'Andando avanti così,', 'Se continuiamo così,', 'Se andiamo avanti così,'], ['falliremo', 'falliamo', 'andremo in rovina', 'finiremo in rovina', 'andremo in fallimento', 'faremo bancarotta']), 'Das Gerundio kann se + Indikativ ersetzen (gleiches Subjekt).'),
  ca.od(11, 'Ich leihe es dir, vorausgesetzt, du passt darauf auf.', ['Te', 'lo', 'presto', 'purché', 'tu', 'ne', 'abbia', 'cura'], 'purché + Congiuntivo = vorausgesetzt, dass; avere cura di → ne.'),
  ca.mt(12, 'Ordne zu.', [['a meno che non', 'außer wenn'], ['in caso di bisogno', 'bei Bedarf'], ['purché', 'sofern'], ['fossi in te', 'an deiner Stelle']]),
];

/* ---------- c1-relativi-avanzati ---------- */
const ra = topic('c1-relativi-avanzati');
const RELATIVI: Exercise[] = [
  ra.ch(1, '„Il borgo, ___ case sono tutte in pietra, festeggia oggi il patrono.“', ['le cui', 'il cui', 'cui', 'che le sue'], 0, 'Der Artikel vor cui richtet sich nach dem Besitz: le case (f. Pl.) → le cui.'),
  ra.ch(2, "„È questa l'azienda per ___ ho lavorato dieci anni.“", ['la quale', 'che', 'quale', 'chi'], 0, 'Nach Präposition: cui oder il/la quale, letzteres immer mit Artikel.'),
  ra.ch(3, '„Ho cinque fratelli, nessuno ___ vive in Italia.“', ['dei quali', 'che', 'i cui', 'di chi'], 0, 'Mengenangabe + dei quali = von denen (keiner).'),
  ra.ch(4, '„___ vuole partecipare si iscriva alla lista.“', ['Chi', 'Cui', 'Il quale', 'Il che'], 0, 'chi ohne Bezugswort = wer (verallgemeinernd), immer mit Verb im Singular.'),
  ra.gp(5, 'La ricercatrice, ___ ___ (deren) scoperte sono state premiate, terrà una conferenza.', [['le'], ['cui']], 'Der Artikel richtet sich nach scoperte (f. Pl.) → le cui.'),
  ra.gp(6, "È quello il tavolo sotto ___ ___ abbiamo trovato l'anello. (zwei Wörter)", [['il'], ['quale']], 'Präposition + il quale; ebenso möglich, aber ein Wort: sotto cui.'),
  ra.gp(7, "Gli studenti ___ ___ (deren) voti saranno insufficienti dovranno ripetere l'esame, ___ ___ (was) non gli farà certo piacere.", [['i'], ['cui'], ['il'], ['che']], 'i cui richtet sich nach voti (m. Pl.); il che bezieht sich auf den ganzen Satz.'),
  ra.gp(8, 'Non conosco nessuno che ___ (potere) riparare questa radio.', [['possa']], 'Verneintes Bezugswort (nessuno) → Congiuntivo.'),
  ra.tr(9, 'Das ist der Grund, weshalb ich gekündigt habe.', x(['Questa è la ragione', 'È questa la ragione', 'Ecco la ragione', 'Questo è il motivo', 'È questo il motivo', 'Ecco il motivo'], ['per cui'], ['mi sono dimesso', 'mi sono dimessa', 'mi sono licenziato', 'mi sono licenziata', 'ho dato le dimissioni', 'ho lasciato il lavoro']).concat(x(['Questa è la ragione per la quale', 'Questo è il motivo per il quale'], ['mi sono dimesso', 'mi sono dimessa', 'mi sono licenziato', 'mi sono licenziata', 'ho dato le dimissioni', 'ho lasciato il lavoro'])), 'Präposition + cui oder il/la quale: la ragione per cui / il motivo per il quale.'),
  ra.tr(10, 'Die Firma, deren Chef verhaftet wurde, ist pleite.', x(["L'azienda", 'La ditta', 'La società'], ['il cui capo', 'il cui direttore', 'il cui titolare'], ['è stato arrestato'], ['è fallita', 'è in fallimento', 'ha fatto bancarotta', 'è in bancarotta']), 'il cui richtet sich nach capo (m. Sg.), nicht nach der Firma.'),
  ra.od(11, 'Die Leute, mit denen ich arbeite, sind sehr nett.', ['Le', 'persone', 'con', 'cui', 'lavoro', 'sono', 'molto', 'gentili'], 'Präposition + cui.'),
  ra.mt(12, 'Ordne zu.', [['il cui', 'dessen / deren'], ['il che', 'was (bezogen auf den ganzen Satz)'], ['chi', 'wer (Person)'], ['il quale', 'der, welcher (formell)']]),
];

/* ---------- c1-segnali-discorsivi ---------- */
const sd = topic('c1-segnali-discorsivi');
const SEGNALI: Exercise[] = [
  sd.ch(1, '„La macchina è vecchia, ___ non ci ha mai lasciati a piedi.“', ['eppure', 'cioè', 'infatti', 'a proposito'], 0, 'eppure = und doch, trotzdem (Gegensatz zum Erwarteten).'),
  sd.ch(2, '„Ieri è piovuto tantissimo; ___, la partita è stata annullata.“', ['di conseguenza', 'invece', 'cioè', 'a proposito'], 0, 'di conseguenza = folglich (Konsequenz).'),
  sd.ch(3, 'Welcher Marker zum Umformulieren ist typisch schriftlich-formell?', ['ossia', 'cioè', 'beh', 'insomma'], 0, 'ossia = das heißt (eher schriftlich); cioè ist neutral und in der Alltagssprache sehr häufig.'),
  sd.ch(4, '„Non so se arriverò per le otto; ___, cominciate senza di me.“', ['in ogni caso', 'cioè', 'eppure', 'infatti'], 0, 'in ogni caso = jedenfalls, wie dem auch sei.'),
  sd.gp(5, 'Non preoccuparti tanto: in ___ dei ___, è solo un esame.', [['fin'], ['conti']], 'in fin dei conti = letzten Endes.'),
  sd.gp(6, 'Abita a Milano o, per ___ ___, in un paese a trenta chilometri.', [['meglio'], ['dire']], 'per meglio dire = besser gesagt (Korrektur).', 'besser gesagt'),
  sd.gp(7, 'Paolo è un gran chiacchierone; sua moglie, ___, è piuttosto riservata.', [['invece', 'al contrario']], 'invece = hingegen (Gegenüberstellung).'),
  sd.gp(8, 'In ___ hai ragione tu: non ci avevo pensato. (= stimmt eigentlich)', [['effetti']], 'in effetti = tatsächlich, stimmt eigentlich (Zustimmung nach Überlegung).'),
  sd.tr(9, 'Kurz gesagt, das Projekt ist gescheitert.', x(['Insomma,', 'In breve,', 'In poche parole,', 'In sintesi,', 'Per farla breve,', 'In definitiva,', 'Riassumendo,'], ['il progetto è fallito', 'il progetto è naufragato']), 'Zusammenfassende Marker: insomma, in breve, in poche parole.'),
  sd.tr(10, 'Übrigens, hast du das neue Buch schon gelesen?', x(['A proposito,'], ['hai già letto'], ['il nuovo libro?', 'il libro nuovo?']), 'a proposito leitet einen Themenwechsel ein.'),
  sd.od(11, 'Es ist nicht teuer; im Gegenteil, es ist ein Schnäppchen.', ['Non', 'è', 'caro,', 'anzi,', 'è', 'un', 'affare'], 'anzi = im Gegenteil, ja sogar.'),
  sd.mt(12, 'Ordne zu.', [['tuttavia', 'jedoch, allerdings'], ['di conseguenza', 'folglich'], ['per meglio dire', 'besser gesagt'], ['in ogni caso', 'jedenfalls']]),
];

/** Zusatz-Aufgaben (C1) für den Aufgabenpool: Schlüssel = Lektions- oder Grammatik-ID. Pro Durchgang wird zufällig daraus gezogen. */
export const POOL_C1: Record<string, Exercise[]> = {
  'c1-u1-registro': REGISTRO,
  'c1-k1-amministrazione': AMMINISTRAZIONE,
  'c1-k2-psicologia': PSICOLOGIA,
  'c1-k3-ricerca': RICERCA,
  'c1-k4-globalizzazione': GLOBALIZZAZIONE,
  'c1-k5-identita': IDENTITA,
  'c1-congiuntivo-sfumature': SFUMATURE,
  'c1-concessive': CONCESSIVE,
  'c1-perifrasi-avanzate': PERIFRASI,
  'c1-nominalizzazione': NOMINALIZZAZIONE,
  'c1-registro-formale': REGISTRO_FORMALE,
  'c1-frase-scissa': FRASE_SCISSA,
  'c1-gerundio-participio': GERUNDIO_PARTICIPIO,
  'c1-pronomi-norma': PRONOMI_NORMA,
  'c1-condizioni-alternative': CONDIZIONI,
  'c1-relativi-avanzati': RELATIVI,
  'c1-segnali-discorsivi': SEGNALI,
};
