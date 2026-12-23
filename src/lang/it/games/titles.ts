/** Titel, Symbol und Beschreibung der Spiele, deren Name von der Sprache abhängt */
export const TITLES: Record<string, { icon: string; title: string; desc: string }> = {
  genero: { icon: '⚖️', title: "il, lo, l' o la?", desc: '45 Sekunden: Welcher Artikel gehört zum Nomen?' },
  correcto: { icon: '✅', title: 'Giusto o no?', desc: 'Richtig oder falsch? Grammatik im Sekundentakt.' },
  ahorcado: { icon: '🎈', title: "L'impiccato", desc: 'Errate das Wort Buchstabe für Buchstabe.' },
  tilde: { icon: '`', title: 'Accento o no?', desc: 'perche, perchè oder perché? Finde in 60 Sekunden die richtige Schreibung.' },
  serestar: { icon: '🪞', title: 'Essere o avere?', desc: 'Welches Hilfsverb im Passato prossimo? Blitzentscheidung mit Begründung.' },
  porpara: { icon: '🧭', title: 'Di o da?', desc: 'Besitz oder Ausgangspunkt? Entscheide in Sekunden.' },
  falsos: { icon: '🎭', title: 'Falsche Freunde', desc: 'La firma ist keine Firma – tappst du in die Falle?' },
  escalera: { icon: '🪜', title: 'La Scala', desc: '12 Stufen, 3 Joker, immer schwerer: Wie hoch kommst du?' },
};
