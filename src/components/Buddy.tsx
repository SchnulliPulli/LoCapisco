import { L } from '@lang/config';
import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { randomJoke, type Joke } from '@lang/content/jokes';
import { sfx } from '../lib/sfx';
import { buddySay, buddyStop } from '../lib/voice';
import { useProgress } from '../store';
import { tr } from '../lib/i18n';
import { idle } from '../lib/idle';

export type Mood = 'idle' | 'happy' | 'cheer' | 'sad' | 'think' | 'wow' | 'laugh';
const Buddy3D = lazy(() => idle().then(() => import('./Buddy3D')));
import Buddy2D from './Buddy2D';
import { TapText } from './TapText';

let gl: boolean | undefined;
/** WebGL einmal prüfen, erst wenn die Figur gebraucht wird; den Probe-Kontext gleich wieder freigeben */
const webgl = () => (gl ??= (() => { try { const c = document.createElement('canvas'); const x = c.getContext('webgl2') || c.getContext('webgl'); x?.getExtension('WEBGL_lose_context')?.loseContext(); return !!x; } catch { return false; } })());
const FACE: Record<Mood, string> = { idle: '🙂', happy: '😄', cheer: '🤩', sad: '🥺', think: '🤔', wow: '😮', laugh: '😹' };
function Fallback({ mood, size }: { mood: Mood; size: number }) {
  return <div className="buddy-fallback" style={{ width: size, height: size, fontSize: size * 0.45 }} aria-hidden><span>🐱</span><small>{FACE[mood]}</small></div>;
}
class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

/** Die 3D-Lernpartnerin @Buddy@ */
export function Buddy({ mood = 'idle', size = 120 }: { mood?: Mood; size?: number }) {
  const kind = useProgress().settings.buddyKind ?? '@buddy@';
  const [lost, setLost] = useState(false);
  if (kind !== '@buddy@') return <span className="lola-here" data-lola style={{ display: 'contents' }}><Buddy2D kind={kind} mood={mood} size={size} /></span>;
  const fb = <Fallback mood={mood} size={size} />;
  // data-lola: BuddyPeek erkennt daran, dass @Buddy@ schon auf der Seite steht
  return <span className="lola-here" data-lola style={{ display: 'contents' }}>{!webgl() || lost ? fb : <Guard fallback={fb}><Suspense fallback={fb}><Buddy3D mood={mood} size={size} onLost={() => setLost(true)} /></Suspense></Guard>}</span>;
}

export interface Line { l2: string; de: string }

/** @Buddy@ mit Sprechblase. `auto` = spricht von selbst (wenn Sprachausgabe an). */
export function BuddyBubble({ line, mood = 'idle', size = 110, auto = false, children, compact }: { line: Line; mood?: Mood; size?: number; auto?: boolean; children?: ReactNode; compact?: boolean }) {
  const { settings } = useProgress();
  const [de, setDe] = useState(false);
  useEffect(() => { if (auto && settings.sounds) buddySay(line.l2, settings); setDe(false); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [line.l2]);
  return (
    <div className={`buddy-row ${compact ? 'compact' : ''}`}>
      <Buddy mood={mood} size={size} />
      <div className="bubble">
        <p className="b-es"><TapText text={line.l2} /></p>
        {de && <p className="b-de">{line.de}</p>}
        <div className="b-actions">
          <button type="button" className="b-btn" onClick={() => buddySay(line.l2, settings)} aria-label={tr('Vorlesen')}>🔊</button>
          <button type="button" className={`b-btn ${de ? 'on' : ''}`} onClick={() => setDe(!de)}>DE</button>
          {children}
        </div>
      </div>
    </div>
  );
}

/** @Buddy@ erzählt einen Witz: Aufbau → Trommelwirbel → Pointe (+ Sprachnotiz). */
export function JokeBubble({ size = 118, onClose }: { size?: number; onClose?: () => void }) {
  const { settings } = useProgress();
  const [joke, setJoke] = useState<Joke | null>(() => randomJoke(settings.jokes));
  const [stage, setStage] = useState<'setup' | 'drum' | 'punch'>('setup');
  const [de, setDe] = useState(false);
  useEffect(() => {
    if (!joke) return;
    setStage('setup'); setDe(false);
    if (settings.sounds) buddySay(joke.setup, settings);
    return () => buddyStop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joke?.id]);
  if (!joke) return null;
  const reveal = () => {
    buddyStop(); setStage('drum'); sfx('drumroll');
    window.setTimeout(() => { setStage('punch'); sfx('rimshot'); if (settings.sounds) window.setTimeout(() => buddySay(joke.punch, settings), 600); }, 800);
  };
  const mood: Mood = stage === 'punch' ? 'laugh' : stage === 'drum' ? 'wow' : 'happy';
  return (
    <div className="buddy-row joke">
      <Buddy mood={mood} size={size} />
      <div className="bubble">
        <p className="b-es"><TapText text={joke.setup} /></p>
        {de && <p className="b-de">{joke.setupDe}</p>}
        {stage === 'drum' && <p className="b-drum" aria-hidden>🥁 …</p>}
        {stage === 'punch' && <>
          <p className="b-es b-punch"><TapText text={joke.punch} /></p>
          {de && <p className="b-de">{joke.punchDe}</p>}
          {joke.note && <p className="b-note">💡 {joke.note}</p>}
        </>}
        <div className="b-actions">
          {stage === 'setup' && <button type="button" className="b-btn hot" onClick={reveal}>🥁 {L.say.jokeNext}</button>}
          <button type="button" className="b-btn" onClick={() => buddySay(stage === 'punch' ? `${joke.setup} ${joke.punch}` : joke.setup, settings)} aria-label={tr('Vorlesen')}>🔊</button>
          <button type="button" className={`b-btn ${de ? 'on' : ''}`} onClick={() => setDe(!de)}>DE</button>
          {stage === 'punch' && <button type="button" className="b-btn" onClick={() => setJoke(randomJoke(settings.jokes))}>{tr('😂 Noch einer!')}</button>}
          {onClose && <button type="button" className="b-btn" onClick={onClose} aria-label={tr('Schließen')}>✕</button>}
        </div>
      </div>
    </div>
  );
}
