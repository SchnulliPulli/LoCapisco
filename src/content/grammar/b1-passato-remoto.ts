import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'b1-passato-remoto',
  level: 'B1',
  title: 'Passato remoto und Erzähltempora',
  summary: 'Das Passato remoto erzählt abgeschlossene, ferne Ereignisse (Vordergrund) – vor allem in Büchern, Märchen und Biografien. Das Imperfetto malt den Hintergrund.',
  sections: [
    {
      heading: 'Bildung: regelmäßig',
      body: 'Stamm + Endung. Verben auf -ere haben in der 1. und 3. Person oft zwei Formen (*credei / credetti*); die Formen auf **-etti** sind häufiger. In der 3. Person Singular liegt der Akzent auf der letzten Silbe: *parlò, credé, dormì*.',
      table: {
        head: ['', 'parlare', 'credere', 'dormire'],
        rows: [
          ['io', 'parlai', 'credei / credetti', 'dormii'],
          ['tu', 'parlasti', 'credesti', 'dormisti'],
          ['lui/lei/Lei', 'parlò', 'credé / credette', 'dormì'],
          ['noi', 'parlammo', 'credemmo', 'dormimmo'],
          ['voi', 'parlaste', 'credeste', 'dormiste'],
          ['loro', 'parlarono', 'crederono / credettero', 'dormirono'],
        ],
      },
    },
    {
      heading: 'Unregelmäßig: das Muster 1–3–3',
      body: 'Die meisten unregelmäßigen Verben sind es nur bei **io, lui/lei und loro** (Endungen **-i, -e, -ero**); tu, noi und voi bleiben regelmäßig: *presi, prendesti, prese, prendemmo, prendeste, presero*.\n- **vedere** → *vidi*, **venire** → *venni*, **scrivere** → *scrissi*, **leggere** → *lessi*, **mettere** → *misi*, **chiedere** → *chiesi*, **sapere** → *seppi*, **volere** → *volli*, **conoscere** → *conobbi*, **nascere** → *nacqui*, **vivere** → *vissi*\n- Alter Langstamm bei tu/noi/voi: **fare** → *feci, facesti, fece* · **dire** → *dissi, dicesti, disse* · **bere** → *bevvi, bevesti, bevve*\n- **essere:** *fui, fosti, fu, fummo, foste, furono* · **avere:** *ebbi, avesti, ebbe, avemmo, aveste, ebbero* · **stare:** *stetti, stesti, stette …* · **dare:** *diedi, desti, diede …*',
    },
    {
      heading: 'Denkmodell: Film',
      body: "**Passato remoto** (oder im Gespräch: **passato prossimo**) = der Handlungsstrang („Dann passierte …“).\n**Imperfetto** = Szenerie, Gewohnheit, Gleichzeitiges („Es war … / Er pflegte …“).\n- Handlung: *un giorno, all'improvviso, poi, nel 1861, una volta*\n- Hintergrund: *sempre, spesso, ogni giorno, da bambino, mentre, tutte le estati*",
      examples: [
        { it: 'Quando il re tornò al castello, pioveva e i bambini giocavano.', de: 'Als der König ins Schloss zurückkehrte, regnete es und die Kinder spielten.' },
        { it: 'Dante nacque a Firenze nel 1265 e morì a Ravenna nel 1321.', de: 'Dante wurde 1265 in Florenz geboren und starb 1321 in Ravenna.' },
        { it: 'Da bambino passavo le estati a Rimini.', de: 'Als Kind verbrachte ich die Sommer in Rimini.' },
      ],
    },
    {
      heading: 'Passato remoto oder Passato prossimo?',
      body: '- **Passato prossimo:** Bezug zur Gegenwart, und in der gesprochenen Sprache meist auch für alles Vergangene: *Ieri ho visto Marta.*\n- **Passato remoto:** fern und ohne Bezug zum Jetzt; Standard in **Romanen, Märchen, Geschichte, Biografien**.\n- **Regional:** Im **Norden** benutzt man das Passato remoto beim Sprechen kaum. In der **Toskana** unterscheidet man beide. In Teilen des **Südens**, vor allem in **Sizilien**, hört man es auch für Ereignisse von heute oder gestern.\n\nFür dich heißt das: **verstehen** musst du es immer, **sprechen** kannst du mit dem Passato prossimo.',
    },
    {
      heading: 'Verben mit Bedeutungsunterschied',
      body: "**sapere**: *Sapevo la risposta* (wusste) vs. *Seppi / Ho saputo la verità* (erfuhr). **conoscere**: *Conoscevo Anna* (kannte) vs. *Conobbi / Ho conosciuto Anna* (lernte kennen). **volere**: *Voleva andare* (wollte) vs. *Non volle andare* (weigerte sich).",
    },
  ],
  exercises: [
    { id: 'g-b1-ii-1', type: 'choice', prompt: 'Mentre il re ___, un ladro entrò nel castello.', options: ['dormì', 'dormiva'], answer: 1, explanation: 'Laufende Handlung als Hintergrund → Imperfetto.' },
    { id: 'g-b1-ii-2', type: 'choice', prompt: "All'improvviso la luce ___.", options: ['si spense', 'si spegneva'], answer: 0, explanation: 'Plötzliches Ereignis → Passato remoto (spegnersi → si spense).' },
    { id: 'g-b1-ii-3', type: 'gap', text: 'Giuseppe Verdi ___ (nascere) nel 1813 e ___ (scrivere) molte opere famose.', answers: [['nacque'], ['scrisse']], explanation: 'Biografie → Passato remoto, beide unregelmäßig.' },
    { id: 'g-b1-ii-4', type: 'translate', direction: 'de-it', prompt: 'Gestern habe ich Marta kennengelernt. (gesprochene Sprache)', answers: ['Ieri ho conosciuto Marta', 'Ho conosciuto Marta ieri', 'Ieri conobbi Marta'] },
  ],
  related: ['a2-passato-ausiliari', 'a2-imperfetto'],
};
