/** Was Gina sagt, wenn sie vom Bildschirmrand hereinlugt – je nach Seite und Anlass. Eigene Sätze. */
import type { Line, Mood } from '../components/Buddy';

const L = (ita: string, de: string, mood: Mood = 'happy'): Line & { mood: Mood } => ({ it: ita, de, mood });
export type PeekLine = ReturnType<typeof L>;

export const PEEK: Record<string, PeekLine[]> = {
  general: [
    L("Psst! Passavo di qui per caso… 👀", 'Psst! Ich bin nur zufällig vorbeigekommen … 👀', 'wow'),
    L("Ti sono mancata? Tu a me sì.", 'Hast du mich vermisst? Ich dich schon.'),
    L("Altri cinque minuti e ti offro un gelato. Immaginario.", 'Noch fünf Minuten und ich lade dich auf ein Eis ein. Ein imaginäres.', 'laugh'),
    L("Ciao, ciao! Che cosa impariamo oggi?", 'Hallo, hallo! Was lernen wir heute?'),
    L("Lo sai? Noi linci di giorno dormiamo quasi sempre. Tu invece non hai scuse.", 'Wusstest du’s? Wir Luchse schlafen tagsüber fast immer. Du dagegen hast keine Ausrede.', 'laugh'),
  ],
  idle: [
    L("Ci sei ancora? O sei al bar a prendere un caffè senza di me?", 'Bist du noch da? Oder trinkst du in der Bar einen Kaffee ohne mich?', 'think'),
    L("Toc, toc… C'è qualcuno? 🐾", 'Klopf, klopf … Ist da jemand? 🐾', 'think'),
    L("Mi annoio… Facciamo un giochino veloce?", 'Mir ist langweilig … Spielen wir schnell ein Spiel?', 'sad'),
  ],
  grammatik: [
    L("Trucco: dopo «voglio che» c'è sempre il congiuntivo.", 'Trick: Nach „voglio che“ kommt immer der Congiuntivo.', 'think'),
    L("Leggi prima il «Merksatz». È la versione breve e dolce!", 'Lies zuerst den Merksatz – die kurze, süße Version!'),
    L("Guarda gli «errori tipici»: così non cadi nella trappola.", 'Schau dir die „typischen Fehler“ an, dann tappst du nicht in die Falle.', 'wow'),
  ],
  verben: [
    L("Essere e stare hanno lo stesso participio: stato. Che pettegoli!", 'essere und stare teilen sich dasselbe Partizip: stato. Was für Tratschtanten!', 'laugh'),
    L("I ribelli del futuro: sarò, avrò, verrò, vorrò… Imparali a memoria!", 'Die Rebellen im Futur: sarò, avrò, verrò, vorrò … Lern sie auswendig!', 'think'),
    L("Di', fa', va', da', sta'. Ripeti con me come un rap!", 'Di’, fa’, va’, da’, sta’. Sprich mir nach wie einen Rap!', 'cheer'),
    L("I participi irregolari: fatto, detto, visto, messo… I miei preferiti!", 'Die unregelmäßigen Partizipien: fatto, detto, visto, messo … Meine Lieblinge!', 'happy'),
    L("Consiglio: attiva «Fokus: unregelmäßige» nel trainer. Senza pietà!", 'Tipp: Schalte im Trainer „Fokus: unregelmäßige“ ein. Ohne Gnade!', 'wow'),
  ],
  kurs: [
    L("Segui il percorso: ogni tappa ti avvicina al prossimo livello. 🗺️", 'Folge dem Weg: Jeder Halt bringt dich dem nächsten Niveau näher. 🗺️'),
    L("Alla fine di ogni unità c'è un forziere! Io non ho detto niente… 🎁", 'Am Ende jeder Einheit gibt es eine Truhe! Ich hab nichts gesagt … 🎁', 'wow'),
  ],
  spiele: [
    L("Si gioca! Ma sia chiaro: vinco sempre io.", 'Jetzt wird gespielt! Aber nur damit das klar ist: Ich gewinne immer.', 'laugh'),
    L("Il gioco del giorno? Dicono che porti fortuna. Lo dico io.", 'Das Spiel des Tages? Angeblich bringt es Glück. Sag ich.', 'happy'),
  ],
  vokabeln: [
    L("Ripassare un po' ogni giorno vale più di tanto in un giorno solo. Parola di lince!", 'Jeden Tag ein bisschen wiederholen bringt mehr als einmal viel. Luchs-Ehrenwort!'),
    L("Di' le parole ad alta voce. Anche la bocca ha memoria.", 'Sprich die Wörter laut aus. Auch der Mund hat ein Gedächtnis.', 'think'),
  ],
  schreiben: [L("Occhio agli accenti! Io li vedo tutti. Tutti. 👁️", 'Achtung, Akzente! Ich sehe sie alle. Alle. 👁️', 'wow')],
  sprechen: [L("Parla senza paura. Anche gli errori hanno un bell'accento.", 'Sprich ohne Angst. Auch Fehler haben einen schönen Akzent.')],
  hoeren: [L("Se non capisci subito, usa la modalità tartaruga 🐢.", 'Wenn du es nicht gleich verstehst, nimm den Schildkröten-Modus 🐢.')],
  combo: [
    L("Che serie! Mi affaccio solo per applaudire. 👏", 'Was für eine Serie! Ich schau nur rein, um zu klatschen. 👏', 'cheer'),
    L("Che fuoco! Chiamo i pompieri? 🔥", 'Du brennst ja! Soll ich die Feuerwehr rufen? 🔥', 'cheer'),
  ],
  struggle: [
    L("Con calma, c'è tempo. Premi 💡 «Tipp» o apri 📖 la grammatica!", 'Ganz ruhig, wir haben Zeit. Tipp auf 💡 „Tipp“ oder öffne 📖 die Grammatik!', 'think'),
    L("Gli errori sono la palestra del cervello. Continua a sudare!", 'Fehler sind das Fitnessstudio fürs Gehirn. Schwitz weiter!', 'happy'),
  ],
};

/** Seitenbezug: Pfad → Zeilen-Pool */
export function poolFor(path: string): string {
  if (path.startsWith('/verben')) return 'verben';
  if (path.startsWith('/grammatik') || path.startsWith('/nachschlagen')) return 'grammatik';
  if (path.startsWith('/lernpfad') || path.startsWith('/lektion')) return 'kurs';
  if (path.startsWith('/spiele')) return 'spiele';
  if (path.startsWith('/vokabel') || path.startsWith('/wortschatz')) return 'vokabeln';
  if (path.startsWith('/schreiben')) return 'schreiben';
  if (path.startsWith('/sprechen')) return 'sprechen';
  if (path.startsWith('/hoeren')) return 'hoeren';
  return 'general';
}

/** Andere Komponenten lassen Gina hereinschauen, z. B. bei einer Combo. */
export const ginaPeek = (kind: 'combo' | 'struggle') => window.dispatchEvent(new CustomEvent('gina:peek', { detail: kind }));
