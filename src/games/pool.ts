import { parse, SINGLE, TWO_SENTENCES, type W } from '@lang/games/words';
import { GRAMMAR } from '@lang/content/grammar';
import { VOCAB } from '@lang/content/vocab';
import { shuffle } from '../lib/normalize';
import { LEVELS, type ChoiceEx, type Level } from '../types';

const rank = (l: Level) => LEVELS.indexOf(l);

let cache: W[] | null = null;
const all = () => (cache ??= VOCAB.map(parse).filter((w): w is W => !!w));

/** Wörter bis zum Niveau; die aktuellen beiden Niveaus werden bevorzugt. */
export function words(level: Level, opt: { single?: boolean; minLen?: number; maxLen?: number; art?: boolean } = {}): W[] {
  const r = rank(level);
  const ok = all().filter((w) => rank(w.level) <= r
    && (!opt.single || SINGLE.test(w.l2))
    && (!opt.minLen || w.l2.length >= opt.minLen) && (!opt.maxLen || w.l2.length <= opt.maxLen)
    && (!opt.art || !!w.art) && w.de.length <= 40);
  const near = ok.filter((w) => rank(w.level) >= r - 1);
  return shuffle(near.length >= 30 ? [...near, ...shuffle(ok).slice(0, near.length / 3)] : ok);
}

/** Beispielsätze aus der Grammatik (für Satzbau). */
export function sentences(level: Level): { l2: string; de: string }[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r && rank(g.level) >= r - 1)
    .flatMap((g) => g.sections.flatMap((s) => s.examples ?? []))
    .filter((e) => { const n = e.l2.split(' ').length; return n >= 3 && n <= 11 && /[.!?]$/.test(e.l2) && !/[·→/…()=]|\.\.\./.test(e.l2) && !TWO_SENTENCES.test(e.l2); }));
}

/** Auswahlaufgaben mit Lücke aus der Grammatik (für Richtig/Falsch & Escalera). */
export function grammarChoices(level: Level, gapOnly = false): (ChoiceEx & { level: Level; topic: string; gid: string })[] {
  const r = rank(level);
  return shuffle(GRAMMAR.filter((g) => rank(g.level) <= r).flatMap((g) => g.exercises
    .filter((e): e is ChoiceEx => e.type === 'choice' && (!gapOnly || e.prompt.includes('___')))
    .map((e) => ({ ...e, level: g.level, topic: g.title, gid: g.id }))));
}

export const numMax = (l: Level) => [20, 100, 1000, 3000, 10000, 100000][rank(l)];
