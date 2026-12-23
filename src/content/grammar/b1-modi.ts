import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const imperativo: GrammarTopic = {
  id: 'b1-imperativo', level: 'B1', title: 'Imperativ: bejahend, verneint, mit Pronomen',
  summary: 'Alle Formen des Imperativo, die Verneinung mit non + Infinitiv (tu) und die Stellung der Pronomen.',
  related: ['a2-imperativo-ricette', 'b1-pronomi-combinati', 'b1-congiuntivo-presente'],
  sections: [
    {
      heading: 'Übersicht',
      body: "- **tu** bejaht: -are → **-a** (*parla*), sonst wie Presente (*prendi, dormi, finisci*) · verneint: **non + Infinitiv** (*non parlare, non prendere*).\n- **noi** und **voi**: wie Presente, bejaht wie verneint (*parliamo, parlate · non parlate*).\n- **Lei**: immer Congiuntivo presente, bejaht wie verneint (*parli, prenda, finisca · non parli*). Sehr formell im Plural: *entrino, signori* – üblich ist **voi**.\n- **noi** bedeutet „lasst uns …“: *Mangiamo! · Andiamo!*\n\n**Unregelmäßige tu-Formen (bejaht):** *va' / vai, fa' / fai, da' / dai, sta' / stai, di', sii (essere), abbi (avere), sappi (sapere)*. voi: *siate, abbiate, sappiate*. Verneint bleibt es beim Infinitiv: *non dire, non fare, non andare, non essere, non avere.*",
      table: { head: ['', 'bejaht', 'verneint'], rows: [
        ['tu', 'scrivi', 'non scrivere'], ['Lei', 'scriva', 'non scriva'], ['noi', 'scriviamo', 'non scriviamo'], ['voi', 'scrivete', 'non scrivete'], ['Loro (sehr formell)', 'scrivano', 'non scrivano'],
      ] },
    },
    {
      heading: 'Pronomen: bei tu/noi/voi dran, bei Lei davor',
      body: "- **tu, noi, voi bejaht:** Pronomen werden **angehängt**: *Diglielo. · Compralo. · Siediti. · Alzatevi.* Die Betonung bleibt auf derselben Silbe (*còmpralo*), geschrieben wird aber kein Akzent.\n- **Verneint** (tu, noi, voi): angehängt **oder** davor: *Non dirmelo. / Non me lo dire.* Beim Infinitiv fällt das -e weg.\n- **Lei:** Pronomen stehen **immer vor** dem Verb: *Mi dica. · Si accomodi. · Non si preoccupi.*\n- **Einsilbige Formen** (*da', di', fa', sta', va'*) **verdoppeln** den Konsonanten des Pronomens: *dammi, dimmi, fallo, stammi, vacci*. Ausnahme **gli**: *digli, dagli.*\n- Reihenfolge: **indirekt vor direkt** (*me lo, te la*), *gli/le + lo → glielo*.",
      examples: [
        { it: 'Dimmelo subito, ma non dirlo a nessuno.', de: 'Sag es mir sofort, aber sag es niemandem.' },
        { it: 'Alzatevi, è tardi!', de: 'Steht auf, es ist spät!' },
        { it: 'Non raccontarmelo adesso, raccontamelo domani.', de: 'Erzähl es mir nicht jetzt, erzähl es mir morgen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-imv-1', 'Non ___ (parlare, tu) così in fretta.', [['parlare']]),
    gap('g-b1-imv-2', "___ (dire, tu) la verità. Ma non la ___ (dire, tu) a tutti.", [["Di'"], ['dire']]),
    gap('g-b1-imv-3', 'Non ___ (uscire, voi) senza giacca.', [['uscite']]),
    gap('g-b1-imv-4', '___ (sedersi, voi), per favore.', [['Sedetevi']]),
    gap('g-b1-imv-5', 'Das Buch: ___ (dare, tu, mi, lo) oggi!', [['Dammelo']], 'Verdopplung beachten.'),
    gap('g-b1-imv-6', 'Signora, non ___ ___ (preoccuparsi, Lei).', [['si'], ['preoccupi']]),
    ch('g-b1-imv-7', 'Verneinter Imperativ von „fare“ (tu):', ["Non fa'", 'Non fare', 'Non fai', 'Non faccia'], 1, 'tu verneint: non + Infinitiv.'),
    ch('g-b1-imv-8', 'Welche Form ist richtig? „Bring es uns!“ (tu)', ['Portacelo!', 'Portacilo!', 'Ce lo porta!', 'Portaloci!'], 0, 'ci + lo → ce lo, angehängt: portacelo.'),
    mt('g-b1-imv-9', 'Ordne bejahten und verneinten Imperativ (tu) zu.', [['vieni', 'non venire'], ['metti', 'non mettere'], ['esci', 'non uscire'], ['sii', 'non essere'], ["va'", 'non andare']]),
    tr('g-b1-imv-10', 'Sag es ihm nicht!', ['Non dirglielo', 'Non glielo dire']),
  ],
};

export const pronombresComb: GrammarTopic = {
  id: 'b1-pronomi-combinati', level: 'B1', title: 'Kombinierte Pronomen: me lo, te la, glielo, ce ne …',
  summary: 'Zwei Pronomen nebeneinander: Reihenfolge, mi → me, glielo in einem Wort, Stellung und Partizip.',
  related: ['a2-pronomi-diretti-indiretti', 'b1-imperativo'],
  sections: [
    {
      heading: 'Reihenfolge und Formen',
      body: "- Reihenfolge: **indirekt (oder reflexiv) vor direkt**: *me lo, te la, ve li*.\n- Vor lo/la/li/le/ne wird **-i zu -e**: *mi → me, ti → te, ci → ce, vi → ve, si → se*.\n- **gli und le → glie-**, mit dem zweiten Pronomen **zusammengeschrieben**: *Le do il libro → Glielo do.* · *Gli scrivo la lettera → Gliela scrivo.*\n- *glielo* kann also „es ihm, es ihr, es Ihnen, es ihnen“ heißen: bei Unklarheit **a + Person**: *Lo do **a lei**.*\n- Reflexiv + direktes Objekt: *Mi lavo le mani → Me le lavo.*\n- Mit **ne** (Menge, davon): *Ce ne sono tre. · Me ne dai uno? · Gliene parlo.*",
      table: { head: ['Satz', 'Mit zwei Pronomen'], rows: [
        ['Mia madre mi compra il regalo.', 'Mia madre **me lo** compra.'],
        ['Ti porto la valigia.', '**Te la** porto.'],
        ['Scrivo la lettera a Pietro.', '**Gliela** scrivo.'],
        ['Spiego gli esercizi agli studenti.', '**Glieli** spiego.'],
        ['Ci sono tre mele.', '**Ce ne** sono tre.'],
      ] },
    },
    {
      heading: 'Stellung und Partizip',
      body: "- Vor konjugierter Verbform: *Me lo dice.*\n- Am **Infinitiv/Gerundio angehängt** (oder vor dem Modalverb): *Voglio dirtelo* = *Te lo voglio dire. · Sto scrivendogliela* = *Gliela sto scrivendo.*\n- **Imperativo (tu, noi, voi):** angehängt (*Compramelo!*); **Lei** davor (*Me lo dica!*).\n- Im Passato prossimo richtet sich das **Partizip** nach lo/la/li/le/ne: *Mi ha dato le chiavi → Me le ha date.* Vor *ho, hai, ha …* werden *lo* und *la* zu **l'**: *Gliel'ho detto.*",
    },
  ],
  exercises: [
    gap('g-b1-pc-1', 'Mi presti la macchina? – Sì, ___ ___ presto subito.', [['te'], ['la']]),
    gap('g-b1-pc-2', 'Mando il pacco ad Anna domani. → ___ mando domani.', [['Glielo']]),
    gap('g-b1-pc-3', 'Do le chiavi ai miei genitori. → ___ do.', [['Gliele']]),
    gap('g-b1-pc-4', 'Voglio raccontarti il segreto. → Voglio raccontar___.', [['telo']]),
    gap('g-b1-pc-5', 'Si lava i denti. → ___ ___ lava.', [['Se'], ['li']]),
    ch('g-b1-pc-6', 'Welche Reihenfolge stimmt? „Er gibt sie mir.“ (la chiave)', ['La mi dà.', 'Me lo dà.', 'Me la dà.', 'Mi la dà.'], 2, 'la = la chiave (feminin); mi wird vor la zu me → Me la dà.'),
    tr('g-b1-pc-7', 'Ich schicke es ihnen morgen.', ['Glielo mando domani', 'Domani glielo mando', 'Glielo invio domani', 'Domani glielo invio', 'Glielo spedisco domani', 'Domani glielo spedisco', 'Lo mando loro domani']),
    ord('g-b1-pc-8', 'Erkläre es mir bitte noch einmal!', ['Spiegamelo', "un'altra", 'volta,', 'per', 'favore']),
  ],
};

export const indSubjOpinion: GrammarTopic = {
  id: 'b1-indicativo-vs-congiuntivo', level: 'B1', title: 'Indicativo oder Congiuntivo? Meinung, Zweifel, Wahrscheinlichkeit',
  summary: 'Sicheres Wissen → Indikativ, Meinung, Zweifel und Unsicherheit → Congiuntivo. Dazu die Ausdrücke für Wahrscheinlichkeit und Hypothese.',
  related: ['b1-congiuntivo-presente', 'b1-congiuntivo-desideri-emozioni', 'a2-opinione-valutazione'],
  sections: [
    {
      heading: 'Grundregel',
      body: 'Gibst du die Information als **Tatsache oder sicheres Wissen**, nimmst du den **Indikativ**. Äußerst du eine **persönliche Meinung, einen Zweifel oder eine Möglichkeit**, nimmst du den **Congiuntivo** – auch wenn der Satz bejaht ist (*Penso che sia vero*).',
      table: { head: ['Indikativ (Tatsache)', 'Congiuntivo (Meinung / Zweifel)'], rows: [
        ['So che viene.', 'Credo che venga.'],
        ['Sono sicuro che ha ragione.', 'Non sono sicuro che abbia ragione.'],
        ['È vero che costa molto.', 'Non è vero che costi molto.'],
        ['È chiaro che piove.', 'Sembra che piova.'],
        ['Ho visto che arrivano tardi.', 'Ho paura che arrivino tardi.'],
        ['Secondo me è buono.', 'Penso che sia buono.'],
        ['Dice che è malato.', 'Dubito che sia malato.'],
        ['Forse è malato.', 'Può darsi che sia malato.'],
      ] },
    },
    {
      heading: 'Wahrscheinlichkeit und Hypothese',
      body: "- **Immer Congiuntivo:** *è probabile che, è possibile che, può darsi che, è impossibile che, si dice che* (Gerücht), *sembra / pare che.*\n- **Immer Indikativ:** *forse, probabilmente, sicuramente, secondo me, magari* (= vielleicht), *so che, è chiaro che, è evidente che.*\n- **Futuro** drückt ebenfalls eine Vermutung aus: *Sarà a casa.*\n- **Umgangssprache:** Nach *credo / penso che* hörst du oft den Indikativ (*Penso che è vero*). In gepflegter Sprache und in Prüfungen gilt: Congiuntivo.",
      examples: [
        { it: 'Forse stasera andiamo al cinema.', de: 'Vielleicht gehen wir heute Abend ins Kino.' },
        { it: 'È probabile che domani piova.', de: 'Es wird wahrscheinlich morgen regnen.' },
        { it: 'Secondo me ha ragione. / Penso che abbia ragione.', de: 'Meiner Meinung nach hat er recht. / Ich denke, dass er recht hat.' },
        { it: "Non credo che l'esame sia difficile.", de: 'Ich glaube nicht, dass die Prüfung schwer ist.' },
      ],
    },
    {
      heading: 'Achtung: Subjektgleichheit',
      body: 'Ist das Subjekt in beiden Teilen gleich, steht **di + Infinitiv**: *Penso **di avere** ragione* (Ich denke, dass ich recht habe). Verschiedene Subjekte → *che* + Congiuntivo: *Penso che tu **abbia** ragione.*',
    },
  ],
  exercises: [
    gap('g-b1-ivs-1', 'So che Marta ___ (avere) ragione.', [['ha']]),
    gap('g-b1-ivs-2', 'Credo che Marta ___ (avere) ragione.', [['abbia']]),
    gap('g-b1-ivs-3', 'Forse domani ___ (fare) bello.', [['fa', 'farà']]),
    gap('g-b1-ivs-4', 'È probabile che loro ___ (arrivare) tardi.', [['arrivino']]),
    gap('g-b1-ivs-5', 'Può darsi che tu ___ (potere) venire alla festa.', [['possa']]),
    gap('g-b1-ivs-6', 'Dubito che ___ (essere) vero.', [['sia']]),
    gap('g-b1-ivs-7', 'È chiaro che noi ___ (avere) bisogno di più tempo.', [['abbiamo']]),
    ch('g-b1-ivs-8', 'Welcher Satz ist korrekt?', ['Forse venga domani.', 'Forse viene domani.', 'È probabile che viene domani.', 'So che venga domani.'], 1),
    tr('g-b1-ivs-9', 'Ich glaube nicht, dass er kommt.', ['Non credo che (lui) venga', 'Non penso che (lui) venga', 'Credo che (lui) non venga', 'Penso che (lui) non venga']),
    tr('g-b1-ivs-10', 'Vielleicht regnet es morgen.', ['Forse domani piove', 'Forse domani pioverà', 'Domani forse piove', 'Domani forse pioverà', 'Forse piove domani', 'Forse pioverà domani', 'Può darsi che domani piova', 'Può darsi che piova domani', 'Magari domani piove']),
  ],
};

export const subjDeseos: GrammarTopic = {
  id: 'b1-congiuntivo-desideri-emozioni', level: 'B1', title: 'Congiuntivo: Wunsch, Bitte, Gefühl und Wertung',
  summary: 'Nach Verben des Wollens und Fühlens sowie nach Wertungen wie „è importante che“ steht der Congiuntivo.',
  related: ['b1-indicativo-vs-congiuntivo', 'b1-congiuntivo-presente', 'b1-congiuntivo-congiunzioni'],
  sections: [
    {
      heading: 'Einfluss: ich will, dass du …',
      body: "**volere, desiderare, preferire, sperare, aspettare, lasciare, esigere, pretendere + che + Congiuntivo** – wenn das Subjekt des Hauptsatzes ein **anderes** ist als im Nebensatz.\n- *Voglio che tu venga.* (ich – du)\n- *Mia madre preferisce che io resti a casa.*\n- Gleiches Subjekt → **Infinitiv**: *Voglio venire. · Spero **di** venire.*\n- **chiedere, consigliare, dire, permettere, proibire, vietare** + **a qualcuno di + Infinitiv** ist der übliche Weg: *Ti consiglio di riposare. · Mi chiede di aiutarla.* Mit *che* steht der Congiuntivo: *Chiede che tutti siano puntuali.*",
    },
    {
      heading: 'Gefühle und Wertungen',
      body: "- **Gefühl:** *sono contento che, mi piace che, mi dà fastidio che, mi dispiace che, ho paura che, temo che, spero che.*\n- **Wertung:** *è importante / necessario / bello / strano / normale / un peccato / incredibile che + Congiuntivo* · **bisogna che, basta che, è ora che**\n- **Aber Indikativ**, wenn es um Wahrheit geht: *è vero / è ovvio / è evidente / è chiaro che + Indikativ.*\n- **Wunsch als Ausruf:** *Che tu sia felice! · Che Dio ti benedica! · Speriamo bene!* **magari** + Congiuntivo imperfetto („wenn doch …“) lernst du auf B2.",
      examples: [
        { it: 'Sono contento che tu sia qui.', de: 'Ich freue mich, dass du hier bist.' },
        { it: 'È importante che tu parli con lui.', de: 'Es ist wichtig, dass du mit ihm sprichst.' },
        { it: 'I miei genitori vogliono che io studi medicina.', de: 'Meine Eltern wollen, dass ich Medizin studiere.' },
        { it: 'È vero che fa molto caldo.', de: 'Es stimmt, dass es sehr heiß ist.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-sd-1', 'Voglio che tu ___ (venire) con me.', [['venga']]),
    gap('g-b1-sd-2', 'Il mio capo preferisce che noi ___ (lavorare) di mattina.', [['lavoriamo']]),
    gap('g-b1-sd-3', 'Desidero che tu ___ (leggere) questo libro.', [['legga']]),
    gap('g-b1-sd-4', 'Sono contento che loro ___ (stare) bene.', [['stiano']]),
    gap('g-b1-sd-5', 'È necessario che io ___ (fare) la spesa.', [['faccia']]),
    gap('g-b1-sd-6', 'È vero che lei ___ (cucinare) molto bene.', [['cucina']]),
    ch('g-b1-sd-7', '„Ich will gehen.“ (gleiches Subjekt)', ['Voglio che vado.', 'Voglio andare.', 'Voglio che andare.', 'Voglio di andare.'], 1),
    ch('g-b1-sd-8', 'Wähle: Mia madre vuole che io ___ di più.', ['mangio', 'mangi', 'mangiare', 'mangiavo'], 1, 'volere che + Congiuntivo: che io mangi.'),
    tr('g-b1-sd-9', 'Ich will, dass du mir hilfst.', ['Voglio che (tu) mi aiuti', 'Voglio che (tu) mi dia una mano']),
    tr('g-b1-sd-10', 'Es ist schade, dass du nicht kommst.', ['È un peccato che (tu) non venga', 'Peccato che (tu) non venga']),
  ],
};

export const subjConectores: GrammarTopic = {
  id: 'b1-congiuntivo-congiunzioni', level: 'B1', title: 'Congiuntivo nach Konjunktionen: perché, prima che, benché, purché …',
  summary: 'Wann Konjunktionen den Congiuntivo verlangen: Zweck, Zeit davor, Gegensatz, Bedingung – und wann nicht.',
  related: ['b1-congiuntivo-presente', 'b1-indicativo-vs-congiuntivo', 'b2-congiuntivo-subordinate'],
  sections: [
    {
      heading: 'Immer Congiuntivo',
      body: "- **perché** (= damit), formeller **affinché**: *Ti chiamo perché tu mi aiuti.* (Gleiches Subjekt: *per + Infinitiv* – *Studio per superare l'esame.*)\n- **prima che** (bevor), **senza che** (ohne dass): *Chiamami prima che lui arrivi.* (Gleiches Subjekt: *prima di / senza + Infinitiv* – *Chiamami prima di uscire.*)\n- **a meno che (non)** (es sei denn), **purché / a condizione che / a patto che** (vorausgesetzt, dass): *Vengo, purché non piova.*\n- **benché / sebbene / nonostante** (obwohl): *Benché sia tardi, resto ancora un po'.*",
    },
    {
      heading: 'Zeitpunkt: quando, appena → Indikativ',
      body: "**quando, appena, dopo che, mentre, ogni volta che** stehen immer mit **Indikativ** – auch für die Zukunft (dann Futuro oder Presente).\n- Zukunft: *Quando arriverai, chiamami.*\n- Gewohnheit: *Quando arrivo, saluto sempre.*\n- Vergangenheit: *Quando sono arrivato, erano già lì.*\n\n**finché (non)** = bis: meist Indikativ, für Zukünftiges auch Congiuntivo: *Aspetta finché non torno / torni io.*",
      table: { head: ['Konjunktion', 'Modus', 'Beispiel'], rows: [
        ['prima che', 'Congiuntivo', 'Esco prima che piova.'],
        ['appena', 'Indikativ', 'Appena lo so, ti avviso.'],
        ['perché = damit', 'Congiuntivo', 'Lo ripeto perché tu capisca.'],
        ['perché = weil', 'Indikativ', 'Lo ripeto perché non hai capito.'],
      ] },
    },
    {
      heading: 'anche se oder benché? Und unbekannte Dinge',
      body: "- **anche se + Indikativ** = obwohl: *Anche se piove, esco.*\n- **benché / sebbene / nonostante + Congiuntivo** = obwohl, gleiche Bedeutung: *Benché piova, esco.*\n- **Relativsatz mit unbekanntem Bezug** → Congiuntivo: *Cerco una casa che abbia la terrazza.* (irgendeine) vs. *Ho una casa che ha la terrazza.* (konkret)",
      examples: [
        { it: 'Finiamo prima che arrivino gli ospiti.', de: 'Lass uns fertig werden, bevor die Gäste kommen.' },
        { it: 'Ho bisogno di una persona che parli tedesco.', de: 'Ich brauche jemanden, der Deutsch spricht.' },
        { it: 'Te lo spiego perché tu lo capisca.', de: 'Ich erkläre es dir, damit du es verstehst.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-sc-1', 'Te lo spiego perché tu lo ___ (capire). (damit)', [['capisca']]),
    gap('g-b1-sc-2', 'Torniamo a casa prima che ___ (fare) buio.', [['faccia']]),
    gap('g-b1-sc-3', 'Ogni volta che ___ (avere, io) tempo, vado in palestra. (Gewohnheit)', [['ho']]),
    gap('g-b1-sc-4', 'Benché ___ (essere) stanco, Paolo continua a lavorare.', [['sia']]),
    gap('g-b1-sc-5', 'Vengo alla festa, a meno che io non ___ (stare) male.', [['stia']]),
    gap('g-b1-sc-6', 'Cerco un albergo che ___ (avere) la piscina.', [['abbia']]),
    ch('g-b1-sc-7', '„Ruf mich an, bevor er geht.“', ['Chiamami prima che lui va via.', 'Chiamami prima che lui vada via.', 'Chiamami prima di lui andare via.', 'Chiamami prima lui vada via.'], 1),
    ch('g-b1-sc-8', 'Sebbene ___, usciamo lo stesso.', ['piove', 'piova', 'pioverà', 'piovere'], 1, 'sebbene → immer Congiuntivo (aber: anche se piove).'),
    tr('g-b1-sc-9', 'Sobald ich es weiß, sage ich es dir.', ['Appena lo so, te lo dico', 'Appena lo saprò, te lo dirò', 'Appena lo saprò, te lo dico', 'Te lo dico appena lo so', 'Te lo dirò appena lo saprò', 'Non appena lo so, te lo dico', 'Non appena lo saprò, te lo dirò']),
    tr('g-b1-sc-10', 'Ich lerne, um die Prüfung zu bestehen.', ["Studio per superare l'esame", "Studio per passare l'esame"]),
  ],
};
