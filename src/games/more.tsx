import { keepFocus } from '../lib/keepFocus';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { TENSES } from '../content/tenses';
import { PERSONS, VERBS } from '../content/verbs';
import { hasTilde, plain, tildeReason } from '../lib/accent';
import { norm, shuffle, stripAccents } from '../lib/normalize';
import { speak, ttsSupported } from '../lib/speech';
import { getState, strictAccentsFor, useProgress } from '../store';
import { LEVELS, type Level } from '../types';
import { missChoice, missTilde } from './miss';
import { Hud, useCorrection, useCountdown, useFlash, type GameProps } from './kit';
import { sentences, words } from './pool';
import { tr } from '../lib/i18n';
import { tenseGrammar } from '../lib/grammarFor';

const rank = (l: Level) => LEVELS.indexOf(l);
const Missed = ({ items }: { items: string[] }) => items.length ? <div className="missed"><p className="eyebrow">{tr('Zum Wiederholen')}</p>{items.slice(0, 14).map((m, i) => <span key={i} className="chip">{m}</span>)}</div> : null;

// ---------- Schnelle Auswahl (für Akzente, essere/avere, di/da, falsche Freunde) ----------
interface CItem { q: string; opts: string[]; a: number; why: string; sub?: string }
function QuickChoice({ items, onEnd, seconds = 60, label, gram, note, miss }: { items: CItem[]; onEnd: GameProps['onEnd']; seconds?: number; label: string; gram?: string[]; note?: string; miss?: (x: CItem) => void }) {
  const pool = useMemo(() => shuffle(items).map((x) => { const o = shuffle(x.opts.map((t, k) => ({ t, ok: k === x.a }))); return { ...x, o }; }), [items]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(seconds, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  const it = pool[i % pool.length];
  const pick = (ok: boolean) => {
    if (left === 0 || cor.paused) return;
    const sol = it.opts[it.a];
    if (ok) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {it.why}</span>); }
    else {
      add(-3); show('bad'); missed.current.push(it.q.includes('___') ? it.q.replace('___', sol) : `${it.q} = ${sol}`);
      if (miss) miss(it); else missChoice(`gram:${it.q}`, it.q, it.opts, it.a, it.why);
      cor.show(<><b>{sol}</b>: {it.why}</>, gram ? { ids: gram } : undefined); setLast(<span className="bad-text">✗ {sol}: {it.why}</span>);
    }
    setI(i + 1);
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{label}</small><b>{it.q}</b>{it.sub && <small className="muted">{it.sub}</small>}</div>
      <div className={`options ${it.o.length === 2 ? 'two' : ''}`}>{it.o.map((o) => <button key={o.t} className="opt" onClick={() => pick(o.ok)}>{o.t}</button>)}</div>
      {last && <p className="small center">{last}</p>}
      {note && <p className="muted small">{note}</p>}
    </div>
  );
}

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
  const ws = words(level, { single: true, minLen: 4, maxLen: 14 }).map((w) => ({ word: w.it, hint: w.de }));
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
    note={tr('Akzent, Apostroph oder nichts von beidem? Falsch kostet 3 Sekunden.')} miss={(x) => missTilde(x.opts[x.a], x.q, x.opts, x.a, x.why)} />;
}

// ---------- 2. Essere o avere? ----------
import { SE } from '../content/quick';
export function SerEstar({ level, onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => SE.slice(0, rank(level) < 1 ? 20 : SE.length).map(([q, a, f, why]) => ({ q, opts: ['essere', 'avere'], a, why: `${f} – ${why}` })), [level]);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('Hilfsverb: essere oder avere?')} gram={['a2-passato-ausiliari', 'a1-passato-prossimo']} />;
}

// ---------- 3. Di o da? ----------
import { PP } from '../content/quick';
export function PorPara({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => PP.map(([q, a, why]) => ({ q, opts: ['di', 'da'], a, why })), []);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('di oder da?')} gram={['a2-di-da-per']} />;
}

// ---------- 4. Falsche Freunde ----------
const FF: [string, string, string, string, string][] = [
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
export function Falsos({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => FF.map(([ita, ok, trap, other, tip]) => ({ q: ita, opts: [ok, trap, other], a: 0, why: `${ita} = ${ok}${tip ? ` (${tip})` : ''}` })), []);
  return <QuickChoice items={items} onEnd={onEnd} label={tr('Was bedeutet …? Vorsicht, falsche Freunde!')} />;
}

// ---------- 5. Zeiten-Detektiv ----------
export function Detective({ level, onEnd }: GameProps) {
  const ts = useMemo(() => TENSES.filter((t) => rank(t.level) <= Math.max(1, rank(level)) && !t.single), [level]);
  const make = () => {
    for (let n = 0; n < 50; n++) {
      const v = VERBS[Math.floor(Math.random() * VERBS.length)];
      const t = ts[Math.floor(Math.random() * ts.length)];
      const ps = t.forms(v).map((f, i) => (f.length ? i : -1)).filter((i) => i >= 0);
      if (!ps.length) continue;
      const p = ps[Math.floor(Math.random() * ps.length)];
      const f = t.forms(v)[p][0];
      // nur eindeutige Formen: darf in keiner anderen gewählten Zeit vorkommen
      const clash = ts.filter((o) => o.id !== t.id && o.forms(v).some((x) => x.includes(f)));
      if (clash.length) continue;
      const wrong = shuffle(ts.filter((o) => o.id !== t.id)).slice(0, 3);
      return { v, t, f, opts: shuffle([t, ...wrong]) };
    }
    return null;
  };
  const [q, setQ] = useState(make);
  const [score, setScore] = useState(0);
  const [last, setLast] = useState<ReactNode>(null);
  const missed = useRef<string[]>([]);
  const { flash, show } = useFlash();
  const s = useRef(score); s.current = score;
  const cor = useCorrection();
  const { left, add } = useCountdown(60, () => onEnd(s.current, <Missed items={missed.current} />), cor.paused);
  if (!q) return <p>{tr('Keine Formen gefunden.')}</p>;
  const pick = (id: string) => {
    if (left === 0 || cor.paused) return;
    if (id === q.t.id) { setScore(score + 1); show('ok'); setLast(<span className="ok-text">✓ {q.f} = {q.t.label}</span>); }
    else { add(-3); show('bad'); missed.current.push(`${q.f}: ${q.t.label}`); { const o = q.opts.map((x) => x.label); missChoice(`form:${q.v.inf}|${q.f}`, `Welche Zeit ist „${q.f}“ (${q.v.inf})?`, o, o.indexOf(q.t.label), undefined, 'Verben'); } cor.show(<>{q.f} = <b>{q.t.label}</b> ({q.v.inf})</>, { ids: tenseGrammar(q.t.id) }); setLast(<span className="bad-text">✗ {q.f} ist {q.t.label} von {q.v.inf}</span>); }
    setQ(make());
  };
  return (
    <div className={`flashwrap ${flash}`}>
      {cor.node}<Hud time={left} score={score} />
      <div className="card big-q"><small>{tr('Welche Zeit / welcher Modus?')}</small><b>{q.f}</b><small className="muted">{q.v.inf} · {q.v.de}</small></div>
      <div className="options">{q.opts.map((o) => <button key={o.id} className="opt" onClick={() => pick(o.id)}>{o.label.replace(/ \(.*\)$/, '')}</button>)}</div>
      {last && <p className="small center">{last}</p>}
    </div>
  );
}

// ---------- 6. Diktat ----------
export function Dictado({ level, onEnd }: GameProps) {
  const { settings } = useProgress();
  const list = useMemo(() => sentences(level).slice(0, 6), [level]);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [res, setRes] = useState<{ w: string; ok: boolean; acc: boolean }[] | null>(null);
  const [score, setScore] = useState(0);
  const missed = useRef<string[]>([]);
  if (!ttsSupported()) return <p>{tr('Für das Diktat braucht dein Browser eine Sprachausgabe.')}</p>;
  if (!list.length) return <p>{tr('Keine Sätze für dieses Niveau.')}</p>;
  const cur = list[i];
  const play = (slow = false) => speak(cur.it, { ...settings, ttsRate: slow ? 0.6 : settings.ttsRate });
  const check = () => {
    const strict = strictAccentsFor(getState());
    const target = norm(cur.it, true).split(' '), got = norm(val, true).split(' ');
    const r = target.map((w, k) => {
      const g = got[k] ?? '';
      const exact = g === w, loose = stripAccents(g) === stripAccents(w);
      return { w, ok: exact || (loose && !strict), acc: loose && !exact };
    });
    const pts = r.filter((x) => x.ok).length;
    setScore(score + pts); setRes(r);
    if (pts < r.length) missed.current.push(cur.it);
  };
  const next = () => { if (i + 1 >= list.length) onEnd(score, <Missed items={missed.current} />); else { setI(i + 1); setVal(''); setRes(null); } };
  return (
    <>
      <Hud score={score} extra={<span className="hud-pill">{tr('Satz')} {i + 1}/{list.length}</span>} />
      <div className="card center">
        <div className="row center"><button className="btn primary" onClick={() => play()}>{tr('▶ Anhören')}</button><button className="btn" onClick={() => play(true)}>{tr('🐢 Langsam')}</button></div>
        <div className="inrow">
          <textarea className="input" rows={2} value={val} aria-readonly={!!res} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (res) next(); else if (val.trim()) check(); } }} enterKeyHint="send" onChange={(e) => { if (!res) setVal(e.target.value); }} placeholder={tr('Schreib, was du hörst – mit Akzenten!')} autoCapitalize="off" spellCheck={false} />
          {!res && <button type="button" className="ok-btn" aria-label={tr('Prüfen')} disabled={!val.trim()} {...keepFocus(check)}>✓</button>}
        </div>
        {res && <p className="dict-res">{res.map((x, k) => <span key={k} className={x.ok ? (x.acc ? 'acc' : 'ok') : 'bad'}>{x.w} </span>)}</p>}
        {res && <p className="muted small">{cur.de}</p>}
        {res && <button className="btn primary" {...keepFocus(next)}>{i + 1 >= list.length ? tr('Fertig') : tr('Nächster Satz')}</button>}
      </div>
      <p className="muted small">{tr('Ein Punkt pro richtigem Wort. Gelb = Akzent fehlt/falsch')}{strictAccentsFor(getState()) ? ` ${tr('(zählt ab B1 als Fehler)')}` : ''}.</p>
    </>
  );
}
