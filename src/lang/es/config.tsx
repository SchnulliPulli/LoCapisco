import type { LangConfig } from '@/types/lang';

/** markiert einen Oberflächentext (übersetzt wird erst bei der Anzeige) */
const mark = (s: string) => s;

export const L: LangConfig = {
  code: 'es', flag: '🇪🇸', selfName: 'Español', uiLangLabel: 'Idioma de la app',
  dialects: [
    { id: 'es-ES', label: mark('Español de España'), short: '🇪🇸 España', ai: 'Spanien (vosotros, Wortschatz aus Spanien)' },
    { id: 'es-MX', label: mark('Español de México'), short: '🇲🇽 Latinoamérica', ai: 'Mexiko/Lateinamerika (ustedes statt vosotros)' },
    { id: 'es-AR', label: mark('Español rioplatense (AR)'), short: '🇦🇷 Río de la Plata', ai: 'Argentinien/Río de la Plata (voseo)' },
  ],
  logo: <>¡Lo<b>Entiendo</b>!</>, logoMini: <>¡L<b>E</b>!</>,
  buddy2d: { blurb: mark('Iberischer Luchs (3D)'), panda: 'Bambú' },
  scarf: [0xe0243f, 0xe0243f, 0xe0243f],
  chars: ['á', 'é', 'í', 'ó', 'ú', 'ñ'],
  sentenceChars: ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'],
  greeting: (h) => (h < 12 ? '¡Buenos días!' : h < 19 ? '¡Buenas tardes!' : '¡Buenas noches!'),
  say: {
    perfect: '¡Perfecto!', excellent: '¡Excelente!', wellDone: '¡Bien hecho!', keepGoing: '¡Sigue practicando!', right: '¡Correcto!', good: '¡Bien!', great: '¡Fenomenal!',
    jokeNext: '¿Y…?', tellJoke: mark('😂 Lola, cuéntame un chiste'), letsTalk: '¡Hablemos!', goal: mark('{n} XP heute – ¡genial!'), writeHere: 'Escribe aquí…',
    voiceTest: 'Hola, ¿cómo estás? Me alegro de verte.', updated: ['Nueva versión cargada', 'La app se recarga…'],
  },
  tour: { hello: mark('¡Hola! Ich bin Lola 🐾'), games: mark('18 Lernspiele – vom 60-Sekunden-Wortblitz bis zur Escalera. Perfekt für zwischendurch.') },
  ui: {
    verbHint: mark('“ ist kein spanischer Infinitiv (-ar, -er, -ir).'), verbSearch: mark('Verb (z. B. tener, caminar) oder deutsches Wort'),
    lookup: mark('Nachschlagen: z. B. subjuntivo, por para, tener …'), search: mark('🔍 Suche: z. B. subjuntivo, por para, Akzent, tener …'),
    punct: mark('Satzzeichen (¿ ¡ ? !)'), strictAuto: mark('Nach Niveau (A1–A2 locker · Akzente ab B1 · Groß-/Kleinschreibung ab B2 · ¿ ¡ ab C1)'),
    accentHint: mark('Akzente werden automatisch ergänzt (a = á).'), articleHint: <>Achtung: <i>el agua, el aula</i> – betontes a- bekommt <b>el</b>.</>,
    accentRule: 'Ab B1 zählt jede Tilde.', formal: mark('Formell (usted)'), casual: mark('Locker (tú)'),
    irregular: mark('An – nur Stammwechsler und unregelmäßige Verben'), subjunctiveAll: mark('Subjuntivo komplett'), reflexiveNote: '(angehängt bzw. davor bei Verneinung)', negWith: mark('mit „no“'),
    listening: 'Tipp: Die Betonung entscheidet über die Bedeutung – hablo (ich spreche) vs. habló (er sprach). Die Browserstimme betont nicht immer perfekt; vergleiche nach der Antwort beide Wörter.',
    writePlaceholder: mark('Escribe aquí… (wird automatisch als Entwurf gespeichert)'), tongue: mark('Trabalenguas'),
    certNote: mark('Dieser Nachweis dokumentiert die selbstständige Arbeit mit der Lern-App LoEntiendo und ersetzt kein offizielles Zertifikat (z. B. DELE/SIELE).'),
  },
  sampleVerb: 'tener', subjunctive: 'Subjuntivo',
  past: ['indef', 'impf', 'perf', 'plus', 'ant', 'simpf', 'sperf', 'splus'],
  regions: {
    A1: { place: 'Salamanca', icon: '🏛️', color: '#e8a33d' },
    A2: { place: 'Sevilla', icon: '💃', color: '#e2603f' },
    B1: { place: 'Valencia', icon: '🍊', color: '#d9415a' },
    B2: { place: 'Ciudad de México', icon: '🌮', color: '#8b4fd6' },
    C1: { place: 'Buenos Aires', icon: '🧉', color: '#3d7be0' },
    C2: { place: 'Bogotá', icon: '🦜', color: '#1f9d74' },
  },
  roadDeco: {
    A1: ['🌻', '🏰', '🐑', '🌳'], A2: ['🍊', '⛪', '🌞', '🎸'], B1: ['🌊', '🥘', '⛵', '🎆'],
    B2: ['🌵', '🏜️', '🌶️', '🎺'], C1: ['💃', '🌉', '🥩', '🎭'], C2: ['🌴', '☕', '⛰️', '🦋'],
  },
  emoji: { vocab: ['🃏', '🍊', '🌮', '🧠', '⭐', '🎈'], general: ['⭐', '🌟', '🐾', '🌮', '🎈', '✨'] },
  exam: {
    name: 'DELE', task: 'Tarea', title: mark('DELE-Probeprüfung'), navSub: 'DELE / SIELE', passed: ['APTO', 'NO APTO'],
    passedText: mark('Bestanden: {n} von 100 Punkten.'), failedText: mark('Noch nicht bestanden – in mindestens einer Gruppe fehlen Punkte.'),
    write: 'Escriba aquí…', sound: 'M: Hola. Esta es una prueba de sonido.',
  },
  accentTopic: 'b1-acentuacion', articleTopic: 'a1-articulos',
  freeWriting: { id: 'libre', type: 'narración', check: 'Alle Fragen haben ¿…? und Ausrufe ¡…!' },
  ai: {
    formal: 'formell/höflich (usted bzw. Sie)', casual: 'locker/umgangssprachlich (tú/vos bzw. du)', variants: '„tú“ / „usted“, „Spanien“ / „Lateinamerika“, „vos“',
    grammar: 'Subjuntivo nach „ojalá“, ser/estar, por/para', accents: 'Akzente und ¿ ¡', both: 'tú/usted',
  },
  detect: { chars: /[ñ¿¡áéíóú]/g, words: ['el', 'la', 'los', 'las', 'que', 'de', 'y', 'es', 'por', 'para', 'con', 'un', 'una', 'no', 'en', 'me', 'se', 'lo', 'muy', 'pero', 'yo', 'tú', 'está', 'hay'] },
  onlineVoice: 'Google español',
  clozeStop: 'el la los las un una unos unas de del al a en y o que por para con sin se lo le les me te nos os su sus mi mis tu tus es son está están era fue muy más pero como este esta esto ese esa eso no sí ya también hay',
  freeAdverbs: ['hoy', 'mañana', 'ayer', 'ahora', 'anoche', 'luego', 'después', 'entonces', 'normalmente', 'generalmente', 'frecuentemente', 'a veces', 'todos los días', 'esta noche', 'esta tarde', 'esta mañana', 'por la mañana', 'por la tarde', 'por la noche'],
};
