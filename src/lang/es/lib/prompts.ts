/** Aufgabenstellungen aus den Inhalten: häufige deutsche Formeln auf @Sprache@ */
export const PROMPTS: [RegExp, string][] = [
  [/^Ordne zu\.?$/, 'Relaciona.'], [/^Ordne Ausdruck und Bedeutung zu\.?$/, 'Relaciona cada expresión con su significado.'],
  [/^Ordne (.+) zu\.?$/, 'Relaciona: $1.'],
  [/^Sprich nach\.?$/, 'Repite.'], [/^Sprich den Satz nach\.?$/, 'Repite la frase.'], [/^Sprich den Satz nach \(Shadowing\)\.?$/, 'Repite la frase (shadowing).'],
  [/^Sprich frei nach und achte auf den Rhythmus\.?$/, 'Repite libremente y fíjate en el ritmo.'],
  [/^„(.+)“ bedeutet …$/, '«$1» significa…'], [/^„(.+)“ bedeutet hier …$/, '«$1» significa aquí…'], [/^„(.+)“ ist …$/, '«$1» es…'],
  [/^„(.+)“ drückt aus …$/, '«$1» expresa…'], [/^„(.+)“ entspricht …$/, '«$1» equivale a…'], [/^„(.+)“ leitet ein …$/, '«$1» introduce…'],
  [/^„(.+)“ – Welche Technik wird verwendet\?$/, '«$1» – ¿Qué técnica se usa?'],
  [/^Welches Wort ist das Gegenteil von „(.+)“\?$/, '¿Qué palabra es lo contrario de «$1»?'],
  [/^Welcher Satz ist (normgerecht|stilistisch korrekt)\?$/, '¿Qué frase es correcta?'], [/^Welcher Ausdruck ist formeller\?$/, '¿Qué expresión es más formal?'],
  [/^Welche Form ist Voseo\?$/, '¿Qué forma es voseo?'], [/^Wie sagst du „(.+)“\?$/, '¿Cómo dices «$1»?'],
  [/^Wo liegt die Betonung bei „(.+)“\?$/, '¿Dónde está el acento en «$1»?'], [/^Imperativ von „(.+)“ \((.+)\):$/, 'Imperativo de «$1» ($2):'],
  [/^Wähle: (.+)$/, 'Elige: $1'], [/^Ergänze[: ]*(.*)$/, 'Completa: $1'], [/^Setze ein[: ]*(.*)$/, 'Completa: $1'],
  [/^Welche Zeit\?$/, '¿Qué tiempo verbal?'], [/^Richtig oder falsch\?$/, '¿Verdadero o falso?'],
];
export const NOTES: [RegExp, string][] = [
  [/\(Vermutung\)/g, '(suposición)'], [/\(Tatsache\)/g, '(hecho)'], [/\(positiv\)/g, '(afirmativo)'], [/\(negativ\)/g, '(negativo)'],
  [/\(Konzession, Unsicherheit\)/g, '(concesión, duda)'], [/\(Pronomen hinten\)/g, '(pronombre detrás)'], [/\(Wunsch\)/g, '(deseo)'],
  [/\(Plural\)/g, '(plural)'], [/\(Singular\)/g, '(singular)'], [/\(Vergangenheit\)/g, '(pasado)'], [/\(Zukunft\)/g, '(futuro)'],
];
