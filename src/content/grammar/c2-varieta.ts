import type { GrammarTopic } from '../../types';

export const topic: GrammarTopic = {
  id: 'c2-varieta',
  level: 'C2',
  title: 'Varietäten: regionales Italienisch, Dialekte, Schweiz',
  summary: 'Dialekt oder regionales Italienisch? Passato remoto im Süden, „noi si va“ in der Toskana, „natel“ im Tessin: Wer C2 beherrscht, erkennt und versteht die Varietäten.',
  sections: [
    {
      heading: 'Dialekt und regionales Italienisch',
      body: 'Die **Dialekte** (Neapolitanisch, Venezianisch, Sizilianisch …) sind keine „verformten“ Fassungen des Italienischen, sondern eigene, aus dem Latein entstandene Systeme. **Sardisch, Friaulisch und Ladinisch** gelten als eigene Sprachen. **Regionales Italienisch** (italiano regionale) ist dagegen Italienisch mit örtlicher Färbung in Aussprache, Wortschatz und Satzbau. Das Standarditalienische beruht auf dem Florentinischen des 14. Jahrhunderts.',
      table: {
        head: ['Region', 'Merkmal', 'Standard'],
        rows: [
          ['Norden', 'fast nur Passato prossimo: „Nel 1990 sono andato a Roma“', 'Nel 1990 andai a Roma'],
          ['Toskana', 'si + 3. Person für „noi“: „Noi si va al mare“', 'Noi andiamo al mare'],
          ['Süden', 'Passato remoto auch für Naheliegendes: „Stamattina lo vidi“', "Stamattina l'ho visto"],
          ['Süden', 'tenere statt avere: „Tengo fame“', 'Ho fame'],
          ['Süden', 'voi als höfliche Anrede an eine Person: „Voi che dite?“', 'Lei che dice?'],
        ],
      },
      examples: [{ it: 'Noi domani si va al mare, vieni anche te?', de: 'Wir fahren morgen ans Meer, kommst du auch mit? (Toskana)' }],
    },
    {
      heading: 'Aussprache',
      body: "- **Gorgia toscana**: *c/t/p* zwischen Vokalen werden gehaucht: *la casa → [la ˈhaːsa]*.\n- **s zwischen Vokalen**: im Norden stimmhaft (*casa* [ˈkaːza]), im Süden stimmlos ([ˈkaːsa]).\n- **Raddoppiamento sintattico** (Mitte und Süden): *a casa → [akˈkaːsa]*; im Norden fehlt es, dort werden Doppelkonsonanten oft schwächer gesprochen.\n- **Offenes und geschlossenes e/o** sind regional verschieden verteilt: *perché* mit offenem Schlussvokal klingt nach Mailand.",
    },
    {
      heading: 'Wortschatz-Beispiele',
      body: "**Italien**: *anguria* (Norden) / *cocomero* (Mittelitalien) · *papà* / *babbo* (Toskana, Sardinien) · *brioche* (Norden) / *cornetto* (Mitte, Süden) · *adesso* / *ora* (Toskana) / *mo'* (Mitte, Süden).\n\n**Schweizer Italienisch** (Tessin, Teile Graubündens): *il natel* (Handy) · *l'azione* (Sonderangebot) · *la cassa malati* (Krankenkasse) · *la licenza di condurre* (Führerschein, in Italien *patente*) · *l'autopostale* (Postauto) · *comandare* (bestellen, in Italien *ordinare*).",
    },
  ],
  exercises: [
    { id: 'g-c2-va-1', type: 'choice', prompt: 'Welche Form ist typisch toskanisch für „wir gehen“?', options: ['noi andiamo', 'noi si va', 'noi andate', 'noi va'], answer: 1 },
    { id: 'g-c2-va-2', type: 'choice', prompt: 'Wo ist „voi“ als höfliche Anrede an eine einzelne Person noch verbreitet?', options: ['in Südtirol', 'in Süditalien', 'nur in der Schweiz', 'nur in Turin'], answer: 1 },
    { id: 'g-c2-va-3', type: 'translate', direction: 'it-de', prompt: "Ho dimenticato il natel sull'autopostale. (Svizzera italiana)", answers: ['Ich habe das Handy im Postauto vergessen', 'Ich habe mein Handy im Postauto vergessen', 'Ich habe das Handy im Postauto liegen lassen', 'Ich habe mein Handy im Postauto liegen lassen', 'Ich habe das Handy im Postbus vergessen', 'Ich habe mein Handy im Postbus vergessen'] },
  ],
};
