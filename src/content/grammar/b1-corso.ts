import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const perifrasis: GrammarTopic = {
  id: 'b1-perifrasi', level: 'B1', title: 'Verbalperiphrasen: stare per, continuare a, smettere di, avere appena …',
  summary: 'Verb + (Präposition) + Infinitiv/Gerundio: kurz davor sein, Beginn, Fortsetzung, Abschluss, Gewohnheit, Verlauf.',
  related: ['a2-gerundio', 'c1-perifrasi-avanzate'],
  sections: [
    {
      heading: 'Mit Infinitiv',
      body: "- **stare per** + Inf. = **kurz davor sein**, gleich etwas tun: *Il treno sta per partire.*\n- **cominciare a / iniziare a** + Inf. = **anfangen**: *Ha cominciato a piovere.*\n- **mettersi a** + Inf. = (plötzlich) **anfangen**: *Si è messo a piangere.*\n- **continuare a** + Inf. = **weiterhin** tun: *Continua a nevicare.*\n- **smettere di** + Inf. = mit etwas **aufhören**: *Voglio smettere di fumare.*\n- **finire di** + Inf. = etwas **fertig** tun: *Ho finito di mangiare.*\n- **tornare a** + Inf. = etwas **wieder** tun: *È tornato a vivere a Bari.* Im Alltag oft *di nuovo* oder die Vorsilbe **ri-**: *rifare, rileggere, rivedere.*\n- **essere solito** + Inf. = etwas **gewöhnlich** tun (eher schriftlich): *Mio nonno era solito alzarsi alle cinque.*",
    },
    {
      heading: 'Mit Gerundio und Partizip',
      body: "- **avere / essere appena** + Partizip = **gerade eben** getan haben: *Carlo è appena uscito.*\n- **stare** + Gerundio = **gerade dabei sein**: *Sto cucinando.* · Vergangenheit: *Stavo cucinando.*\n- **andare** + Gerundio = **nach und nach** (eher schriftlich): *La situazione va migliorando.*\n- **finire per** + Inf. (auch: *finire con il*) = **schließlich** doch: *Ha finito per accettare.*\n- **seit …**: Presente + **da**: *Studio qui da un anno.* oder **è / sono … che**: *Sono due giorni che non dormo.*",
      examples: [
        { it: 'Sono appena arrivato a casa; non ho ancora cenato.', de: 'Ich bin gerade nach Hause gekommen; ich habe noch nicht gegessen.' },
        { it: 'Stavo per uscire quando è squillato il telefono.', de: 'Ich wollte gerade gehen, als das Telefon klingelte.' },
        { it: 'Sono tre settimane che non vedo i miei amici.', de: 'Ich habe meine Freunde seit drei Wochen nicht gesehen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-pe-1', "Mio fratello ha ___ ___ fumare l'anno scorso. (aufhören)", [['smesso'], ['di']]),
    gap('g-b1-pe-2', "Nonostante la pioggia, i ragazzi ___ ___ giocare. (weiterhin)", [['continuano'], ['a']]),
    gap('g-b1-pe-3', "Il treno è ___ partito; l'abbiamo perso per un minuto. (gerade eben)", [['appena']]),
    gap('g-b1-pe-4', 'Presto, il film ___ ___ cominciare! (gleich)', [['sta'], ['per']]),
    gap('g-b1-pe-5', "Aspettiamo l'autobus ___ due ore. (seit)", [['da']]),
    gap('g-b1-pe-6', 'Non disturbarlo, sta ___ (studiare).', [['studiando']]),
    ch('g-b1-pe-7', '„Ich habe seit drei Tagen nicht geschlafen.“', ['Sono tre giorni che non dormo.', 'Sono tre giorni che dormo.', 'Smetto di dormire tre giorni.', 'Sto per dormire tre giorni.'], 0),
    mt('g-b1-pe-8', 'Ordne zu.', [['stare per', 'gleich etwas tun'], ['continuare a', 'weiterhin tun'], ['smettere di', 'aufhören'], ['finire di', 'fertig tun'], ['mettersi a', 'plötzlich anfangen']]),
    tr('g-b1-pe-9', 'Ich bin gerade (eben) angekommen.', ['Sono appena arrivato', 'Sono appena arrivata']),
  ],
};

export const conectores: GrammarTopic = {
  id: 'b1-connettivi', level: 'B1', title: 'Konnektoren & Zeitangaben: siccome, perché, anche se, quindi, da quando …',
  summary: 'Gründe, Folgen, Gegensätze und Zeitbezüge verbinden – die Werkzeuge für zusammenhängendes Erzählen.',
  related: ['a2-tempo-fa-da-per', 'b2-connettivi', 'b1-congiuntivo-congiunzioni'],
  sections: [
    {
      heading: 'Grund, Folge, Gegensatz',
      body: "- **perché** (weil) steht in der Satzmitte: *Non vengo perché sono stanco.*\n- **siccome / dato che / visto che** (da) steht meist **am Satzanfang**: *Siccome sono stanco, non vengo.* (**poiché** ist formeller)\n- **è che …** (Entschuldigung, mündlich): *– Perché non sei venuto? – È che stavo male.*\n- **quindi / perciò / così / per questo / dunque** = Folge: *Stavo male, quindi non sono andato a lezione.*\n- **anche se** + Indikativ (obwohl), **però / tuttavia** (jedoch), **ma** (aber): *Il film è bello, però è lungo.*\n- **ma / bensì** nach Verneinung = sondern: *Non è tedesco, ma austriaco.* (**bensì** ist formell)",
    },
    {
      heading: 'Zeitbezüge',
      body: "- **da** + Zeitpunkt oder Zeitraum (mit Presente!): *dal 2010 · da due anni* · **da quando** + Verb: *da quando è tornato*\n- Erzählen: **prima, poi, dopo, più tardi, alla fine, all'improvviso, in quel momento, mentre**\n- Rückblick/Erzählung in der Vergangenheit: **quel giorno, la settimana prima, il giorno dopo, la mattina seguente, due giorni prima / dopo**",
      examples: [
        { it: 'Siccome non avevo soldi, non sono andato in vacanza.', de: 'Da ich kein Geld hatte, fuhr ich nicht in Urlaub.' },
        { it: 'Non lo vedo da quando si è trasferito.', de: 'Ich habe ihn nicht gesehen, seit er umgezogen ist.' },
        { it: 'Pioveva forte; siamo usciti lo stesso.', de: 'Es regnete stark; wir sind trotzdem rausgegangen.' },
      ],
    },
  ],
  exercises: [
    ch('g-b1-cn-1', '___ non avevo tempo, non ti ho chiamato.', ['Però', 'Siccome', 'Quindi', 'Tuttavia'], 1, 'Grund am Satzanfang: siccome.'),
    gap('g-b1-cn-2', "Ho perso l'autobus, ___ sono arrivato tardi. (also)", [['quindi', 'perciò', 'così', 'per questo', 'dunque']]),
    gap('g-b1-cn-3', 'Vivo a Roma ___ 2018.', [['dal']], undefined, 'da + il = dal (vor Jahreszahlen steht der Artikel).'),
    gap('g-b1-cn-4', "Non l'ho più vista ___ ___ abbiamo finito il corso. (seit)", [['da'], ['quando']]),
    gap('g-b1-cn-5', 'Suono il pianoforte ___ dieci anni.', [['da']]),
    ch('g-b1-cn-6', 'Non è tedesco, ___ austriaco.', ['però', 'ma', 'anche se', 'siccome'], 1, 'Nach Verneinung heißt „sondern“ ma (formell: bensì).'),
    ch('g-b1-cn-7', "Ha studiato molto; ___, non ha superato l'esame.", ['perciò', 'tuttavia', 'siccome', 'quindi'], 1),
    tr('g-b1-cn-8', 'Da es regnete, sind wir zu Hause geblieben.', ['Siccome pioveva, siamo rimasti a casa', 'Siccome pioveva, siamo rimaste a casa', 'Siccome pioveva, siamo restati a casa', 'Dato che pioveva, siamo rimasti a casa', 'Dato che pioveva, siamo rimaste a casa', 'Visto che pioveva, siamo rimasti a casa', 'Visto che pioveva, siamo rimaste a casa', 'Poiché pioveva, siamo rimasti a casa']),
  ],
};

export const siCondiciones: GrammarTopic = {
  id: 'b1-se-condizioni', level: 'B1', title: 'Reale Bedingungen: se + Presente/Futuro, dipende se, quando + Futuro',
  summary: 'Was passiert, wenn …? Reale Bedingungen mit se und die Abgrenzung zu quando.',
  related: ['b1-futuro-semplice', 'b2-periodo-ipotetico', 'b1-congiuntivo-congiunzioni'],
  sections: [
    {
      heading: 'se + Presente oder Futuro',
      body: "**Se + Indikativ**, Hauptsatz im **Presente, Futuro oder Imperativo**.\n- *Se ho tempo, vado al cinema.* (allgemein/Gewohnheit)\n- *Se piove, non esco.* / *Se pioverà, non uscirò.* (Zukunft)\n- *Se hai fame, mangia qualcosa.* (Rat)\n\n**Futuro nach se ist erlaubt** – dann steht auch der Hauptsatz im Futuro: *Se verrai, ti farò vedere la città.* Im Alltag genügt das Presente.\n**Nie Condizionale oder Congiuntivo presente nach diesem se!** Falsch: *~~Se pioverebbe~~ / ~~Se piova~~*.\n**Dipende se …** = es hängt davon ab, ob: *– Vieni? – Dipende se finisco presto.*\n**se** als indirekte Frage („ob“): *Non so se viene.*",
    },
    {
      heading: 'se oder quando?',
      body: "- **se** = falls (unsicher, ob es passiert): *Se mi chiama, glielo dico.*\n- **quando / appena** = wenn/sobald (sicher, nur die Zeit ist offen). Für die Zukunft steht **Futuro** (umgangssprachlich Presente), **kein Congiuntivo**: *Quando mi chiamerà, glielo dirò.*",
      examples: [
        { it: 'Se non cambiamo le nostre abitudini, molte specie scompariranno.', de: 'Wenn wir unsere Gewohnheiten nicht ändern, werden viele Arten verschwinden.' },
        { it: 'Quando avrò tempo, verrò a trovarti.', de: 'Wenn ich Zeit habe, komme ich dich besuchen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-si-1', 'Se domani ___ (piovere), non andremo in spiaggia.', [['piove', 'pioverà']]),
    gap('g-b1-si-2', 'Se hai freddo, ___ (mettersi, tu) la giacca.', [['mettiti']]),
    gap('g-b1-si-3', "Se studi, ___ (superare, tu) l'esame.", [['superi', 'supererai']]),
    gap('g-b1-si-4', "Quando ___ (finire, io) l'università, viaggerò in Asia.", [['finirò', 'avrò finito', 'finisco']]),
    ch('g-b1-si-5', 'Welcher Satz ist falsch?', ['Se viene, la chiamo.', 'Se verrebbe, la chiamo.', 'Quando verrà, la chiamerò.', 'Se verrà, la chiamerò.'], 1, 'Nach se steht nie das Condizionale.'),
    ch('g-b1-si-6', '– Vieni alla festa? – ___ se mi sento meglio.', ['Dipende', 'Dipendo', 'Quando', 'Anche'], 0),
    tr('g-b1-si-7', 'Wenn du Zeit hast, ruf mich an.', ['Se hai tempo, chiamami', 'Se hai tempo, telefonami', 'Se hai tempo, fammi uno squillo', 'Quando hai tempo, chiamami', 'Quando hai tempo, telefonami', 'Chiamami se hai tempo', 'Chiamami quando hai tempo']),
  ],
};

export const impersonal: GrammarTopic = {
  id: 'b1-si-impersonale', level: 'B1', title: 'Unpersönliche Sätze: si, ci si, la gente, tutti, la maggior parte',
  summary: 'Das deutsche „man“: si + 3. Person, die 3. Person Plural und Mengenausdrücke mit der richtigen Verbform.',
  related: ['b2-passivo', 'a2-imperativo-ricette'],
  sections: [
    {
      heading: 'Möglichkeiten für „man“',
      body: "- **si + Verb (3. Person):** *In Italia si cena tardi.* Mit Objekt richtet sich das Verb nach ihm: *Si affitta una camera. · Si affittano camere.* (si passivante)\n- Reflexive Verben: „si si“ ist unmöglich → **ci si**: *In vacanza ci si alza tardi.*\n- Adjektive und Nomen nach *si è* stehen im **Plural**: *Quando si è stanchi, si sbaglia di più.*\n- **3. Person Plural** ohne Subjekt (unbestimmte „sie“): *Dicono che domani nevicherà. · Bussano alla porta.*\n- **uno** (mündlich): *Uno si abitua a tutto.*\n- **la gente + Singular**: *La gente mangia molto pane.*\n- **tu** generisch (mündlich): *Se studi, impari.*",
    },
    {
      heading: 'Mengenausdrücke',
      body: "- **tutti** (alle) + **Plural**: *Tutti hanno il cellulare.* · **ognuno** (jeder) + **Singular**: *Ognuno ha i suoi gusti.*\n- **la maggior parte di + Plural** → Verb im Singular oder Plural möglich: *La maggior parte dei miei amici vive / vivono a Milano.*\n- **nessuno** + Singular; vor dem Verb ohne *non*, danach mit *non*: *Nessuno lo sa. · Non lo sa nessuno.*\n- Prozent (mit Artikel): *Il 60% degli italiani vive in città.*",
      examples: [
        { it: 'In questo ristorante si mangia molto bene.', de: 'In diesem Restaurant isst man sehr gut.' },
        { it: 'Si cercano camerieri con esperienza.', de: 'Kellner mit Erfahrung gesucht.' },
        { it: "Dicono che l'esame sarà difficile.", de: 'Man sagt, die Prüfung wird schwer.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-im-1', 'In Germania ___ (cenare) presto. (man)', [['si cena']]),
    gap('g-b1-im-2', '___ ___ (affittare) camere. (Schild, Plural)', [['Si'], ['affittano']]),
    gap('g-b1-im-3', 'Tutti ___ (sapere) che è vero.', [['sanno']]),
    gap('g-b1-im-4', '___ (dire, loro) che pioverà. (man sagt)', [['Dicono']]),
    gap('g-b1-im-5', "D'estate ___ ___ (alzarsi) presto. (man, reflexiv)", [['ci'], ['si alza']], undefined, 'Statt „si si alza“ → ci si alza.'),
    ch('g-b1-im-6', 'Welcher Satz ist korrekt?', ['Si vende macchine usate.', 'Si vendono macchine usate.', 'Si vendiamo macchine usate.', 'Vendono si macchine usate.'], 1),
    tr('g-b1-im-7', 'Hier spricht man Italienisch.', ["Qui si parla (l')italiano", 'Qui si parla in italiano', 'Si parla italiano qui', 'Si parla italiano']),
  ],
};

export const estiloIndirecto: GrammarTopic = {
  id: 'b1-discorso-indiretto', level: 'B1', title: 'Indirekte Rede: Aussagen, Fragen, Aufforderungen',
  summary: 'Was jemand gesagt hat, wiedergeben – mit Zeitverschiebung, Pronomenwechsel und di + Infinitiv bei Aufforderungen.',
  related: ['b1-condizionale', 'b1-trapassato-prossimo', 'b1-congiuntivo-desideri-emozioni'],
  sections: [
    {
      heading: 'Einleitungsverb im Presente',
      body: "Wenn das Einleitungsverb im **Presente** steht (*dice che*), bleiben die Zeiten **gleich** – nur Personen, Pronomen und Ortsangaben ändern sich. Das gilt auch nach einem **passato prossimo**, wenn die Aussage noch aktuell ist (*Ha appena detto che viene*).\n- „Vado al cinema.“ → *Dice che va al cinema.*\n- **Fragen:** Ja/Nein-Frage → **se**: „Vieni?“ → *Mi chiede se vengo.* · W-Frage → Fragewort bleibt: „Dove abiti?“ → *Mi chiede dove abito.*\n- **Aufforderungen (Imperativo) → di + Infinitiv**: „Studia!“ → *Mi dice di studiare.* · „Non uscire!“ → *Mi dice di non uscire.*",
    },
    {
      heading: 'Einleitungsverb in der Vergangenheit',
      body: 'Mit *ha detto / disse / diceva / aveva detto* verschieben sich die Zeiten (wenn die Aussage nicht mehr aktuell ist):',
      table: { head: ['Direkte Rede', 'Indirekte Rede (ha detto che …)'], rows: [
        ['Presente: „Sono stanca.“', 'Imperfetto: era stanca'],
        ['Passato prossimo / remoto: „Ho fatto …“', 'Trapassato prossimo: aveva fatto'],
        ['Futuro: „Verrò.“', 'Condizionale passato: sarebbe venuto/-a'],
        ['stare per: „Sto per uscire.“', 'stava per uscire'],
        ['Imperativo: „Vieni!“', 'di + Infinitiv: mi ha detto di venire'],
        ['Imperfetto / Trapassato prossimo', 'bleiben gleich'],
      ] },
    },
    {
      heading: 'Weitere Änderungen',
      body: "- Pronomen & Possessiva: *io → lui/lei, mio → suo, ti → mi*\n- Zeit/Ort: *oggi → quel giorno, domani → il giorno dopo, ieri → il giorno prima, qui → lì, questo → quello, fra un'ora → dopo un'ora*\n- Verben: *venire ↔ andare* je nach Perspektive.\n- Das Futur der Vergangenheit ist im Italienischen immer **Condizionale passato** (*ha detto che sarebbe venuto*), auch wenn das Deutsche „würde kommen“ sagt.\n- Statt *dire* abwechseln: *spiegare, raccontare, aggiungere, chiedere, rispondere, consigliare, raccomandare.*",
      examples: [
        { it: 'Anna: «Domani ti chiamo.» → Anna ha detto che mi avrebbe chiamato il giorno dopo.', de: 'Anna sagte, sie würde mich am nächsten Tag anrufen.' },
        { it: 'Mia madre: «Metti in ordine la tua camera!» → Mia madre mi ha detto di mettere in ordine la mia camera.', de: 'Meine Mutter hat mir gesagt, ich solle mein Zimmer aufräumen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-ei-1', '„Sono stanco.“ → Dice che ___ stanco.', [['è']]),
    gap('g-b1-ei-2', '„Hai fame?“ → Mi chiede ___ ho fame.', [['se']]),
    gap('g-b1-ei-3', '„Chiudi la porta!“ → Mi dice ___ ___ la porta.', [['di'], ['chiudere']]),
    gap('g-b1-ei-4', '„Sono stanca.“ → Ha detto che ___ stanca.', [['era']]),
    gap('g-b1-ei-5', '„Andrò alla festa.“ → Marco ha detto che ___ ___ alla festa.', [['sarebbe'], ['andato']], undefined, 'Futuro → Condizionale passato.'),
    gap('g-b1-ei-6', '„Ho perso le chiavi.“ → Ha detto che ___ ___ le chiavi.', [['aveva'], ['perso', 'perduto']]),
    gap('g-b1-ei-7', '„Dove abiti?“ → Mi ha chiesto dove ___.', [['abitavo', 'abito']], undefined, 'Zeitverschiebung: abitavo; wenn es noch aktuell ist, auch abito.'),
    ch('g-b1-ei-8', '„Domani vengo.“ (letzten Monat gesagt) → Ha detto che …', ['domani viene', 'il giorno dopo sarebbe venuto', 'domani verrà', 'il giorno dopo viene'], 1),
    tr('g-b1-ei-9', 'Er sagt, dass er keine Zeit hat.', ['Dice che non ha tempo', 'Dice di non avere tempo', 'Dice di non aver tempo']),
  ],
};

export const sentimiento: GrammarTopic = {
  id: 'b1-verbi-sentimento', level: 'B1', title: 'Gefühle ausdrücken: mi dispiace, mi fa piacere, mi dà fastidio + Infinitiv / che + Congiuntivo',
  summary: 'mi dà fastidio, mi preoccupa, mi rende nervoso, mi fa piacere … – mit Nomen, Infinitiv oder che + Congiuntivo.',
  related: ['a1-piacere', 'b1-congiuntivo-desideri-emozioni'],
  sections: [
    {
      heading: 'Drei Muster',
      body: "Verben wie **piacere**: das Gefühl oder sein Auslöser ist „Subjekt“, die Person steht als Objektpronomen (mi/ti/gli/le …).\n1. **+ Nomen** (Verb passt sich an): *Mi dà fastidio il rumore. · Mi danno fastidio i rumori.*\n2. **+ Infinitiv** (gleiche Person / allgemein): *Mi fa piacere andare al concerto.* · *Mi dispiace **di** non poter venire.*\n3. **+ che + Congiuntivo** (andere Person): *Mi dà fastidio che tu arrivi tardi. · Mi rende nervosa che lui mi guardi.*\n\nWeitere: *mi preoccupa, mi fa paura, mi dispiace, mi sorprende, mi annoia, mi fa arrabbiare, mi rende triste / felice, mi mette di buon / cattivo umore, mi interessa, mi importa.* Mit direktem Objekt (lo/la/li/le): *lo preoccupa, la sorprende, lo rende triste*; mit indirektem (gli/le): *gli dà fastidio, le fa paura, gli dispiace.*",
    },
    {
      heading: 'Reflexive Gefühlsverben und essere / avere',
      body: "Mit **preoccuparsi per / di, arrabbiarsi con / per, stupirsi di, lamentarsi di, vergognarsi di, annoiarsi a**: Person = Subjekt. Ebenso **essere contento / felice / triste di**, **avere paura / voglia di**.\n- *Sono contento **di** vederti.* (gleiche Person) · *Sono contento **che** tu sia qui.* (andere Person)",
      examples: [
        { it: 'Mi preoccupa che tu non dorma bene.', de: 'Es macht mir Sorgen, dass du nicht gut schläfst.' },
        { it: 'Aspettare mette mio padre di cattivo umore.', de: 'Warten macht meinen Vater schlecht gelaunt.' },
        { it: 'Ci sorprende che non ci sia nessuno.', de: 'Es überrascht uns, dass niemand da ist.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-vs-1', 'Mi ___ (dare) fastidio i rumori di notte.', [['danno']]),
    gap('g-b1-vs-2', 'Mi preoccupa che mio fratello non ___ (mangiare) bene.', [['mangi']]),
    gap('g-b1-vs-3', 'Mi fa piacere ___ (viaggiare) con te.', [['viaggiare']]),
    gap('g-b1-vs-4', 'A Laura fa paura che i suoi figli ___ (uscire) da soli.', [['escano']]),
    gap('g-b1-vs-5', 'Sono contento che voi ___ (venire).', [['veniate']]),
    ch('g-b1-vs-6', '„Es nervt mich, dass du immer zu spät kommst.“', ['Mi dai fastidio che arrivi sempre in ritardo.', 'Mi dà fastidio che tu arrivi sempre in ritardo.', 'Mi do fastidio che tu arrivi sempre in ritardo.', 'Dà fastidio mi arrivare sempre in ritardo.'], 1),
    tr('g-b1-vs-7', 'Ich schäme mich, Italienisch zu sprechen.', ["Mi vergogno di parlare (in) italiano", "Mi vergogno a parlare (in) italiano", "Mi vergogno di parlare l'italiano"]),
  ],
};

export const relativos: GrammarTopic = {
  id: 'b1-relativi', level: 'B1', title: 'Relativsätze: che, cui, il quale, dove, quello che – Indikativ oder Congiuntivo',
  summary: 'Relativpronomen, Präposition + cui, und der Moduswechsel bei bekanntem vs. unbekanntem Bezug.',
  related: ['b1-congiuntivo-congiunzioni', 'b2-connettivi'],
  sections: [
    {
      heading: 'Die Pronomen',
      body: "- **che**: Subjekt oder direktes Objekt, für Personen und Sachen, unveränderlich, **nie nach Präposition**: *Il libro che leggo. · La ragazza che vive qui.*\n- **Präposition + cui**: *La città in cui sono nato. · L'amico con cui ho viaggiato. · La ragazza a cui scrivo.*\n- **il quale / la quale / i quali / le quali**: ersetzt *che* oder *cui*, formeller und eindeutig in Genus und Numerus: *La persona con la quale ho parlato.* (Präposition + Artikel verschmelzen: *alla quale, nel quale, dei quali*)\n- **dove**: Ort: *Il quartiere dove vivo.*\n- **quello che / ciò che** = „was“ (Sachverhalt): *Non capisco quello che dici.*\n- **chi** = „wer / derjenige, der“ (Singular!): *Chi dorme non piglia pesci.*\n- **Artikel + cui + Nomen** (dessen, deren, formell): *L'autore il cui romanzo ho letto.*",
    },
    {
      heading: 'Indikativ oder Congiuntivo?',
      body: "- **Indikativ**: Der Bezug ist **bekannt / existiert**: *Cerco il ragazzo che parla cinese.* (einen bestimmten)\n- **Congiuntivo**: Der Bezug ist **unbekannt, gesucht oder existiert nicht**: *Cerco un ragazzo che parli cinese.* (irgendeinen) · *Non c'è nessuno che lo sappia.* Auch nach Superlativ: *È il libro più bello che io abbia.*",
      examples: [
        { it: 'Ho un coinquilino che cucina molto bene.', de: 'Ich habe einen Mitbewohner, der sehr gut kocht.' },
        { it: 'Vorrei un appartamento che abbia un balcone.', de: 'Ich möchte eine Wohnung, die einen Balkon hat.' },
        { it: "Questa è l'azienda per cui lavoro.", de: 'Das ist die Firma, für die ich arbeite.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-re-1', 'Questo è il paese ___ è nata mia madre. (wo)', [['dove', 'in cui', 'nel quale']]),
    gap('g-b1-re-2', 'Non capisco ___ ___ vuoi dire. (was)', [['quello', 'ciò', 'quel'], ['che']]),
    gap('g-b1-re-3', 'Cerco una persona che ___ (sapere) programmare.', [['sappia']]),
    gap('g-b1-re-4', 'Conosco una persona che ___ (sapere) programmare.', [['sa']]),
    gap('g-b1-re-5', "L'amica con ___ ho viaggiato si chiama Ines.", [['cui', 'la quale']]),
    gap('g-b1-re-6', "Non c'è nessuno che ___ (volere) lavorare la domenica.", [['voglia']]),
    ch('g-b1-re-7', 'Fa\' ___ vuoi.', ['che', 'quello che', 'cui', 'il quale'], 1),
    tr('g-b1-re-8', 'Ich suche ein Hotel, das nicht teuer ist.', ['Cerco un albergo che non sia caro', 'Cerco un hotel che non sia caro', 'Cerco un albergo che non sia costoso', 'Cerco un hotel che non sia costoso']),
  ],
};

export const valoraciones: GrammarTopic = {
  id: 'b1-valutazioni', level: 'B1', title: 'Bewerten: è logico che, è un peccato che, trovo … che + Congiuntivo; il fatto che',
  summary: 'Wertende Ausdrücke mit essere, sembrare, trovare verlangen den Congiuntivo – Tatsachenaussagen den Indikativ.',
  related: ['b1-congiuntivo-desideri-emozioni', 'a2-opinione-valutazione', 'c1-frase-scissa'],
  sections: [
    {
      heading: 'Wertung + che + Congiuntivo',
      body: "- **è + Adjektiv/Nomen + che**: *È logico / normale / strano / un peccato / ingiusto che …*\n- **è bene / è male / è meglio che**: *È meglio che tu dica la verità.*\n- **trovo / mi sembra + Adjektiv + che**: *Trovo assurdo / bellissimo che ci sia tanta gente.*\n- Gleiche Person oder allgemein → **Infinitiv ohne Präposition**: *È importante dormire bene.*\n- **Tatsachen** (è vero / certo / evidente / ovvio / chiaro che) → **Indikativ**; verneint → Congiuntivo: *Non è vero che sia caro.*",
    },
    {
      heading: 'il fatto che / il bello è che',
      body: "- **il fatto che** + meist **Congiuntivo** = „die Tatsache, dass …“, wenn du sie kommentierst: *Il fatto che tu sia qui mi fa piacere.*\n- **la storia di / la faccenda di + Nomen** = „die Sache mit …“: *Hai sentito la storia di Anna?*\n- **il bello / il brutto è che** + Indikativ = „das Schöne / das Schlechte ist, dass …“; auch **la cosa migliore / peggiore**: *La cosa peggiore è stata il viaggio.*",
      examples: [
        { it: 'È logico che tu sia stanco dopo tanto lavoro.', de: 'Es ist logisch, dass du nach so viel Arbeit müde bist.' },
        { it: 'Trovo bellissimo che siate venuti.', de: 'Ich finde es toll, dass ihr gekommen seid.' },
        { it: 'Il brutto è che non abbiamo tempo.', de: 'Das Schlechte ist, dass wir keine Zeit haben.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-va-1', "È normale che tu ___ (essere) nervoso prima dell'esame.", [['sia']]),
    gap('g-b1-va-2', 'È vergognoso che la gente ___ (buttare) i rifiuti per terra.', [['butti']]),
    gap('g-b1-va-3', 'Trovo ingiusto che non ci ___ (pagare, loro) di più.', [['paghino']]),
    gap('g-b1-va-4', 'È evidente che il clima ___ (cambiare).', [['cambia', 'sta cambiando', 'è cambiato']]),
    gap('g-b1-va-5', "È importante ___ (bere) molta acqua. (allgemein)", [['bere']]),
    ch('g-b1-va-6', '___ tu non risponda mi preoccupa.', ['Il fatto che', 'Il fatto di', 'La storia di', 'Quello'], 0),
    tr('g-b1-va-7', 'Das Schöne ist, dass wir zusammen sind.', ['Il bello è che siamo insieme', 'La cosa bella è che siamo insieme', 'La cosa più bella è che siamo insieme']),
  ],
};

export const verbosPrep: GrammarTopic = {
  id: 'b1-verbi-preposizione-ci-ne', level: 'B1', title: 'Verben mit Präposition; ci und ne: pensarci, parlarne …',
  summary: 'Viele Verben verlangen eine feste Präposition – oft eine andere als im Deutschen. ci ersetzt meist a/in/su + Sache, ne ersetzt di + Sache.',
  related: ['a1-preposizioni', 'a2-di-da-per'],
  sections: [
    {
      heading: 'Die wichtigsten',
      body: "- **a**: *pensare a, cominciare a, imparare a, aiutare a, abituarsi a, riuscire a, provare a, partecipare a, tenere a (Wert legen auf), rinunciare a*\n- **di**: *ricordarsi di, dimenticarsi di, innamorarsi di, accorgersi di, rendersi conto di, cercare di (versuchen), fidarsi di, occuparsi di, lamentarsi di, avere bisogno di, sapere di (schmecken nach)*\n- **da**: *dipendere da, difendersi da*\n- **in**: *credere in, consistere in, riuscire in*\n- **con**: *sposarsi con, arrabbiarsi con, parlare con*\n- **su**: *contare su, concentrarsi su*\n- **per**: *preoccuparsi per, ringraziare per, tifare per*\n- Ohne Präposition, anders als im Deutschen: *aspettare qualcuno* (warten auf), *cercare qualcosa* (suchen nach), *sognare qualcuno* (träumen von), *chiedere qualcosa* (fragen nach / bitten um).",
      table: { head: ['Italienisch', 'Deutsch', 'Achtung'], rows: [
        ['pensare a', 'denken an', '≠ pensare di = halten von / vorhaben'], ['contare su', 'zählen auf', ''], ['sposarsi con', 'heiraten (jdn.)', 'auch: sposare qualcuno'], ['dipendere da', 'abhängen von', 'dipende dal tempo'],
        ['innamorarsi di', 'sich verlieben in', ''], ['metterci … a / per', '… brauchen, um', "Ci metto un'ora ad arrivare."],
      ] },
    },
    {
      heading: 'ci = a / in / su + Sache',
      body: "**ci** steht für einen Ort oder für eine Sache mit **a, in, su** („daran, darauf, dorthin“):\n- *Pensi all'esame? – Sì, **ci** penso sempre.*\n- *Credi nell'amore? – Sì, **ci** credo.*\n- *Posso contare sul tuo aiuto? – Sì, **ci** puoi contare.*\n- *Vai a Roma? – Sì, **ci** vado domani.*\n\nBei **Personen** mit *a* steht dagegen meist das betonte Pronomen: *Penso a lui.* Feste Wendungen: *Ci vuole un'ora. · Non ci vedo. · Ce la faccio.*",
    },
    {
      heading: 'ne = di + Sache/Person, und Mengen',
      body: "**ne** steht für etwas mit **di** („davon, darüber“) oder für eine **Menge**:\n- *Parliamo del problema? – **Ne** parliamo dopo.*\n- *Hai bisogno della macchina? – No, non **ne** ho bisogno.*\n- *Quante mele vuoi? – **Ne** voglio tre.* Im Passato prossimo richtet sich das Partizip nach der Menge: *Ne ho comprate tre.*\n\nStellung wie bei anderen Pronomen: vor dem konjugierten Verb, am Infinitiv, Gerundio und Imperativ angehängt: *Voglio parlar**ne**. · Pensa**ci**!*",
      examples: [
        { it: 'Che cosa ne pensi?', de: 'Was hältst du davon?' },
        { it: 'Non ci avevo pensato.', de: 'Daran hatte ich nicht gedacht.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-vp-1', 'Penso sempre ___ te.', [['a']]),
    gap('g-b1-vp-2', "Pensi spesso all'esame? – Sì, ___ penso ogni giorno.", [['ci']], undefined, 'a + Sache → ci.'),
    gap('g-b1-vp-3', 'Tutto dipende ___ tempo. (da + il)', [['dal']]),
    gap('g-b1-vp-4', 'Ti ricordi ___ nostro primo viaggio? (di + il)', [['del']]),
    gap('g-b1-vp-5', 'Anna si è innamorata ___ un francese.', [['di']]),
    gap('g-b1-vp-6', "Hai bisogno del dizionario? – No, grazie, non ___ ho bisogno.", [['ne']], undefined, 'di + Sache → ne.'),
    gap('g-b1-vp-7', "Quanti caffè bevi al giorno? – ___ bevo due.", [['Ne']], undefined, 'Menge → ne.'),
    mt('g-b1-vp-8', 'Ordne zu.', [['fidarsi di', 'vertrauen'], ['accorgersi di', 'bemerken'], ['cercare di', 'versuchen'], ['contare su', 'zählen auf'], ['sapere di', 'schmecken nach']]),
  ],
};
