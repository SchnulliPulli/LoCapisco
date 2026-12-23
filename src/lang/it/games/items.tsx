import { useMemo } from 'react';
import { TENSES } from '../content/tenses';
import { PERSONS, VERBS } from '../content/verbs';
import { PP, SE } from '../content/quick';
import { hasTilde, plain, tildeReason } from '../lib/accent';
import { tr } from '@/lib/i18n';
import { shuffle } from '@/lib/normalize';
import { LEVELS, type Level } from '@/types';
import { missChoice } from '@/games/miss';
import type { GameProps } from '@/games/kit';
import { QuickChoice, type CItem, type Quick } from '@/games/quick';
import { words } from '@/games/pool';

const rank = (l: Level) => LEVELS.indexOf(l);
/** markiert einen Text als Oberflächentext (übersetzt wird erst bei der Anzeige) */
const mark = (t: string) => t;

// ---------- 1. Accento o no? ----------
/** Wörter, die sich nur im Satz entscheiden lassen: [Satz, Schreibungen (die erste stimmt), eigene Begründung] */
const ACC: [string, string[], string?][] = [
  ['Luca ___ stanco.', ['è', 'e', 'é']], ['Vorrei pane ___ acqua.', ['e', 'è']], ['Non vengo ___ sono malato.', ['perché', 'perchè', 'perche']],
  ['Vorrei un ___ di zucchero.', ["po'", 'pò', 'po']], ['Roma è una ___ bellissima.', ['città', 'citta', "citta'"]], ['___ il tuo numero?', ['Qual è', "Qual'è"], 'quale verliert vor è nur das e – ohne Apostroph.'],
  ['___, hai ragione!', ['Sì', 'Si']], ['Anna ___ alza presto.', ['si', 'sì']], ['Marco mi ___ una mano.', ['dà', 'da']],
  ['Il treno arriva ___ Milano.', ['da', 'dà', "da'"]], ['Non mangio né carne ___ pesce.', ['né', 'nè', 'ne']], ['Quante mele vuoi? – ___ voglio due.', ['Ne', 'Né']],
  ['Il gatto è ___, sotto il tavolo.', ['lì', 'li']], ['I libri? ___ leggo domani.', ['Li', 'Lì']], ['Pensa solo a ___.', ['sé', 'sè', 'se']],
  ['___ piove, resto a casa.', ['Se', 'Sé']], ['Domani (io) ___ a casa tardi.', ['tornerò', 'tornero', "tornero'"]], ['Nel 1492 Cristoforo Colombo ___ per le Indie.', ['partì', 'parti']],
  ['La farmacia è ___ vicino.', ['qui', 'quì']], ['Grazie, ___ bene.', ['sto', 'stò']], ['Non lo ___.', ['so', 'sò']],
  ['La nonna ___ la torta ogni domenica.', ['fa', 'fà', "fa'"]], ['Giulia è ___ di mia sorella.', ["un'amica", 'un amica'], 'una verliert vor Vokal das a → Apostroph (nur weiblich).'], ['Paolo è ___ di mio fratello.', ['un amico', "un'amico"], 'un ist die volle männliche Form, es fällt nichts weg → kein Apostroph.'],
  ['___ la stazione?', ["Dov'è", 'Dovè', 'Dove']], ['Prendo un ___.', ['caffè', 'caffé', 'caffe']], ['Mio cugino ha ___ anni.', ['ventitré', 'ventitrè', 'ventitre']],
  ['Oggi Sara non ___ venire.', ['può', 'puo', "puo'"]], ['Ne vorrei di ___.', ['più', 'piu', "piu'"]], ['Oggi è ___.', ['lunedì', 'lunedi', "lunedi'"]],
];
const END_ACC: Record<string, string> = { a: 'à', e: 'é', i: 'ì', o: 'ò', u: 'ù' };
/** Auswahl aus einem einzelnen Wort: mit Akzent gegen die typischen Fehler, ohne Akzent gegen eine falsche Endbetonung */
function spell(word: string, hint: string): CItem {
  const bare = plain(word), end = word.slice(-1);
  const wrong = !hasTilde(word) ? [bare.slice(0, -1) + END_ACC[bare.slice(-1)]] : [bare, end === 'é' ? `${bare.slice(0, -1)}è` : end === 'è' ? `${bare.slice(0, -1)}é` : `${bare}'`];
  return { q: hint, opts: [word, ...wrong], a: 0, why: tildeReason(word) };
}
function accentPool(level: Level): CItem[] {
  const ws = words(level, { single: true, minLen: 4, maxLen: 14 }).map((w) => ({ word: w.l2, hint: w.de }));
  const ts = TENSES.filter((t) => rank(t.level) <= rank(level) && !t.single && t.mood !== 'Imperativo');
  const vf = shuffle(VERBS.filter((v) => v.group !== 'reflexive')).slice(0, 60).map((v) => {
    const t = ts[Math.floor(Math.random() * ts.length)]; const p = Math.floor(Math.random() * 6);
    return { word: t.forms(v)[p]?.[0] ?? '', hint: `${v.inf} · ${PERSONS[p].split('/')[0]} · ${t.label.replace(/ \(.*\)$/, '')}` };
  });
  // nur Wörter auf Vokal, ausgewogen mit/ohne Akzent
  const all = [...ws, ...vf].filter((x) => /^[a-zàèéìòù]{4,}$/.test(x.word) && /[aeiouàèéìòù]$/.test(x.word));
  const withT = all.filter((x) => hasTilde(x.word)), without = all.filter((x) => !hasTilde(x.word));
  return [...ACC.map(([q, opts, why]) => ({ q, opts, a: 0, why: why ?? tildeReason(opts[0]) })), ...[...withT.slice(0, 40), ...shuffle(without).slice(0, 25)].map((x) => spell(x.word, x.hint))];
}
export function Tilde({ level, onEnd }: GameProps) {
  const items = useMemo(() => accentPool(level), [level]);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('Welche Schreibung stimmt?')} gram={['a2-accenti-apostrofo', 'b1-accentazione']}
    note={tr('Akzent, Apostroph oder nichts von beidem? Falsch kostet 3 Sekunden.')} miss={(x) => missChoice(`tilde:${x.opts[x.a]}`, x.q, x.opts, x.a, x.why, 'Rechtschreibung')} />;
}

/** Entscheidungsspiel 1: Essere o avere? */
export const DUO_1: Quick = { opts: ['essere', 'avere'], label: mark('Hilfsverb: essere oder avere?'), gram: ['a2-passato-ausiliari', 'a1-passato-prossimo'], items: SE.map(([q, a, f, why]) => ({ q, a, why: `${f} – ${why}` })) };
/** Entscheidungsspiel 2: Di o da? */
export const DUO_2: Quick = { opts: ['di', 'da'], label: mark('di oder da?'), gram: ['a2-di-da-per'], items: PP.map(([q, a, why]) => ({ q, a, why })) };

/** Falsche Freunde */
export const FF: [string, string, string, string, string][] = [
  // [italienisch, richtig, Falle, dritte Option, Merksatz]
  ['la firma', 'Unterschrift', 'Firma', 'Stempel', "Firma = l'azienda, la ditta"], ['caldo', 'warm, heiß', 'kalt', 'lauwarm', 'kalt = freddo'],
  ['la tassa', 'Steuer, Gebühr', 'Tasse', 'Tasche', 'Tasse = la tazza'], ['la tasca', 'Hosentasche', 'Handtasche', 'Tasse', 'Handtasche = la borsa'], ['il burro', 'Butter', 'Büro', 'Bürste', "Büro = l'ufficio"],
  ['la camera', 'Zimmer', 'Kamera', 'Keller', 'Fotokamera = la macchina fotografica'], ['la birra', 'Bier', 'Birne', 'Brille', 'Birne = la pera'], ['alto', 'hoch, groß', 'alt', 'laut', 'alt = vecchio'],
  ['la nonna', 'Oma', 'Nonne', 'Tante', 'Nonne = la suora'], ['il compasso', 'Zirkel', 'Kompass', 'Takt', 'Kompass = la bussola'], ['lo statista', 'Staatsmann', 'Statist', 'Statistiker', 'Statist = la comparsa'],
  ['la mappa', 'Landkarte, Plan', 'Mappe', 'Wappen', 'Mappe = la cartella'], ['il regalo', 'Geschenk', 'Regal', 'Regel', 'Regal = lo scaffale'], ['la notizia', 'Nachricht', 'Notiz', 'Note', "Notiz = l'appunto"],
  ['la fattoria', 'Bauernhof', 'Fabrik', 'Faktor', 'Fabrik = la fabbrica'], ['il dirigente', 'Führungskraft', 'Dirigent', 'Direktflug', "Dirigent = il direttore d'orchestra"], ["l'autista", 'Fahrer', 'Autist', 'Automechaniker', 'Autist = la persona autistica'],
  ['la cantina', 'Keller', 'Kantine', 'Gesang', 'Kantine = la mensa'], ['la stufa', 'Ofen', 'Stufe', 'Stoff', 'Stufe = il gradino'], ['il peperone', 'Paprika', 'scharfe Peperoni', 'Pfeffer', 'scharfe Peperoni = il peperoncino'],
  ['la gamba', 'Bein', 'Garnele', 'Gummi', 'Garnele = il gambero'], ['il concorso', 'Wettbewerb', 'Konkurs', 'Konzert', 'Konkurs = il fallimento'], ['la rata', 'Rate', 'Ratte', 'Rat', 'Ratte = il ratto · Rat = il consiglio'],
  ['il latte', 'Milch', 'Milchkaffee', 'Holzlatte', 'Wer „un latte“ bestellt, bekommt ein Glas Milch'], ['morbido', 'weich', 'morbid, krankhaft', 'mürrisch', 'morbid = morboso'], ['bravo', 'gut, tüchtig', 'brav', 'mutig', 'brav = ubbidiente'],
  ['nove', 'neun', 'neu', 'November', 'neu = nuovo'], ["l'equipaggio", 'Besatzung, Crew', 'Gepäck', 'Kutsche', 'Gepäck = il bagaglio'], ['simpatico', 'sympathisch, nett', 'mitfühlend', 'sympathisierend', 'Das ist ausnahmsweise kein falscher Freund 😉'],
  ['il confetto', 'Zuckermandel', 'Konfetti', 'Pralinenschachtel', 'Konfetti = i coriandoli'], ['il casino', 'Durcheinander (ugs.)', 'Spielkasino', 'Offiziersclub', 'Spielkasino = il casinò – mit Akzent!'], ['il fantasma', 'Gespenst', 'Fantasie', 'Fan', 'Fantasie = la fantasia'],
];
