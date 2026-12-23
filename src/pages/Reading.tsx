import { useEffect, useMemo, useRef, useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { SpeakButton } from '../components/SpeakButton';
import { TapText } from '../components/TapText';
import { READINGS } from '../content/reading';
import { VOCAB } from '../content/vocab';
import { plain } from '../lib/accent';
import { shuffle } from '../lib/normalize';
import { speak } from '../lib/speech';
import { actions, useLevel, useProgress } from '../store';
import type { Exercise, Level, ReadingText } from '../types';
import { tr } from '../lib/i18n';

const WPM_GOAL: Record<Level, number> = { A1: 60, A2: 80, B1: 110, B2: 140, C1: 170, C2: 200 };
const STOP = new Set('il lo la i gli le un uno una di del dello della dei degli delle a al allo alla ai agli alle da dal dallo dalla dai dagli dalle in nel nello nella nei negli nelle su sul sullo sulla sui sugli sulle e ed o che per con si ci ne lo li mi ti vi non è sono era erano fu ha hanno c più molto ma come questo questa quello quella queste questi quelle anche già sì perché quando dove suo sua suoi sue loro mio mia tuo tua'.split(' '));

/** Lückentext aus einem Absatz: jedes ~6. Inhaltswort wird zur Lücke (Akzente zählen; ein elidierter Artikel wie „l'“ bleibt stehen). */
function clozeFrom(r: ReadingText): Exercise[] {
  return r.paragraphs.map((p, pi) => {
    const toks = p.split(/(\s+)/);
    const answers: string[][] = [];
    let n = 0;
    const text = toks.map((t) => {
      const m = /^([("«„]*(?:[A-Za-zÀ-ÿ]+['’])?)([A-Za-zÀ-ÿ]+)([.,;:!?)"»“…]*)$/.exec(t);
      if (!m || m[2].length < 4 || STOP.has(m[2].toLowerCase()) || /^[A-ZÀ-Þ]/.test(m[2]) || ++n % 6 !== 3 || answers.length >= 5) return t;
      answers.push([m[2]]);
      return `${m[1]}___${m[3]}`;
    }).join('');
    return { id: `cloze-${r.id}-${pi}`, type: 'gap' as const, text, answers, hint: tr('Ergänze die Wörter aus dem Text.') };
  }).filter((e) => e.answers.length > 0);
}

export default function Reading() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const [cur, setCur] = useState<ReadingText | null>(null);
  if (cur) return <ReadView key={cur.id} r={cur} onBack={() => setCur(null)} />;
  return (
    <>
      <h1>{tr('Lesen')}</h1>
      <p className="lead">{tr('Texte mit Glossar, Vorlesefunktion, Lesetempo-Messung, Lückentext und Fragen.')}</p>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="list">
        {READINGS.filter((r) => lvl === 'all' || r.level === lvl).map((r) => (
          <button key={r.id} className="card row-item" onClick={() => setCur(r)}>
            <span className="badge">{r.level}</span><div><b>{r.title}</b><div className="muted">{r.paragraphs.join(' ').split(/\s+/).length} {tr('Wörter')}{p.reading[r.id] ? ` · ${Math.round(p.reading[r.id].best * 100)} %` : ''}{localStorage.getItem(`locapisco:wpm:${r.id}`) ? ` · ${localStorage.getItem(`locapisco:wpm:${r.id}`)} WPM` : ''}</div></div><span>›</span>
          </button>
        ))}
      </div>
    </>
  );
}

function ReadView({ r, onBack }: { r: ReadingText; onBack: () => void }) {
  const { settings } = useProgress();
  const [mode, setMode] = useState<'read' | 'quiz' | 'cloze'>('read');
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [reading, setReading] = useState(-1);
  const [timer, setTimer] = useState<number | null>(null); // Startzeit
  const [wpm, setWpm] = useState<number | null>(null);
  const [added, setAdded] = useState<number | null>(null);
  const stop = useRef(false);
  useEffect(() => () => { stop.current = true; window.speechSynthesis?.cancel(); }, []);
  const words = useMemo(() => r.paragraphs.join(' ').split(/\s+/).length, [r]);
  const cloze = useMemo(() => clozeFrom(r), [r]);
  const vocabIds = useMemo(() => {
    const bare = (x: string) => plain(x.toLowerCase().replace(/’/g, "'").replace(/^(?:(?:il\/la|il|lo|la|i|gli|le|un|uno|una) |(?:l|un)')|,.*$|\s*\/.*$|\(.*?\)/g, '').trim());
    const keys = new Set(Object.keys(r.glossary ?? {}).map(bare));
    return VOCAB.filter((v) => keys.has(bare(v.it))).map((v) => v.id);
  }, [r]);

  const readFrom = (i: number) => {
    if (i >= r.paragraphs.length) { setReading(-1); return; }
    stop.current = false; setReading(i);
    speak(r.paragraphs[i], settings, () => { if (!stop.current) readFrom(i + 1); });
    document.getElementById(`para-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const halt = () => { stop.current = true; window.speechSynthesis?.cancel(); setReading(-1); };
  const back = () => { halt(); if (mode !== 'read' || res) { setMode('read'); setRes(null); } else onBack(); };

  if (res) return <><p><button className="chip" onClick={back}>{tr('← Text')}</button></p><Result {...res} backTo="/lesen" backLabel="Weitere Texte" onRetry={() => { setRes(null); }} /></>;
  if (mode === 'quiz') return <><p><button className="chip" onClick={back}>{tr('← Text')}</button></p><ExercisePlayer source="Lesen" exercises={r.questions} onFinish={({ correct, total }) => { const xp = Math.round(correct * 6) + 4; actions.addXp(xp, 'reading'); actions.finishReading(r.id, correct / total); setRes({ correct, total, xp }); }} /></>;
  if (mode === 'cloze') return <><p><button className="chip" onClick={back}>{tr('← Text')}</button></p><ExercisePlayer source="Lesen" exercises={shuffle(cloze).slice(0, 6)} onFinish={({ correct, total }) => { const xp = Math.round(correct * 4) + 2; actions.addXp(xp, 'reading'); setRes({ correct, total, xp }); }} /></>;

  return (
    <>
      <p className="muted"><button className="chip" onClick={back}>{tr('← Texte')}</button></p>
      <h1>{r.title} <span className="badge">{r.level}</span></h1>
      <div className="row read-tools">
        {reading < 0 ? <button className="chip" onClick={() => readFrom(0)}>{tr('🔊 Vorlesen')}</button> : <button className="chip on" onClick={halt}>{tr('⏹ Vorlesen stoppen')}</button>}
        {timer === null ? <button className="chip" onClick={() => { setTimer(Date.now()); setWpm(null); }}>{tr('⏱ Lesetempo messen')}</button>
          : <button className="chip on" onClick={() => { const m = (Date.now() - timer) / 60000; const v = Math.round(words / Math.max(m, 0.1)); setWpm(v); setTimer(null); localStorage.setItem(`locapisco:wpm:${r.id}`, String(v)); }}>{tr('✓ Fertig gelesen')}</button>}
        {vocabIds.length > 0 && <button className="chip" disabled={added !== null} onClick={() => { actions.learnCards(vocabIds); setAdded(vocabIds.length); }}>{added !== null ? `✓ ${added} Wörter im Trainer` : `＋ ${vocabIds.length} Glossarwörter lernen`}</button>}
      </div>
      {timer !== null && <p className="muted small">{tr('Lies den Text in deinem normalen Tempo und tippe dann auf „Fertig gelesen“.')}</p>}
      {wpm !== null && <div className="card"><b>{wpm} {tr('Wörter pro Minute')}</b> <span className="muted">{tr('· Richtwert')} {r.level}: ca. {WPM_GOAL[r.level]} {tr('WPM (verstehendes Lesen).')} {wpm > WPM_GOAL[r.level] * 1.6 ? 'Sehr schnell – hast du alles verstanden? Die Fragen zeigen es.' : wpm >= WPM_GOAL[r.level] ? 'Stark! 💪' : 'Kein Stress: Tempo kommt mit Routine.'}</span></div>}
      <p className="muted small">{tr('👆 Tippe auf ein Wort, um die Übersetzung zu sehen.')}</p>
      <div className="card reading">{r.paragraphs.map((t, i) => <p key={i} id={`para-${i}`} className={reading === i ? 'reading-now' : ''}><TapText text={t} gloss={r.glossary} /> <SpeakButton text={t} /></p>)}</div>
      <div className="row">
        <button className="btn primary" onClick={() => { halt(); setMode('quiz'); }}>{tr('Fragen beantworten')}</button>
        {cloze.length > 0 && <button className="btn" onClick={() => { halt(); setMode('cloze'); }}>{tr('Lückentext')}</button>}
      </div>
    </>
  );
}
