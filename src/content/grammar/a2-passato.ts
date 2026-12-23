import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

const PERSONS = ['io', 'tu', 'lui/lei/Lei', 'noi', 'voi', 'loro'];

export const indefinido: GrammarTopic = {
  id: 'a2-passato-ausiliari', level: 'A2', title: 'Passato prossimo: essere oder avere? Angleichung des Partizips',
  summary: 'Die Zeit für abgeschlossene Handlungen – Erzählung, Biografie, Handlungsabfolge. Welche Verben essere brauchen und wann sich das Partizip angleicht.',
  related: ['a1-passato-prossimo', 'a2-participi-irregolari', 'a2-imperfetto', 'a2-passato-vs-imperfetto', 'a2-tempo-fa-da-per'],
  sections: [
    {
      heading: 'Bildung (regelmäßig)',
      body: '**Präsens von avere oder essere + Partizip.** Das Partizip endet regelmäßig auf **-ato** (-are), **-uto** (-ere) und **-ito** (-ire): *parlare → parlato, credere → creduto, dormire → dormito.*\n- Mit **avere** bleibt das Partizip normalerweise unverändert: *Anna ha parlato.*\n- Mit **essere** richtet es sich wie ein Adjektiv nach dem Subjekt: *Anna è andata, Anna e Marta sono andate.* Bei gemischten Gruppen steht die männliche Form.',
      table: {
        head: ['', 'parlare', 'andare', 'alzarsi'],
        rows: [
          [PERSONS[0], 'ho parlato', 'sono andato/-a', 'mi sono alzato/-a'], [PERSONS[1], 'hai parlato', 'sei andato/-a', 'ti sei alzato/-a'], [PERSONS[2], 'ha parlato', 'è andato/-a', 'si è alzato/-a'],
          [PERSONS[3], 'abbiamo parlato', 'siamo andati/-e', 'ci siamo alzati/-e'], [PERSONS[4], 'avete parlato', 'siete andati/-e', 'vi siete alzati/-e'], [PERSONS[5], 'hanno parlato', 'sono andati/-e', 'si sono alzati/-e'],
        ],
      },
    },
    {
      heading: 'essere oder avere?',
      body: "**avere** steht bei allen Verben mit direktem Objekt (*ho mangiato una mela*) und bei vielen anderen: *dormire, lavorare, camminare, viaggiare, nuotare, telefonare.*\n\n**essere** steht bei:\n- **Bewegung mit Ziel oder Richtung**: *andare, venire, arrivare, partire, uscire, entrare, tornare*\n- **Bleiben und Zustand**: *essere, stare, rimanere, restare*\n- **Veränderung**: *nascere, morire, diventare, crescere, invecchiare*\n- **allen reflexiven Verben**: *mi sono lavato/-a*\n- *piacere, sembrare, costare, durare, succedere, bastare*\n\n**Achtung Deutsch:** „Ich bin gereist / geschwommen / gelaufen“ → *ho viaggiato, ho nuotato, ho camminato.* „Es hat gekostet / gedauert / gefallen“ → *è costato, è durato, è piaciuto.*\n\n**Angleichung mit avere:** Nur wenn *lo, la, li, le* vor dem Verb stehen: *Le chiavi? Le ho trovate.*",
    },
    {
      heading: 'Wann Passato prossimo?',
      body: "- **Abgeschlossene Handlung** zu einem bestimmten Zeitpunkt: *Ieri mi sono alzato alle sette.*\n- **Handlungsabfolge** (eins nach dem anderen): *Sono uscita dal corso, sono passata in biblioteca e sono tornata a casa.*\n- **Biografien**: *Mia nonna è nata nel 1947.*\n- **Abgeschlossener Zeitraum** mit Dauer: *Ho abitato a Roma per tre anni.*\n\n**Signalwörter:** ieri, ieri sera, l'altro ieri, lunedì scorso, la settimana scorsa, l'anno scorso, l'estate scorsa, tre giorni fa, nel 2019, prima / poi / alla fine.",
      examples: [
        { it: 'Ieri ho cenato con i miei genitori e poi abbiamo guardato un film.', de: 'Gestern habe ich mit meinen Eltern zu Abend gegessen und danach haben wir einen Film gesehen.' },
        { it: "L'anno scorso sono andata in Sicilia.", de: 'Letztes Jahr bin ich nach Sizilien gereist.' },
        { it: "Ieri sera ho parlato con mia sorella per quasi un'ora.", de: 'Gestern Abend habe ich fast eine Stunde mit meiner Schwester gesprochen.' },
      ],
    },
    {
      heading: 'Norditalien vs. Süditalien',
      body: 'Im gesprochenen Italienisch ist das Passato prossimo die normale Vergangenheit – besonders im Norden, auch für lange Zurückliegendes (*Dieci anni fa sono andato in Grecia*). In Teilen Süditaliens und in der Toskana hört man daneben oft das *passato remoto* (*andai*), das du in Büchern und auf B1 kennenlernst. Mit dem Passato prossimo wirst du überall verstanden.',
    },
  ],
  exercises: [
    gap('g-a2-ind-1', 'Ieri io ___ (lavorare) fino alle otto.', [['ho lavorato']], undefined, 'lavorare → avere.'),
    gap('g-a2-ind-2', 'Sabato scorso loro ___ (mangiare) in un ristorante giapponese.', [['hanno mangiato']]),
    gap('g-a2-ind-3', 'Marta, ieri sera ___ (uscire, tu) con le tue amiche?', [['sei uscita']], 'Marta ist eine Frau!', 'uscire → essere; Partizip weiblich: uscita.'),
    gap('g-a2-ind-4', 'Due anni fa noi ___ (abitare) a Verona.', [['abbiamo abitato']]),
    gap('g-a2-ind-5', 'La settimana scorsa Lucia e Sara ___ (arrivare) tardi al corso.', [['sono arrivate']], 'Partizip angleichen!', 'arrivare → essere; zwei Frauen → -e.'),
    gap('g-a2-ind-6', 'Stamattina Paolo ___ (alzarsi) alle sei.', [['si è alzato']], 'reflexives Verb!', 'Reflexive Verben bilden das Passato prossimo immer mit essere.'),
    ch('g-a2-ind-7', 'Welcher Satz ist korrekt? („Gestern ist sie nach Hause gegangen.“)', ['Ieri ha andata a casa.', 'Ieri è andata a casa.', 'Ieri è andato a casa.', 'Ieri ha andato a casa.'], 1, 'andare → essere; Subjekt „sie“ → andata.'),
    tr('g-a2-ind-8', 'Letzten Sommer bin ich nach Italien gefahren.', ["L'estate scorsa sono andato in Italia", "L'estate scorsa sono andata in Italia", "Sono andato in Italia l'estate scorsa", "Sono andata in Italia l'estate scorsa", "La scorsa estate sono andato in Italia", "La scorsa estate sono andata in Italia"]),
  ],
};

export const indefinidoIrr: GrammarTopic = {
  id: 'a2-participi-irregolari', level: 'A2', title: 'Passato prossimo: unregelmäßige Partizipien',
  summary: 'fatto, detto, visto, preso, messo, stato … – die wichtigsten unregelmäßigen Partizipien, geordnet nach ihren Endungen.',
  related: ['a2-passato-ausiliari', 'a2-passato-vs-imperfetto'],
  sections: [
    {
      heading: 'essere und stare – dasselbe Partizip',
      body: '**essere** (sein) und **stare** (bleiben, sich befinden) haben beide das Partizip **stato** und das Hilfsverb *essere*. Der Zusammenhang klärt: *È stato medico* (er war Arzt) – *È stato a casa* (er war/blieb zu Hause).',
      table: { head: ['', 'essere / stare', 'fare', 'venire'], rows: [
        [PERSONS[0], 'sono stato/-a', 'ho fatto', 'sono venuto/-a'], [PERSONS[1], 'sei stato/-a', 'hai fatto', 'sei venuto/-a'], [PERSONS[2], 'è stato/-a', 'ha fatto', 'è venuto/-a'],
        [PERSONS[3], 'siamo stati/-e', 'abbiamo fatto', 'siamo venuti/-e'], [PERSONS[4], 'siete stati/-e', 'avete fatto', 'siete venuti/-e'], [PERSONS[5], 'sono stati/-e', 'hanno fatto', 'sono venuti/-e'],
      ] },
    },
    {
      heading: 'Lernen in Gruppen',
      body: 'Die meisten unregelmäßigen Partizipien gehören zu Verben auf **-ere**. Ordne sie nach der Endung, dann merkst du sie dir leichter:\n- **-tto**: *fatto, detto, letto, scritto, rotto, corretto*\n- **-so**: *preso, chiuso, sceso, perso, deciso, corso, speso* – mit Doppel-s: *messo, successo, permesso*\n- **-sto**: *visto, chiesto, risposto, rimasto*\n- **-rto**: *aperto, offerto, morto, scoperto*\n- **-nto / -lto**: *vinto, spento, pianto · scelto, tolto, risolto*',
      table: { head: ['Infinitiv', 'Partizip', 'Infinitiv', 'Partizip'], rows: [
        ['fare', 'fatto', 'prendere', 'preso'], ['dire', 'detto', 'mettere', 'messo'], ['leggere', 'letto', 'chiudere', 'chiuso'], ['scrivere', 'scritto', 'aprire', 'aperto'],
        ['vedere', 'visto', 'rimanere', 'rimasto'], ['chiedere', 'chiesto', 'nascere', 'nato'], ['rispondere', 'risposto', 'morire', 'morto'], ['scegliere', 'scelto', 'vincere', 'vinto'],
      ] },
    },
    {
      heading: 'Fast regelmäßig: kleine Fallen',
      body: "- Verben auf **-cere / -scere** schieben ein **i** ein: *conoscere → conosciuto, crescere → cresciuto, piacere → piaciuto.* (Aber: *nascere → nato, vincere → vinto*.)\n- **bere → bevuto, venire → venuto, vivere → vissuto, avere → avuto.**\n- Zwei Formen: *perdere → perso* (häufiger) oder *perduto*, *vedere → visto* (häufiger) oder *veduto.*\n- **Zusammengesetzte Verben** folgen dem Grundverb: *promettere → promesso, riprendere → ripreso, descrivere → descritto.*\n\n**Mit essere** (Partizip angleichen!): *rimasto/-a, sceso/-a, nato/-a, morto/-a, successo.*",
      examples: [
        { it: 'Ieri ho preso il treno e ho letto tutto il viaggio.', de: 'Gestern habe ich den Zug genommen und die ganze Fahrt gelesen.' },
        { it: 'Mia madre ha chiesto una lasagna e io ho scelto un risotto.', de: 'Meine Mutter hat eine Lasagne bestellt und ich habe ein Risotto gewählt.' },
        { it: 'I bambini sono rimasti a letto fino alle dieci.', de: 'Die Kinder sind bis zehn im Bett geblieben.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-iir-1', "L'anno scorso noi ___ (fare) un viaggio in Sardegna.", [['abbiamo fatto']]),
    gap('g-a2-iir-2', 'Ieri lei ___ (scrivere) tre lettere.', [['ha scritto']]),
    gap('g-a2-iir-3', 'Ieri sera io ___ (prendere) un taxi.', [['ho preso']]),
    gap('g-a2-iir-4', "L'insegnante ___ (dire) che l'esame era facile. Gli studenti non ___ (rispondere).", [['ha detto'], ['hanno risposto']], undefined, 'dire → detto, rispondere → risposto.'),
    gap('g-a2-iir-5', 'Ieri Carla ___ (rimanere) a casa.', [['è rimasta']], 'Hilfsverb und Endung!', 'rimanere → rimasto, mit essere: è rimasta.'),
    gap('g-a2-iir-6', 'Loro ___ (chiudere) la porta e ___ (aprire) le finestre.', [['hanno chiuso'], ['hanno aperto', 'aperto']]),
    ch('g-a2-iir-7', '„È stata a Venezia.“ bedeutet …', ['Sie wohnt in Venedig.', 'Sie war in Venedig.', 'Sie fährt nach Venedig.', 'Sie hat Venedig gesehen.'], 1),
    mt('g-a2-iir-8', 'Ordne Infinitiv und Partizip zu.', [['mettere', 'messo'], ['chiedere', 'chiesto'], ['venire', 'venuto'], ['scegliere', 'scelto'], ['leggere', 'letto']]),
    tr('g-a2-iir-9', 'Gestern habe ich einen guten Film gesehen.', ['Ieri ho visto un bel film', 'Ho visto un bel film ieri', 'Ieri ho visto un buon film', 'Ho visto un buon film ieri']),
  ],
};

export const imperfecto: GrammarTopic = {
  id: 'a2-imperfetto', level: 'A2', title: 'Imperfetto',
  summary: 'Die Zeit für Gewohnheiten, Beschreibungen, Hintergrund und nicht abgeschlossene Handlungen in der Vergangenheit.',
  related: ['a2-passato-vs-imperfetto', 'a2-passato-ausiliari', 'a2-gerundio'],
  sections: [
    {
      heading: 'Bildung',
      body: "Sehr regelmäßig: Vom Infinitiv fällt **-re** weg, dann kommen für alle Verben dieselben Endungen: **-vo, -vi, -va, -vamo, -vate, -vano** (*parla-vo, legge-vo, dormi-vo*).\n- Ganz unregelmäßig ist nur **essere**: *ero, eri, era …*\n- **fare, dire, bere** haben einen längeren Stamm: *facevo, dicevo, bevevo.*\n- Betonung: *parlàvo, parlavàmo*, aber *parlàvano* (nicht auf der vorletzten Silbe!).",
      table: { head: ['', 'parlare', 'leggere', 'dormire', 'essere', 'fare'], rows: [
        [PERSONS[0], 'parlavo', 'leggevo', 'dormivo', 'ero', 'facevo'], [PERSONS[1], 'parlavi', 'leggevi', 'dormivi', 'eri', 'facevi'], [PERSONS[2], 'parlava', 'leggeva', 'dormiva', 'era', 'faceva'],
        [PERSONS[3], 'parlavamo', 'leggevamo', 'dormivamo', 'eravamo', 'facevamo'], [PERSONS[4], 'parlavate', 'leggevate', 'dormivate', 'eravate', 'facevate'], [PERSONS[5], 'parlavano', 'leggevano', 'dormivano', 'erano', 'facevano'],
      ] },
    },
    {
      heading: 'Die fünf Verwendungen',
      body: "1. **Gewohnheiten** in der Vergangenheit („früher …“): *Quando ero bambino, andavo in montagna ogni estate.*\n2. **Beschreibung** (Person, Ort, Situation): *Mia nonna era molto forte. La casa aveva un grande giardino.*\n3. **Grund / Umstand** einer Handlung: *Non sono andato al lavoro perché stavo male.*\n4. **Handlung im Verlauf**, die von einer anderen unterbrochen wird: *Mentre uscivo di casa, ha cominciato a piovere.*\n5. **Höfliche Bitte**: *Volevo una camicetta bianca.* (statt „voglio“)\n\n**Signalwörter:** prima, una volta, da piccolo/-a, da bambino/-a, quando avevo … anni, sempre, tutti i giorni / la domenica, spesso, di solito, mentre.",
      examples: [
        { it: 'Prima abitavamo in centro e andavamo dappertutto a piedi.', de: 'Früher wohnten wir im Zentrum und gingen überall zu Fuß hin.' },
        { it: 'Quando aveva dieci anni, mio fratello giocava a calcio tutti i giorni.', de: 'Als er zehn war, spielte mein Bruder jeden Tag Fußball.' },
        { it: 'Faceva freddo e pioveva, così sono rimasto a casa.', de: 'Es war kalt und regnete, also blieb ich zu Hause.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-imp-1', 'Quando io ___ (essere) piccolo, ___ (abitare) in un paese.', [['ero'], ['abitavo']]),
    gap('g-a2-imp-2', "I miei nonni ___ (mangiare) sempre all'una.", [['mangiavano']]),
    gap('g-a2-imp-3', 'Da bambina, lei ___ (andare) al mare ogni estate.', [['andava']]),
    gap('g-a2-imp-4', 'Noi ___ (guardare) la TV tutte le sere.', [['guardavamo']]),
    gap('g-a2-imp-5', 'Prima tu ___ (bere) molto caffè.', [['bevevi']], 'Langer Stamm bev-!'),
    gap('g-a2-imp-6', "A quell'epoca noi ___ (essere) molto giovani e non ___ (avere) soldi.", [['eravamo'], ['avevamo']]),
    ch('g-a2-imp-7', 'Welche Zeit passt? „Früher spielte ich jeden Tag draußen.“', ['Prima ho giocato fuori ogni giorno.', 'Prima giocavo fuori tutti i giorni.', 'Prima giocherò fuori tutti i giorni.', 'Prima gioco fuori ogni giorno.'], 1, 'Gewohnheit in der Vergangenheit → Imperfetto.'),
    ord('g-a2-imp-8', 'Als ich klein war, wohnte ich bei meiner Oma.', ['Quando', 'ero', 'piccolo,', 'abitavo', 'con', 'mia', 'nonna']),
  ],
};

export const indefVsImp: GrammarTopic = {
  id: 'a2-passato-vs-imperfetto', level: 'A2', title: 'Passato prossimo oder Imperfetto? Erzählen',
  summary: 'Der Kernkontrast beim Erzählen: Passato prossimo = Vordergrund (was geschah), Imperfetto = Hintergrund (wie es war, was gerade lief).',
  related: ['a2-passato-ausiliari', 'a2-imperfetto'],
  sections: [
    {
      heading: 'Bild: Vordergrund und Hintergrund',
      body: '- **Passato prossimo** treibt die Geschichte voran: Ereignisse, die nacheinander passieren und abgeschlossen sind.\n- **Imperfetto** malt die Kulisse: Wetter, Zeit, Alter, Gefühle, Gewohnheiten, Handlungen im Verlauf.\n\nFrag dich: *Passiert etwas (Ereignis) oder war etwas (Zustand/Verlauf)?*',
      table: { head: ['Frage', 'Passato prossimo', 'Imperfetto'], rows: [
        ['Abgeschlossen / einmalig?', 'Ieri sono andato al cinema.', '–'],
        ['Gewohnheit?', '–', 'Andavo al cinema il venerdì.'],
        ['Beschreibung / Zustand?', '–', 'Era tardi e faceva freddo.'],
        ['Unterbrechung', 'È suonato il telefono (unterbricht)', 'Cucinavo (wird unterbrochen)'],
        ['Zeitangabe', "ieri, lunedì scorso, all'improvviso, una volta (= einmal), nel 2010", 'prima, sempre, tutti i giorni, mentre, di solito'],
      ] },
    },
    {
      heading: 'Typisches Muster',
      body: '**Imperfetto + Passato prossimo:** Während etwas lief (Imperfetto), passierte plötzlich etwas anderes (Passato prossimo).\n**Grund:** Der Zustand erklärt die Handlung: *Siccome ero stanca, sono andata a letto presto.*\n**Wichtig:** Dasselbe Verb kann je nach Bedeutung in beiden Zeiten stehen: *Ho conosciuto Anna nel 2015* (kennengelernt – Ereignis) vs. *Conoscevo bene Anna* (kannte sie gut – Zustand). Ebenso *ho saputo* (habe erfahren) vs. *sapevo* (wusste).',
      examples: [
        { it: 'Erano le otto e pioveva quando sono arrivata a casa.', de: 'Es war acht Uhr und es regnete, als ich nach Hause kam.' },
        { it: 'Mentre cenavamo, è suonato il telefono.', de: 'Während wir zu Abend aßen, klingelte das Telefon.' },
        { it: 'Ieri non sono uscito perché ero malato.', de: 'Gestern bin ich nicht ausgegangen, weil ich krank war.' },
        { it: 'Da piccolo abitavo a Napoli, ma nel 1998 ci siamo trasferiti a Milano.', de: 'Als Kind wohnte ich in Neapel, aber 1998 zogen wir nach Mailand um.' },
      ],
    },
  ],
  exercises: [
    ch('g-a2-ivi-1', 'Mentre ___ per strada, ho visto la mia professoressa.', ['ho camminato', 'camminavo', 'cammino', 'camminerò'], 1, 'Verlauf im Hintergrund → Imperfetto, danach das Ereignis (ho visto).'),
    ch('g-a2-ivi-2', 'Ieri ___ al cinema con i miei amici.', ['andavo', 'sono andato', 'vado', 'andrò'], 1, 'Einmaliges, abgeschlossenes Ereignis → Passato prossimo.'),
    ch('g-a2-ivi-3', 'Da bambini, tutte le estati noi ___ al mare.', ['siamo andati', 'andavamo', 'andiamo', 'andremo'], 1, 'Gewohnheit → Imperfetto.'),
    gap('g-a2-ivi-4', 'Siccome ___ (fare) molto freddo, Marco ___ (rimanere) a casa.', [['faceva'], ['è rimasto']]),
    gap('g-a2-ivi-5', 'Mentre lei ___ (farsi) la doccia, è suonato il telefono. Lei non lo ___ (sentire).', [['si faceva', 'si stava facendo'], ['ha sentito']]),
    gap('g-a2-ivi-6', "Ieri sera ___ (essere) le undici quando io e Paolo ___ (arrivare) all'hotel.", [['erano'], ['siamo arrivati', 'siamo arrivate']], 'Uhrzeit in der Vergangenheit → Imperfetto.'),
    gap('g-a2-ivi-7', 'Da bambino io ___ (avere) un cane, ma un giorno il cane ___ (scappare) e non ___ (tornare).', [['avevo'], ['è scappato'], ['è tornato', 'è più tornato']]),
    tr('g-a2-ivi-8', 'Als ich in Berlin wohnte, habe ich viele Leute kennengelernt.', ['Quando abitavo a Berlino ho conosciuto molta gente', 'Quando abitavo a Berlino ho conosciuto molte persone', 'Quando abitavo a Berlino ho conosciuto tanta gente', 'Quando abitavo a Berlino ho conosciuto tante persone', 'Quando vivevo a Berlino ho conosciuto molta gente', 'Quando vivevo a Berlino ho conosciuto molte persone', 'Quando vivevo a Berlino ho conosciuto tanta gente', 'Quando vivevo a Berlino ho conosciuto tante persone']),
  ],
};

export const gerundio: GrammarTopic = {
  id: 'a2-gerundio', level: 'A2', title: 'Gerundio & stare + Gerundio',
  summary: 'Bildung des Gerundio und seine Verwendung: stare + Gerundio für laufende Handlungen und das Gerundio allein für „indem / während“.',
  related: ['a2-imperfetto', 'a1-riflessivi'],
  sections: [
    {
      heading: 'Bildung',
      body: '- **-are → -ando**: parlare → *parlando*\n- **-ere / -ire → -endo**: leggere → *leggendo*, dormire → *dormendo*, finire → *finendo*\n- Auch unregelmäßige Verben sind hier regelmäßig: essere → *essendo*, avere → *avendo*, andare → *andando*, venire → *venendo*, uscire → *uscendo*\n- **Langer Stamm** wie im Imperfetto: fare → *facendo*, dire → *dicendo*, bere → *bevendo*, tradurre → *traducendo*\n\nDas Gerundio ist **unveränderlich** – es richtet sich nie nach dem Subjekt.',
    },
    {
      heading: 'Verwendung',
      body: "- **stare + Gerundio**: Handlung **gerade jetzt** (*Sto studiando*) oder in der Vergangenheit im Verlauf (*Stavo studiando quando hai chiamato* – immer Imperfetto von stare).\n- **Gerundio allein**: „indem, während, beim“ – gleiches Subjekt wie im Hauptsatz (*Imparo l'italiano ascoltando la radio*).\n- **Etwas weiterhin tun**: kein Gerundio, sondern **continuare a + Infinitiv** (*Continuo a lavorare in banca*).\n- **Seit … etwas tun**: einfaches Präsens + **da** (*Studio italiano da due anni*).\n\n**Pronomen:** meist vor *stare*, seltener angehängt: *Mi sto lavando* = *Sto lavandomi*. Objektpronomen genauso: *Lo sto leggendo* = *Sto leggendolo*. Beim Gerundio allein immer angehängt: *leggendolo*.",
      examples: [
        { it: '– Che cosa stai facendo? – Sto preparando la cena.', de: '– Was machst du gerade? – Ich bereite das Abendessen vor.' },
        { it: 'Camminando per il centro, ho incontrato un vecchio amico.', de: 'Als ich durch die Innenstadt lief, traf ich einen alten Freund.' },
        { it: 'I bambini stavano dormendo quando siamo tornati.', de: 'Die Kinder schliefen gerade, als wir zurückkamen.' },
      ],
    },
    { heading: 'Achtung', body: 'Italienisch nutzt **stare + Gerundio** nur für Handlungen, die wirklich *im Moment* oder vorübergehend laufen. Für Gewohnheiten gilt das Präsens: *Lavoro in banca* (nicht „sto lavorando“), außer es ist vorübergehend: *In questi giorni sto lavorando molto.* Mit Zustandsverben wie *essere, avere, sapere, conoscere, volere* und mit *stare* selbst benutzt man die Form nicht: *Sono stanco*, nie „sto essendo stanco“. Und: *stare per + Infinitiv* bedeutet etwas anderes – „gleich etwas tun“.' },
  ],
  exercises: [
    gap('g-a2-ger-1', 'In questo momento io ___ (leggere) un libro.', [['sto leggendo']]),
    gap('g-a2-ger-2', 'I miei amici ___ (giocare) a calcio nel parco. (gerade)', [['stanno giocando']]),
    gap('g-a2-ger-3', 'Zitto! Lei ___ (dormire) ancora. (gerade)', [['sta dormendo']]),
    gap('g-a2-ger-4', "Ho imparato l'italiano ___ (ascoltare) canzoni.", [['ascoltando']], 'indem …', 'Gerundio allein = „indem“.'),
    gap('g-a2-ger-5', 'Che cosa ___ (fare, tu) adesso? – ___ (ordinare, io) una pizza.', [['stai facendo'], ['sto ordinando']]),
    ch('g-a2-ger-6', 'Welche Variante ist korrekt? („Ich wasche mich gerade.“)', ['Sto mi lavando.', 'Mi sto lavando.', 'Mi sto lavare.', 'Mi sono lavando.'], 1),
    tr('g-a2-ger-7', 'Ich esse gerade.', ['Sto mangiando', 'Sto mangiando adesso', 'Adesso sto mangiando']),
    tr('g-a2-ger-8', 'Sie telefoniert gerade mit Marco.', ['Sta telefonando a Marco', 'Lei sta telefonando a Marco', 'Sta parlando al telefono con Marco', 'Sta telefonando con Marco', 'Sta chiamando Marco']),
  ],
};
