/** Entfernt alle Akzente (à → a, é/è → e) */
export function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/** Zeichen, die beim Vergleich nicht zählen */
export const PUNCT = /[.,;:!?"“”«»()…]/g;
/** „l' acqua“ = „l'acqua“ */
export const tidy = (t: string) => t.replace(/([a-z])'\s+(?=[aeiouhàèéìòù])/g, "$1'");
/** ohne Akzentprüfung zählt auch der Apostroph als Ersatz: perche' = perché, e' = è, po = po' */
export const loosen = (t: string) => t.replace(/'(?=\s|$)/g, '');
export const PRON = ['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'];
export function punctOk(input: string, cand: string): boolean {
  const c = (x: string, r: RegExp) => (x.match(r) ?? []).length;
  return c(cand, /[?!]/g) <= c(input, /[?!]/g);
}
