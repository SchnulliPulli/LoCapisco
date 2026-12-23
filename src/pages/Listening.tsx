import '../content/vocab/examples';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { LESSONS } from '../content/lessons';
import { LISTEN_TEXTS } from '../content/reading';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/normalize';
import { uniqBy } from '../lib/twins';
import { playText, speak, ttsSupported } from '../lib/speech';
import { actions, useProgress, useStartLevel } from '../store';
import type { Exercise, Level, ReadingText } from '../types';
import { TapText } from '../components/TapText';
import { tr } from '../lib/i18n';

/** halb Lektionsaufgaben, halb Satzdiktate – sonst gingen die Verständnisaufgaben in den vielen Sätzen unter */
export function balanced(pool: Exercise[], n: number, isDrill: (e: Exercise) => boolean): Exercise[] {
  const a = shuffle(pool.filter((e) => !isDrill(e))), b = shuffle(pool.filter(isDrill));
  const k = Math.max(n - b.length, Math.min(a.length, Math.ceil(n / 2)));
  return shuffle([...a.slice(0, k), ...b.slice(0, n - Math.min(k, a.length))]);
}
export function buildListening(level: Level | 'all'): Exercise[] {
  const fromLessons = LESSONS.filter((l) => level === 'all' || l.level === level).flatMap((l) => l.exercises.filter((e) => e.type === 'listen'));
  const fromVocab: Exercise[] = uniqBy(VOCAB.filter((v) => v.example && (level === 'all' || v.level === level)), (v) => v.example!)
    .map((v) => ({ id: `dict-${v.id}`, type: 'listen', mode: 'dictation', speak: v.example!, answers: [v.example!] }));
  return [...fromLessons, ...fromVocab];
}

type Tab = 'train' | 'texte' | 'paare';
export default function Listening() {
  const [tab, setTab] = useState<Tab>(() => /[?&]von=pruefung/.test(location.hash) ? 'texte' : 'train');
  return (
    <>
      <h1>{tr('Hören')}</h1>
      {!ttsSupported() && <div className="card warn">{tr('Dein Browser hat keine Sprachausgabe – Hörübungen funktionieren hier nicht.')}</div>}
      <div className="tabs">
        <button className={tab === 'train' ? 'on' : ''} onClick={() => setTab('train')}>{tr('Training')}</button>
        <button className={tab === 'texte' ? 'on' : ''} onClick={() => setTab('texte')}>{tr('Hörtexte')}</button>
        <button className={tab === 'paare' ? 'on' : ''} onClick={() => setTab('paare')}>{tr('Minimalpaare')}</button>
      </div>
      {tab === 'train' && <Training />}
      {tab === 'texte' && <Texts />}
      {tab === 'paare' && <Pairs />}
      <p className="muted small">{tr('Mehr:')} <Link to="/spiele/dictado">{tr('✍️ Diktat-Spiel')}</Link> · <Link to="/spiele/numeros">{tr('🔢 Zahlen-Duell')}</Link> {tr('· Tempo und Stimme unter Einstellungen.')}</p>
    </>
  );
}

function Training() {
  const [lvl, setLvl] = useState<Level | 'all'>(useStartLevel());
  const [run, setRun] = useState<number | null>(null);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const pool = useMemo(() => buildListening(lvl), [lvl]);
  const set = useMemo(() => balanced(pool, 8, (e) => e.id.startsWith('dict-')), [pool, run]);
  if (run !== null && !res) return <ExercisePlayer key={run} source="Hören" exercises={set} onFinish={({ correct, total }) => { const xp = Math.round(correct * 5) + 3; actions.addXp(xp, 'listening'); setRes({ correct, total, xp }); }} />;
  if (res) return <Result {...res} backTo="/hoeren" backLabel="Zurück" onRetry={() => { setRes(null); setRun((run ?? 0) + 1); }} />;
  return (
    <>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="card"><p>{tr('Diktate und Hörverständnis:')} {pool.length} {tr('Übungen.')}</p>
        <button className="btn primary" disabled={!pool.length} onClick={() => setRun(0)}>{tr('Training starten')}</button></div>
    </>
  );
}

// ---------- Hörtexte: Lesetexte nur hören, dann Fragen ----------
function Texts() {
  const p = useProgress(), { settings } = p;
  const [lvl, setLvl] = useState<Level | 'all'>(useStartLevel());
  const [cur, setCur] = useState<ReadingText | null>(null);
  const [rate, setRate] = useState(0.9);
  const [playing, setPlaying] = useState(-1);
  const [show, setShow] = useState(false);
  const [plays, setPlays] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);
  const playFrom = (i: number) => { if (!cur) return; stop.current(); stop.current = playText(cur, { ...settings, ttsRate: rate }, i, setPlaying); };
  const halt = () => { stop.current(); setPlaying(-1); };
  const face = (r: ReadingText, i: number) => r.voices && new Set(r.voices).size > 1 ? (r.voices[i] === 'M' ? '👩 ' : '👨 ') : '';

  if (cur) {
    if (res) return <Result {...res} backTo="/hoeren" backLabel="Weitere Texte" onRetry={() => { setRes(null); setQuiz(false); }} />;
    if (quiz) return <ExercisePlayer source="Hören" exercises={cur.questions} onFinish={({ correct, total }) => { const xp = Math.round(correct * 7) + 4; actions.addXp(xp, 'listening'); if (cur.voices) actions.finishReading(cur.id, correct / total); setRes({ correct, total, xp }); }} />;
    return (
      <>
        <p><button className="chip" onClick={() => { halt(); setCur(null); }}>{tr('← Texte')}</button></p>
        <h2>{cur.title} <span className="badge">{cur.level}</span></h2>
        <div className="card center">
          <p className="muted">{tr('Höre den Text (so oft du willst) und beantworte dann die Fragen – ohne mitzulesen. Gehört:')} {plays}×</p>
          <div className="row center">
            {playing < 0 ? <button className="btn primary" onClick={() => { setPlays(plays + 1); playFrom(0); }}>{tr('▶ Text abspielen')}</button> : <button className="btn" onClick={halt}>{tr('⏹ Stopp')}</button>}
            {[0.7, 0.9, 1.1].map((r) => <button key={r} className={`chip ${rate === r ? 'on' : ''}`} onClick={() => setRate(r)}>{r === 0.7 ? tr('🐢 langsam') : r === 0.9 ? tr('normal') : tr('🐇 schnell')}</button>)}
          </div>
          {playing >= 0 && <p className="muted">{cur.voices ? `🔊 ${playing + 1} / ${cur.paragraphs.length}` : `${tr('Absatz')} ${playing + 1} / ${cur.paragraphs.length}`}</p>}
        </div>
        <div className="row"><button className="btn primary" onClick={() => { halt(); setQuiz(true); }}>{tr('Fragen beantworten')}</button>
          <button className="btn" onClick={() => setShow(!show)}>{show ? tr('Text verbergen') : tr('Transkript zeigen')}</button></div>
        {show && <div className="card reading">{cur.paragraphs.map((t, i) => <p key={i} className={playing === i ? 'reading-now' : ''}><button type="button" className="icon-btn" onClick={() => { halt(); playFrom(i); }} aria-label={tr('Ab hier abspielen')}>▶</button> {face(cur, i)}<TapText text={t} gloss={cur.glossary} /></p>)}</div>}
      </>
    );
  }
  return (
    <>
      <LevelTabs all value={lvl} onChange={setLvl} />
      {[true, false].map((real) => { const rs = LISTEN_TEXTS.filter((r) => !!r.voices === real && (lvl === 'all' || r.level === lvl)); return <Fragment key={String(real)}>
        <h3>{real ? tr('Gespräche und Vorträge') : tr('Lesetexte zum Hören')}</h3>
        <div className="list">{rs.map((r) => (
          <button key={r.id} className="card row-item" onClick={() => { setCur(r); setPlays(0); setShow(false); setQuiz(false); setRes(null); }}>
            <span className="badge">{r.level}</span><div><b>{real ? (new Set(r.voices).size > 1 ? '💬' : '🎙️') : '📖'} {r.title}</b><div className="muted">ca. {Math.ceil(r.paragraphs.join(' ').split(/\s+/).length / 130)} {tr('Min. ·')} {r.questions.length} {tr('Fragen')}{real && p.reading[r.id] ? ` · ${Math.round(p.reading[r.id].best * 100)} %` : ''}</div></div><span>›</span></button>
        ))}</div></Fragment>; })}
    </>
  );
}

// ---------- Minimalpaare: Doppelkonsonanten, Betonung, n/gn, l/gl ----------
const PAIRS: { a: string[]; de: string[]; topic: string }[] = [
  { a: ['pala', 'palla'], de: ['Schaufel', 'Ball'], topic: 'Doppelkonsonanten' }, { a: ['note', 'notte'], de: ['Noten', 'Nacht'], topic: 'Doppelkonsonanten' },
  { a: ['nono', 'nonno'], de: ['neunter', 'Großvater'], topic: 'Doppelkonsonanten' }, { a: ['casa', 'cassa'], de: ['Haus', 'Kasse'], topic: 'Doppelkonsonanten' },
  { a: ['capello', 'cappello'], de: ['Haar', 'Hut'], topic: 'Doppelkonsonanten' }, { a: ['caro', 'carro'], de: ['teuer / lieb', 'Karren'], topic: 'Doppelkonsonanten' },
  { a: ['sete', 'sette'], de: ['Durst', 'sieben'], topic: 'Doppelkonsonanten' }, { a: ['copia', 'coppia'], de: ['Kopie', 'Paar'], topic: 'Doppelkonsonanten' },
  { a: ['sera', 'serra'], de: ['Abend', 'Gewächshaus'], topic: 'Doppelkonsonanten' }, { a: ['fato', 'fatto'], de: ['Schicksal', 'gemacht / Tatsache'], topic: 'Doppelkonsonanten' },
  { a: ['eco', 'ecco'], de: ['Echo', 'hier ist / bitte sehr'], topic: 'Doppelkonsonanten' }, { a: ['camino', 'cammino'], de: ['Kamin', 'Weg'], topic: 'Doppelkonsonanten' },
  { a: ['pena', 'penna'], de: ['Kummer / Strafe', 'Stift'], topic: 'Doppelkonsonanten' }, { a: ['rosa', 'rossa'], de: ['Rose / rosa', 'rot (f.)'], topic: 'Doppelkonsonanten' },
  { a: ['parlo', 'parlò'], de: ['ich spreche', 'er sprach'], topic: 'Betonung' }, { a: ['canto', 'cantò'], de: ['ich singe / Gesang', 'sie sang'], topic: 'Betonung' },
  { a: ['lavoro', 'lavorò'], de: ['Arbeit / ich arbeite', 'er arbeitete'], topic: 'Betonung' }, { a: ['cambio', 'cambiò'], de: ['Wechsel', 'er wechselte'], topic: 'Betonung' },
  { a: ['papa', 'papà'], de: ['Papst', 'Papa'], topic: 'Betonung' }, { a: ['pero', 'però'], de: ['Birnbaum', 'aber'], topic: 'Betonung' },
  { a: ['meta', 'metà'], de: ['Ziel', 'Hälfte'], topic: 'Betonung' }, { a: ['faro', 'farò'], de: ['Leuchtturm / Scheinwerfer', 'ich werde machen'], topic: 'Betonung' },
  { a: ['porto', 'portò'], de: ['Hafen / ich bringe', 'er brachte'], topic: 'Betonung' }, { a: ['casino', 'casinò'], de: ['Durcheinander (ugs.)', 'Spielcasino'], topic: 'Betonung' },
  { a: ['leggero', 'leggerò'], de: ['leicht', 'ich werde lesen'], topic: 'Betonung' }, { a: ['passo', 'passò'], de: ['Schritt', 'er ging vorbei'], topic: 'Betonung' },
  { a: ['sono', 'sogno'], de: ['ich bin', 'Traum'], topic: 'n / gn' }, { a: ['campana', 'campagna'], de: ['Glocke', 'Land / Kampagne'], topic: 'n / gn' },
  { a: ['anello', 'agnello'], de: ['Ring', 'Lamm'], topic: 'n / gn' }, { a: ['spanna', 'Spagna'], de: ['Handspanne', 'Spanien'], topic: 'n / gn' },
  { a: ['pala', 'paglia'], de: ['Schaufel', 'Stroh'], topic: 'l / gl' }, { a: ['fili', 'figli'], de: ['Fäden', 'Söhne / Kinder'], topic: 'l / gl' },
  { a: ['vela', 'veglia'], de: ['Segel', 'Nachtwache'], topic: 'l / gl' }, { a: ['tela', 'teglia'], de: ['Leinwand', 'Backblech'], topic: 'l / gl' },
];
function Pairs() {
  const { settings } = useProgress();
  const [topic, setTopic] = useState('alle');
  const list = useMemo(() => shuffle(PAIRS.filter((p) => topic === 'alle' || p.topic === topic)), [topic]);
  const [i, setI] = useState(0);
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 2));
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const p = list[i % list.length];
  const t = Math.min(target, p.a.length - 1);
  const play = () => speak(p.a[t], settings);
  const pick = (k: number) => { if (picked !== null) return; setPicked(k); setScore({ ok: score.ok + (k === t ? 1 : 0), n: score.n + 1 }); if (k === t) actions.addXp(1, 'listening'); };
  const next = () => { setI(i + 1); setPicked(null); const nt = Math.floor(Math.random() * list[(i + 1) % list.length].a.length); setTarget(nt); setTimeout(() => speak(list[(i + 1) % list.length].a[nt], settings), 150); };
  return (
    <>
      <div className="tabs small">{['alle', 'Doppelkonsonanten', 'Betonung', 'n / gn', 'l / gl'].map((x) => <button key={x} className={topic === x ? 'on' : ''} onClick={() => { setTopic(x); setI(0); setPicked(null); }}>{tr(x)}</button>)}</div>
      <div className="card center">
        <p className="muted">{tr('Welches Wort hörst du?')} <b>{score.ok}/{score.n}</b></p>
        <button className="btn primary" onClick={play}>{tr('🔊 Anhören')}</button>
        <div className="options">{p.a.map((w, k) => <button key={w} className={`opt ${picked !== null && k === t ? 'right' : ''} ${picked === k && k !== t ? 'bad' : ''}`} onClick={() => pick(k)}>{w} <small className="muted">– {p.de[k]}</small></button>)}</div>
        {picked !== null && <div className="row center">{p.a.map((w) => <button key={w} className="chip" onClick={() => speak(w, settings)}>🔊 {w}</button>)}<button className="btn primary" onClick={next}>{tr('Weiter')}</button></div>}
      </div>
      <p className="muted small">{tr('Tipp: Doppelkonsonanten und Betonung entscheiden über die Bedeutung – pala (Schaufel) und palla (Ball), parlo (ich spreche) und parlò (er sprach). Die Browserstimme ist nicht immer perfekt; vergleiche nach der Antwort beide Wörter.')}</p>
    </>
  );
}
