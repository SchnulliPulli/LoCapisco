import { useMemo, useRef, useState, type ReactNode } from 'react';
import { TENSES } from '../content/tenses';
import { PERSONS, VERBS } from '../content/verbs';
import { PP, SE } from '../content/quick';
import { hasTilde, plain, syllables, tildeReason } from '../lib/accent';
import { tr } from '@/lib/i18n';
import { shuffle, stripAccents } from '@/lib/normalize';
import { LEVELS, type Level } from '@/types';
import { missGap } from '@/games/miss';
import { Hud, useCorrection, useCountdown, useFlash, type GameProps } from '@/games/kit';
import { Missed, type Quick } from '@/games/quick';
import { words } from '@/games/pool';

const rank = (l: Level) => LEVELS.indexOf(l);
/** markiert einen Text als Oberflächentext (übersetzt wird erst bei der Anzeige) */
const mark = (t: string) => t;

// ---------- 1. Tilde-Jagd ----------
interface TItem { word: string; hint: string }
function tildePool(level: Level): TItem[] {
  const ws = words(level, { single: true, minLen: 4, maxLen: 14 }).map((w) => ({ word: w.l2.toLowerCase(), hint: w.de }));
  const ts = TENSES.filter((t) => rank(t.level) <= rank(level) && !t.single && t.mood !== 'Imperativo');
  const vf: TItem[] = shuffle(VERBS.filter((v) => v.group !== 'reflexive')).slice(0, 40).map((v) => {
    const t = ts[Math.floor(Math.random() * ts.length)]; const p = Math.floor(Math.random() * 6);
    return { word: t.forms(v)[p][0], hint: `${v.inf} · ${PERSONS[p].split('/')[0]} · ${t.label.replace(/ \(.*\)$/, '')}` };
  }).filter((x) => !x.word.includes(' '));
  // mehrsilbig, ausgewogen mit/ohne Tilde
  const all = [...ws, ...vf].filter((x) => syllables(x.word).length >= 2 && /^[a-zñáéíóúü]+$/.test(x.word));
  const withT = all.filter((x) => hasTilde(x.word)), without = all.filter((x) => !hasTilde(x.word));
  return shuffle([...withT.slice(0, 60), ...without.slice(0, 40)]);
}
export function Tilde({ level, onEnd }: GameProps) {
  const pool = useMemo(() => tildePool(level), [level]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const it = pool[i % pool.length];
  const syl = syllables(it.word);
  const right = syl.findIndex((x) => hasTilde(x)); // -1 = keine Tilde
  const answer = (k: number) => {
    if (left === 0 || cor.paused) return;
    if (k === right) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {it.word}</span>); }
    else { add(-3); show('bad'); missed.current.push(it.word); missGap(`tilde:${it.word}`, `Akzent richtig setzen: ___ (${stripAccents(it.word)})`, it.word, 'Betonung und Tilde'); cor.show(<><b>{it.word}</b> – {tildeReason(it.word)}</>, { ids: it.hint.includes(' · ') ? ['a2-acentos-verbos', 'b1-acentuacion'] : ['b1-acentuacion'] }); setLast(<span><b className="bad-text">✗ {it.word}</b> – {tildeReason(it.word)}</span>); }
    setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{tr('Wo gehört die Tilde hin?')}</small>
        <div className="syl-row">{syl.map((x, k) => <button key={k} className="syl" onClick={() => answer(k)}>{plain(x)}</button>)}</div>
        <small className="muted">{it.hint}</small></div>
      <button className="btn wide" onClick={() => answer(-1)}>{tr('Keine Tilde')}</button>
      {last && <p className="small center">{last}</p>}
      <p className="muted small">{tr('Tippe die Silbe an, die eine Tilde bekommt. Falsch kostet 3 Sekunden.')}</p>
    </div>
  );
}

/** Entscheidungsspiel 1: ¿Ser o estar? */
export const DUO_1: Quick = { opts: ['ser', 'estar'], label: mark('ser oder estar?'), gram: ['a2-ser-vs-estar', 'a1-ser-estar-tener'], items: SE.map(([q, a, f, why]) => ({ q, a, why: `${f} – ${why}` })) };
/** Entscheidungsspiel 2: ¿Por o para? */
export const DUO_2: Quick = { opts: ['por', 'para'], label: mark('por oder para?'), gram: ['a2-por-para'], items: PP.map(([q, a, why]) => ({ q, a, why })) };

/** Falsche Freunde */
export const FF: [string, string, string, string, string][] = [
  // [spanisch, richtig, Falle, dritte Option, Merksatz]
  ['el gimnasio', 'Fitnessstudio', 'Gymnasium', 'Turnhalle der Uni', 'Gymnasium = el instituto'], ['el mantel', 'Tischdecke', 'Mantel', 'Decke', 'Mantel = el abrigo'],
  ['la tasa', 'Gebühr, Rate', 'Tasse', 'Tasche', 'Tasse = la taza'], ['la taza', 'Tasse', 'Steuer', 'Tasche', 'Steuer = el impuesto / la tasa'], ['el bombero', 'Feuerwehrmann', 'Bomber', 'Bonbonverkäufer', ''],
  ['la bala', 'Kugel (Geschoss)', 'Ball', 'Ballen', 'Ball = la pelota / el balón'], ['el pastel', 'Kuchen', 'Pastellfarbe', 'Pastete', ''], ['largo', 'lang', 'groß', 'breit', 'groß = grande'],
  ['la firma', 'Unterschrift', 'Firma', 'Stempel', 'Firma = la empresa'], ['constipado', 'erkältet', 'verstopft', 'gestresst', 'verstopft = estreñido'], ['el preservativo', 'Kondom', 'Konservierungsstoff', 'Schutzhülle', 'Konservierungsstoff = el conservante'],
  ['el mapa', 'Landkarte', 'Mappe', 'Plan', 'Mappe = la carpeta'], ['la carpeta', 'Mappe, Ordner', 'Teppich', 'Karte', 'Teppich = la alfombra'], ['el éxito', 'Erfolg', 'Ausgang', 'Exil', 'Ausgang = la salida'],
  ['el rato', 'Weile', 'Rat', 'Ratte', 'Rat = el consejo · Ratte = la rata'], ['el chiste', 'Witz', 'Kiste', 'Kirsche', 'Kiste = la caja'], ['la cola', 'Schlange (Warteschlange), Schwanz', 'Cola', 'Kohle', ''],
  ['el coche', 'Auto', 'Kutsche', 'Koch', 'Kutsche = el carruaje'], ['la mesa', 'Tisch', 'Messe', 'Messer', 'Messe = la feria / la misa'], ['el tenedor', 'Gabel', 'Tenor', 'Teller', 'Teller = el plato'],
  ['el bufete', 'Anwaltskanzlei', 'Buffet', 'Büfett-Schrank', 'Buffet = el bufé'], ['la vela', 'Kerze, Segel', 'Velo (Fahrrad)', 'Schleier', 'Fahrrad = la bicicleta'], ['el compás', 'Zirkel, Takt', 'Kompass', 'Vergleich', 'Kompass = la brújula'],
  ['la jarra', 'Krug', 'Jahr', 'Gitarre', 'Jahr = el año'], ['el despacho', 'Büro, Arbeitszimmer', 'Depesche', 'Abfertigung', ''], ['la camarera', 'Kellnerin', 'Kamera', 'Kameradin', 'Kamera = la cámara'],
  ['el mono', 'Affe (auch: Overall)', 'Mono (Ton)', 'Mönch', ''], ['la carta', 'Brief, Speisekarte', 'Fahrkarte', 'Karton', 'Fahrkarte = el billete'], ['simpático', 'sympathisch, nett', 'mitfühlend', 'sympathisierend', 'Das ist ausnahmsweise kein falscher Freund 😉'],
  ['la regla', 'Lineal, Regel (auch: Periode)', 'Regal', 'Reling', 'Regal = la estantería'], ['el talón', 'Ferse, Scheck', 'Talent', 'Gutschein', 'Talent = el talento'], ['la nota', 'Note (Schule), Notiz', 'Nötigung', 'Notar', ''],
];
