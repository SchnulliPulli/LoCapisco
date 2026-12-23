/**
 * Platzhalter im gemeinsamen Code: @App@, @Buddy@, @Sprache@ … werden beim Bauen (und in Tests/Skripten) je Kurs ersetzt.
 * Der Kurs kommt aus dem Vite-Modus: `--mode es` (LoEntiendo) oder `--mode it` (LoCapisco).
 */
export type Course = 'es' | 'it';
export const COURSES: Course[] = ['es', 'it'];
export const TOKENS: Record<Course, Record<string, string>> = {
  es: { App: 'LoEntiendo', app: 'loentiendo', Buddy: 'Lola', buddy: 'lola', Sprache: 'Spanisch', sprache: 'spanisch', L2: 'ES', l2: 'es', locale: 'es-ES', Konj: 'Subjuntivo' },
  it: { App: 'LoCapisco', app: 'locapisco', Buddy: 'Gina', buddy: 'gina', Sprache: 'Italienisch', sprache: 'italienisch', L2: 'IT', l2: 'it', locale: 'it-IT', Konj: 'Congiuntivo' },
};
export const courseOf = (mode: string): Course => (mode === 'it' ? 'it' : 'es');
const RE = /@(App|app|Buddy|buddy|Sprache|sprache|L2|l2|locale|Konj)@/g;
export const fillTokens = (s: string, c: Course) => s.replace(RE, (_, k: string) => TOKENS[c][k]);
