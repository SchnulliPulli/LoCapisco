import type { Lesson } from '../../types';
import type { CourseUnit } from '../course';

/**
 * Varianten-Helfer: „{a/b/c}“ wird zu allen Kombinationen aufgefächert.
 * Beispiel: v('{Compriamo/Abbiamo comprato} i biglietti.') → ['Compriamo i biglietti.', 'Abbiamo comprato i biglietti.']
 * „(optional)“ und „ | “ bleiben unverändert und werden vom Antwort-Checker ausgewertet.
 */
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

/** Zusätzliche Kurseinheiten (C1): verlängern den Lernpfad. Jede Einheit hat 2 Lektionen (unit = CourseUnit.n). */
export const UNITS_C1: CourseUnit[] = [
  { n: 6, title: 'Beruf, Projekte & Verhandeln', topics: ['Verben (gehoben)', 'Wirtschaft & Globalisierung'], grammarIds: ['c1-registro-formale', 'c1-nominalizzazione', 'c1-condizioni-alternative'] },
  { n: 7, title: 'Gefühle, Konflikte & Zwischentöne', topics: ['Gefühle & Nuancen', 'Psychologie & Verhalten'], grammarIds: ['c1-congiuntivo-sfumature', 'c1-frase-scissa', 'c1-segnali-discorsivi'] },
  { n: 8, title: 'Rezensieren, Abwägen & präziser Stil', topics: ['Adjektive & Adverbien', 'matices', 'Redewendungen C1'], grammarIds: ['c1-relativi-avanzati', 'c1-gerundio-participio', 'c1-concessive'] },
];

export const LESSONS_C1: Lesson[] = [

export const LESSONS_C1: Lesson[] = [
  // ===== Einheit 6: Beruf, Projekte & Verhandeln =====
  {
    id: 'c1-u6-proposte', level: 'C1', unit: 6, title: 'Proposte e progetti sul lavoro',
    objective: 'Ich kann im Berufsalltag Vorschläge präzise formulieren und gehobene Verben wie promuovere, snellire oder comportare sicher einsetzen.',
    grammarIds: ['c1-registro-formale', 'c1-nominalizzazione'], vocabTopic: 'Verben (gehoben)',
    exercises: [
      { id: 'l-c1u6-1', type: 'choice', prompt: '„snellire le procedure“ bedeutet …', options: ['die Formalitäten beschleunigen, vereinfachen', 'die Formalitäten abschaffen', 'die Formalitäten verteuern', 'die Formalitäten prüfen'], answer: 0, explanation: 'snellire = verschlanken, beschleunigen (von snello = schlank).' },
      { id: 'l-c1u6-2', type: 'match', prompt: 'Ordne Verb und Bedeutung zu.', pairs: [['promuovere', 'fördern'], ['rimediare a', 'beheben'], ['reperire', 'beschaffen, einholen (Daten)'], ['attenuare', 'lindern'], ['comportare', 'mit sich bringen']] },
      { id: 'l-c1u6-3', type: 'gap', text: 'Dobbiamo ___ (beheben) agli errori della relazione entro venerdì.', answers: [['rimediare', 'porre rimedio', 'ovviare']], explanation: 'rimediare a / ovviare a un errore = einen Fehler beheben – typisch für formellere Texte.' },
      { id: 'l-c1u6-4', type: 'choice', prompt: 'Welches Verb passt? „La nuova normativa ___ un aumento dei costi per le piccole imprese.“', options: ['comporta', 'reperisce', 'rimedia', 'snellisce'], answer: 0, explanation: 'comportare = mit sich bringen, zur Folge haben.' },
      { id: 'l-c1u6-5', type: 'gap', text: "L'obiettivo del programma è ___ (fördern) il lavoro di squadra.", answers: [['promuovere', 'favorire', 'incentivare', 'incoraggiare', 'sostenere']], explanation: 'promuovere / favorire / incentivare – alle drei passen für „fördern, vorantreiben“.' },
      { id: 'l-c1u6-6', type: 'choice', prompt: 'Du sprichst in einer E-Mail an die Geschäftsleitung ein Problem an. Welche Formulierung passt?', options: ['Vorrei sottoporre alla Vostra attenzione una questione relativa al budget.', 'Sentite, ho un casino con i soldi.', 'Vi scrivo per quella storia dei soldi, ok?', 'Ho un problemino coi soldi, eh.'], answer: 0, explanation: "sottoporre all'attenzione di = jemandem ein Anliegen vorlegen; „relativo a“ ist typisch für das formelle Register." },
      { id: 'l-c1u6-7', type: 'gap', text: 'Le ___ (essere, io – Konditional) grato se mi ___ (inviare, Lei) la relazione al più presto.', answers: [['sarei'], ['inviasse']], explanation: 'Le sarei grato/-a se + Congiuntivo imperfetto: höfliche Bitte. „al più presto“ = schnellstmöglich.' },
      { id: 'l-c1u6-8', type: 'choice', prompt: 'Nominalisiere: „Quando è stato introdotto il nuovo sistema, la produttività è aumentata.“', options: ["In seguito all'introduzione del nuovo sistema, la produttività è aumentata.", 'In seguito introducendo il nuovo sistema, la produttività è aumentata.', 'Al introdotto il nuovo sistema, la produttività è aumentata.', "Dopo l'introdurre sistema nuovo, la produttività è aumentata."], answer: 0, explanation: "Nominalstil: in seguito a + Substantiv (l'introduzione) statt eines Nebensatzes." },
      { id: 'l-c1u6-9', type: 'translate', direction: 'de-it', prompt: 'Wir müssen die Daten der Kunden einholen.', answers: v('{Dobbiamo/Bisogna/Occorre} {reperire/raccogliere/acquisire/procurarci} i dati {dei clienti/della clientela}.'), explanation: 'reperire / raccogliere dati = Daten beschaffen, sammeln.' },
      { id: 'l-c1u6-10', type: 'gap', text: "La crisi ___ (auslösen, Passato prossimo) un'ondata di licenziamenti.", answers: [['ha scatenato', 'ha provocato', 'ha innescato', 'ha causato']], explanation: 'scatenare = auslösen (wörtlich: entketten); innescare = in Gang setzen.' },
      { id: 'l-c1u6-11', type: 'order', prompt: 'Die Maßnahme soll die Folgen der Krise lindern.', words: ['La', 'misura', 'mira', 'ad', 'attenuare', 'le', 'conseguenze', 'della', 'crisi'], explanation: 'mirare a = abzielen auf, sollen; attenuare = lindern, abmildern.' },
      { id: 'l-c1u6-12', type: 'listen', mode: 'dictation', speak: 'Questa proposta potrebbe snellire notevolmente il processo decisionale.', answers: ['Questa proposta potrebbe snellire notevolmente il processo decisionale.'], explanation: 'il processo decisionale = der Entscheidungsprozess.' },
      { id: 'l-c1u6-13', type: 'translate', direction: 'de-it', prompt: 'Diese Entscheidung bringt viele Risiken mit sich.', answers: v('{Questa/Tale} decisione {comporta/implica} {molti/numerosi} rischi.', 'Questa decisione porta con sé {molti/numerosi} rischi.'), explanation: 'comportare, implicare = mit sich bringen (gehoben); portare con sé ist neutraler.' },
      { id: 'l-c1u6-14', type: 'choice', prompt: 'Was bedeutet „minare la fiducia degli investitori“?', options: ['das Vertrauen der Investoren untergraben', 'das Vertrauen der Investoren stärken', 'das Vertrauen der Investoren gewinnen', 'das Vertrauen der Investoren prüfen'], answer: 0, explanation: 'minare = untergraben (wörtlich: verminen).' },
      { id: 'l-c1u6-15', type: 'translate', direction: 'de-it', prompt: 'Das Projekt wirft mehrere Fragen auf, die wir angehen müssen.', answers: v('Il progetto {solleva/pone} {diverse/varie/parecchie} {questioni/domande} che {dobbiamo/bisogna/occorre} affrontare.'), explanation: 'sollevare / porre una questione = eine Frage aufwerfen; affrontare = angehen, behandeln.' },
      { id: 'l-c1u6-16', type: 'speak', prompt: 'Sprich nach.', target: 'Propongo che si avvii un piano di formazione per tutto il personale.', explanation: 'proporre che + Congiuntivo; il personale = die Belegschaft.' },
    ],
  },
  {
    id: 'c1-u6b-negoziare', level: 'C1', unit: 6, title: 'Negoziare e raggiungere un accordo',
    objective: 'Ich kann in Verhandlungen Bedingungen stellen, Kompromisse anbieten und Einwände höflich entkräften.',
    grammarIds: ['c1-condizioni-alternative', 'c1-segnali-discorsivi'], vocabTopic: 'Wirtschaft & Globalisierung',
    exercises: [
      { id: 'l-c1u6b-1', type: 'choice', prompt: '„raggiungere un accordo“ bedeutet …', options: ['eine Einigung erzielen', 'einen Vertrag kündigen', 'eine Frist verlängern', 'ein Angebot ablehnen'], answer: 0 },
      { id: 'l-c1u6b-2', type: 'gap', text: 'Firmiamo oggi stesso, a patto che voi ___ (ridurre) il prezzo.', answers: [['riduciate']], explanation: 'a patto che / purché (= vorausgesetzt, dass) verlangt den Congiuntivo.' },
      { id: 'l-c1u6b-3', type: 'choice', prompt: '„___ saputo le vostre condizioni, non saremmo venuti.“', options: ['Avessimo', 'Avremmo', 'Abbiamo', 'Avere'], answer: 0, explanation: 'Congiuntivo trapassato ohne se = irreale Bedingung in der Vergangenheit (= se avessimo saputo …).' },
      { id: 'l-c1u6b-4', type: 'gap', text: "Non accetteremo l'accordo, a meno che non ___ (inserire, loro) una clausola di recesso.", answers: [['inseriscano']], explanation: 'a meno che (non) (= es sei denn) + Congiuntivo.' },
      { id: 'l-c1u6b-5', type: 'choice', prompt: '„Provate a non rispettare i termini e rescindiamo il contratto.“ – Was drückt Imperativ + e hier aus?', options: ['eine Drohung / Warnung (falls … nicht)', 'einen Grund (da)', 'einen Vergleich (wie)', 'eine Zeitangabe (als)'], answer: 0, explanation: 'Imperativ + e + Hauptsatz = Bedingung, oft als Warnung oder Drohung („Wehe, ihr haltet die Fristen nicht ein“).' },
      { id: 'l-c1u6b-6', type: 'match', prompt: 'Ordne zu.', pairs: [['il dazio', 'der Zoll'], ['la controfferta', 'das Gegenangebot'], ['la catena di approvvigionamento', 'die Lieferkette'], ['la clausola', 'die Klausel'], ['cedere', 'nachgeben']] },
      { id: 'l-c1u6b-7', type: 'gap', text: 'Nel caso in cui il fornitore non ___ (rispettare) la scadenza, ___ (dovere, lui – Futur) pagare una penale.', answers: [['rispetti', 'rispettasse'], ['dovrà']], explanation: 'nel caso in cui + Congiuntivo; im Hauptsatz steht das Futur.' },
      { id: 'l-c1u6b-8', type: 'choice', prompt: 'Welcher Marker leitet ein Fazit ein? „___, ci guadagniamo tutti.“', options: ['In fin dei conti', 'Invece', 'Al contrario', 'Eppure'], answer: 0, explanation: 'in fin dei conti / alla fin fine = letztlich, schließlich.' },
      { id: 'l-c1u6b-9', type: 'translate', direction: 'de-it', prompt: 'Wenn Sie uns einen Rabatt geben, unterschreiben wir heute.', answers: v('Se ci {fa/fate/concede/concedete/farà/farete} uno sconto, {firmiamo/firmeremo} oggi (stesso).'), explanation: 'Reale Bedingung: se + Presente (oder Futuro), Hauptsatz im Presente oder Futuro. „Rabatt geben“ = fare uno sconto.' },
      { id: 'l-c1u6b-10', type: 'order', prompt: 'Sofern die Qualität gut ist, akzeptieren wir den Preis.', words: ['Purché', 'la', 'qualità', 'sia', 'buona,', 'accettiamo', 'il', 'prezzo'], explanation: 'purché + Congiuntivo = sofern, vorausgesetzt dass.' },
      { id: 'l-c1u6b-11', type: 'listen', mode: 'choice', speak: 'Siamo disposti a cedere sul prezzo, a condizione che i tempi di consegna si riducano a due settimane.', question: 'Quale condizione pongono?', options: ['Che la consegna sia più rapida', 'Che il prezzo aumenti', 'Che il contratto venga annullato'], answer: 0, explanation: 'cedere sul prezzo = beim Preis nachgeben; Bedingung: kürzere Lieferzeit.' },
      { id: 'l-c1u6b-12', type: 'translate', direction: 'de-it', prompt: 'Wir lehnen ab, es sei denn, sie verbessern ihr Angebot.', answers: v('{Rifiutiamo/Rifiuteremo/Diremo di no}, {a meno che non/a meno che/salvo che/salvo che non/tranne che/tranne che non} migliorino {la loro offerta/l\'offerta}.'), explanation: 'a meno che (non) / salvo che + Congiuntivo.' },
      { id: 'l-c1u6b-13', type: 'choice', prompt: '„___ le circostanze, rimandiamo la riunione.“ (= Angesichts der Umstände)', options: ['Date', 'Dato', 'Dando', 'Dare'], answer: 0, explanation: 'Absolute Partizipialkonstruktion: Das Partizip richtet sich nach dem Nomen (le circostanze → date).' },
      { id: 'l-c1u6b-14', type: 'gap', text: "Basterebbe che voi ___ (abbassare) un po' il prezzo e l'affare sarebbe concluso.", answers: [['abbassaste']], explanation: 'basta che / basterebbe che + Congiuntivo = es genügt(e), wenn … Nach dem Konditional: Congiuntivo imperfetto.' },
      { id: 'l-c1u6b-15', type: 'listen', mode: 'dictation', speak: 'A meno che non sorga qualche imprevisto, concluderemo l\'affare questa settimana.', answers: ['A meno che non sorga qualche imprevisto, concluderemo l\'affare questa settimana.'], explanation: 'sorge un imprevisto = etwas Unvorhergesehenes tritt ein.' },
      { id: 'l-c1u6b-16', type: 'translate', direction: 'de-it', prompt: 'Letztlich profitieren beide Seiten von dem Abkommen.', answers: v("{In fin dei conti/Alla fin fine/In definitiva/Alla fine/Tutto sommato}, {entrambe le parti/tutte e due le parti} {traggono vantaggio dall'accordo/beneficiano dell'accordo/traggono beneficio dall'accordo/ci guadagnano con l'accordo}."), explanation: 'in fin dei conti = letztlich; trarre vantaggio da / beneficiare di qualcosa = von etwas profitieren.' },
    ],
  },

  // ===== Einheit 7: Gefühle, Konflikte & Zwischentöne =====
  {
    id: 'c1-u7-emozioni', level: 'C1', unit: 7, title: 'Emozioni e sfumature',
    objective: 'Ich kann Gefühle differenziert benennen und sie mit dem passenden Modus ausdrücken.',
    grammarIds: ['c1-congiuntivo-sfumature', 'c1-frase-scissa'], vocabTopic: 'Gefühle & Nuancen',
    exercises: [
      { id: 'l-c1u7-1', type: 'choice', prompt: '„Mi sento sollevato.“ bedeutet …', options: ['Ich bin erleichtert.', 'Ich bin empört.', 'Ich bin verwirrt.', 'Ich bin gerührt.'], answer: 0 },
      { id: 'l-c1u7-2', type: 'match', prompt: 'Ordne Gefühl und Bedeutung zu.', pairs: [['la nostalgia', 'die Sehnsucht'], ['il rancore', 'der Groll'], ['il disagio', 'das Unbehagen'], ['la tenerezza', 'die Zärtlichkeit'], ['il disprezzo', 'die Verachtung']] },
      { id: 'l-c1u7-3', type: 'choice', prompt: 'Jemand ist „indignato“. Wie fühlt er sich?', options: ['empört', 'gelangweilt', 'glücklich', 'müde'], answer: 0, explanation: "indignato = empört; l'indignazione = die Empörung." },
      { id: 'l-c1u7-4', type: 'gap', text: 'Sono contento che tu ___ (trovare) finalmente un lavoro che ti appassiona.', answers: [['abbia trovato']], explanation: 'Gefühlsausdruck + che → Congiuntivo; abgeschlossene Handlung → Congiuntivo passato.' },
      { id: 'l-c1u7-5', type: 'gap', text: 'È stata la gratitudine della nonna ___ commuovermi di più. (Spaltsatz)', answers: [['a']], explanation: 'Spaltsatz mit hervorgehobenem Subjekt: essere + Subjekt + a + Infinitiv.' },
      { id: 'l-c1u7-6', type: 'choice', prompt: '„Che non ___ venuti al matrimonio mi pare una mancanza di rispetto.“', options: ['siano', 'sono', 'erano', 'saranno'], answer: 0, explanation: 'Ein mit che eingeleiteter Subjektsatz, der bewertet wird, steht im Congiuntivo – auch wenn es eine Tatsache ist.' },
      { id: 'l-c1u7-7', type: 'gap', text: 'Non è che ___ (essere, io) arrabbiato, è che ___ (sentirsi, io) deluso.', answers: [['sia'], ['mi sento']], explanation: 'non è che + Congiuntivo (zurückgewiesener Grund), è che + Indikativ (wahrer Grund).' },
      { id: 'l-c1u7-8', type: 'choice', prompt: 'Welches Adjektiv passt? „Dopo tante brutte notizie, ormai è ___: non si aspetta più niente.“', options: ['rassegnato', 'euforico', 'entusiasta', 'sollevato'], answer: 0, explanation: 'rassegnato = resigniert, hat sich abgefunden.' },
      { id: 'l-c1u7-9', type: 'translate', direction: 'de-it', prompt: 'Ich bin überwältigt von so viel Zuneigung.', answers: v('{Sono/Mi sento} {sopraffatto/sopraffatta/travolto/travolta} da {tanto affetto/così tanto affetto/tutto questo affetto}.'), explanation: 'sopraffatto = überwältigt (positiv wie negativ möglich).' },
      { id: 'l-c1u7-10', type: 'gap', text: 'Provo una profonda ___ (Sehnsucht) per la mia terra.', answers: [['nostalgia']], explanation: 'la nostalgia = Sehnsucht nach etwas Fernem oder Vergangenem, auch Heimweh.' },
      { id: 'l-c1u7-11', type: 'order', prompt: 'Diese Reise wünsche ich mir seit Jahren. (Linksversetzung)', words: ['Questo', 'viaggio', 'lo', 'desidero', 'da', 'anni'], explanation: 'Dislocazione a sinistra: Das Objekt steht vorn und wird mit lo wiederaufgenommen.' },
      { id: 'l-c1u7-12', type: 'choice', prompt: 'Welche Reaktion klingt apathisch (teilnahmslos)?', options: ['Per me è uguale, davvero.', 'Che gioia!', 'Mi hai lasciato senza parole.', 'Non ci posso credere!'], answer: 0, explanation: 'apatico = teilnahmslos; „per me è uguale“ = es ist mir egal.' },
      { id: 'l-c1u7-13', type: 'listen', mode: 'dictation', speak: 'Quello che mi sconcerta di più è che non mi abbia detto niente.', answers: ['Quello che mi sconcerta di più è che non mi abbia detto niente.'], explanation: 'sconcertare = verwirren, irritieren; Bewertung + che → Congiuntivo.' },
      { id: 'l-c1u7-14', type: 'translate', direction: 'de-it', prompt: 'Es überrascht mich, dass du so reagiert hast.', answers: v('{Mi sorprende/Mi stupisce/Mi meraviglia/Sono sorpreso/Sono sorpresa} che (tu) abbia reagito {così/in questo modo/in quel modo/in questa maniera}.'), explanation: 'sorprendere / stupire che + Congiuntivo passato.' },
      { id: 'l-c1u7-15', type: 'translate', direction: 'de-it', prompt: 'Es ist der Groll, der mir Angst macht. (Spaltsatz)', answers: v('È il rancore {che mi fa paura/a farmi paura/che mi spaventa/a spaventarmi}.'), explanation: 'Spaltsatz: È … che / È … a + Infinitiv hebt das Subjekt hervor.' },
      { id: 'l-c1u7-16', type: 'speak', prompt: 'Sprich nach.', target: 'Mi commuove che siate venuti da così lontano.', explanation: 'commuovere che + Congiuntivo passato.' },
    ],
  },
  {
    id: 'c1-u7b-conflitti', level: 'C1', unit: 7, title: 'Conflitti e riconciliazioni',
    objective: 'Ich kann Konflikte ansprechen, Verhalten einordnen und eine Versöhnung diplomatisch einleiten.',
    grammarIds: ['c1-congiuntivo-sfumature', 'c1-segnali-discorsivi'], vocabTopic: 'Psychologie & Verhalten',
    exercises: [
      { id: 'l-c1u7b-1', type: 'choice', prompt: '„fare pace“ bedeutet …', options: ['sich versöhnen', 'sich streiten', 'sich trennen', 'sich rächen'], answer: 0 },
      { id: 'l-c1u7b-2', type: 'match', prompt: 'Ordne zu.', pairs: [['sfogarsi', 'sich Luft machen'], ['il rimorso', 'die Reue, der Gewissensbiss'], ['rimproverare', 'vorwerfen'], ["l'autostima", 'das Selbstwertgefühl'], ['mettere dei limiti', 'Grenzen setzen']] },
      { id: 'l-c1u7b-3', type: 'gap', text: 'Ho bisogno di ___ (mich Luft machen): hai un momento?', answers: [['sfogarmi']], explanation: 'sfogarsi ist reflexiv: ho bisogno di sfogarmi.' },
      { id: 'l-c1u7b-4', type: 'choice', prompt: '„Può darsi che tu ___ ragione, ma non mi piacciono i tuoi modi.“', options: ['abbia', 'hai', 'avrai', 'hai avuto'], answer: 0, explanation: 'può darsi che (= vielleicht) verlangt immer den Congiuntivo.' },
      { id: 'l-c1u7b-5', type: 'gap', text: 'Qualunque cosa ___ (dire, lui) domani, non ho intenzione di perdonarlo. (egal, was)', answers: [['dica']], explanation: 'qualunque cosa + Congiuntivo = egal, was; was auch immer.' },
      { id: 'l-c1u7b-6', type: 'choice', prompt: 'Welcher Satz ist normgerecht?', options: ['Ho visto Marta e le ho detto che mi dispiaceva.', 'Ho visto Marta e gli ho detto che mi dispiaceva.', 'Ho visto Marta e la ho detto che mi dispiaceva.', 'Ho visto Marta e ci ho detto che mi dispiaceva.'], answer: 0, explanation: 'dire qualcosa a qualcuno → indirektes Objekt; bei Frauen in der Norm → le, nicht gli.' },
      { id: 'l-c1u7b-7', type: 'gap', text: 'Mi dà fastidio che tu mi ___ (rinfacciare) sempre quello che è successo. In ___ (eigentlich, in Wirklichkeit) ti ho già chiesto scusa mesi fa.', answers: [['rinfacci'], ['realtà']], explanation: 'dare fastidio che + Congiuntivo; rinfacciare = vorhalten. in realtà = in Wirklichkeit, eigentlich.' },
      { id: 'l-c1u7b-8', type: 'choice', prompt: 'Welcher Marker erklärt das Gesagte genauer? „Non voglio parlargli, ___ ho bisogno di tempo per me.“', options: ['cioè', 'invece', 'tuttavia', 'al contrario'], answer: 0, explanation: 'cioè = das heißt (Umformulierung).' },
      { id: 'l-c1u7b-9', type: 'translate', direction: 'de-it', prompt: 'Ich glaube nicht, dass er es absichtlich getan hat.', answers: v("Non {credo/penso} che (lui) l'abbia fatto {apposta/di proposito/intenzionalmente/volontariamente/deliberatamente}.", 'Non {credo/penso} che (lui) lo abbia fatto {apposta/di proposito/intenzionalmente/volontariamente/deliberatamente}.'), explanation: 'non credere che + Congiuntivo.' },
      { id: 'l-c1u7b-10', type: 'gap', text: 'Le sue continue critiche hanno minato la mia ___ (Selbstwertgefühl).', answers: [['autostima']], explanation: "l'autostima ist feminin; minare = untergraben." },
      { id: 'l-c1u7b-11', type: 'choice', prompt: '„So che lui ___ ragione, ma faccio fatica ad ammetterlo.“', options: ['ha', 'abbia', 'avesse', 'abbia avuto'], answer: 0, explanation: 'sapere che (Gewissheit) → Indikativ; bei credere che oder non sapere se dagegen Congiuntivo.' },
      { id: 'l-c1u7b-12', type: 'order', prompt: 'Was mich am meisten stört, ist seine Gleichgültigkeit.', words: ['Quello', 'che', 'mi', 'infastidisce', 'di', 'più', 'è', 'la', 'sua', 'indifferenza'], explanation: 'quello che … è … – Hervorhebung: Das Wichtige steht am Satzende.' },
      { id: 'l-c1u7b-13', type: 'listen', mode: 'choice', speak: "Guarda, non è che non ti voglia perdonare, è che sono ancora ferita. Dammi qualche giorno.", question: 'Che cosa chiede la persona?', options: ['Tempo prima di riconciliarsi', 'Delle scuse scritte', "Di chiudere l'amicizia per sempre"], answer: 0, explanation: 'ferito/-a = verletzt, gekränkt; „dammi qualche giorno“ = gib mir ein paar Tage.' },
      { id: 'l-c1u7b-14', type: 'translate', direction: 'de-it', prompt: 'Es tut mir leid, dass ich dich verletzt habe.', answers: v('Mi dispiace (di) {averti ferito/averti ferita/averti fatto male/averti fatto del male}.', 'Mi spiace (di) {averti ferito/averti ferita/averti fatto male}.', 'Scusa se ti ho {ferito/ferita/fatto male}.'), explanation: 'Gleiches Subjekt → mi dispiace (di) + Infinitiv der Vergangenheit.' },
      { id: 'l-c1u7b-15', type: 'listen', mode: 'dictation', speak: 'Per quanto mi costi, devo ammettere di aver sbagliato.', answers: ['Per quanto mi costi, devo ammettere di aver sbagliato.'], explanation: 'per quanto + Congiuntivo = so sehr auch …; mi costa = es fällt mir schwer.' },
      { id: 'l-c1u7b-16', type: 'translate', direction: 'it-de', prompt: 'Qualunque cosa succeda, resteremo amici.', answers: v('{Was auch immer passiert/Egal was passiert/Was auch passiert/Komme was wolle/Was auch immer geschieht}, {wir bleiben Freunde/wir werden Freunde bleiben/bleiben wir Freunde}.'), explanation: 'qualunque cosa + Congiuntivo = was auch immer. Ebenso: succeda quel che succeda.' },
    ],
  },

  // ===== Einheit 8: Rezensieren, Abwägen & präziser Stil =====
  {
    id: 'c1-u8-recensioni', level: 'C1', unit: 8, title: 'Recensioni con criterio',
    objective: 'Ich kann Bücher, Filme und Aufführungen präzise und nuanciert bewerten.',
    grammarIds: ['c1-relativi-avanzati', 'c1-gerundio-participio'], vocabTopic: 'Adjektive & Adverbien',
    exercises: [
      { id: 'l-c1u8-1', type: 'choice', prompt: '„una critica stringata“ ist …', options: ['eine knappe Kritik', 'eine vernichtende Kritik', 'eine ausführliche Kritik', 'eine positive Kritik'], answer: 0, explanation: 'stringato = knapp, kurz gefasst; Gegenteil: esauriente, dettagliato.' },
      { id: 'l-c1u8-2', type: 'match', prompt: 'Ordne zu.', pairs: [['esauriente', 'gründlich, erschöpfend'], ['effimero', 'vergänglich'], ['incisivo', 'prägnant, eindringlich'], ['controverso', 'umstritten'], ['ambiguo', 'mehrdeutig']] },
      { id: 'l-c1u8-3', type: 'gap', text: 'La regista, il ___ ultimo film ha vinto a Venezia, presenta ora una serie.', answers: [['cui']], explanation: 'Artikel + cui: Der Artikel richtet sich nach dem Besitz (il film), nicht nach der Besitzerin.' },
      { id: 'l-c1u8-4', type: 'choice', prompt: '„Il finale del romanzo è ___: ogni lettore lo interpreta a modo suo.“', options: ['ambiguo', 'stringato', 'esauriente', 'graduale'], answer: 0, explanation: 'ambiguo = mehrdeutig.' },
      { id: 'l-c1u8-5', type: 'gap', text: "L'attore, ___ (gerührt) dagli applausi, non è riuscito a trattenere le lacrime.", answers: [['commosso', 'emozionato', 'toccato']], explanation: 'Partizip als Einschub: commosso da … = gerührt von …' },
      { id: 'l-c1u8-6', type: 'choice', prompt: '„La seconda stagione supera ___ la prima.“ (= bei Weitem)', options: ['di gran lunga', 'a malapena', 'in anticipo', 'con certezza'], answer: 0, explanation: 'di gran lunga = bei Weitem. a malapena = mit Mühe, kaum.' },
      { id: 'l-c1u8-7', type: 'gap', text: "Il teatro ___ ___ (in dem) è andata in scena l'opera è stato costruito nel 1890.", answers: [['nel', 'in'], ['quale', 'cui']], explanation: 'Präposition + Relativpronomen: nel quale oder in cui (cui ohne Artikel!).' },
      { id: 'l-c1u8-8', type: 'choice', prompt: 'Welches Adverb passt? „La trama avanza ___, quasi senza che lo spettatore se ne accorga.“', options: ['gradualmente', 'estremamente', 'di gran lunga', 'in anticipo'], answer: 0, explanation: 'gradualmente = allmählich, nach und nach.' },
      { id: 'l-c1u8-9', type: 'translate', direction: 'de-it', prompt: 'Der Film ist äußerst unterhaltsam, aber das Ende ist vorhersehbar.', answers: v('Il film è {estremamente/oltremodo/molto/assai} {divertente/godibile/avvincente/piacevole}, ma {il finale/la fine} è prevedibile.'), explanation: 'estremamente / oltremodo = äußerst (gehoben); prevedibile = vorhersehbar.' },
      { id: 'l-c1u8-10', type: 'gap', text: 'Non sappiamo con ___ se ci sarà un seguito. (mit Sicherheit)', answers: [['certezza', 'sicurezza']], explanation: 'con certezza = mit Sicherheit, ganz genau; il seguito = die Fortsetzung.' },
      { id: 'l-c1u8-11', type: 'order', prompt: 'In groben Zügen erzählt der Roman die Geschichte einer Familie.', words: ['A', 'grandi', 'linee,', 'il', 'romanzo', 'narra', 'la', 'storia', 'di', 'una', 'famiglia'], explanation: 'a grandi linee = in groben Zügen.' },
      { id: 'l-c1u8-12', type: 'choice', prompt: '„___ la rappresentazione, il pubblico è uscito in strada.“ (= Nachdem die Vorstellung beendet war)', options: ['Terminata', 'Terminando', 'Terminato', 'Terminare'], answer: 0, explanation: 'Participio assoluto: Es richtet sich nach la rappresentazione → terminata.' },
      { id: 'l-c1u8-13', type: 'translate', direction: 'de-it', prompt: 'Es ist eine umstrittene Ausstellung, die viele Diskussionen ausgelöst hat.', answers: v('È una mostra {controversa/discussa/molto discussa} che ha {suscitato/scatenato/provocato/sollevato/generato} {molte discussioni/molti dibattiti/molte polemiche/numerose discussioni}.'), explanation: 'controverso = umstritten; suscitare = hervorrufen.' },
      { id: 'l-c1u8-14', type: 'listen', mode: 'dictation', speak: 'Si tratta di un romanzo breve ma incisivo, il cui finale non lascia indifferente nessuno.', answers: ['Si tratta di un romanzo breve ma incisivo, il cui finale non lascia indifferente nessuno.'], explanation: 'non lasciare indifferente nessuno = niemanden kaltlassen.' },
      { id: 'l-c1u8-15', type: 'translate', direction: 'de-it', prompt: 'Wir haben die Karten im Voraus gekauft.', answers: v('Abbiamo {comprato/acquistato/preso} i biglietti {in anticipo/con anticipo/in prevendita}.', 'Abbiamo {comprato/acquistato/preso} in anticipo i biglietti.'), explanation: 'in anticipo = im Voraus; Karten für Kino/Theater = i biglietti.' },
      { id: 'l-c1u8-16', type: 'speak', prompt: 'Sprich nach.', target: "A grandi linee, l'opera mi è sembrata estremamente originale." },
    ],
  },
  {
    id: 'c1-u8b-sfumature', level: 'C1', unit: 8, title: 'Sfumare, ribattere e concludere',
    objective: 'Ich kann Aussagen abschwächen, Einwände formulieren und eine Diskussion strukturiert zusammenfassen.',
    grammarIds: ['c1-segnali-discorsivi', 'c1-concessive'], vocabTopic: 'matices',
    exercises: [
      { id: 'l-c1u8b-1', type: 'choice', prompt: '„controvoglia“ bedeutet …', options: ['widerwillig', 'begeistert', 'heimlich', 'sofort'], answer: 0 },
      { id: 'l-c1u8b-2', type: 'match', prompt: 'Ordne zu.', pairs: [['palesemente', 'offensichtlich'], ['sminuire', 'schmälern'], ['svelare', 'enthüllen'], ['tuttavia', 'allerdings'], ['invece', 'hingegen']] },
      { id: 'l-c1u8b-3', type: 'choice', prompt: 'Welche Formulierung schwächt eine Aussage ab?', options: ['Fino a un certo punto hai ragione.', 'Hai perfettamente ragione.', 'È assolutamente vero.', 'Senza alcun dubbio.'], answer: 0, explanation: 'fino a un certo punto = bis zu einem gewissen Grad.' },
      { id: 'l-c1u8b-4', type: 'gap', text: 'Il rapporto ___ (enthüllen, Passato prossimo) delle irregolarità nella gestione.', answers: [['ha svelato', 'ha rivelato', 'ha portato alla luce']], explanation: 'svelare / rivelare = enthüllen, aufdecken.' },
      { id: 'l-c1u8b-5', type: 'choice', prompt: '„___ non condivida la tua conclusione, riconosco che i tuoi argomenti sono solidi.“', options: ['Sebbene', 'Pertanto', 'Vale a dire', 'Anche se'], answer: 0, explanation: 'sebbene = obwohl, wenngleich + Congiuntivo (condivida). „Anche se“ stünde mit Indikativ (condivido).' },
      { id: 'l-c1u8b-6', type: 'gap', text: 'Per quanto ci ___ (provare, loro), non sono riusciti a convincere la giuria.', answers: [['provassero', 'abbiano provato', 'avessero provato']], explanation: 'per quanto + Congiuntivo = so sehr sie es auch versuchten.' },
      { id: 'l-c1u8b-7', type: 'gap', text: 'È stata, con ogni ___ (offensichtlich), una decisione affrettata; ___ (dennoch), nessuno si è dimesso.', answers: [['evidenza'], ['tuttavia', 'ciononostante', 'ciò nonostante', 'nonostante ciò', 'eppure']], explanation: 'con ogni evidenza = offensichtlich; tuttavia / ciononostante = dennoch.' },
      { id: 'l-c1u8b-8', type: 'choice', prompt: 'Welcher Marker leitet eine Schlussfolgerung ein?', options: ['In definitiva', 'Invece', 'Tuttavia', 'A proposito'], answer: 0, explanation: 'in definitiva = letztendlich, kurz gesagt. „A proposito“ = übrigens (Themenwechsel).' },
      { id: 'l-c1u8b-9', type: 'translate', direction: 'de-it', prompt: 'Das schmälert keineswegs den Wert ihrer Arbeit.', answers: v('{Ciò/Questo} non {sminuisce/diminuisce/riduce} {affatto/in alcun modo/minimamente/per niente/assolutamente} il valore del suo lavoro.', '{Ciò/Questo} non toglie {affatto/in alcun modo/minimamente} valore al suo lavoro.', '{Ciò/Questo} non toglie {nulla/niente} al valore del suo lavoro.'), explanation: 'sminuire = schmälern, herabsetzen; affatto verstärkt die Verneinung.' },
      { id: 'l-c1u8b-10', type: 'gap', text: 'Ha accettato la proposta a ___ (schweren Herzens).', answers: [['malincuore']], explanation: 'a malincuore = schweren Herzens, ungern; controvoglia = widerwillig.' },
      { id: 'l-c1u8b-11', type: 'choice', prompt: '„Detto questo, …“ leitet meist ein …', options: ['einen Einwand / eine Einschränkung', 'ein Beispiel', 'eine Aufzählung', 'eine wörtliche Wiederholung'], answer: 0, explanation: 'detto questo = davon abgesehen, allerdings: Das Gesagte gilt, aber nun folgt eine Einschränkung.' },
      { id: 'l-c1u8b-12', type: 'order', prompt: 'Das heißt nicht, dass du unrecht hast.', words: ['Questo', 'non', 'significa', 'che', 'tu', 'abbia', 'torto'], explanation: 'non significa che + Congiuntivo; avere torto = unrecht haben.' },
      { id: 'l-c1u8b-13', type: 'translate', direction: 'de-it', prompt: 'Offensichtlich hat niemand den Bericht gelesen.', answers: v('{Evidentemente/Ovviamente/Chiaramente/Con ogni evidenza/È evidente che/È chiaro che} nessuno ha letto {la relazione/il rapporto}.'), explanation: 'evidentemente / con ogni evidenza (gehoben) = offensichtlich. Nach è evidente che steht der Indikativ.' },
      { id: 'l-c1u8b-14', type: 'listen', mode: 'choice', speak: 'È vero che il piano presenta dei vantaggi; detto questo, i costi sono talmente elevati che, a mio avviso, il gioco non vale la candela.', question: 'Che cosa pensa la persona del piano?', options: ['Che non conviene perché costa troppo', 'Che è perfetto', 'Che è economico ma inutile'], answer: 0, explanation: 'il gioco non vale la candela = es lohnt sich nicht; a mio avviso = meiner Meinung nach.' },
      { id: 'l-c1u8b-15', type: 'listen', mode: 'dictation', speak: 'In definitiva, non si tratta di stabilire chi ha ragione, ma di trovare una soluzione.', answers: ['In definitiva, non si tratta di stabilire chi ha ragione, ma di trovare una soluzione.'], explanation: 'non si tratta di … ma di … = es geht nicht darum, …, sondern …' },
      { id: 'l-c1u8b-16', type: 'translate', direction: 'de-it', prompt: 'Im Gegensatz zu dir glaube ich, dass es nicht so einfach ist.', answers: v('{A differenza di te/Al contrario di te/Contrariamente a te}, (io) {credo/penso/ritengo} che non sia {così/tanto} {semplice/facile}.', '{A differenza di te/Al contrario di te/Contrariamente a te}, (io) non {credo/penso} che sia così {semplice/facile}.'), explanation: 'a differenza di / al contrario di = im Gegensatz zu; credere che + Congiuntivo.' },
    ],
  },
];
