import { useMemo, useRef, useState, type ReactNode } from 'react';
import { shuffle } from '../lib/normalize';
import { tr } from '../lib/i18n';
import { missChoice } from './miss';
import { Hud, useCorrection, useCountdown, useFlash, type GameProps } from './kit';

export const Missed = ({ items }: { items: string[] }) => items.length ? <div className="missed"><p className="eyebrow">{tr('Zum Wiederholen')}</p>{items.slice(0, 14).map((m, i) => <span key={i} className="chip">{m}</span>)}</div> : null;

// ---------- Schnelle Auswahl ----------
export interface CItem { q: string; opts: string[]; a: number; why: string; sub?: string }
export function QuickChoice({ items, onEnd, seconds = 60, label, gram, note, miss }: { items: CItem[]; onEnd: GameProps['onEnd']; seconds?: number; label: string; gram?: string[]; note?: string; miss?: (x: CItem) => void }) {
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

/** Inhalt eines Entscheidungsspiels mit zwei Antworten; kommt aus dem Sprachpaket (games/items) */
export interface Quick { opts: [string, string]; label: string; gram: string[]; items: { q: string; a: number; why: string }[] }
