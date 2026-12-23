import type { PlacementQuestion } from '../../types';

/** Einstufungstest (zwei Fragen pro Stufe als Platzhalter – Pool später erweitern) */
export const PLACEMENT: PlacementQuestion[] = [
  { id: 'p-a1-1', level: 'A1', prompt: "Io ___ studente.", options: ["sono", "sto", "ho", "c'è"], answer: 0 },
  { id: 'p-a1-2', level: 'A1', prompt: "Dove ___ tu?", options: ["abita", "abiti", "abito", "abitano"], answer: 1 },
  { id: 'p-a2-1', level: 'A2', prompt: "Ieri ___ al supermercato.", options: ["vado", "sono andato", "ho andato", "andrò"], answer: 1 },
  { id: 'p-a2-2', level: 'A2', prompt: "La sera mi piace ___ la TV.", options: ["guardare", "guardo", "guardando", "guardato"], answer: 0 },
  { id: 'p-b1-1', level: 'B1', prompt: "Da bambino, ogni estate ___ dai nonni.", options: ["sono andato", "andavo", "vado", "andrò"], answer: 1 },
  { id: 'p-b1-2', level: 'B1', prompt: "Voglio che tu ___ con me.", options: ["vieni", "venga", "venire", "verrai"], answer: 1 },
  { id: 'p-b2-1', level: 'B2', prompt: "Se avessi i soldi, ___ una casa.", options: ["comprerò", "comprerei", "compro", "comprassi"], answer: 1 },
  { id: 'p-b2-2', level: 'B2', prompt: "È probabile che domani ___.", options: ["piove", "pioverebbe", "piova", "è piovuto"], answer: 2 },
  { id: 'p-c1-1', level: 'C1', prompt: "Per quanto ___, non riuscì a convincerli.", options: ["insistette", "insistesse", "insistendo", "insisterà"], answer: 1 },
  { id: 'p-c1-2', level: 'C1', prompt: "Avrei preferito che non me lo ___.", options: ["dicessero", "direbbero", "dicono", "hanno detto"], answer: 0 },
  { id: 'p-c2-1', level: 'C2', prompt: "„Menare il can per l'aia“ significa …", options: ["portare fuori il cane", "tergiversare", "lavorare in campagna", "arrabbiarsi"], answer: 1 },
  { id: 'p-c2-2', level: 'C2', prompt: "Welche Form ist die typisch toskanische Variante von „noi andiamo“?", options: ["noi andremmo", "noi si va", "noi andassimo", "noi si vanno"], answer: 1 },
];
