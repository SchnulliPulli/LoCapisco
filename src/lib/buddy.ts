import type { Line, Mood } from '../components/Buddy';

const L = (ita: string, de: string): Line => ({ it: ita, de });
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export const LINES = {
  morning: [L("Buongiorno! Cominciamo con energia?", 'Guten Morgen! Fangen wir voller Energie an?'), L("Ciao! Un caffettino e poi si impara, va bene?", 'Hallo! Ein Käffchen und dann lernen wir, okay?')],
  day: [L("Ciao! Che bello che sei qui.", 'Hallo! Schön, dass du da bist.'), L("Buongiorno! Facciamo un po' di pratica?", 'Guten Tag! Üben wir ein bisschen?')],
  evening: [L("Buonasera! Cinque minuti prima di dormire, ti va?", 'Guten Abend! Fünf Minuten vor dem Schlafen, hast du Lust?'), L("Ciao! Il cervello impara mentre dormi. Approfittiamone!", 'Hallo! Das Gehirn lernt im Schlaf. Nutzen wir das!')],
  risk: [L("La tua serie è più morta di mia nonna… beh, quasi. La puoi ancora resuscitare!", 'Deine Serie ist toter als meine Oma … na ja, fast. Du kannst sie noch wiederbeleben!'), L("Se oggi non ti eserciti, mi metto a piangere. E noi linci piangiamo MALISSIMO.", 'Wenn du heute nicht übst, fange ich an zu weinen. Und wir Luchse weinen FURCHTBAR.'), L("Oddio! La tua serie è in pericolo. Salviamola insieme!", 'Oh Gott! Deine Serie ist in Gefahr. Retten wir sie gemeinsam!')],
  goal: [L("Obiettivo raggiunto! Ti meriti un pisolino. O due.", 'Ziel erreicht! Du hast dir ein Nickerchen verdient. Oder zwei.'), L("Obiettivo del giorno raggiunto! Sono fiera di te.", 'Tagesziel erreicht! Ich bin stolz auf dich.')],
  correct: [L("E vai!", 'Zack, so geht das!'), L("Ti adoro!", 'Ich liebe dich (ein bisschen)!'), L("Grande!", 'Klasse!'), L("Che genio! Quasi quanto me.", 'Was für ein Genie! Fast so genial wie ich.'), L("Molto bene!", 'Sehr gut!'), L("Esatto!", 'Genau!'), L("Perfetto!", 'Perfekt!'), L("Proprio così!", 'Genau so ist es!'), L("Fantastico!", 'Fantastisch!'), L("Sei un fenomeno!", 'Du bist ein Phänomen!')],
  combo: [L("Che fuoco! Chiamate i pompieri. 🔥", 'Du brennst! Ruft die Feuerwehr. 🔥'), L("Basta, basta, che mi innamoro!", 'Hör auf, hör auf, sonst verliebe ich mich!'), L("Sei in forma smagliante!", 'Du bist in Topform!'), L("Chi ti ferma più? Avanti così!", 'Wer hält dich noch auf? Weiter so!'), L("Evviva! Che serie!", 'Hurra! Was für eine Serie!')],
  almost: [L("Uh, per un pelo! E io di peli me ne intendo.", 'Uh, um ein Haar! Und von Haaren verstehe ich was.'), L("Quasi! Attenzione agli accenti.", 'Fast! Achte auf die Akzente.'), L("Ci sei quasi. Manca solo un dettaglio!", 'Ganz nah dran. Es fehlt nur ein Detail!')],
  wrong: [L("Ahi, ahi, ahi… Faccio finta di non aver visto. 🙈", 'Ai, ai, ai … Ich tu so, als hätte ich nichts gesehen. 🙈'), L("Errore! Ma un errore di gran classe.", 'Fehler! Aber ein Fehler mit viel Stil.'), L("Mia nonna avrebbe fatto lo stesso. E mia nonna è una lince morta.", 'Meine Oma hätte es genauso gemacht. Und meine Oma ist ein toter Luchs.'), L("Non fa niente. Sbagliando si impara!", 'Macht nichts. Aus Fehlern lernt man!'), L("Uh, questa era difficile. Guarda la soluzione.", 'Oh, die war schwer. Schau dir die Lösung an.'), L("Con calma. La prossima andrà meglio.", 'Ruhig bleiben. Die nächste klappt besser.'), L("Vuoi vedere la grammatica? Premi il libro 📖.", 'Willst du die Grammatik sehen? Tipp auf das Buch 📖.')],
  great: [L("Trenta e lode! Questo risultato lo metto in cornice.", 'Bestnote mit Auszeichnung! Dieses Ergebnis rahme ich ein.'), L("Incredibile! Sei una macchina.", 'Unglaublich! Du bist eine Maschine.'), L("Eccellente! Così si fa.", 'Ausgezeichnet! So macht man das.')],
  good: [L("Bel lavoro! Sei sulla strada giusta.", 'Gute Arbeit! Du bist auf dem richtigen Weg.'), L("Ben fatto! Ogni giorno un pochino meglio.", 'Gut gemacht! Jeden Tag ein bisschen besser.')],
  low: [L("Beh… l'importante è partecipare. Lo dice chi perde. Ancora una volta!", 'Na ja … dabei sein ist alles. Sagt, wer verliert. Nochmal!'), L("L'importante è esercitarsi. Ci riproviamo?", 'Wichtig ist das Üben. Versuchen wir es nochmal?'), L("Un passo alla volta. Ripetere è la chiave!", 'Schritt für Schritt. Wiederholen ist der Schlüssel!')],
  facts: [
    L("Lo sapevi che l'italiano è lingua ufficiale anche in Svizzera, a San Marino e in Vaticano?", 'Wusstest du, dass Italienisch auch in der Schweiz, in San Marino und im Vatikan Amtssprache ist?'),
    L("Lo sapevi che sono una lince delle Alpi? In Italia siamo rarissime.", 'Wusstest du, dass ich ein Luchs aus den Alpen bin? In Italien sind wir äußerst selten.'),
    L("Curiosità: l'alfabeto italiano ha solo 21 lettere. J, K, W, X e Y si usano soprattutto nelle parole straniere.", 'Kurioses: Das italienische Alphabet hat nur 21 Buchstaben. J, K, W, X und Y kommen vor allem in Fremdwörtern vor.'),
    L("In Toscana molti dicono «babbo» invece di «papà». Che bello!", 'In der Toskana sagen viele „babbo“ statt „papà“. Wie schön!'),
    L("Lo sapevi che molte parole italiane vengono dall'arabo? Per esempio: «zucchero», «cotone», «magazzino».", 'Wusstest du, dass viele italienische Wörter aus dem Arabischen kommen? Zum Beispiel „zucchero“, „cotone“, „magazzino“.'),
    L("Trucco: il congiuntivo si trova spesso dopo «che». Attenzione a questa parolina!", 'Trick: Der Congiuntivo steht oft nach „che“. Achte auf dieses Wörtchen!'),
    L("Consiglio: ascolta la radio italiana dieci minuti al giorno. Il tuo orecchio ti ringrazierà!", 'Tipp: Hör täglich zehn Minuten italienisches Radio. Dein Ohr wird es dir danken!'),
    L("Lo sapevi che i musicisti di tutto il mondo leggono parole italiane? «Piano», «forte», «allegro»…", 'Wusstest du, dass Musiker auf der ganzen Welt italienische Wörter lesen? „Piano“, „forte“, „allegro“ …'),
  ],
};

export function buddyLine(kind: keyof typeof LINES): Line { return pick(LINES[kind]); }
export const moodFor: Record<'correct' | 'almost' | 'wrong', Mood> = { correct: 'happy', almost: 'think', wrong: 'sad' };
export function greetLine(name = ''): Line {
  const h = new Date().getHours();
  const l = buddyLine(h < 12 ? 'morning' : h < 19 ? 'day' : 'evening');
  const n = name.trim();
  if (!n) return l;
  // Name nach der ersten Begrüßungsformel einfügen: „Ciao! …“ → „Ciao, Alex! …“
  const add = (t: string) => t.replace(/^([^!,]+?)([!,])/, (_m, a, b) => `${a}, ${n}${b === ',' ? '!' : b}`);
  return { it: add(l.it), de: add(l.de) };
}
