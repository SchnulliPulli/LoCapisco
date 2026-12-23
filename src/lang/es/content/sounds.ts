/** Minimalpaare (Hören) und Zungenbrecher (Sprechen) */
export const PAIRS: { a: string[]; de: string[]; topic: string }[] = [
  { a: ['pero', 'perro'], de: ['aber', 'Hund'], topic: 'r / rr' }, { a: ['caro', 'carro'], de: ['teuer', 'Karren / Auto'], topic: 'r / rr' },
  { a: ['cero', 'cerro'], de: ['null', 'Hügel'], topic: 'r / rr' }, { a: ['para', 'parra'], de: ['für', 'Weinrebe'], topic: 'r / rr' },
  { a: ['coro', 'corro'], de: ['Chor', 'ich renne'], topic: 'r / rr' }, { a: ['moro', 'morro'], de: ['Maure', 'Schnauze'], topic: 'r / rr' },
  { a: ['pena', 'peña'], de: ['Kummer', 'Felsen / Clique'], topic: 'n / ñ' }, { a: ['cana', 'caña'], de: ['graues Haar', 'Rohr / kleines Bier'], topic: 'n / ñ' },
  { a: ['una', 'uña'], de: ['eine', 'Fingernagel'], topic: 'n / ñ' }, { a: ['mono', 'moño'], de: ['Affe', 'Haarknoten'], topic: 'n / ñ' },
  { a: ['pelo', 'pero'], de: ['Haar', 'aber'], topic: 'l / r' }, { a: ['lata', 'rata'], de: ['Dose', 'Ratte'], topic: 'l / r' },
  { a: ['hablo', 'habló'], de: ['ich spreche', 'er sprach'], topic: 'Betonung' }, { a: ['canto', 'cantó'], de: ['ich singe', 'sie sang'], topic: 'Betonung' },
  { a: ['trabajo', 'trabajó'], de: ['Arbeit / ich arbeite', 'er arbeitete'], topic: 'Betonung' }, { a: ['cambio', 'cambió'], de: ['Wechsel', 'er wechselte'], topic: 'Betonung' },
  { a: ['papa', 'papá'], de: ['Kartoffel / Papst', 'Papa'], topic: 'Betonung' }, { a: ['sabana', 'sábana'], de: ['Savanne', 'Bettlaken'], topic: 'Betonung' },
  { a: ['término', 'termino', 'terminó'], de: ['Begriff', 'ich beende', 'er beendete'], topic: 'Betonung' }, { a: ['público', 'publico', 'publicó'], de: ['Publikum', 'ich veröffentliche', 'sie veröffentlichte'], topic: 'Betonung' },
  { a: ['práctica', 'practica', 'practicó'], de: ['Praxis', 'er übt', 'er übte'], topic: 'Betonung' }, { a: ['hacia', 'hacía'], de: ['in Richtung', 'er machte'], topic: 'Betonung' },
  { a: ['secretaria', 'secretaría'], de: ['Sekretärin', 'Sekretariat'], topic: 'Betonung' }, { a: ['cortes', 'cortés'], de: ['Schnitte', 'höflich'], topic: 'Betonung' },
  { a: ['esta', 'está'], de: ['diese', 'ist'], topic: 'Betonung' }, { a: ['cantara', 'cantará'], de: ['(dass) er sänge', 'er wird singen'], topic: 'Betonung' },
  { a: ['callo', 'cayó'], de: ['ich schweige', 'er fiel'], topic: 'Betonung' },
];

export const TONGUE: { l2: string; de: string; focus: string }[] = [
  { l2: 'Tres tristes tigres tragaban trigo en un trigal.', de: 'Drei traurige Tiger schluckten Weizen in einem Weizenfeld.', focus: 'tr' },
  { l2: 'Erre con erre cigarro, erre con erre barril, rápido ruedan los carros cargados de azúcar del ferrocarril.', de: 'R mit R …', focus: 'r / rr' },
  { l2: 'Pablito clavó un clavito. ¿Qué clavito clavó Pablito?', de: 'Pablito schlug einen kleinen Nagel ein …', focus: 'cl / Betonung' },
  { l2: 'El perro de San Roque no tiene rabo porque Ramón Rodríguez se lo ha cortado.', de: 'Der Hund von San Roque hat keinen Schwanz …', focus: 'rr' },
  { l2: 'Como poco coco como, poco coco compro.', de: 'Da ich wenig Kokos esse, kaufe ich wenig Kokos.', focus: 'c / o' },
  { l2: 'Pepe Pecas pica papas con un pico.', de: 'Pepe Pecas hackt Kartoffeln mit einer Hacke.', focus: 'p' },
  { l2: 'Compadre, cómprame un coco. Compadre, coco no compro, que el que poco coco come, poco coco compra.', de: 'Gevatter, kauf mir eine Kokosnuss …', focus: 'c' },
  { l2: 'El cielo está enladrillado, ¿quién lo desenladrillará? El desenladrillador que lo desenladrille buen desenladrillador será.', de: 'Der Himmel ist mit Ziegeln gepflastert …', focus: 'lange Wörter' },
  { l2: 'Si yo como como como, y tú comes como comes, ¿cómo comes como como? Si yo como como como.', de: 'Wenn ich esse, wie ich esse …', focus: 'como / cómo' },
  { l2: 'Treinta y tres tramos de troncos trozaron tres tristes trozadores.', de: 'Dreiunddreißig Stammstücke …', focus: 'tr' },
  { l2: 'Busca el bosque Francisco, un vasco bizco muy brusco.', de: 'Francisco sucht den Wald, ein sehr schroffer, schielender Baske.', focus: 'b / v / s' },
  { l2: 'Juan junta juncos junto a la zanja.', de: 'Juan sammelt Binsen neben dem Graben.', focus: 'j' },
];
