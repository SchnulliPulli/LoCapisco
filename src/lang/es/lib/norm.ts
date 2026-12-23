const ENYE = '\u0001';

/** Entfernt Akzente, schützt aber ñ */
export function stripAccents(s: string): string {
  return s
    .replace(/ñ/g, ENYE)
    .replace(/Ñ/g, ENYE.toUpperCase())
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(new RegExp(ENYE, 'g'), 'ñ');
}

/** Zeichen, die beim Vergleich nicht zählen */
export const PUNCT = /[¿¡.,;:!?"“”«»()]/g;
/** sprachtypische Schreibvarianten angleichen */
export const tidy = (t: string) => t;
/** bei lockerer Bewertung zusätzlich ausgeglichene Schreibungen */
export const loosen = (t: string) => t;
export const PRON = ['yo', 'tú', 'tu', 'él', 'ella', 'usted', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'ustedes', 'vos'];
export function punctOk(input: string, cand: string): boolean {
  const c = (x: string, r: RegExp) => (x.match(r) ?? []).length;
  return c(cand, /[¿¡]/g) === c(input, /[¿¡]/g) && c(cand, /[?!]/g) <= c(input, /[?!]/g);
}
