import { lazy, useEffect } from 'react';
import { setPreferredVoice } from './lib/speech';
import { HashRouter, Route, Routes, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useProgress } from './store';
import { idle } from './lib/idle';
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Foerdern = lazy(() => import('./pages/Foerdern'));
const Runde = lazy(() => import('./pages/Runde'));
const Aufwaermen = lazy(() => import('./pages/Aufwaermen'));
const MeinWeg = lazy(() => import('./pages/MeinWeg'));
const Exams = lazy(() => import('./pages/Exams'));
const GamePage = lazy(() => import('./pages/Games').then((m) => ({ default: m.GamePage })));
const GamesHub = lazy(() => import('./pages/Games').then((m) => ({ default: m.GamesHub })));
const Practice = lazy(() => import('./pages/Practice'));
const Reference = lazy(() => import('./pages/Reference'));
const GrammarList = lazy(() => import('./pages/Grammar').then((m) => ({ default: m.GrammarList })));
const GrammarTopicPage = lazy(() => import('./pages/Grammar').then((m) => ({ default: m.GrammarTopicPage })));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const Listening = lazy(() => import('./pages/Listening'));
const Partner = lazy(() => import('./pages/Partner'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Path = lazy(() => import('./pages/Path'));
const Placement = lazy(() => import('./pages/Placement'));
const Progress = lazy(() => import('./pages/Progress'));
const Reading = lazy(() => import('./pages/Reading'));
const Settings = lazy(() => import('./pages/Settings'));
const Speaking = lazy(() => import('./pages/Speaking'));
const Sync = lazy(() => import('./pages/Sync'));
const VerbTrainer = lazy(() => import('./pages/VerbTrainer'));
const Mistakes = lazy(() => import('./pages/Mistakes'));
const Review = lazy(() => import('./pages/Review'));
const Mix = lazy(() => import('./pages/Mix'));
const Satz = lazy(() => import('./pages/Satz'));
const Translator = lazy(() => import('./pages/Translator'));
const VerbMap = lazy(() => import('./pages/VerbMap'));
const Vocab = lazy(() => import('./pages/Vocab'));
const VocabTrainer = lazy(() => import('./pages/VocabTrainer'));
const Writing = lazy(() => import('./pages/Writing'));

/** Übrige Seiten nacheinander im Leerlauf laden: Links öffnen sofort und die App läuft offline, ohne den Start zu bremsen */
const LATER = [
  () => import('./pages/Practice'), () => import('./pages/Path'), () => import('./pages/LessonPage'), () => import('./pages/Runde'), () => import('./pages/VocabTrainer'),
  () => import('./pages/Grammar'), () => import('./pages/Games'), () => import('./pages/Reference'), () => import('./pages/Progress'), () => import('./pages/Settings'),
  () => import('@lang/lib/wordlook'), () => import('./pages/VerbTrainer'), () => import('./pages/Review'), () => import('./pages/Mix'), () => import('./pages/Mistakes'),
  () => import('./pages/Aufwaermen'), () => import('./pages/Foerdern'), () => import('./pages/MeinWeg'), () => import('./pages/Satz'), () => import('./pages/Listening'), () => import('./pages/Reading'),
  () => import('./pages/Speaking'), () => import('./pages/Writing'), () => import('./pages/Partner'), () => import('./pages/Vocab'), () => import('./pages/VerbMap'),
  () => import('./pages/Exams'), () => import('./pages/Placement'), () => import('./pages/Translator'), () => import('./pages/Sync'), () => import('./pages/Privacy'),
];
async function prefetchPages() {
  if ((navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  await new Promise((r) => window.setTimeout(r, 1500));
  for (const load of LATER) { await idle(); await load().catch(() => undefined); }
}
if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') void prefetchPages(); else window.addEventListener('load', () => void prefetchPages(), { once: true });
}

export default function App() {
  const { settings } = useProgress();
  useEffect(() => { setPreferredVoice(settings.voiceName); }, [settings.voiceName]);
  useEffect(() => { document.documentElement.dataset.theme = settings.theme; document.documentElement.dataset.style = settings.style; document.documentElement.dataset.look = settings.look ?? 'aurora';
    // Statusleiste/Browser-Leiste passend zur Seitenfarbe (Hell/Dunkel, Aurora/Klassisch)
    const paint = () => {
      const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
      if (!bg) return;
      let m = document.querySelector('meta[name="theme-color"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'theme-color'); document.head.appendChild(m); }
      m.setAttribute('content', bg);
    };
    paint();
    const mq = matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', paint);
    return () => mq.removeEventListener('change', paint);
  }, [settings.theme, settings.style, settings.look]);
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="lernpfad" element={<Path />} />
          <Route path="mein-weg" element={<MeinWeg />} />
          <Route path="runde" element={<Runde />} />
          <Route path="aufwaermen" element={<Aufwaermen />} />
          <Route path="foerdern" element={<Foerdern />} />
          <Route path="lektion/:id" element={<LessonPage />} />
          <Route path="grammatik" element={<GrammarList />} />
          <Route path="grammatik/:id" element={<GrammarTopicPage />} />
          <Route path="wortschatz" element={<Vocab />} />
          <Route path="hoeren" element={<Listening />} />
          <Route path="lesen" element={<Reading />} />
          <Route path="sprechen" element={<Speaking />} />
          <Route path="schreiben" element={<Writing />} />
          <Route path="pruefungen" element={<Exams />} />
          <Route path="einstufung" element={<Placement />} />
          <Route path="fortschritt" element={<Progress />} />
          <Route path="sync" element={<Sync />} />
          <Route path="vokabeltrainer" element={<VocabTrainer />} />
          <Route path="verbentrainer" element={<VerbTrainer />} />
          <Route path="fehler" element={<Mistakes />} />
          <Route path="wiederholen" element={<Review />} />
          <Route path="mix" element={<Mix />} />
          <Route path="satzwerkstatt" element={<Satz />} />
          <Route path="uebersetzer" element={<Translator />} />
          <Route path="verben-karte" element={<VerbMap />} />
          <Route path="einstellungen" element={<Settings />} />
          <Route path="spiele" element={<GamesHub />} />
          <Route path="spiele/:id" element={<GameRoute />} />
          <Route path="nachschlagen" element={<Reference />} />
          <Route path="ueben" element={<Practice />} />
          <Route path="lernpartner" element={<Partner />} />
          <Route path="datenschutz" element={<Privacy />} />
          <Route path="*" element={<p>Seite nicht gefunden.</p>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

function GameRoute() { const { id } = useParams(); return <GamePage key={id} />; }
