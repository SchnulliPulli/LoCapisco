/** Titel, Symbol und Beschreibung der Spiele, deren Name von der Sprache abhängt */
export const TITLES: Record<string, { icon: string; title: string; desc: string }> = {
  genero: { icon: '⚖️', title: '¿el o la?', desc: '45 Sekunden: Welcher Artikel gehört zum Nomen?' },
  correcto: { icon: '✅', title: '¿Correcto o no?', desc: 'Richtig oder falsch? Grammatik im Sekundentakt.' },
  ahorcado: { icon: '🎈', title: 'Ahorcado', desc: 'Errate das Wort Buchstabe für Buchstabe.' },
  tilde: { icon: '´', title: 'Tilde-Jagd', desc: 'Wo kommt der Akzent hin – oder gar keiner? 60 Sekunden.' },
  serestar: { icon: '🪞', title: '¿Ser o estar?', desc: 'Blitzentscheidung mit Begründung.' },
  porpara: { icon: '🧭', title: '¿Por o para?', desc: 'Grund oder Ziel? Entscheide in Sekunden.' },
  falsos: { icon: '🎭', title: 'Falsche Freunde', desc: 'Gimnasio ist kein Gymnasium – tappst du in die Falle?' },
  escalera: { icon: '🪜', title: 'La Escalera', desc: '12 Stufen, 3 Joker, immer schwerer: Wie hoch kommst du?' },
};
