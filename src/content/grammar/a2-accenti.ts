import type { GrammarTopic } from '../../types';
import { ch, gap, mt } from './a2-helpers';

/** Akzente und Apostroph – die häufigste Fehlerquelle beim Schreiben. */
export const acentosVerbos: GrammarTopic = {
  id: 'a2-accenti-apostrofo', level: 'A2', title: 'Akzente & Apostroph',
  summary: "Wo ein Akzent stehen muss (è, dà, lì, perché, parlerò), wo nicht (so, fa, va, qui) – und wann ein Apostroph kommt: un'amica, l'ho, po', va'.",
  related: ['a1-aussprache', 'b1-accentazione', 'a2-futuro', 'a2-imperativo-ricette'],
  sections: [
    {
      heading: 'Kurze Wörter: Der Akzent ändert die Bedeutung',
      body: "Einsilbige Wörter haben normalerweise **keinen** Akzent: *so, sa, do, fa, va, sto, sta, qui, qua, su, tre.* Einige tragen ihn aber, damit man sie von einem gleich klingenden Wort unterscheiden kann:\n- *è* (ist) ↔ *e* (und)\n- *dà* (er/sie gibt) ↔ *da* (von, seit, bei)\n- *lì, là* (dort) ↔ *li, la* (Pronomen/Artikel)\n- *sì* (ja) ↔ *si* (sich, man)\n\nAuch *può, più, già, giù* und *ciò* schreibt man immer mit Akzent.",
      table: { head: ['mit Akzent', 'Bedeutung', 'ohne Akzent', 'Bedeutung'], rows: [['è', 'ist', 'e', 'und'], ['dà', 'gibt', 'da', 'von, seit, bei'], ['lì', 'dort', 'li', 'sie (Pronomen, m. Pl.)'], ['sì', 'ja', 'si', 'sich, man'], ['né', 'weder, noch', 'ne', 'davon'], ['sé', 'sich (selbst)', 'se', 'wenn, falls'], ['tè', 'Tee', 'te', 'dich']] },
      examples: [{ it: 'Marta è italiana e abita lì.', de: 'Marta ist Italienerin und wohnt dort.' }, { it: 'Mi dà il libro da leggere.', de: 'Er gibt mir das Buch zum Lesen.' }],
    },
    {
      heading: 'Akzent am Wortende',
      body: "Hat ein Wort mehrere Silben und liegt die Betonung auf dem **letzten Vokal**, ist der Akzent Pflicht: *città, università, lunedì, caffè, così, però.*\n- **Futur:** 1. und 3. Person Singular: *parlerò, parlerà* – alle anderen Formen ohne: *parlerai, parleremo.*\n- **Wochentage** auf *-dì*: *lunedì, martedì, mercoledì, giovedì, venerdì* – aber *sabato, domenica.*\n- **è oder é?** Offenes e mit Gravis: *è, caffè, tè, cioè.* Geschlossenes e mit Akut: *perché, né, sé, poiché* und Zahlen auf -tré: *ventitré.*\n- **a, i, o, u** bekommen am Wortende immer den Gravis: *à, ì, ò, ù.*",
      table: { head: ['Gruppe', 'mit Akzent', 'ohne Akzent'], rows: [['Futuro', 'parlerò, parlerà', 'parlerai, parleremo, parlerete, parleranno'], ['Nomen', 'città, caffè, libertà', 'casa, dottore'], ['e am Ende', 'perché, ventitré (é) · è, cioè, tè (è)', 'tre, me, che'], ['Verben (einsilbig)', 'è, dà, può', 'so, sa, do, fa, va, sta, ho, ha']] },
    },
    {
      heading: 'Apostroph: Ein Vokal fällt weg',
      body: "Vor einem Vokal verlieren viele kurze Wörter ihren Endvokal – dafür steht ein Apostroph, **ohne** Leerzeichen danach:\n- **lo / la → l'**: *l'amico, l'acqua, l'ho visto*\n- **una → un'**: *un'amica, un'ora.* Männlich steht *un* ohne Apostroph: *un amico, un anno.*\n- **ci → c'** vor e/è: *c'è, c'era, c'erano*\n- **dove, come → dov', com'**: *dov'è? com'era?*\n- **Artikel mit Präposition**: *nell'armadio, all'università, dell'olio*\n\n**Ausnahme:** *qual è* schreibt man **ohne** Apostroph.",
    },
    {
      heading: "Apostroph: Eine Silbe fällt weg (po', va', fa')",
      body: "Manche Wörter sind am Ende gekürzt. Hier steht ein **Apostroph**, kein Akzent:\n- *poco* → **po'**: *un po' di pane*\n- **Imperativ (tu)**: *vai → **va'**, fai → **fa'**, dai → **da'**, stai → **sta'**.* Beide Formen sind richtig. Bei *dire* gibt es nur **di'**.\n\nHängt man ein Pronomen an, verschwindet der Apostroph, und der Konsonant verdoppelt sich:\n- *da' + mi → dammi · fa' + lo → fallo · di' + lo → dillo · va' + ci → vacci*\n- außer bei **gli**: *dagli, digli, fagli.*",
      examples: [{ it: "Va' a casa e riposati un po'!", de: 'Geh nach Hause und ruh dich ein bisschen aus!' }, { it: "Di' la verità! Dimmi tutto!", de: 'Sag die Wahrheit! Sag mir alles!' }],
    },
  ],
  exercises: [
    gap('g-a2-acv-1', 'Mia sorella ___ (essere) molto simpatica.', [['è']], 'lei, Presente', 'è (ist) mit Akzent; „e“ ohne Akzent heißt „und“.'),
    gap('g-a2-acv-2', 'Domani io ___ (parlare) con il direttore.', [['parlerò']], 'io, Futuro', 'Futur, 1. Person Singular: betontes -ò am Ende.'),
    gap('g-a2-acv-3', 'Paolo non ___ (sapere) nuotare.', [['sa']], undefined, 'sa ist einsilbig und eindeutig → kein Akzent.'),
    gap('g-a2-acv-4', 'Ogni giorno la nonna ___ (dare) da mangiare al gatto.', [['dà']], 'Presente', 'dà (gibt) ↔ da (Präposition).'),
    gap('g-a2-acv-5', 'Vorrei un ___ di zucchero nel caffè.', [["po'"]], 'ein bisschen', "po' ist die Kurzform von poco → Apostroph, kein Akzent."),
    gap('g-a2-acv-6', 'Domani Giulia ___ (partire) per Torino.', [['partirà']], 'Futuro'),
    gap('g-a2-acv-7', 'Non vengo ___ sono stanco.', [['perché']], 'weil', 'perché mit é (geschlossenes e).'),
    ch('g-a2-acv-8', 'Welche Schreibung ist richtig? „Was ist dein Problem?“', ["Qual'è il tuo problema?", 'Qual è il tuo problema?', 'Qual e il tuo problema?', 'Quale é il tuo problema?'], 1, 'qual è wird immer ohne Apostroph geschrieben.'),
    gap('g-a2-acv-9', "Sabato ho incontrato ___amica di Bologna.", [["un'"]], 'unbestimmter Artikel', "una + Vokal → un' (weiblich mit Apostroph)."),
    gap('g-a2-acv-10', 'Mi serve il sale. ___ (dare, tu + mi) il sale, per favore!', [['Dammi']], 'Imperativ + Pronomen', "da' + mi → dammi: Apostroph weg, Konsonant doppelt."),
    gap('g-a2-acv-11', '___ (andare, tu) a letto, è tardi!', [["Va'", 'Vai']], 'Imperativ', "va' (mit Apostroph) oder vai."),
    ch('g-a2-acv-12', 'Welche Form braucht einen Akzent?', ['parleremo', 'parlera', 'parlerai', 'parleranno'], 1, 'parlerà: 3. Person Singular Futur, betonter Endvokal.'),
    mt('g-a2-acv-13', 'Ordne zu.', [['è', 'ist'], ['e', 'und'], ['dà', 'er/sie gibt'], ["da'", 'gib! (Imperativ)']]),
    gap('g-a2-acv-14', 'Le chiavi sono ___, sul tavolo.', [['lì', 'là']], 'dort', 'lì/là (dort) mit Akzent; li/la sind Pronomen.'),
  ],
};
