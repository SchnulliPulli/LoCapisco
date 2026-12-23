import type { Exercise, VocabItem } from '../types';
import { l2Answers, spokenAnswer } from '@lang/lib/forms';
import { shuffle } from './normalize';

const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const pick = <T,>(arr: T[], n: number) => shuffle(arr).slice(0, n);

/** Baut ein gemischtes Quiz aus Vokabeln (Auswahl, Übersetzen, Zuordnen, Diktat) */
export function buildVocabQuiz(items: VocabItem[], n = 10): Exercise[] {
  const pool = pick(items, Math.max(n, 4));
  const ex: Exercise[] = [];
  const distract = (v: VocabItem, key: 'de' | 'l2') => pick(items.filter((x) => x.id !== v.id && x[key] !== v[key]), 3).map((x) => clean(x[key]));
  pool.slice(0, n).forEach((v, i) => {
    const kind = (i + Math.floor(Math.random() * 4)) % 4;
    if (kind === 0 && items.length >= 4) {
      const opts = shuffle([clean(v.de), ...distract(v, 'de')]);
      ex.push({ id: `vq-${v.id}-a`, type: 'choice', prompt: `Was bedeutet „${clean(v.l2)}“?`, options: opts, answer: opts.indexOf(clean(v.de)) });
    } else if (kind === 1) {
      ex.push({ id: `vq-${v.id}-b`, type: 'translate', direction: 'de-l2', prompt: v.de, answers: l2Answers(v.l2), explanation: v.example });
    } else if (kind === 2 && items.length >= 4) {
      const opts = shuffle([clean(v.l2), ...distract(v, 'l2')]);
      ex.push({ id: `vq-${v.id}-c`, type: 'choice', prompt: `Wie sagt man auf @Sprache@: „${v.de}“?`, options: opts, answer: opts.indexOf(clean(v.l2)) });
    } else {
      const ans = l2Answers(v.l2);
      ex.push({ id: `vq-${v.id}-d`, type: 'listen', mode: 'dictation', speak: spokenAnswer(ans), answers: ans });
    }
  });
  if (items.length >= 8) {
    const m = pick(items.filter((x) => clean(x.l2).length < 28 && clean(x.de).length < 28), 4);
    if (m.length === 4) ex.splice(Math.min(4, ex.length), 0, { id: `vq-match-${m.map((x) => x.id).join('')}`.slice(0, 80), type: 'match', prompt: 'Ordne zu.', pairs: m.map((x) => [clean(x.l2), clean(x.de)] as [string, string]) });
  }
  return ex;
}
