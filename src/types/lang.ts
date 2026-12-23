import type { ReactNode } from 'react';
import type { Level } from './index';

/** Alles, was ein Kurs an kurzen, sprachabhängigen Angaben mitbringt (src/lang/<code>/config.tsx). Längere Regeln und Inhalte liegen in lib/ und content/. */
export interface LangConfig {
  code: string;
  flag: string;
  /** Name der Sprache in dieser Sprache */
  selfName: string;
  /** „Sprache der App“ in der Zielsprache */
  uiLangLabel: string;
  /** Regionale Stimmen; die erste ist der Standard */
  dialects: { id: string; label: string; short: string; ai: string }[];
  logo: ReactNode;
  logoMini: ReactNode;
  buddy2d: { blurb: string; panda: string };
  /** Schleife der 3D-Figur: links, Mitte, rechts */
  scarf: [number, number, number];
  /** Sonderzeichen: für einzelne Wörter, für Sätze */
  chars: string[];
  sentenceChars: string[];
  greeting: (hour: number) => string;
  say: {
    perfect: string; excellent: string; wellDone: string; keepGoing: string; right: string; good: string; great: string;
    jokeNext: string; tellJoke: string; letsTalk: ReactNode; goal: string; writeHere: string; voiceTest: string;
    updated: [string, string];
  };
  tour: { hello: string; games: string };
  ui: {
    verbHint: string; verbSearch: string; lookup: string; search: string; punct: string; strictAuto: string; accentHint: string; articleHint: ReactNode;
    accentRule: string; formal: string; casual: string; irregular: string; subjunctiveAll: string; reflexiveNote: string; negWith: string; listening: string; writePlaceholder: string;
    tongue: string; certNote: string;
  };
  sampleVerb: string;
  subjunctive: string;
  /** Reihenfolge der Vergangenheitszeiten im Verbentrainer */
  past: string[];
  regions: Record<Level, { place: string; icon: string; color: string }>;
  roadDeco: Record<Level, string[]>;
  emoji: { vocab: string[]; general: string[] };
  exam: { name: string; task: string; title: string; navSub: string; passed: [string, string]; passedText: string; failedText: string; write: string; sound: string };
  accentTopic: string;
  articleTopic: string;
  freeWriting: { id: string; type: string; check: string };
  /** Übersetzer: Anweisungen und Spracherkennung */
  ai: { formal: string; casual: string; variants: string; grammar: string; accents: string; both: string };
  detect: { chars: RegExp; words: string[]; extra?: RegExp };
  /** Hinweis auf eine Online-Stimme (Datenschutz) */
  onlineVoice: string;
  /** Wörter, die im Lückentext nie zur Lücke werden */
  clozeStop: string;
  freeAdverbs: string[];
}
