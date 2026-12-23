import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const tiempo: GrammarTopic = {
  id: 'a2-tempo-fa-da-per', level: 'A2', title: 'Zeitangaben: fa, da, per, durante',
  summary: 'Wann, wie lange, seit wann? Die wichtigsten Zeitausdrücke für Biografien und Erzählungen.',
  related: ['a2-passato-ausiliari', 'a2-gerundio'],
  sections: [
    {
      heading: 'Die Ausdrücke im Überblick',
      body: "- **Zeitraum + fa** = *vor* (+ Passato prossimo): *Sono arrivato un'ora fa.* – *fa* steht **hinter** der Zeitangabe!\n- **da + Zeitraum** (Präsens) = *seit*: *Abito qui da tre anni.* Auch: *Sono tre anni che abito qui.*\n- **da + Zeitpunkt** = *seit*: *Abito qui dal 2021 / da gennaio / da lunedì.*\n- **per + Zeitraum** = *... lang* (abgeschlossen, Passato prossimo): *Ho studiato per cinque anni.*\n- **durante + Nomen** = *während*: *Durante le vacanze ho letto molto.* Nicht mit reiner Dauer!\n- **da … a** = *von … bis*: *Ho lavorato dal 2010 al 2015.*\n- **dopo tre giorni / tre giorni dopo** = *nach drei Tagen / drei Tage später*: *Due giorni dopo mi ha chiamato.*\n- **tra / fra + Zeitraum** = *in* (Zukunft): *Parto tra una settimana.*\n- **nel + Jahr, a / in + Monat**: *È nata nel 1990. A luglio sono andato in Puglia.*",
      table: { head: ['Deutsch', 'Italienisch'], rows: [
        ['vor drei Tagen', 'tre giorni fa'], ['seit drei Tagen', 'da tre giorni / sono tre giorni che …'], ['drei Tage lang', 'per tre giorni'],
        ['seit Montag', 'da lunedì'], ['von 2010 bis 2015', 'dal 2010 al 2015'], ['drei Tage später', 'tre giorni dopo / dopo tre giorni'], ['in drei Tagen', 'tra / fra tre giorni'],
      ] },
    },
    {
      heading: 'Reihenfolge erzählen',
      body: "Verbindungswörter für Abfolgen: **prima, poi / dopo, più tardi, allora, alla fine, infine, all'improvviso**. Gleichzeitigkeit: **mentre, nello stesso momento**.",
      examples: [
        { it: 'Sono nato nel 1995 e a sei anni ho cominciato la scuola.', de: 'Ich wurde 1995 geboren und mit sechs Jahren begann ich die Schule.' },
        { it: 'È stato a Londra per due anni e poi è tornato in Italia.', de: 'Er war zwei Jahre in London und kehrte dann nach Italien zurück.' },
        { it: 'Lavora in questa azienda da cinque anni.', de: 'Sie arbeitet seit fünf Jahren in dieser Firma.' },
      ],
    },
  ],
  exercises: [
    ch('g-a2-tie-1', '„Ich bin vor zwei Stunden angekommen.“', ['Sono arrivato da due ore.', 'Sono arrivato due ore fa.', 'Sono arrivato per due ore.', 'Sono arrivato fa due ore.'], 1, 'fa steht nach der Zeitangabe.'),
    gap('g-a2-tie-2', 'Abito a Berlino ___ 2019.', [['dal']], undefined, 'da + il (2019) → dal.'),
    gap('g-a2-tie-3', 'Ha studiato medicina ___ sei anni.', [['per']]),
    gap('g-a2-tie-4', 'Studio italiano ___ un anno. (seit)', [['da']]),
    gap('g-a2-tie-5', 'Ha lavorato a Roma ___ 2008 ___ 2012.', [['dal'], ['al', 'fino al']]),
    ch('g-a2-tie-6', 'Sono tre anni che ___ in questa città.', ['ho abitato', 'abito', 'abitavo', 'abiterò'], 1, 'sono … anni che + Präsens = seit … Jahren'),
    tr('g-a2-tie-7', 'Ich habe drei Jahre lang in Spanien gelebt.', ['Ho vissuto in Spagna per tre anni', 'Ho vissuto per tre anni in Spagna', 'Ho vissuto tre anni in Spagna', 'Ho abitato in Spagna per tre anni', 'Ho abitato per tre anni in Spagna', 'Ho abitato tre anni in Spagna']),
    ord('g-a2-tie-8', 'Zwei Tage später hat sie mich angerufen.', ['Due', 'giorni', 'dopo', 'mi', 'ha', 'chiamato']),
  ],
};

export const comparativos: GrammarTopic = {
  id: 'a2-comparativi', level: 'A2', title: 'Vergleiche und Steigerung',
  summary: 'più … di / che, meno … di, (così) … come, (tanto) … quanto, migliore/peggiore, meglio/peggio, der Superlativ und -issimo.',
  related: ['a1-molto'],
  sections: [
    {
      heading: 'Vergleichen',
      body: "- **Ungleichheit: più / meno … di** – vor Nomen, Namen und Pronomen (*di* verschmilzt mit dem Artikel): *Roma è più grande di Verona. · Il treno è più veloce dell'autobus. · Sei più alto di me.*\n- **più / meno … che** – wenn man zwei Adjektive, Verben, Mengen oder Ausdrücke mit Präposition vergleicht: *più bello che utile · Mi piace più leggere che scrivere · Fa più caldo a Napoli che a Milano.*\n- **Gleichheit (Adjektiv/Adverb):** **(così) … come** oder **(tanto) … quanto**: *Anna è alta come Paolo.*\n- **Gleichheit (Nomen):** **tanto/-a/-i/-e … quanto/-a/-i/-e**, passt sich an das Nomen an: *Ho tanti libri quanti ne hai tu.* – beim Verb: *Lavoro (tanto) quanto lui.*\n- Vor **Zahlen**: *più di / meno di*: *Ci sono più di venti persone.*",
    },
    {
      heading: 'Unregelmäßige Formen',
      body: "**buono → migliore** · **cattivo → peggiore** · **grande → maggiore** (älter / größer im Rang) · **piccolo → minore** (jünger / geringer). Die **Adverbien**: **bene → meglio** · **male → peggio**. Nie „più“ davor: *Questo albergo è migliore dell'altro. · Oggi sto meglio.*\nGesprochen hört man auch *più buono, più cattivo*; für Größe sagt man meist *più grande / più piccolo*.",
    },
    {
      heading: 'Superlativ',
      body: "**il / la / i / le + più / meno + Adjektiv + di**: *È la città più bella d'Italia. · È il museo più famoso della città.* Steht das Adjektiv hinter dem Nomen, wird der Artikel nicht wiederholt. Mit migliore/peggiore: *il miglior ristorante del quartiere.*\n**-issimo** hebt stark hervor: *buono → buonissimo, caro → carissimo, lungo → lunghissimo, ricco → ricchissimo.* Besondere Formen: *ottimo* (sehr gut), *pessimo* (sehr schlecht).",
      examples: [
        { it: 'Mia sorella è più grande di me, ma io sono più alto.', de: 'Meine Schwester ist älter als ich, aber ich bin größer.' },
        { it: 'Questo mese spendo tanto quanto il mese scorso.', de: 'Diesen Monat gebe ich so viel aus wie letzten Monat.' },
        { it: 'È il museo più famoso della città.', de: 'Es ist das berühmteste Museum der Stadt.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-com-1', 'Il treno è ___ veloce ___autobus. (schneller als)', [['più'], ["dell'"]], undefined, "più … di; di + l'autobus → dell'autobus."),
    gap('g-a2-com-2', 'La mia casa è grande ___ la tua. (gleich)', [['come', 'quanto']]),
    gap('g-a2-com-3', 'Nella mia classe ci sono ___ ragazze ___ ragazzi. (gleich viele)', [['tante'], ['quanti']], undefined, 'Beide Teile richten sich nach ihrem Nomen: tante ragazze, quanti ragazzi.'),
    gap('g-a2-com-4', "Questo ristorante è ___ dell'altro. (besser)", [['migliore', 'più buono']]),
    gap('g-a2-com-5', 'Sono venute più ___ cento persone.', [['di']], undefined, 'Vor Zahlen: più di.'),
    ch('g-a2-com-6', 'Wie sagt man „das beste Hotel der Stadt“?', ["l'hotel più bene della città", 'il miglior hotel della città', "l'hotel migliore che la città", "l'hotel più migliore della città"], 1),
    tr('g-a2-com-7', 'In Palermo ist es wärmer als in Berlin.', ['A Palermo fa più caldo che a Berlino', 'Fa più caldo a Palermo che a Berlino']),
    tr('g-a2-com-8', 'Er ist der jüngste Schüler der Klasse.', ['È lo studente più giovane della classe', "È l'alunno più giovane della classe", "È l'allievo più giovane della classe", 'È il più giovane studente della classe', 'È lo studente più piccolo della classe', "È l'alunno più piccolo della classe"]),
  ],
};

export const pronombres: GrammarTopic = {
  id: 'a2-pronomi-diretti-indiretti', level: 'A2', title: 'Objektpronomen (direkt/indirekt)',
  summary: 'lo/la/li/le, mi/ti/gli/le/ci/vi, die Kombination (me lo, glielo) und die richtige Stellung.',
  related: ['a1-pronomi-diretti', 'a1-piacere'],
  sections: [
    {
      heading: 'Die Formen',
      body: 'Das **direkte Objekt** beantwortet „wen / was?“, das **indirekte** „wem?“. Achtung: **le** heißt direkt „sie“ (weiblich Plural), indirekt „ihr“; **gli** heißt „ihm“ und im heutigen Italienisch auch „ihnen“.',
      table: { head: ['', 'direkt (wen/was)', 'indirekt (wem)'], rows: [
        ['io', 'mi', 'mi'], ['tu', 'ti', 'ti'], ['lui / lei', 'lo / la', 'gli / le'], ['Lei (Sie)', 'La', 'Le'], ['noi', 'ci', 'ci'], ['voi', 'vi', 'vi'], ['loro', 'li / le', 'gli (formell: loro, nachgestellt)'],
      ] },
    },
    {
      heading: 'Stellung',
      body: "- Vor dem **konjugierten Verb**: *Lo compro.* · *Le do il libro.*\n- Beim **Infinitiv** angehängt (das -e fällt weg): *Penso di comprarlo.* Mit *volere, potere, dovere, sapere* geht beides: *Voglio comprarlo* = *Lo voglio comprare*.\n- Mit **stare + Gerundio**: *Lo sto leggendo* = *Sto leggendolo.*\n- Beim **Imperativ (tu, noi, voi)** angehängt: *Compralo!*\n- **Passato prossimo:** *lo* und *la* werden zu **l'**, und das Partizip gleicht sich an *lo, la, li, le* an: *L'ho visto. L'ho vista. Li ho visti. Le ho viste.* Bei indirekten Pronomen bleibt es unverändert: *Le ho scritto.*",
    },
    {
      heading: 'Beide zusammen: me lo, te lo, glielo',
      body: "Stehen beide, kommt das **indirekte vor dem direkten**. Aus -i wird -e: *mi, ti, ci, vi* + lo → **me lo, te lo, ce lo, ve lo**. *gli* und *le* + lo → **glielo** (ein Wort, für „ihm“, „ihr“, „ihnen“): *Do il libro a Maria → **Glielo** do.*\nEbenso *gliela, glieli, gliele*. Im Passato prossimo: *Gliel'ho detto. Me l'ha dato.*",
      examples: [
        { it: "– Hai il libro? – Sì, ce l'ho a casa.", de: '– Hast du das Buch? – Ja, ich habe es zu Hause.' },
        { it: "Mia madre mi ha comprato un regalo. Me l'ha dato ieri.", de: 'Meine Mutter hat mir ein Geschenk gekauft. Sie hat es mir gestern gegeben.' },
        { it: "– Hai detto la verità ai tuoi genitori? – Sì, gliel'ho detta.", de: '– Hast du deinen Eltern die Wahrheit gesagt? – Ja, ich habe sie ihnen gesagt.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-pro-1', 'Vedi Maria? – Sì, ___ vedo.', [['la']]),
    gap('g-a2-pro-2', 'Compri il pane? – Sì, ___ compro adesso.', [['lo']]),
    gap('g-a2-pro-3', 'Devo chiamare i miei genitori. Voglio chiamar___ stasera.', [['li']]),
    gap('g-a2-pro-4', 'È il compleanno di mio fratello: ___ regalo un libro. (ihm)', [['gli']]),
    gap('g-a2-pro-5', 'Mi dai il libro? – Sì, ora ___ ___ do.', [['te'], ['lo']]),
    gap('g-a2-pro-6', 'Do il regalo a Giovanni. → ___ do.', [['Glielo']]),
    ch('g-a2-pro-7', 'Welche Variante ist richtig? „Ich habe sie (die Tasche) ihm gegeben.“', ["Gli la ho data.", "Gliel'ho data.", "Gliel'ho dato.", "La gli ho data."], 1, "gli + la → gliela → gliel'ho; Partizip weiblich: data."),
    tr('g-a2-pro-8', 'Ich sehe ihn jeden Tag.', ['Lo vedo tutti i giorni', 'Lo vedo ogni giorno', 'Tutti i giorni lo vedo', 'Ogni giorno lo vedo']),
  ],
};

export const porPara: GrammarTopic = {
  id: 'a2-di-da-per', level: 'A2', title: 'di, da oder per?',
  summary: 'di = Zugehörigkeit und Material, da = Ausgangspunkt, Person und Bestimmung, per = Ziel, Zweck und Grund. Mit Merkhilfen.',
  related: ['a1-preposizioni'],
  sections: [
    {
      heading: 'di – wessen / woraus / wovon',
      body: "- **Zugehörigkeit**: *la macchina di Paolo, il centro della città*\n- **Material**: *una borsa di pelle, un tavolo di legno*\n- **Herkunftsort mit essere**: *Sono di Torino.*\n- **Menge und Inhalt**: *un bicchiere di vino, un chilo di mele*\n- **Thema**: *un libro di storia, parlare di politica*\n- **Tageszeit (regelmäßig)**: *di mattina, di sera, di notte*\n- **Feste Verbindungen**: *avere bisogno di, avere voglia di, avere paura di, finire di*",
    },
    {
      heading: 'da – woher / bei wem / wofür geeignet',
      body: "- **Ausgangspunkt**: *Vengo da Bologna. Il treno parte da Milano.*\n- **Bei / zu Personen**: *Vado dal medico. Sono da Marta.*\n- **Seit**: *Abito qui da due anni.*\n- **Bestimmung (wofür gedacht)**: *occhiali da sole, scarpe da ginnastica, una camera da letto*\n- **etwas zu + Infinitiv**: *qualcosa da bere, molto da fare*\n- **Lebensphase**: *da bambino, da giovane*\n- **Wert, Preis**: *un francobollo da un euro*",
      examples: [
        { it: 'Oggi vado dal dentista e poi da mia zia.', de: 'Heute gehe ich zum Zahnarzt und dann zu meiner Tante.' },
        { it: 'Vuoi una tazza di tè o preferisci qualcosa di fresco da bere?', de: 'Möchtest du eine Tasse Tee oder lieber etwas Kühles zu trinken?' },
      ],
    },
    { heading: 'per – wofür / warum / wie lange', body: "- **Zweck** („um … zu“): *Studio per imparare.*\n- **Empfänger**: *Un regalo per te.*\n- **Fahrtziel**: *il treno per Venezia, partire per Roma*\n- **Frist**: *per lunedì*\n- **Grund**: *Grazie per l'aiuto. Per questo* (deshalb).\n- **Dauer**: *per tre anni*\n- **Mittel, Weg**: *per telefono, per strada, passare per il centro*\n- **Feste Wendungen**: *per favore, per esempio, per fortuna*\n\n**Merkhilfe:** **per** schaut nach **vorn** (Ziel, Zweck, Empfänger). **da** schaut **zurück** zum Ausgangspunkt – und nennt Personen, bei denen man ist. **di** verbindet zwei Nomen, die **zusammengehören**. Vergleiche: *una tazza **di** tè* (eine Tasse Tee) – *una tazza **da** tè* (eine Teetasse)." },
  ],
  exercises: [
    gap('g-a2-pp-1', 'Studio italiano ___ lavorare a Firenze.', [['per']], undefined, 'Zweck (um … zu) → per + Infinitiv.'),
    gap('g-a2-pp-2', 'Ho mal di denti: domani vado ___ dentista.', [['dal']], undefined, 'zu einer Person → da + il = dal.'),
    gap('g-a2-pp-3', 'Questa lettera è ___ te.', [['per']]),
    gap('g-a2-pp-4', 'La macchina ___ mio padre è rossa.', [['di']]),
    gap('g-a2-pp-5', 'Ho bisogno del documento ___ venerdì. (bis)', [['per', 'entro']]),
    gap('g-a2-pp-6', 'Il treno parte ___ Bologna alle nove; è il treno ___ Venezia. (ab … nach)', [['da'], ['per']]),
    ch('g-a2-pp-7', 'Al mare porto sempre gli occhiali ___ sole.', ['di', 'da', 'per', 'del'], 1, 'Bestimmung, Zweck eines Gegenstands → da.'),
    mt('g-a2-pp-8', 'Ordne zu.', [['Ich gehe zu Marta.', 'Vado da Marta.'], ['Danke für alles!', 'Grazie di tutto!'], ['etwas zu essen', 'qualcosa da mangiare'], ['um besser zu sprechen', 'per parlare meglio']]),
  ],
};

export const futuro: GrammarTopic = {
  id: 'a2-futuro', level: 'A2', title: 'Futuro semplice & stare per + Infinitiv',
  summary: 'Unmittelbar Bevorstehendes mit stare per + Infinitiv, Pläne mit dem Präsens, Vorhersagen und Vermutungen mit dem Futuro.',
  related: ['a1-presente-irregolare'],
  sections: [
    {
      heading: 'stare per + Infinitiv (gleich, im Begriff sein)',
      body: 'Für etwas, das **unmittelbar bevorsteht**: **stare (Präsens) + per + Infinitiv**: *Il treno sta per partire* (Der Zug fährt gleich ab). In der Vergangenheit: *Stavo per uscire quando…* (Ich wollte gerade gehen, als …).\nFür **feste Pläne** nimmt man im Alltag einfach das **Präsens** mit Zeitangabe: *Domani vado a Roma.* – oder *pensare di + Infinitiv*: *Penso di restare tre giorni.*',
      table: { head: ['', 'stare per + Infinitiv'], rows: [['io', 'sto per partire'], ['tu', 'stai per mangiare'], ['lui/lei/Lei', 'sta per piovere'], ['noi', 'stiamo per uscire'], ['voi', 'state per finire'], ['loro', 'stanno per arrivare']] },
    },
    {
      heading: 'Futuro semplice',
      body: "Infinitiv ohne -e + **-ò, -ai, -à, -emo, -ete, -anno**. Bei **-are** wird das a zu **e**: *parlare → parlerò*; dazu *prenderò, dormirò.* Schreibung: *-care/-gare → -cherò/-gherò* (*cercherò, pagherò*), *-ciare/-giare → -cerò/-gerò* (*mangerò*).\nUnregelmäßige Stämme (gleiche Endungen): **sar-** (essere), **avr-** (avere), **andr-** (andare), **dovr-** (dovere), **potr-** (potere), **sapr-** (sapere), **vedr-** (vedere), **vivr-** (vivere), **verr-** (venire), **vorr-** (volere), **rimarr-** (rimanere), **berr-** (bere), **far-** (fare), **dar-** (dare), **star-** (stare).\nVerwendung: **Vorhersagen** (*Domani pioverà*), **Versprechen**, **Vermutungen über die Gegenwart** (*– Dov'è Piero? – Sarà a casa.* = wird wohl …).\n**Zeitangaben:** domani, la settimana prossima, l'anno prossimo, tra due giorni, il mese prossimo.",
      table: { head: ['', 'parlare', 'essere', 'andare'], rows: [['io', 'parlerò', 'sarò', 'andrò'], ['tu', 'parlerai', 'sarai', 'andrai'], ['lui/lei/Lei', 'parlerà', 'sarà', 'andrà'], ['noi', 'parleremo', 'saremo', 'andremo'], ['voi', 'parlerete', 'sarete', 'andrete'], ['loro', 'parleranno', 'saranno', 'andranno']] },
      examples: [
        { it: "Quest'estate andremo a trovare i nonni.", de: 'Diesen Sommer werden wir die Großeltern besuchen.' },
        { it: "L'anno prossimo avrò più tempo.", de: 'Nächstes Jahr werde ich mehr Zeit haben.' },
        { it: 'Saranno le tre.', de: 'Es wird wohl drei Uhr sein.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-fut-1', 'Presto, il treno ___ ___ partire! (gleich)', [['sta'], ['per']], undefined, 'stare per + Infinitiv = gleich etwas tun.'),
    gap('g-a2-fut-2', 'Domani ___ (piovere). (Futuro)', [['pioverà']]),
    gap('g-a2-fut-3', "L'anno prossimo noi ___ (viaggiare) in Puglia. (Futuro)", [['viaggeremo']], undefined, '-giare → -ger-: viaggeremo.'),
    gap('g-a2-fut-4', 'Loro ___ (venire) sabato. (Futuro)', [['verranno']]),
    gap('g-a2-fut-5', 'Io ___ (avere) tempo la settimana prossima. (Futuro)', [['avrò']]),
    gap('g-a2-fut-6', 'Che cosa ___ (fare, tu) questo fine settimana? (Futuro)', [['farai']]),
    ch('g-a2-fut-7', '„Er wird wohl zu Hause sein.“', ['Era a casa.', 'Sarà a casa.', 'È stato a casa.', 'Sta per andare a casa.'], 1),
    tr('g-a2-fut-8', 'Nächste Woche werde ich Italienisch lernen.', ['La settimana prossima studierò italiano', "La settimana prossima studierò l'italiano", "La settimana prossima imparerò l'italiano", 'La prossima settimana studierò italiano', "La prossima settimana studierò l'italiano", "La prossima settimana imparerò l'italiano", 'La settimana prossima studio italiano', 'Studierò italiano la settimana prossima']),
  ],
};
