import { keepFocus } from '../lib/keepFocus';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { TENSES } from '@lang/content/tenses';
import { VERBS } from '@lang/content/verbs';
import { norm, shuffle, stripAccents } from '../lib/normalize';
import { speak, ttsSupported } from '../lib/speech';
import { getState, strictAccentsFor, useProgress } from '../store';
import { LEVELS, type Level } from '../types';
import { DUO_1, DUO_2, FF } from '@lang/games/items';
import { missChoice } from './miss';
import { Missed, QuickChoice, type CItem } from './quick';
import { Hud, useCorrection, useCountdown, useFlash, type GameProps } from './kit';
import { sentences } from './pool';
import { tr } from '../lib/i18n';
import { tenseGrammar } from '@lang/lib/grammarFor';

const rank = (l: Level) => LEVELS.indexOf(l);
export { Tilde } from '@lang/games/items';

// ---------- Entscheidungsspiele: ser/estar bzw. essere/avere, por/para bzw. di/da ----------
export function SerEstar({ level, onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => DUO_1.items.slice(0, rank(level) < 1 ? 20 : undefined).map((x) => ({ ...x, opts: DUO_1.opts })), [level]);
  return <QuickChoice items={items} onEnd={onEnd} label={tr(DUO_1.label)} gram={DUO_1.gram} />;
}
export function PorPara({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => DUO_2.items.map((x) => ({ ...x, opts: DUO_2.opts })), []);
  return <QuickChoice items={items} onEnd={onEnd} label={tr(DUO_2.label)} gram={DUO_2.gram} />;
}

// ---------- Falsche Freunde ----------
export function Falsos({ onEnd }: GameProps) {
  const items = useMemo<CItem[]>(() => FF.map(([l2, ok, trap, other, tip]) => ({ q: l2, opts: [ok, trap, other], a: 0, why: `${l2} = ${ok}${tip ? ` (${tip})` : ''}` })), []);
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
  const play = (slow = false) => speak(cur.l2, { ...settings, ttsRate: slow ? 0.6 : settings.ttsRate });
  const check = () => {
    const strict = strictAccentsFor(getState());
    const target = norm(cur.l2, true).split(' '), got = norm(val, true).split(' ');
    const r = target.map((w, k) => {
      const g = got[k] ?? '';
      const exact = g === w, loose = stripAccents(g) === stripAccents(w);
      return { w, ok: exact || (loose && !strict), acc: loose && !exact };
    });
    const pts = r.filter((x) => x.ok).length;
    setScore(score + pts); setRes(r);
    if (pts < r.length) missed.current.push(cur.l2);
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
