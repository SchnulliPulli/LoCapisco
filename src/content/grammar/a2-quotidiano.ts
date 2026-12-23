import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const cortesia: GrammarTopic = {
  id: 'a2-cortesia-desideri', level: 'A2', title: 'Höflich bitten & Wünsche äußern',
  summary: 'vorrei / volevo / mi piacerebbe, potrebbe …?, ti dispiace …? – freundlich fragen, bestellen und Wünsche ausdrücken.',
  related: ['a2-imperfetto', 'a1-sapere-potere'],
  sections: [
    {
      heading: 'Höfliche Formen',
      body: "- **Vorrei + Nomen / Infinitiv** (Standard für Bestellungen und Wünsche): *Vorrei una camera doppia.* · *Vorrei prenotare un tavolo.*\n- **Volevo + Infinitiv** (Imperfetto der Höflichkeit): *Volevo chiedere una cosa.*\n- **Mi piacerebbe + Infinitiv** (Wunsch): *Mi piacerebbe andare in Sicilia.*\n- **Potrebbe / Potresti + Infinitiv?** (Bitte): *Potrebbe aiutarmi?* – *Potresti ripetere, per favore?*\n- **Può / Puoi + Infinitiv?** (normale Bitte)\n- **Ti dispiace / Le dispiace + Infinitiv?**: *Ti dispiace chiudere la finestra?* – Antwort: *No, figurati!* (Sie-Form: *No, si figuri!*)",
    },
    {
      heading: 'Wünsche, Lust, Absichten',
      body: "- **volere + Infinitiv**: *Voglio imparare l'italiano.*\n- **avere voglia di + Infinitiv / Nomen**: *Ho voglia di uscire.*\n- **mi va di + Infinitiv / mi va + Nomen**: *Ti va un caffè? Ti va di uscire?*\n- **Pläne**: *pensare di + Infinitiv* (vorhaben), *sperare di + Infinitiv* (hoffen).\n\nDie Formen *vorrei, potrei, piacerebbe* sind das **Condizionale presente** – im Kurs genügen dir die genannten Wendungen erst einmal als feste Bausteine.",
      examples: [
        { it: 'Buongiorno, vorrei delle informazioni sul corso.', de: 'Guten Tag, ich hätte gern Informationen zum Kurs.' },
        { it: "Potrebbe dirmi dov'è la stazione?", de: 'Könnten Sie mir sagen, wo der Bahnhof ist?' },
        { it: 'Mi piacerebbe studiare a Perugia.', de: 'Ich würde gern in Perugia studieren.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-cor-1', '___ un tavolo per quattro persone, per favore. (höflich, volere, io)', [['Vorrei', 'Volevo']]),
    gap('g-a2-cor-2', 'Scusi, ___ aiutarmi con le valigie? (Bitte, Condizionale von potere, Lei)', [['potrebbe']]),
    gap('g-a2-cor-3', 'Mi ___ visitare la Sardegna un giorno. (piacere, Condizionale)', [['piacerebbe']]),
    gap('g-a2-cor-4', 'Ho ___ di andare al mare.', [['voglia']]),
    ch('g-a2-cor-5', 'Welche Bitte ist am höflichsten?', ['Dammi il conto.', 'Voglio il conto.', 'Potrebbe portarmi il conto, per favore?', 'Il conto.'], 2),
    tr('g-a2-cor-6', 'Ich möchte ein Zimmer für zwei Nächte reservieren.', ['Vorrei prenotare una camera per due notti', 'Volevo prenotare una camera per due notti', 'Vorrei riservare una camera per due notti', 'Vorrei prenotare una stanza per due notti', 'Volevo prenotare una stanza per due notti', 'Mi piacerebbe prenotare una camera per due notti']),
    ord('g-a2-cor-7', 'Könntest du das bitte wiederholen?', ['Potresti', 'ripetere,', 'per', 'favore?']),
  ],
};

export const imperativo: GrammarTopic = {
  id: 'a2-imperativo-ricette', level: 'A2', title: 'Imperativ (bejahend) & Rezepte',
  summary: 'Anweisungen und Rezepte: Imperativ für tu/voi/Lei, unregelmäßige Formen und das unpersönliche si.',
  related: ['a2-pronomi-diretti-indiretti', 'a1-pronomi-diretti', 'a2-accenti-apostrofo'],
  sections: [
    {
      heading: 'Bejahter Imperativ',
      body: "- **tu**: Verben auf **-are → -a** (*parla, mangia*), Verben auf **-ere / -ire** wie im Präsens auf **-i** (*prendi, apri, finisci*).\n- **noi / voi**: wie im Präsens: *andiamo! parlate, prendete, aprite.*\n- **Lei** (höflich): „vertauschter Vokal“: -are → **-i** (*parli*), -ere/-ire → **-a** (*prenda, apra, finisca*).\n\n**Unregelmäßige tu-Formen:** *andare → **va' / vai**, fare → **fa' / fai**, dare → **da' / dai**, stare → **sta' / stai**, dire → **di'**, essere → **sii**, avere → **abbi**.*",
      table: { head: ['Infinitiv', 'tu', 'Lei', 'voi'], rows: [['parlare', 'parla', 'parli', 'parlate'], ['prendere', 'prendi', 'prenda', 'prendete'], ['aprire', 'apri', 'apra', 'aprite'], ['fare', "fa' / fai", 'faccia', 'fate'], ['dire', "di'", 'dica', 'dite'], ['venire', 'vieni', 'venga', 'venite']] },
    },
    {
      heading: 'Pronomen',
      body: "Bei **tu, noi, voi** werden Pronomen **angehängt**: *Aprila. · Siediti. · Alzatevi.* Nach *va', fa', da', sta', di'* verdoppelt sich der Konsonant: *Dimmi! · Fallo! · Dammelo!* (außer *gli*: *Digli!*)\nBei **Lei** stehen sie **davor**: *Mi dica. · Si accomodi. · Lo apra.*\nDie Verneinung (*Non parlare! Non apra!*) lernst du auf B1.",
    },
    {
      heading: 'Rezepte: Imperativ, Infinitiv oder si',
      body: "In Rezepten sind drei Formen üblich: der **Imperativ** (*Tagliate la cipolla*), der **Infinitiv** (*Tagliare la cipolla*) und **si + 3. Person**: *Si pelano le patate e si tagliano a pezzi.* (Singular/Plural nach dem Objekt.)\n**Mengen:** *200 grammi di farina, un chilo di pomodori, un cucchiaio d'olio, un pizzico di sale, un bicchiere di latte, uno spicchio d'aglio.* Beachte immer **di**. Ohne Mengenangabe: *q.b. (quanto basta)*.",
      examples: [
        { it: "Metti l'acqua a bollire e aggiungi il sale.", de: 'Stell das Wasser zum Kochen auf und gib das Salz dazu.' },
        { it: "Si soffrigge la cipolla nell'olio per cinque minuti.", de: 'Die Zwiebel wird fünf Minuten in Öl angebraten.' },
        { it: 'Si accomodi, prego.', de: 'Setzen Sie sich bitte.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-imv-1', '___ (parlare, tu) più lentamente, per favore.', [['Parla']]),
    gap('g-a2-imv-2', '___ (aprire, tu) la finestra.', [['Apri']]),
    gap('g-a2-imv-3', '___ (fare, tu) i compiti adesso.', [["Fa'", 'Fai']]),
    gap('g-a2-imv-4', '___ (venire, tu) qui.', [['Vieni']]),
    gap('g-a2-imv-5', '___ (prendere, Lei) questa sedia, per favore.', [['Prenda']]),
    gap('g-a2-imv-6', "Si ___ (tagliare) le cipolle e si ___ (friggere) nell'olio.", [['tagliano'], ['friggono']], 'Plural: le cipolle'),
    ch('g-a2-imv-7', 'Imperativ von „sedersi“ (tu):', ['Siedi ti.', 'Siediti.', 'Ti sieda.', 'Sedersi.'], 1),
    mt('g-a2-imv-8', 'Ordne zu.', [['un pizzico', 'eine Prise'], ['un cucchiaio', 'ein Esslöffel'], ["uno spicchio d'aglio", 'eine Knoblauchzehe'], ['un chilo', 'ein Kilo']]),
  ],
};

export const posicion: GrammarTopic = {
  id: 'a2-posizione-spazio', level: 'A2', title: "Wohnung & Lage: c'è, essere, Ortspräpositionen",
  summary: 'Wohnungen und Räume beschreiben und sagen, wo etwas steht – mit den richtigen Verben und Ortsangaben.',
  related: ['a1-luogo-strada', 'a2-essere-stare-avere'],
  sections: [
    {
      heading: "c'è, essere, avere",
      body: "- **c'è (Singular) / ci sono (Plural)** = *es gibt* (Unbestimmtes): *Nel mio appartamento ci sono tre camere. C'è un divano.*\n- **essere** (Bestimmtes, mit bestimmtem Artikel/Possessiv): *Il divano è in soggiorno.* Auch: *si trova*.\n- **avere** (Ausstattung): *Il mio appartamento ha due bagni e un terrazzo.*\n- **essere di + Material**: *Il tavolo è di legno.*\n- **essere + Eigenschaft / Zustand**: *L'appartamento è luminoso. La cucina è in ordine.*\n\nVergangenheit: *c'era / c'erano* (es gab, es war da).",
    },
    {
      heading: 'Ortspräpositionen',
      body: "**su** (auf) · **sopra** (über, auf) · **sotto** (unter) · **davanti a** (vor) · **dietro** (hinter) · **accanto a / vicino a** (neben / nahe bei) · **di fronte a** (gegenüber) · **tra / fra** (zwischen) · **dentro** (in) · **fuori da** (außerhalb) · **a destra / sinistra di** · **al centro di** · **lontano da**.\nBeachte: Präposition und Artikel verschmelzen: *a + il = al, di + il = del, su + il = sul, in + il = nel* (*accanto al divano, sul tavolo, nell'armadio*). *sotto, sopra, dietro, dentro* stehen direkt vor dem Artikel: *sotto il letto*.",
      examples: [
        { it: 'La lampada è sul tavolo, accanto alla finestra.', de: 'Die Lampe steht auf dem Tisch, neben dem Fenster.' },
        { it: "Il mio appartamento ha un balcone, ma non ha l'ascensore.", de: 'Meine Wohnung hat einen Balkon, aber keinen Aufzug.' },
        { it: "Tra il divano e la parete c'è una libreria.", de: 'Zwischen dem Sofa und der Wand steht ein Bücherregal.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-pos-1', 'Nel mio soggiorno ___ un divano e due poltrone.', [["c'è", 'ci sono']], 'es gibt', "Vor einer Aufzählung ist auch der Singular üblich, wenn das erste Nomen im Singular steht: c'è un divano …"),
    gap('g-a2-pos-2', 'Il divano ___ davanti alla TV.', [['è', 'si trova', 'sta']]),
    gap('g-a2-pos-3', 'La mia casa ___ tre camere da letto.', [['ha']]),
    gap('g-a2-pos-4', 'Il tavolo è ___ legno.', [['di', 'in']], undefined, 'Material → di (auch in).'),
    gap('g-a2-pos-5', 'Il gatto è ___ il letto. (unter)', [['sotto']]),
    gap('g-a2-pos-6', 'Il bagno è accanto ___ cucina.', [['alla']], undefined, 'accanto a + la → alla.'),
    ch('g-a2-pos-7', '„Die Bücher stehen im Regal.“', ["C'è i libri nella libreria.", 'I libri sono nella libreria.', 'I libri hanno nella libreria.', 'I libri ci sono nella libreria.'], 1, 'bestimmte Bücher → essere'),
    tr('g-a2-pos-8', 'Neben dem Fenster gibt es einen Schreibtisch.', ["Accanto alla finestra c'è una scrivania", "C'è una scrivania accanto alla finestra", "Vicino alla finestra c'è una scrivania", "C'è una scrivania vicino alla finestra", "Di fianco alla finestra c'è una scrivania"]),
  ],
};

export const salud: GrammarTopic = {
  id: 'a2-dolore-salute', level: 'A2', title: 'Gesundheit: fare male, avere mal di, Ratschläge',
  summary: 'Beschwerden beschreiben und Ratschläge geben: mi fa male …, ho mal di …, sono …, devi …, dovresti …, bisogna …',
  related: ['a1-piacere', 'a2-essere-stare-avere'],
  sections: [
    {
      heading: 'Beschwerden ausdrücken',
      body: "- **fare male wie piacere**: *Mi fa male la testa. · Mi fanno male i piedi.* (Singular/Plural nach dem Körperteil)\n- **avere mal di + Körperteil**: *ho mal di testa / gola / pancia / schiena / denti*\n- **avere + Nomen**: *ho la febbre, la tosse, l'influenza, il raffreddore, la nausea* (meist mit Artikel!)\n- **essere + Adjektiv**: *sono raffreddato/-a, malato/-a, stanco/-a*\n- **stare / sentirsi bene, male**: *Sto male. · Non mi sento bene.*\n- Frage: *Che cos'hai? · Che cosa Le fa male? · Da quando?* – *Da ieri / da due giorni.*",
    },
    {
      heading: 'Ratschläge geben',
      body: "- **dovere + Infinitiv** (Notwendigkeit): *Devi riposare.*\n- **dovresti / dovrebbe + Infinitiv** (Ratschlag, „du solltest / Sie sollten“): *Dovresti bere molta acqua.*\n- **bisogna + Infinitiv** (allgemein, „man muss“): *Bisogna andare dal medico.*\n- **è meglio + Infinitiv**: *È meglio restare a casa.*\n- Imperativ: *Prendi questa compressa. Riposati.*\n\nBeim Arzt: *Prenda questa medicina due volte al giorno. – Ho bisogno di una ricetta / di un appuntamento.*",
      examples: [
        { it: "– Che cos'hai? – Ho mal di gola e ho la febbre.", de: '– Was ist los mit dir? – Mir tut der Hals weh und ich habe Fieber.' },
        { it: 'Dovresti riposarti e bere molta acqua.', de: 'Du solltest dich ausruhen und viel Wasser trinken.' },
        { it: 'Mi fanno male le gambe da quando ho corso la maratona.', de: 'Mir tun die Beine weh, seit ich den Marathon gelaufen bin.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-sal-1', 'Mi ___ male la testa. (fare)', [['fa']]),
    gap('g-a2-sal-2', 'Mi ___ male gli occhi. (fare)', [['fanno']]),
    gap('g-a2-sal-3', 'Ho la ___ e sono molto stanco. (Fieber)', [['febbre']]),
    gap('g-a2-sal-4', "Ho ___ di denti: devo andare dal dentista.", [['mal']], undefined, 'avere mal di + Körperteil (mal, nicht male).'),
    gap('g-a2-sal-5', '___ andare dal medico se la febbre non passa. (allgemein: man muss)', [['Bisogna']]),
    ch('g-a2-sal-6', 'Wie sagst du „Mir tut der Bauch weh“?', ['Ho male la pancia.', 'Mi fa male la pancia.', 'Mi faccio male la pancia.', 'Sono mal di pancia.'], 1),
    tr('g-a2-sal-7', 'Mir tun die Füße weh.', ['Mi fanno male i piedi', 'Ho male ai piedi', 'I piedi mi fanno male']),
    tr('g-a2-sal-8', 'Du solltest viel Wasser trinken.', ['Dovresti bere molta acqua', "Dovresti bere tanta acqua", 'Devi bere molta acqua', 'Devi bere tanta acqua']),
  ],
};

export const opinion: GrammarTopic = {
  id: 'a2-opinione-valutazione', level: 'A2', title: 'Meinung & Bewertung',
  summary: "Personen, Orte, Filme und Ereignisse bewerten und Meinungen vergleichen: secondo me, mi sembra, trovare, essere d'accordo.",
  related: ['a1-piacere', 'a2-essere-stare-avere'],
  sections: [
    {
      heading: 'Meinungen ausdrücken',
      body: "- **secondo me / per me / a mio parere** + Aussage: *Secondo me hai ragione.* Das ist der einfachste Weg.\n- **mi sembra / mi sembrano + Adjektiv** (sembrare funktioniert wie piacere): *Mi sembra interessante. · Mi sembrano noiosi.*\n- **trovare + Nomen + Adjektiv**: *Trovo questo film molto bello.*\n- **Che ne pensi di …? / Ti è piaciuto …?**: *Che ne pensi del film? Ti è piaciuto?*\n- **penso / credo di sì, di no**: Ich glaube ja / nein.\n- **penso / credo che** verlangt den Congiuntivo (*Penso che sia vero*) – das kommt auf B1. *sia* (ist) und *abbia* (hat) kannst du dir schon merken.\n- **Zustimmung:** *(sono) d'accordo · hai ragione · esatto · certo.*\n- **Widerspruch:** *non sono d'accordo · non credo · non è vero.*",
    },
    {
      heading: 'Bewerten & abstufen',
      body: "**Adjektive:** *fantastico, stupendo, ottimo, interessante, divertente ↔ noioso, pessimo, terribile, orribile, così così.*\n**Abstufung:** molto, abbastanza, un po', per niente (*non è per niente caro*), troppo.\n**bello oder buono?** *bello* = schön, gelungen (Film, Buch, Stadt, Reise) – *buono* = gut im Geschmack oder in der Qualität (Essen, Idee): *un bel film, una buona pizza.*",
      examples: [
        { it: "Il film mi è sembrato abbastanza noioso.", de: 'Der Film kam mir ziemlich langweilig vor.' },
        { it: 'Secondo me la città è bellissima, ma troppo cara.', de: 'Ich finde die Stadt wunderschön, aber zu teuer.' },
        { it: "– Questa zuppa è molto buona. – Sì, sono d'accordo.", de: '– Diese Suppe ist sehr lecker. – Ja, da stimme ich zu.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-opi-1', 'Ti ___ il libro? (Passato prossimo von piacere)', [['è piaciuto']]),
    gap('g-a2-opi-2', 'Questi musei mi ___ molto interessanti. (sembrare)', [['sembrano']]),
    gap('g-a2-opi-3', '___ me il corso è molto utile. (meiner Meinung nach)', [['Secondo', 'Per']]),
    gap('g-a2-opi-4', "– Questa pizza è buonissima. – Sì, sono d'___.", [['accordo']]),
    ch('g-a2-opi-5', '„Ich finde den Film nicht schön.“', ['Non trovo bello il film.', 'Non trovo bella il film.', 'Non sembro il film bello.', 'Il film non mi trovo bello.'], 0, 'trovare + Adjektiv; il film (m.) → bello.'),
    ch('g-a2-opi-6', 'Die Suppe schmeckt gut.', ['La zuppa è bene.', 'La zuppa è buona.', 'La zuppa ha buona.', "La zuppa c'è buona."], 1, 'Geschmack → essere buono/-a; „bene“ ist das Adverb.'),
    tr('g-a2-opi-7', 'Ich bin nicht einverstanden.', ["Non sono d'accordo"]),
    tr('g-a2-opi-8', 'Meiner Meinung nach hat er recht.', ['Secondo me ha ragione', 'Secondo me lui ha ragione', 'Per me ha ragione', 'A mio parere ha ragione', 'Ha ragione secondo me', 'Penso che abbia ragione', 'Credo che abbia ragione', 'Penso che lui abbia ragione', 'Credo che lui abbia ragione']),
  ],
};
