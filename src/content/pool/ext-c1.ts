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
/** Varianten-Helfer: „{a/b/c}“ wird zu allen Kombinationen aufgefächert. */
function v(...templates: string[]): string[] {
  const out: string[] = [];
  const expand = (t: string) => {
    const m = /\{([^{}]*)\}/.exec(t);
    if (!m) { out.push(t); return; }
    for (const part of m[1].split('/')) expand(t.slice(0, m.index) + part + t.slice(m.index + m[0].length));
  };
  templates.forEach(expand);
  return [...new Set(out)];
}

/* ---------- c1-u6-proposte ---------- */
const pro = topic('c1-u6-proposte');
const PROPOSTE: Exercise[] = [
  pro.ch(1, '„appianare un problema“ bedeutet …', ['ein Problem verursachen', 'ein Problem beseitigen', 'ein Problem verschweigen', 'ein Problem vergrößern'], 1, 'appianare = aus dem Weg räumen, beilegen (wörtlich: ebnen; gehoben).'),
  pro.ch(2, 'Nominalisiere: „È necessario che il bilancio venga rivisto.“', ['È necessario la revisione del bilancio.', 'È necessaria la revisione del bilancio.', 'È necessaria rivedere il bilancio.', 'È necessario il rivedendo del bilancio.'], 1, 'Nominalstil: rivedere → la revisione; das Adjektiv richtet sich nach dem Nomen (necessaria).'),
  pro.ch(3, 'Welches Verb passt? „Prima di decidere, conviene ___ i pro e i contro.“', ['sanare', 'reperire', 'soppesare', 'snellire'], 2, 'soppesare = abwägen (wörtlich: in der Hand wiegen).'),
  pro.ch(4, 'Welche Schlussformel passt in einen formellen Geschäftsbrief?', ['Dai, un abbraccio e ci sentiamo.', 'In attesa di un Suo cortese riscontro, porgo distinti saluti.', 'Baci e a presto.', 'Vabbè, poi fammi sapere.'], 1, '„In attesa di un Suo cortese riscontro“ = in Erwartung Ihrer freundlichen Antwort; „distinti saluti“ = mit freundlichen Grüßen.'),
  pro.gp(5, 'La direzione ha deciso di ___ (verschieben) il lancio al prossimo trimestre.', [['rinviare', 'rimandare', 'posticipare', 'spostare', 'differire']], 'rinviare / rimandare / posticipare = verschieben, vertagen.'),
  pro.gp(6, 'La ___ (pregare, io) di ___ (tenere) conto della nostra proposta.', [['prego'], ['tenere']], 'La prego di + Infinitiv: formelle Bitte. tenere conto di = berücksichtigen.'),
  pro.gp(7, "L'___ (introdurre → Substantiv) del telelavoro ha ridotto notevolmente i costi.", [['introduzione']], "Nominalisierung auf -zione: introdurre → l'introduzione (die Einführung)."),
  pro.gp(8, 'È indispensabile che il team ___ (stabilire) le priorità e ___ (ottimizzare) le risorse.', [['stabilisca'], ['ottimizzi']], 'è indispensabile che + Congiuntivo; stabilire gehört zu den -isc-Verben: stabilisca.'),
  pro.tr(9, 'Wir schlagen vor, die Arbeitszeiten flexibler zu gestalten.', v(
    'Proponiamo di rendere più flessibili gli orari {di lavoro/lavorativi}.',
    'Proponiamo di rendere gli orari {di lavoro/lavorativi} più flessibili.',
    "Proponiamo di rendere più flessibile l'orario {di lavoro/lavorativo}.",
    "Proponiamo di rendere l'orario {di lavoro/lavorativo} più flessibile.",
    "Proponiamo di flessibilizzare {gli orari di lavoro/l'orario di lavoro}.",
    'Proponiamo che gli orari di lavoro {siano/vengano} resi più flessibili.',
  ), 'proporre di + Infinitiv (gleiches Subjekt) oder proporre che + Congiuntivo; rendere + Adjektiv = … machen.'),
  pro.tr(10, 'Die Umsetzung des Plans erfordert die Unterstützung der Geschäftsleitung.', v(
    "{L'attuazione/La realizzazione/L'implementazione/La messa in atto/L'esecuzione} del piano {richiede/esige} {il sostegno/l'appoggio/il supporto} {della direzione/della dirigenza/del management}.",
  ), "Nominalstil: l'attuazione / la messa in atto = die Umsetzung; il sostegno = die Unterstützung."),
  pro.od(11, 'Wir bitten um Ihre Zustimmung zu dem beigefügten Vorschlag.', ['Chiediamo', 'la', 'Vostra', 'approvazione', 'della', 'proposta', 'allegata'], 'allegato/-a = beigefügt, angeglichen an la proposta; Vostro (groß) = förmlich gegenüber Firmen.'),
  pro.mt(12, 'Ordne Verb und Bedeutung zu.', [['intraprendere', 'in Angriff nehmen'], ['sostenere', 'unterstützen'], ['mettere a frutto', 'gewinnbringend nutzen'], ['concordare', 'gemeinsam vereinbaren'], ['potenziare', 'ausbauen, verstärken']], 'Typische Verben des gehobenen Berufsregisters.'),
];

/* ---------- c1-u6b-negoziare ---------- */
const neg = topic('c1-u6b-negoziare');
const NEGOZIARE: Exercise[] = [
  neg.ch(1, '„mercanteggiare“ bedeutet …', ['nachgeben', 'kündigen', 'feilschen', 'unterschreiben'], 2, 'mercanteggiare = feilschen (oft abwertend); neutral: contrattare, trattare sul prezzo.'),
  neg.ch(2, '„Accetteremo l\'ordine purché lo ___ in anticipo.“', ['pagate', 'paghiate', 'pagherete', 'avete pagato'], 1, 'purché (= sofern, wenn nur) verlangt den Congiuntivo.'),
  neg.ch(3, '„___ accettaste le nostre condizioni, firmeremmo domani stesso.“ (= Falls Sie … akzeptieren würden)', ['Poiché', 'Benché', 'Qualora', 'Affinché'], 2, 'qualora (gehoben) = falls, sofern; es ersetzt „se“ und steht immer mit Congiuntivo.'),
  neg.ch(4, 'Welche Konjunktion kann mit dem Indikativ stehen?', ['salvo se', 'a condizione che', 'a patto che', 'purché'], 0, 'salvo se / tranne se verhalten sich wie se: Indikativ (salvo se piove). Die anderen verlangen den Congiuntivo.'),
  neg.gp(5, "Abbasseremo il prezzo a condizione che voi ___ (aumentare) il volume dell'ordine.", [['aumentiate']], 'a condizione che + Congiuntivo = unter der Bedingung, dass …'),
  neg.gp(6, 'Nel caso in cui la merce ___ (arrivare) danneggiata, il fornitore la ___ (sostituire – Futuro).', [['arrivi', 'arrivasse'], ['sostituirà']], 'nel caso in cui (= für den Fall, dass) + Congiuntivo presente oder imperfetto; Hauptsatz im Futur.'),
  neg.gp(7, "Non ___ (essere) stato per il suo intervento, non avremmo concluso l'affare.", [['fosse']], '„Non fosse stato per …“ = wäre nicht … gewesen; der Congiuntivo trapassato ohne „se“ ersetzt den Bedingungssatz.'),
  neg.gp(8, "Qualora ci ___ (avvisare, voi – Congiuntivo trapassato) prima, avremmo modificato l'offerta.", [['aveste avvisato', 'aveste avvisati', 'aveste avvisate']], 'Irreale Bedingung der Vergangenheit: qualora/se + Congiuntivo trapassato, Hauptsatz im Condizionale passato.'),
  neg.tr(9, 'Wir sind bereit nachzugeben, sofern Sie bar bezahlen.', v(
    'Siamo {disposti/pronti} a {cedere/fare concessioni}, {purché/a condizione che/a patto che/sempre che} {paghiate/ci paghiate/Lei paghi/paghino} in contanti.',
    'Siamo {disposte/pronte} a {cedere/fare concessioni}, {purché/a condizione che/a patto che} {paghiate/Lei paghi} in contanti.',
  ), 'essere disposto a = bereit sein zu; Bedingungskonjunktionen + Congiuntivo.'),
  neg.tr(10, 'In caso contrario dovremo cercare un altro fornitore.', v(
    '{Andernfalls/Anderenfalls/Ansonsten/Sonst} müssen wir (uns) einen anderen {Lieferanten/Anbieter/Zulieferer} suchen.',
    '{Andernfalls/Anderenfalls/Ansonsten/Sonst} werden wir (uns) einen anderen {Lieferanten/Anbieter/Zulieferer} suchen müssen.',
  ), 'in caso contrario = andernfalls, sonst.', 'it-de'),
  neg.od(11, 'Falls ein Problem auftritt, zögern Sie nicht, uns anzurufen.', ['Qualora', 'sorgesse', 'un', 'problema', 'non', 'esitate', 'a', 'chiamarci'], 'qualora + Congiuntivo (meist imperfetto); non esitare a + Infinitiv = nicht zögern, zu …'),
  neg.mt(12, 'Ordne zu.', [['di conseguenza', 'folglich'], ['in ogni caso', 'auf jeden Fall'], ['il margine di guadagno', 'die Gewinnspanne'], ['la penale', 'die Vertragsstrafe'], ["l'ordine", 'die Bestellung']], 'Diskursmarker und Wirtschaftswortschatz für Verhandlungen.'),
];

/* ---------- c1-u7-emozioni ---------- */
const emo = topic('c1-u7-emozioni');
const EMOZIONI: Exercise[] = [
  emo.ch(1, '„Che imbarazzo, mi vergogno io per lui!“ bedeutet …', ['Ich bin eifersüchtig auf ihn.', 'Ich fühle mich bei ihm fremd.', 'Ich bin stolz auf ihn.', 'Ich schäme mich für ihn (fremd).'], 3, 'vergognarsi per qualcuno = sich für jemanden (fremd)schämen; vergognarsi di = sich wegen etwas schämen.'),
  emo.ch(2, '„Mi fa rabbia che ___ sempre in ritardo.“', ['arrivi', 'arriva', 'arriverà', 'arrivava'], 0, 'fare rabbia che (= wütend machen) ist ein Gefühlsausdruck → Congiuntivo.'),
  emo.ch(3, '„Il fatto che non ti ___ chiamato non significa che non ti voglia bene.“', ['avere', 'ebbe', 'abbia', 'avrebbe'], 2, 'il fatto che steht meist mit Congiuntivo, wenn die Tatsache bewertet oder kommentiert wird.'),
  emo.ch(4, '„Ieri ___ a chiedere scusa per primo, non lui.“', ['ho stato io', 'sono stato io', 'mi sono io', 'io era'], 1, 'Spaltsatz: essere + Subjekt + a + Infinitiv hebt hervor, wer es war (= Ich war es, der …).'),
  emo.gp(5, 'Sono felicissima che voi ___ (venire) alla mia festa di laurea.', [['veniate']], 'essere felice che + Congiuntivo = sich freuen, dass …'),
  emo.gp(6, 'Di quella storia ___ ho parlato solo con te, perché ___ di te che mi fido.', [['ne'], ['è']], 'Linksdislokation: „di quella storia“ wird durch „ne“ wieder aufgenommen. Spaltsatz: è + di te + che.'),
  emo.gp(7, 'Temo che i miei genitori ___ (rimanere) delusi quando lo sapranno.', [['rimangano']], 'temere che + Congiuntivo; rimanere deluso = enttäuscht sein/werden.'),
  emo.gp(8, 'Sono ___ (es satt haben) che nessuno mi ___ (ascoltare).', [['stufo', 'stufa', 'stanco', 'stanca'], ['ascolti']], 'essere stufo/-a che + Congiuntivo = es satthaben, dass …'),
  emo.tr(9, 'Es tut mir leid, dass du dich so allein fühlst.', v(
    '{Mi dispiace/Mi spiace/Mi rincresce/Mi rattrista} che (tu) ti senta così {solo/sola}.',
  ), 'Gefühlsausdruck + che + Congiuntivo (ti senta).'),
  emo.tr(10, 'Er ist es, der mir fehlt, nicht die Stadt.', [
    'È lui che mi manca, non la città', 'È lui a mancarmi, non la città', 'È lui quello che mi manca, non la città', 'A mancarmi è lui, non la città', 'Quello che mi manca è lui, non la città',
  ], 'Spaltsatz: è + hervorgehobenes Element + che. Achtung: mi manca = er/sie fehlt mir, ich vermisse ihn/sie.'),
  emo.od(11, 'Es ärgert mich, dass er sich nie entschuldigt.', ['Mi', 'dà', 'fastidio', 'che', 'non', 'chieda', 'mai', 'scusa'], 'dare fastidio che + Congiuntivo; chiedere scusa = sich entschuldigen.'),
  emo.mt(12, 'Ordne Gefühl und Bedeutung zu.', [['la vergogna', 'die Scham'], ["l'invidia", 'der Neid'], ["l'inquietudine", 'die innere Unruhe'], ["l'orgoglio", 'der Stolz'], ["l'angoscia", 'die Beklemmung']], 'Nuancierter Gefühlswortschatz.'),
];

/* ---------- c1-u7b-conflitti ---------- */
const con = topic('c1-u7b-conflitti');
const CONFLITTI: Exercise[] = [
  con.ch(1, '„darla vinta a qualcuno“ bedeutet …', ['sich gegen jemanden durchsetzen', 'jemandem nachgeben', 'jemanden verletzen', 'jemandem gratulieren'], 1, 'darla vinta a qualcuno = jemandem nachgeben, klein beigeben (oft verneint: non gliela do vinta).'),
  con.ch(2, '„Mi tratta come se ___ colpa mia.“', ['è', 'sia', 'fosse', 'sarà'], 2, 'come se + Congiuntivo imperfetto (oder trapassato) = als ob.'),
  con.ch(3, '„___ io sappia, nessuno gli ha chiesto spiegazioni.“', ['Che', 'Quello che', 'Come', 'Secondo che'], 0, 'che io sappia = soweit ich weiß (feste Wendung mit Congiuntivo).'),
  con.ch(4, 'Welcher Marker verstärkt ein Argument? „Non ho voglia di vederlo; ___, non so nemmeno se voglio ancora parlargli.“', ['invece', 'tuttavia', 'a proposito', 'anzi'], 3, 'anzi = ja sogar, mehr noch – steigert oder korrigiert das vorherige Argument.'),
  con.gp(5, 'Qualunque cosa tu ___ (dire), non ho intenzione di cambiare idea.', [['dica']], 'qualunque cosa + Congiuntivo = egal, was du sagst.'),
  con.gp(6, 'Dovremmo sederci a parlare per appianare le ___ (Unstimmigkeiten).', [['divergenze', 'controversie', 'incomprensioni', 'discordie', 'differenze']], 'appianare le divergenze = Unstimmigkeiten ausräumen (wörtlich: ebnen).'),
  con.gp(7, 'È stato tutto un ___ (Missverständnis); ___ (anders gesagt), nessuno voleva offenderti.', [['malinteso', 'equivoco', 'fraintendimento'], ['in altre parole', 'in altri termini', 'detto altrimenti', 'detto in altro modo', 'cioè', 'vale a dire', 'ossia']], 'il malinteso = das Missverständnis; in altre parole / in altri termini = anders gesagt.'),
  con.gp(8, "Può darsi che io ___ (esagerare – Congiuntivo passato) un po', ma mi sono sentita ignorata.", [['abbia esagerato']], 'può darsi che + Congiuntivo betont die Möglichkeit; mit „forse“ stünde der Indikativ: forse ho esagerato.'),
  con.tr(9, 'Er hegt keinen Groll gegen seine Schwester.', v(
    'Non {porta/serba/prova} rancore {a/verso/contro/nei confronti di} sua sorella.',
    "Non ce l'ha con sua sorella.",
  ), "portare / serbare rancore a qualcuno = jemandem grollen; ugs.: avercela con qualcuno."),
  con.tr(10, 'Wir sollten diese Diskussion ein für alle Mal beenden.', v(
    '{Dovremmo/Bisognerebbe} {chiudere/concludere/finire/terminare/porre fine a/mettere fine a} questa discussione una volta per {tutte/sempre}.',
    '{Dovremmo/Bisognerebbe} {chiudere/concludere/finire/terminare} una volta per tutte questa discussione.',
    '{Dovremmo/Bisognerebbe} {porre/mettere} fine una volta per tutte a questa discussione.',
  ), 'porre fine a = beenden; una volta per tutte = ein für alle Mal.'),
  con.od(11, 'Sie tut so, als ob nichts passiert wäre.', ['Fa', 'come', 'se', 'non', 'fosse', 'successo', 'niente'], 'fare come se + Congiuntivo trapassato = so tun, als ob … gewesen wäre.'),
  con.mt(12, 'Ordne zu.', [['mandare in bestia', 'auf die Palme bringen'], ['fare da paciere', 'vermitteln'], ['riconciliarsi', 'sich versöhnen'], ['la tensione', 'die Spannung'], ['litigare', 'sich streiten']], 'Wortschatz rund um Streit und Versöhnung.'),
];

/* ---------- c1-u8-recensioni ---------- */
const res = topic('c1-u8-recensioni');
const RECENSIONI: Exercise[] = [
  res.ch(1, '„un film soporifero“ ist …', ['ein spannender Film', 'ein umstrittener Film', 'ein einschläfernder Film', 'ein preisgekrönter Film'], 2, 'soporifero = einschläfernd, sterbenslangweilig.'),
  res.ch(2, '„Le due protagoniste non si parlano mai, ___ rende la trama poco credibile.“', ['le quali', 'il che', 'cui', 'il cui'], 1, 'il che (gehoben, = e questo) bezieht sich auf den ganzen vorherigen Satz, nicht auf ein einzelnes Nomen.'),
  res.ch(3, '„Gli attori, ___ interpretazioni sono magistrali, salvano il film.“', ['i cui', 'la cui', 'le cui', 'di cui'], 2, 'Artikel + cui (= deren/dessen): Der Artikel richtet sich nach dem Besitz (le interpretazioni → le cui).'),
  res.ch(4, "„___ letto il romanzo, sono rimasto deluso dall'adattamento.“ (= Da ich den Roman gelesen hatte)", ['Avendo', 'Avuto', 'Essendo', 'Avente'], 0, 'Gerundio passato (avendo + Partizip): vorzeitige Handlung, oft mit kausaler Bedeutung.'),
  res.gp(5, 'I critici con ___ (mit denen) ho parlato dopo la prima concordavano nel dire che il finale era debole.', [['cui', 'i quali']], 'Nach Präposition: cui (unveränderlich) oder Artikel + quale: con i quali.'),
  res.gp(6, 'La trama è ___ (fesselnd) e il ___ (Ausgang, Schluss) risulta del tutto inaspettato.', [['avvincente', 'appassionante', 'coinvolgente', 'travolgente', 'incalzante'], ['finale']], 'avvincente = fesselnd; il finale = der Ausgang einer Handlung.'),
  res.gp(7, 'È un saggio ___ (nichtssagend): non aggiunge nulla di nuovo.', [['insignificante', 'insulso', 'banale', 'scialbo', 'anonimo']], 'insulso = nichtssagend, fad; scialbo = farblos.'),
  res.gp(8, "L'opera, ___ (basare → Partizip) su fatti reali, ritrae il dopoguerra con crudezza.", [['basata']], "Partizip als Einschub, angeglichen an l'opera (f.): basata su = basierend auf."),
  res.tr(9, 'Das Buch, auf dem die Serie basiert, ist viel besser.', v(
    'Il libro {su cui/sul quale} {si basa la serie/la serie si basa/è basata la serie/la serie è basata} è {molto migliore/molto meglio/nettamente migliore/di gran lunga migliore}.',
  ), 'Präposition + cui / il quale: basarsi su qualcosa → il libro su cui si basa …'),
  res.tr(10, 'Die Besetzung ist hervorragend, aber das Drehbuch ist ungleichmäßig.', v(
    'Il cast è {eccellente/ottimo/straordinario/magnifico/eccezionale/splendido}, ma la sceneggiatura è {discontinua/disomogenea/diseguale/disuguale/altalenante}.',
  ), 'il cast = die Besetzung; discontinuo = ungleichmäßig, mit Höhen und Tiefen.'),
  res.od(11, 'Ich habe die Rezension gelesen, laut der der Film ein Meisterwerk ist.', ['Ho', 'letto', 'la', 'recensione', 'secondo', 'la', 'quale', 'il', 'film', 'è', 'un', 'capolavoro'], 'secondo la quale = laut der, der zufolge; nach mehrsilbigen Präpositionen steht meist il/la quale.'),
  res.mt(12, 'Ordne zu.', [['verosimile', 'glaubwürdig'], ['toccante', 'ergreifend'], ['pretenzioso', 'prätentiös'], ['la colonna sonora', 'der Soundtrack'], ['la messinscena', 'die Inszenierung']], 'Bewertender Wortschatz für Rezensionen.'),
];

/* ---------- c1-u8b-sfumature ---------- */
const mat = topic('c1-u8b-sfumature');
const SFUMATURE: Exercise[] = [
  mat.ch(1, '„confutare un argomento“ bedeutet …', ['ein Argument wiederholen', 'ein Argument widerlegen', 'ein Argument übernehmen', 'ein Argument abschwächen'], 1, 'confutare = widerlegen, entkräften.'),
  mat.ch(2, '„Per quanto convincente ___, non mi fido dei suoi dati.“', ['sembra', 'sembrò', 'sembrerà', 'sembri'], 3, 'per quanto + Adjektiv + Congiuntivo = so … auch immer.'),
  mat.ch(3, '„Non ho intenzione di scusarmi, ___ me lo chiedessero in ginocchio.“ (= selbst wenn sie mich auf Knien darum bäten)', ['neanche se', 'poiché', 'dato che', 'finché'], 0, 'neanche se + Congiuntivo imperfetto = selbst dann nicht, wenn; bejaht: anche se / quand\'anche.'),
  mat.ch(4, 'Welcher Ausdruck fasst eine Diskussion zusammen?', ['Ciononostante', 'Non si sa mai', 'Tutto sommato', 'A proposito'], 2, 'tutto sommato = alles in allem, unterm Strich.'),
  mat.gp(5, 'Benché lo studio ___ (presentare) alcune lacune, le sue conclusioni sono valide.', [['presenti']], 'benché / sebbene / nonostante + Congiuntivo – auch bei Tatsachen; anche se dagegen mit Indikativ.'),
  mat.gp(6, "Vorrei ___ (präzisieren) la mia posizione: non ___ (ablehnen, io) l'idea, ma il modo in cui è impostata.", [['precisare', 'chiarire', 'specificare'], ['rifiuto', 'respingo', 'rigetto']], 'precisare = präzisieren, genauer fassen; respingere / rifiutare = ablehnen.'),
  mat.gp(7, "Quand'anche tu ___ (avere) ragione, dovresti dirlo con più tatto.", [['avessi']], "quand'anche + Congiuntivo (imperfetto) = selbst wenn (gehoben)."),
  mat.gp(8, 'Pur ___ (lavorare) tantissimo, Paolo non ___ ancora ricevuto un aumento.', [['lavorando'], ['ha']], 'pur + Gerundio = obwohl; das Subjekt muss in beiden Satzteilen dasselbe sein.'),
  mat.tr(9, 'Ich bin anderer Meinung, auch wenn ich deine Argumente respektiere.', v(
    "{Non sono d'accordo/La penso diversamente/La penso in modo diverso/Sono di un altro parere/Sono di parere diverso/Sono di un'altra opinione/Ho un'altra opinione/Dissento}, {anche se rispetto/pur rispettando/benché rispetti/sebbene rispetti/benché io rispetti/sebbene io rispetti} {i tuoi argomenti/le tue argomentazioni}.",
  ), 'dissentire = anderer Meinung sein; anche se + Indikativ bei einer Tatsache, benché/sebbene + Congiuntivo.'),
  mat.tr(10, 'Trotzdem muss man betonen, dass die Ergebnisse vorläufig sind.', v(
    '{Tuttavia/Ciononostante/Ciò nonostante/Nonostante ciò/Malgrado ciò/In ogni caso}, {bisogna/occorre/si deve} {sottolineare/evidenziare/ribadire/precisare} che i risultati sono {provvisori/preliminari}.',
    '{Tuttavia/Ciononostante/Ciò nonostante/Nonostante ciò/Malgrado ciò}, va {sottolineato/evidenziato/ribadito/precisato} che i risultati sono {provvisori/preliminari}.',
  ), 'ciononostante / tuttavia = dennoch; va sottolineato = muss betont werden (andare + Partizip).'),
  mat.od(11, 'Wie dem auch sei, wir müssen eine Entscheidung treffen.', ['Sia', 'come', 'sia', 'dobbiamo', 'prendere', 'una', 'decisione'], 'sia come sia = wie dem auch sei (Reduplikation mit Congiuntivo).'),
  mat.mt(12, 'Ordne zu.', [['volente o nolente', 'ob man will oder nicht'], ['obiettare', 'einwenden'], ['ciononostante', 'dennoch'], ['insomma', 'kurzum'], ['a mio avviso', 'meines Erachtens']], 'Konzessive Wendungen und Marker zum Abwägen.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/c1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_C1: Record<string, Exercise[]> = {
  'c1-u6-proposte': PROPOSTE,
  'c1-u6b-negoziare': NEGOZIARE,
  'c1-u7-emozioni': EMOZIONI,
  'c1-u7b-conflitti': CONFLITTI,
  'c1-u8-recensioni': RECENSIONI,
  'c1-u8b-sfumature': SFUMATURE,
};
