import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const condAlt: GrammarTopic = {
  id: 'c1-condizioni-alternative', level: 'C1', title: 'Bedingungen ohne se: a patto che, qualora, purché, a meno che …',
  summary: 'Auf C1 drückst du Bedingungen vielfältiger aus: qualora, a patto che, purché, a meno che, nel caso in cui + Congiuntivo – und ganz ohne Konjunktion mit Gerundio, a + Infinitiv oder „Fossi in te“.',
  related: ['b2-periodo-ipotetico', 'b2-congiuntivo-subordinate', 'c1-congiuntivo-sfumature'],
  sections: [
    {
      heading: 'Bedingungen ohne Konjunktion',
      body: "- **Congiuntivo ohne se**: *Fossi in te, accetterei.* · *L'avessi saputo, non sarei venuto.* (= Se l'avessi saputo …)\n- **a + Infinitiv** (= se): *A saperlo, non sarei venuto.* · *A dire il vero …* · *A pensarci bene, hai ragione.*\n- **Gerundio**: *Partendo ora, arriviamo in tempo.* (wenn wir jetzt losfahren) · *Continuando così, sarai bocciato.*\n- **Imperativ + e**: Ratschlag oder Drohung: *Studia e sarai promosso.* · *Prova a toccarlo e vedrai!*\n- **basta + Infinitiv / basta che + Cong.**: Minimalbedingung: *Basta che tu me lo dica.*",
    },
    {
      heading: 'Konjunktionen + Congiuntivo',
      body: "Alle folgenden stehen **immer mit Congiuntivo**:\n\n- **a patto che / a condizione che / purché** (vorausgesetzt, dass): *Puoi uscire, purché torni prima di mezzanotte.*\n- **sempre che** (sofern überhaupt): *Ci vediamo domani, sempre che non piova.*\n- **a meno che (non) / salvo che / tranne che** (es sei denn): *Andremo al mare, a meno che non piova.* Das *non* verneint hier nicht!\n- **qualora / nel caso in cui / nell'eventualità che** (falls): *Qualora ci fossero problemi, mi chiami.* *Qualora* ist formell und steht oft mit Cong. imperfetto.\n- **casomai / caso mai + Cong. imperfetto** (für den Fall, dass): *Casomai piovesse, prendi l'ombrello.* Mit Indikativ dagegen: *se per caso piove*.\n\nBei **gleichem Subjekt**: *a patto di, a condizione di, a meno di* + Infinitiv: *Accetto a patto di essere pagato subito.*",
      examples: [
        { it: 'Fosse vero, sarebbe uno scandalo.', de: 'Wenn das stimmte, wäre es ein Skandal.' },
        { it: 'Ti presto la macchina a patto che tu me la restituisca pulita.', de: 'Ich leihe dir das Auto, vorausgesetzt, du gibst es mir sauber zurück.' },
        { it: "Dimmi un'altra bugia e abbiamo chiuso.", de: 'Lüg mich noch einmal an, und es ist aus zwischen uns.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-ca-1', "___ (avere, io) saputo prima, ti avrei avvisato. (ohne se)", [['Avessi', "L'avessi"]], 'Congiuntivo trapassato ohne se'),
    gap('g-c1-ca-2', 'Puoi venire con noi, purché ___ (sbrigarsi, tu).', [['ti sbrighi']]),
    gap('g-c1-ca-3', 'Faremo una gita, a meno che non ___ (fare) brutto tempo.', [['faccia']]),
    gap('g-c1-ca-4', 'Qualora ___ (esserci) delle novità, La informerò subito.', [['ci fossero', 'ci siano']], 'qualora + Congiuntivo'),
    gap('g-c1-ca-5', 'Nel caso in cui tu ___ (avere) bisogno di qualcosa, avvisami.', [['abbia', 'avessi']]),
    ch('g-c1-ca-6', 'Ti lascio il libro a patto che tu me lo ___ lunedì.', ['restituisci', 'restituisca', 'restituirai', 'restituivi'], 1),
    ch('g-c1-ca-7', '___ così, non finiremo mai.', ['Continuiamo', 'Continuato', 'Continuando', 'Continuassimo'], 2),
    ch('g-c1-ca-8', '„Provaci e vedrai!“ drückt meistens aus:', ['einen Grund', 'eine Drohung/Warnung', 'einen Vergleich', 'eine Zeitangabe'], 1),
    ch('g-c1-ca-9', 'Welche Konjunktion steht mit Indikativ?', ['a meno che', 'qualora', 'dato che', 'purché'], 2),
    tr('g-c1-ca-10', 'Ich mache alles, Hauptsache du bist glücklich.', ['Faccio (di) tutto purché tu sia felice', 'Farei (di) tutto purché tu sia felice', 'Farò (di) tutto purché tu sia felice', 'Farei qualsiasi cosa purché tu sia felice', 'Faccio qualsiasi cosa purché tu sia felice', 'Farò qualsiasi cosa purché tu sia felice', 'Faccio qualunque cosa purché tu sia felice', 'Farò qualunque cosa purché tu sia felice', 'Faccio (di) tutto, basta che tu sia felice', "Faccio (di) tutto, l'importante è che tu sia felice"]),
    tr('g-c1-ca-11', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', ["(Se) l'avessi saputo, non sarei venuto", "(Se) l'avessi saputo, non sarei venuta", "(Se) lo avessi saputo, non sarei venuto", "(Se) lo avessi saputo, non sarei venuta", 'A saperlo, non sarei venuto', 'A saperlo, non sarei venuta', 'Ad averlo saputo, non sarei venuto', 'Ad averlo saputo, non sarei venuta', 'Avendolo saputo, non sarei venuto', 'Avendolo saputo, non sarei venuta']),
    mt('g-c1-ca-12', 'Verbinde.', [['a patto che', 'vorausgesetzt, dass'], ['a meno che non', 'es sei denn'], ['nel caso in cui', 'falls'], ['basta che', 'es genügt, dass']]),
  ],
};

export const relAv: GrammarTopic = {
  id: 'c1-relativi-avanzati', level: 'C1', title: 'Relativsätze für Fortgeschrittene: il cui, il quale, il che, chi',
  summary: 'il/la/i/le cui (dessen/deren), Präposition + cui oder il/la quale, chi, il che für ganze Sätze und Relativsätze mit Congiuntivo.',
  related: ['b1-relativi', 'c1-registro-formale', 'c1-nominalizzazione'],
  sections: [
    {
      heading: 'il cui = dessen/deren',
      body: "**Artikel + cui + Nomen**: Der Artikel richtet sich nach dem **Besitz** (nicht nach dem Besitzer!), *cui* bleibt unverändert: *L'autore, **il cui romanzo** abbiamo letto, viene domani.* · *L'azienda, **i cui dipendenti** sono in sciopero …*\n\n- Der Artikel ist Pflicht: ✗ *cui romanzo* → *il cui romanzo*. Präpositionen verschmelzen mit ihm: *la città **nelle cui** strade sono cresciuto*.\n- Gesprochen oft umgangen; *che suo* gilt als Fehler: ✗ *il ragazzo che suo padre*.",
    },
    {
      heading: 'Präposition + Relativpronomen, il che und chi',
      body: "- Nach Präpositionen steht **cui** oder **il/la quale, i/le quali** – nie *che*: *la ragione **per cui** mi sono dimesso* · *l'edificio **nel quale** lavoro*\n- Statt *a cui* geht auch bloßes **cui** (gehoben): *la persona **cui** ho scritto*\n- **tra cui** = darunter: *Ho visitato molte città, **tra cui** Lecce.* · **uno dei quali** = einer von denen\n- **il che** bezieht sich auf einen ganzen Satz: *È arrivato tardi, **il che** mi ha irritato.* Ebenso *cosa che*.\n- **il quale** wirkt formeller und hilft bei Mehrdeutigkeit: *la sorella di Marco, **la quale** vive a Lugano*.\n- **chi** = wer, derjenige, der (immer Singular): *Chi cerca trova.* · formell im Plural: *coloro che*.",
    },
    {
      heading: 'Relativsatz mit Congiuntivo',
      body: "Ist das Bezugswort **unbekannt, gesucht oder verneint**, folgt der Congiuntivo: *Cerco un appartamento **che abbia** una terrazza.* · *Non c'è nessuno **che lo sappia**.* · Bekannt → Indikativ: *Ho un appartamento che **ha** una terrazza.* Congiuntivo steht auch nach Superlativen und *l'unico, il primo*: *È l'unico **che mi capisca**.*",
      examples: [
        { it: 'È una città le cui strade conosco a memoria.', de: 'Es ist eine Stadt, deren Straßen ich auswendig kenne.' },
        { it: 'Mi ha dato diverse ragioni, nessuna delle quali mi ha convinto.', de: 'Er nannte mir mehrere Gründe, von denen mich keiner überzeugte.' },
        { it: 'Chi troppo vuole nulla stringe.', de: 'Wer zu viel auf einmal will, bekommt am Ende nichts.' },
      ],
    },
  ],
  exercises: [
    ch('g-c1-ra-1', 'La scrittrice, ___ libri sono tradotti in trenta lingue, vive a Torino.', ['il cui', 'la cui', 'i cui', 'le cui'], 2, 'Der Artikel richtet sich nach libri (m. Pl.).'),
    ch('g-c1-ra-2', 'Il Paese, ___ capitale è Lubiana, si chiama Slovenia.', ['il cui', 'la cui', 'che la sua', 'del quale'], 1),
    gap('g-c1-ra-3', 'È questa la ragione per la ___ non sono venuto.', [['quale']]),
    gap('g-c1-ra-4', 'È arrivato con due ore di ritardo, il ___ ci ha sorpreso tutti.', [['che']]),
    gap('g-c1-ra-5', 'La persona con ___ ho parlato ieri è la direttrice.', [['cui', 'la quale']]),
    gap('g-c1-ra-6', 'Abbiamo bisogno di qualcuno che ___ (parlare) cinese.', [['parli']], 'unbekannte Person → Congiuntivo'),
    gap('g-c1-ra-7', 'Conosco una ragazza che ___ (parlare) cinese.', [['parla']]),
    ch('g-c1-ra-8', 'Welcher Satz ist korrekt?', ['Il vicino che il suo cane abbaia …', 'Il vicino il cui cane abbaia …', 'Il vicino cui cane abbaia …', 'Il vicino del quale cane abbaia …'], 1),
    tr('g-c1-ra-9', 'Das ist das Haus, in dem ich geboren wurde.', ['Questa è la casa in cui sono nato', 'Questa è la casa in cui sono nata', 'Questa è la casa nella quale sono nato', 'Questa è la casa nella quale sono nata', 'Questa è la casa dove sono nato', 'Questa è la casa dove sono nata', 'Quella è la casa in cui sono nato', 'Quella è la casa in cui sono nata', 'È la casa in cui sono nato', 'È la casa in cui sono nata', 'È la casa dove sono nato', 'È la casa dove sono nata']),
    tr('g-c1-ra-10', 'Der Autor, dessen Roman ich lese, ist Sizilianer.', ["L'autore il cui romanzo leggo è siciliano", "L'autore il cui romanzo sto leggendo è siciliano", "L'autore di cui leggo il romanzo è siciliano", "L'autore di cui sto leggendo il romanzo è siciliano", "L'autore del quale leggo il romanzo è siciliano", "L'autore del quale sto leggendo il romanzo è siciliano"]),
    ord('g-c1-ra-11', 'Es gibt niemanden, der das weiß.', ['Non', "c'è", 'nessuno', 'che', 'lo', 'sappia']),
  ],
};

export const marcadores: GrammarTopic = {
  id: 'c1-segnali-discorsivi', level: 'C1', title: 'Diskursmarker: cioè, anzi, insomma, infatti, invece',
  summary: 'Kleine Wörter mit großer Wirkung: umformulieren, präzisieren, entgegensetzen, abschwächen, zusammenfassen – mündlich wie schriftlich.',
  related: ['b2-connettivi', 'c1-registro-formale', 'c2-ironia-pragmatica'],
  sections: [
    {
      heading: 'Funktionen',
      table: { head: ['Funktion', 'Marker', 'Beispiel'], rows: [['umformulieren', 'cioè, vale a dire, ossia, o meglio', 'Torno lunedì, cioè tra tre giorni.'], ['verstärken / korrigieren', 'anzi, addirittura', 'Il caffè non mi piace, anzi, lo detesto.'], ['begründen / bestätigen', 'infatti, in effetti', 'È malato: infatti oggi non è venuto.'], ['entgegensetzen', 'invece, tuttavia, eppure', 'Lui è timido, sua sorella invece no.'], ['nebenbei', "a proposito, tra l'altro", 'A proposito, hai visto la partita?'], ['zusammenfassen', 'insomma, in definitiva, in fin dei conti', "In fin dei conti, l'importante è la salute."], ['einschränken', 'comunque, in ogni caso, almeno', 'Non so se verrà; in ogni caso ti avviso.']] },
      body: 'Diskursmarker sind oft durch **Kommas** abgetrennt und verändern nicht den Inhalt, sondern zeigen, **wie** der Satz zum vorigen steht.',
    },
    {
      heading: 'Feine Unterschiede',
      body: '- **tuttavia / eppure** (Gegensatz zum Erwarteten) ≠ **invece** (Vergleich zweier Dinge).\n- **anzi** steigert oder korrigiert: „ja sogar“, „im Gegenteil“. **infatti** belegt das Gesagte: „nämlich, tatsächlich“ – es begründet, niemals „jedoch“. **in effetti** räumt ein: „stimmt eigentlich“.\n- **cioè** ist neutral und sehr häufig, **ossia / vale a dire** eher schriftlich.\n- **insomma** fasst zusammen; als Antwort bedeutet es „so lala“: *–Come stai? –Insomma …*\n- **beh, mah, boh** leiten mündliche Reaktionen ein: *–Vieni? –Mah, non so.*',
    },
  ],
  exercises: [
    ch('g-c1-md-1', 'Mio fratello è molto ordinato; io, ___, sono un disastro.', ['cioè', 'invece', 'anzi', 'a proposito'], 1),
    ch('g-c1-md-2', 'Giulia ha preso un brutto raffreddore: ___ oggi non è venuta al lavoro.', ['infatti', 'invece', 'tuttavia', 'a proposito'], 0),
    ch('g-c1-md-3', 'Arrivo dopodomani, ___ giovedì.', ['cioè', 'tuttavia', 'a proposito', 'eppure'], 0),
    ch('g-c1-md-4', "Il progetto era costoso; ___ l'hanno approvato.", ['cioè', 'tuttavia', 'infatti', 'ossia'], 1),
    ch('g-c1-md-5', '___, hai notizie di Marta?', ['Vale a dire', 'A proposito', 'Eppure', 'Di conseguenza'], 1),
    ch('g-c1-md-6', "Non è una buona idea; ___, è una follia.", ['anzi', 'invece', 'a proposito', 'comunque'], 0),
    mt('g-c1-md-7', 'Ordne die Funktion zu.', [['vale a dire', 'umformulieren'], ['in definitiva', 'zusammenfassen'], ['a proposito', 'Themenwechsel'], ['invece', 'Gegenüberstellung']]),
    tr('g-c1-md-8', 'Letzten Endes zählt nur, dass wir gesund sind.', ["In fin dei conti, l'unica cosa che conta è che siamo sani", "Alla fin fine, l'unica cosa che conta è che siamo sani", "In definitiva, l'unica cosa che conta è che siamo sani", "In fin dei conti, l'unica cosa che conta è che stiamo bene", "Alla fin fine, l'unica cosa che conta è che stiamo bene", "In definitiva, l'unica cosa che conta è che stiamo bene", 'In fin dei conti, conta solo che siamo sani', 'In fin dei conti, conta solo che stiamo bene', 'Alla fine, conta solo che stiamo bene', "Alla fine, l'unica cosa che conta è che stiamo bene"]),
    tr('g-c1-md-9', 'Non so se potrò venire; in ogni caso ti chiamo.', ['Ich weiß nicht, ob ich kommen kann; auf jeden Fall rufe ich dich an', 'Ich weiß nicht, ob ich kommen kann; jedenfalls rufe ich dich an', 'Ich weiß nicht, ob ich kommen kann; ich rufe dich auf jeden Fall an', 'Ich weiß nicht, ob ich kommen kann; ich rufe dich jedenfalls an', 'Ich weiß nicht, ob ich werde kommen können; auf jeden Fall rufe ich dich an'], 'it-de'),
    gap('g-c1-md-10', 'Ha ottenuto la maggioranza dei voti, vale a ___ il 52 %.', [['dire']]),
  ],
};
