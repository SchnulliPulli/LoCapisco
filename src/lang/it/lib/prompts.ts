/** Aufgabenstellungen aus den Inhalten: häufige deutsche Formeln auf @Sprache@ */
export const PROMPTS: [RegExp, string][] = [
  [/^Ordne zu\.?$/, 'Abbina.'], [/^Ordne Ausdruck und Bedeutung zu\.?$/, 'Abbina ogni espressione al suo significato.'],
  [/^Ordne (.+) zu\.?$/, 'Abbina: $1.'],
  [/^Sprich nach\.?$/, 'Ripeti.'], [/^Sprich den Satz nach\.?$/, 'Ripeti la frase.'], [/^Sprich den Satz nach \(Shadowing\)\.?$/, 'Ripeti la frase (shadowing).'],
  [/^Sprich frei nach und achte auf den Rhythmus\.?$/, 'Ripeti liberamente e fai attenzione al ritmo.'],
  [/^„(.+)“ bedeutet …$/, '«$1» significa…'], [/^„(.+)“ bedeutet hier …$/, '«$1» qui significa…'], [/^„(.+)“ ist …$/, '«$1» è…'],
  [/^„(.+)“ drückt aus …$/, '«$1» esprime…'], [/^„(.+)“ entspricht …$/, '«$1» equivale a…'], [/^„(.+)“ leitet ein …$/, '«$1» introduce…'],
  [/^„(.+)“ – Welche Technik wird verwendet\?$/, '«$1» – Quale tecnica si usa?'],
  [/^Welches Wort ist das Gegenteil von „(.+)“\?$/, 'Qual è il contrario di «$1»?'],
  [/^Welcher Satz ist (normgerecht|stilistisch korrekt|richtig|korrekt)\?$/, 'Quale frase è corretta?'], [/^Welcher Ausdruck ist formeller\?$/, 'Quale espressione è più formale?'],
  [/^Wie sagst du „(.+)“\?$/, 'Come si dice «$1»?'],
  [/^Wo liegt die Betonung bei „(.+)“\?$/, 'Dove cade l\'accento in «$1»?'], [/^Imperativ von „(.+)“ \((.+)\):$/, 'Imperativo di «$1» ($2):'],
  [/^Wähle: (.+)$/, 'Scegli: $1'], [/^Ergänze[: ]*(.*)$/, 'Completa: $1'], [/^Setze ein[: ]*(.*)$/, 'Completa: $1'],
  [/^Welche Zeit\?$/, 'Quale tempo verbale?'], [/^Richtig oder falsch\?$/, 'Vero o falso?'],
];
export const NOTES: [RegExp, string][] = [
  [/\(Vermutung\)/g, '(supposizione)'], [/\(Tatsache\)/g, '(fatto)'], [/\(positiv\)/g, '(affermativo)'], [/\(negativ\)/g, '(negativo)'],
  [/\(Konzession, Unsicherheit\)/g, '(concessione, dubbio)'], [/\(Pronomen hinten\)/g, '(pronome in fondo)'], [/\(Wunsch\)/g, '(desiderio)'],
  [/\(Plural\)/g, '(plurale)'], [/\(Singular\)/g, '(singolare)'], [/\(Vergangenheit\)/g, '(passato)'], [/\(Zukunft\)/g, '(futuro)'],
];
