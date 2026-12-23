import type { LangConfig } from '@/types/lang';

/** markiert einen Oberflächentext (übersetzt wird erst bei der Anzeige) */
const mark = (s: string) => s;

export const L: LangConfig = {
  code: 'it', flag: '🇮🇹', selfName: 'Italiano', uiLangLabel: "Lingua dell'app",
  dialects: [
    { id: 'it-IT', label: mark('Italienisch (Italien)'), short: '🇮🇹 Italia', ai: 'Italien (Standarditalienisch)' },
    { id: 'it-CH', label: mark('Italienisch (Schweiz)'), short: '🇨🇭 Svizzera', ai: 'italienische Schweiz (Tessin/Graubünden; Helvetismen wie „natel“ oder „azione“ für Sonderangebot, wo üblich)' },
  ],
  logo: <>Lo<b>Capisco</b><i>!</i></>, logoMini: <>L<b>C</b><i>!</i></>,
  buddy2d: { blurb: mark('Alpenluchs (3D)'), panda: 'Bambù' },
  scarf: [0x0b8f4d, 0xffffff, 0xd8203a],
  chars: ['à', 'è', 'é', 'ì', 'ò', 'ù'],
  sentenceChars: ['à', 'è', 'é', 'ì', 'ò', 'ù', 'È'],
  greeting: (h) => (h < 12 ? 'Buongiorno!' : h < 18 ? 'Buon pomeriggio!' : 'Buonasera!'),
  say: {
    perfect: 'Perfetto!', excellent: 'Eccellente!', wellDone: 'Ben fatto!', keepGoing: 'Continua a esercitarti!', right: 'Esatto!', good: 'Benissimo!', great: 'Fantastico!',
    jokeNext: 'E poi…?', tellJoke: mark('😂 Gina, raccontami una barzelletta'), letsTalk: 'Parliamo!', goal: mark('{n} XP heute – fantastico!'), writeHere: 'Scrivi qui…',
    voiceTest: 'Ciao, come stai? Che bello vederti!', updated: ['Nuova versione caricata', 'L’app si ricarica…'],
  },
  tour: { hello: mark('Ciao! Ich bin Gina 🐾'), games: mark('18 Lernspiele – vom 60-Sekunden-Wortblitz bis zum großen Treppenspiel. Perfekt für zwischendurch.') },
  ui: {
    verbHint: mark('“ ist kein italienischer Infinitiv (-are, -ere, -ire).'), verbSearch: mark('Verb (z. B. avere, camminare) oder deutsches Wort'),
    lookup: mark('Nachschlagen: z. B. congiuntivo, di da, andare …'), search: mark('🔍 Suche: z. B. congiuntivo, di da, Akzent, avere …'),
    punct: mark('Satzzeichen (? ! .)'), strictAuto: mark('Nach Niveau (A1–A2 locker · Akzente ab B1 · Groß-/Kleinschreibung ab B2 · Satzzeichen ab C1)'),
    accentHint: mark('Akzente werden automatisch ergänzt (a = à).'), articleHint: <><b>lo</b> vor s + Konsonant, z, gn, ps, y (<i>lo zaino</i>) · <b>l'</b> vor Vokal (<i>l'acqua</i>).</>,
    accentRule: 'Ab B1 zählt jeder Akzent.', formal: mark('Formell (Lei)'), casual: mark('Locker (tu)'),
    irregular: mark('An – nur -isc-Verben und unregelmäßige Verben'), subjunctiveAll: mark('Congiuntivo komplett'), reflexiveNote: mark('(angehängt; bei Lei/Loro davor)'), negWith: mark('mit „non“'),
    listening: mark('Tipp: Doppelkonsonanten und Betonung entscheiden über die Bedeutung – pala (Schaufel) und palla (Ball), parlo (ich spreche) und parlò (er sprach). Die Browserstimme ist nicht immer perfekt; vergleiche nach der Antwort beide Wörter.'),
    writePlaceholder: mark('Scrivi qui … (wird automatisch als Entwurf gespeichert)'), tongue: mark('Scioglilingua'),
    certNote: mark('Dieser Nachweis dokumentiert die selbstständige Arbeit mit der Lern-App LoCapisco und ersetzt kein offizielles Zertifikat (z. B. CILS/CELI/PLIDA).'),
  },
  sampleVerb: 'avere', subjunctive: 'Congiuntivo',
  past: ['perf', 'impf', 'plus', 'indef', 'ant', 'sperf', 'simpf', 'splus'],
  regions: {
    A1: { place: 'Roma', icon: '🏛️', color: '#e8a33d' },
    A2: { place: 'Bologna', icon: '🍝', color: '#e2603f' },
    B1: { place: 'Napoli', icon: '🌋', color: '#d9415a' },
    B2: { place: 'Palermo', icon: '🍋', color: '#8b4fd6' },
    C1: { place: 'Milano', icon: '🎭', color: '#3d7be0' },
    C2: { place: 'Firenze', icon: '🎨', color: '#1f9d74' },
  },
  roadDeco: {
    A1: ['⛲', '🛵', '🐺', '🌳'], A2: ['🍝', '🧀', '🚲', '🏰'], B1: ['🍕', '⛵', '🌊', '🎆'],
    B2: ['🐟', '🌞', '🏖️', '🌵'], C1: ['👗', '☕', '🚋', '🎻'], C2: ['🖋️', '🌻', '🍷', '📜'],
  },
  emoji: { vocab: ['🃏', '🍋', '🍕', '🧠', '⭐', '🎈'], general: ['⭐', '🌟', '🐾', '🍝', '🎈', '✨'] },
  exam: {
    name: 'PLIDA', task: 'Compito', title: mark('Probeprüfung nach PLIDA-Art'), navSub: 'CILS / CELI / PLIDA', passed: ['SUPERATO', 'NON SUPERATO'],
    passedText: mark('Bestanden: {n} von 120 Punkten.'), failedText: mark('Noch nicht bestanden – in mindestens einem Teil fehlen Punkte.'),
    write: 'Scriva qui…', sound: 'M: Buongiorno. Questa è una prova audio.',
  },
  accentTopic: 'b1-accentazione', articleTopic: 'a1-articoli',
  freeWriting: { id: 'libero', type: 'narrazione', check: "Alle Akzente (è, perché, città) und Apostrophe (l'amico, un'amica) sitzen." },
  ai: {
    formal: 'formell/höflich (Lei bzw. Sie)', casual: 'locker/umgangssprachlich (tu bzw. du)', variants: '„tu“ / „Lei“, „Italien“ / „Schweiz“, „Norden“ / „Süden“',
    grammar: 'Congiuntivo nach „penso che“, essere/avere als Hilfsverb, di/da, ci/ne', accents: 'Akzente (è/é, à, ì, ò, ù), Apostrophe und Doppelkonsonanten', both: 'tu/Lei',
  },
  detect: {
    chars: /[àèéìòù]/g, extra: /\b(?:l|un|c|d|dell|all|nell|dall|sull|quell)['’][a-zàèéìòù]/g, // elidierte Artikel und Präpositionen: l'amico, un'idea
    words: ['il', 'lo', 'la', 'gli', 'le', 'che', 'di', 'e', 'è', 'sono', 'per', 'con', 'un', 'una', 'non', 'mi', 'ti', 'si', 'ci', 'molto', 'ma', 'io', 'tu', 'ho', 'ha', 'del', 'della', 'come', 'ciao'],
  },
  onlineVoice: 'Google italiano',
  clozeStop: 'il lo la i gli le un uno una di del dello della dei degli delle a al allo alla ai agli alle da dal dallo dalla dai dagli dalle in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle e ed o che per con si ci ne lo li mi ti vi non è sono era erano fu ha hanno c più molto ma come questo questa quello quella queste questi quelle anche già sì perché quando dove suo sua suoi sue loro mio mia tuo tua',
  freeAdverbs: ['oggi', 'domani', 'ieri', 'adesso', 'ora', 'stasera', 'stamattina', 'stanotte', 'dopo', 'poi', 'allora', 'normalmente', 'di solito', 'spesso', 'a volte', 'ogni giorno', 'tutti i giorni', 'ieri sera', 'domani sera', 'questa sera', 'questa mattina', 'la mattina', 'il pomeriggio', 'la sera', 'di mattina', 'di sera'],
};
