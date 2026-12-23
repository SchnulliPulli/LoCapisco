import { BRANCH_DE, COLORS, irregular, label, LINKS, PERI, shortBranch, type Branch } from '@lang/lib/verbmapUi';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOODS, TENSES, IMP_PERSONS, type TenseDef } from '@lang/content/tenses';
import { PERIPHRASES, TENSE_INFO } from '@lang/content/verbmap';
import { PERSONS, verbByInf, type Verb } from '@lang/content/verbs';
import { grammarById } from '@lang/content/grammar';
import { SpeakButton } from '../components/SpeakButton';
import { levelOf, useProgress, useT } from '../store';
import { LEVELS, type Level } from '../types';

const fullLabel = (t: TenseDef) => t.label.replace(/ \(.*\)$/, '');

export default function VerbMap() {
  const t = useT();
  const p = useProgress();
  const lvl = levelOf(p);
  const [open, setOpen] = useState<string | null>(null);
  const [mine, setMine] = useState(false);
  const reach = (l: Level) => LEVELS.indexOf(l) <= LEVELS.indexOf(lvl);
  const dim = (l: Level) => mine && !reach(l);

  return (
    <>
      <div className="page-head"><h1>{t('Verben-Mindmap')}</h1><Link className="chip" to="/verbentrainer">🔁 {t('Verbentrainer')}</Link></div>
      <p className="lead small vm-lead">{t('Alle Zeiten und Modi auf einen Blick. Tippe auf eine Zeit: Gebrauch, Bildung und vor allem die unregelmäßigen Formen.')}</p>
      <div className="row vm-tools">
        <div className="seg">
          <button type="button" className={!mine ? 'on' : ''} onClick={() => setMine(false)}>{t('Alle')}</button>
          <button type="button" className={mine ? 'on' : ''} onClick={() => setMine(true)}>🎯 {t('Bis mein Niveau')} ({lvl})</button>
        </div>
        <span className="vm-legend">{(Object.keys(COLORS) as Branch[]).map((b) => <span key={b}><i style={{ background: COLORS[b] }} />{b}</span>)}</span>
      </div>
      <Board onOpen={setOpen} dim={dim} />
      <p className="muted small vm-hint">↔ {t('Seitlich wischen, um alle Spalten zu sehen')} · ▾ {t('Beispiel aufklappen')}</p>
      <div className="card vm-key">
        <b>🧭 {t('So hängt alles zusammen')}</b>
        <ul>
          {LINKS.map((x) => <li key={x}>{t(x)}</li>)}
        </ul>
      </div>
      {open && <Detail id={open} onClose={() => setOpen(null)} />}
    </>
  );
}

const branchesOf = () => {
  return [...MOODS.map((m) => ({ b: m as Branch, leaves: TENSES.filter((x) => x.mood === m).map((x) => ({ id: x.id, text: label(x), level: x.level, irr: TENSE_INFO[x.id]?.irr.length ?? 0 })) })),
    { b: PERI, leaves: PERIPHRASES.map((x, k) => ({ id: `peri-${k}`, text: x.l2, level: x.level as Level, irr: 0 })) }];
};

const ROWS = ['Gegenwart', 'Vergangenheit', 'Zusammengesetzt', 'Zukunft & Möglichkeit'] as const;
const ROW_ICO = ['⏺', '⏪', '🧩', '⏩'];
const ROW_OF: Record<string, number> = { pres: 0, indef: 1, impf: 1, perf: 2, plus: 2, ant: 2, futperf: 2, condperf: 2, fut: 3, cond: 3,
  spres: 0, simpf: 1, sperf: 2, splus: 2, sfut: 3, impa: 0, impn: 0, ger: 0, gerp: 2, part: 1 };

/** Systematische Mindmap: eine Spalte je Modus, darin Zeitstufen; jeder Punkt klappt ein Beispiel auf; seitlich scrollbar */
function Board({ onOpen, dim }: { onOpen: (id: string) => void; dim: (l: Level) => boolean }) {
  const t = useT();
  const br = useMemo(branchesOf, []);
  const [ex, setEx] = useState<Set<string>>(new Set());
  const flip = (id: string) => setEx((o) => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const allOpen = ex.size > 0;
  const allIds = useMemo(() => br.flatMap((x) => x.leaves.map((l) => l.id)), [br]);
  return (
    <>
      <div className="row vm-exall"><button type="button" className="chip" onClick={() => setEx(allOpen ? new Set() : new Set(allIds))}>{allOpen ? '▴ ' + t('Alle Beispiele zu') : '▾ ' + t('Alle Beispiele auf')}</button></div>
      <div className="vm-scroll" tabIndex={0} aria-label="Mindmap">
        <div className="vm-board">
          {br.map(({ b, leaves }) => (
            <section key={b} className="vm-col" style={{ ['--bc' as string]: COLORS[b] }}>
              <header className="vm-colh"><b>{shortBranch(b)}</b><small>{t(BRANCH_DE[b])}</small></header>
              {b === PERI ? (
                <div className="vm-cell">{leaves.map((l, k) => {
                  const P = PERIPHRASES[k], o = ex.has(l.id);
                  return (
                    <div key={l.id} className={`vm-item ${o ? 'open' : ''} ${dim(l.level) ? 'dim' : ''}`}>
                      <div className="vm-ih">
                        <Link to={`/grammatik/${P.grammar}`} className="vm-name"><span>{l.text}</span><small>{t(P.de)}</small></Link>
                        <em>{l.level}</em>
                        <button type="button" className="vm-tg" aria-expanded={o} aria-label={t('Beispiel')} onClick={() => flip(l.id)}>{o ? '▴' : '▾'}</button>
                      </div>
                      {o && <p className="vm-ex-in"><b>{P.ex[0]}</b> <SpeakButton text={P.ex[0]} /><br /><small className="muted">{P.ex[1]}</small></p>}
                    </div>
                  );
                })}</div>
              ) : ROWS.map((r, ri) => {
                const here = leaves.filter((l) => (ROW_OF[l.id] ?? 0) === ri);
                if (!here.length) return null;
                return (
                  <div key={r} className="vm-cell">
                    <p className="vm-grp">{ROW_ICO[ri]} {t(r)}</p>
                    {here.map((l) => {
                      const o = ex.has(l.id), info = TENSE_INFO[l.id];
                      return (
                        <div key={l.id} className={`vm-item ${o ? 'open' : ''} ${dim(l.level) ? 'dim' : ''}`}>
                          <div className="vm-ih">
                            <button type="button" className="vm-name" onClick={() => onOpen(l.id)}><span>{l.text}{l.irr > 1 && ' 🔥'}</span><small>{t(info?.de ?? '')}</small></button>
                            <em>{l.level}</em>
                            <button type="button" className="vm-tg" aria-expanded={o} aria-label={t('Beispiel')} onClick={() => flip(l.id)}>{o ? '▴' : '▾'}</button>
                          </div>
                          {o && info && <p className="vm-ex-in"><b>{info.ex[0]}</b> <SpeakButton text={info.ex[0]} /><br /><small className="muted">{info.ex[1]}</small><br /><small className="vm-form">{info.form}</small></p>}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function Detail({ id, onClose }: { id: string; onClose: () => void }) {
  const t = useT();
  const nav = useNavigate();
  const tense = TENSES.find((x) => x.id === id)!;
  const info = TENSE_INFO[id];
  const verbs = info.verbs.map(verbByInf).filter((v): v is Verb => !!v);
  const [vi, setVi] = useState(() => Math.min(verbs.length - 1, verbs.findIndex((v) => v.group !== 'regular') >= 0 ? verbs.findIndex((v) => v.group !== 'regular') : 0));
  const v = verbs[vi];
  const forms = v ? tense.forms(v) : [];
  const g = info.grammar ? grammarById(info.grammar) : undefined;
  const col = COLORS[tense.mood];
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const train = (irr: boolean) => nav(`/verbentrainer?t=${id}${irr ? '&irr=1' : ''}`);
  return (
    <>
      <div className="us-scrim" onClick={onClose} />
      <div className="unit-sheet vm-detail" role="dialog" aria-label={fullLabel(tense)} style={{ ['--bc' as string]: col }}>
        <div className="vm-dh">
          <span><small>{tense.mood} · {tense.level}</small><b>{fullLabel(tense)}</b><small>{t(info.de)}</small></span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('Schließen')}>✕</button>
        </div>
        <div className="vm-sec"><b>{t('Wofür?')}</b><ul>{info.use.map((u, k) => <li key={k}>{u}</li>)}</ul>{info.signal && <p className="muted small">🔎 {t('Signalwörter')}: <i>{info.signal}</i></p>}</div>
        <div className="vm-sec"><b>{t('Bildung')}</b><p>{info.form}</p></div>
        <div className="vm-irr">
          <b>🔥 {t('Unregelmäßige Formen')}</b>
          {info.irr.map((x, k) => <div key={k} className="vm-ig"><p className="vm-igt">{x.title}</p><p>{x.items}</p>{x.tip && <p className="vm-tip">💡 {x.tip}</p>}</div>)}
        </div>
        {v && (
          <div className="vm-sec">
            <b>{t('Konjugation live')}</b> <small className="muted">· <span className="irr-mark">{t('rot')}</span> = {t('weicht vom regelmäßigen Muster ab')}</small>
            <div className="vm-verbs">{verbs.map((x, k) => <button key={x.inf} type="button" className={`chip ${k === vi ? 'on' : ''} ${x.group !== 'regular' ? 'irrv' : ''}`} onClick={() => setVi(k)}>{x.inf}</button>)}</div>
            <table className="vm-table"><tbody>
              {forms.map((f, i) => f.length > 0 && (
                <tr key={i}>
                  {!tense.single && <td className="muted">{tense.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i]}</td>}
                  <td>{f.map((x, k) => <span key={k} className={irregular(v, tense, i, x) ? 'irr-mark' : ''}>{k > 0 && ' / '}{x}</span>)}</td>
                  <td className="vm-say"><SpeakButton text={f[0]} /></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        )}
        <p className="vm-ex"><b>{info.ex[0]}</b> <SpeakButton text={info.ex[0]} /><br /><small className="muted">{info.ex[1]}</small></p>
        <div className="row vm-actions">
          <button type="button" className="btn primary" onClick={() => train(true)}>🔥 {t('Unregelmäßige üben')}</button>
          <button type="button" className="btn" onClick={() => train(false)}>🔁 {t('Alle Verben üben')}</button>
          {g && <Link className="btn ghost" to={`/grammatik/${g.id}`}>📖 {t('Grammatik')}</Link>}
        </div>
      </div>
    </>
  );
}
