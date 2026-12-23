/** Gültige Wortfolgen für Ordnen-Aufgaben: hinterlegte `alts` + freie Stellung von Zeitangaben am Satzrand. */
const FREE_ADV = new Set(['oggi', 'domani', 'ieri', 'adesso', 'ora', 'stasera', 'stamattina', 'stanotte', 'dopo', 'poi', 'allora', 'normalmente', 'di solito', 'spesso', 'a volte', 'ogni giorno', 'tutti i giorni', 'ieri sera', 'domani sera', 'questa sera', 'questa mattina', 'la mattina', 'il pomeriggio', 'la sera', 'di mattina', 'di sera']);
const clean = (w: string) => w.toLowerCase().replace(/[?!.,;:]/g, '').trim();
const key = (ws: string[]) => ws.map(clean).join(' ').replace(/\s+/g, ' ').trim();

export function validOrders(words: string[], alts?: string[][]): Set<string> {
  const set = new Set<string>([key(words)]);
  for (const a of alts ?? []) set.add(key(a));
  const n = words.length;
  if (n >= 3) {
    const first = clean(words[0]); const last = clean(words[n - 1]);
    if (FREE_ADV.has(first) && !/,/.test(words[0])) set.add(key([...words.slice(1), words[0]]));
    if (FREE_ADV.has(last)) set.add(key([words[n - 1], ...words.slice(0, -1)]));
  }
  return set;
}
export const isValidOrder = (out: string[], words: string[], alts?: string[][]) => validOrders(words, alts).has(key(out));
