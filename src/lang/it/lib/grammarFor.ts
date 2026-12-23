/**
 * Welches Grammatikthema gehört zu einer Aufgabe? Nur exakte Zuordnungen (Thema der Aufgabe,
 * Zeitform per ID) – keine Stichwortsuche, die z. B. „passato“ dem falschen Thema zuordnet.
 */
import { GRAMMAR } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { tenseById } from '../content/tenses';
import { SE, PP } from '../content/quick';
import { EX_TOPIC } from '../content/exTopics';
import { topicOfExercise } from '@/lib/mastery';
import type { Exercise } from '@/types';

/** Grammatikthema zu einer Zeitform – nimmt eine Tense-ID („indef“) oder einen Namen („Passato remoto“, „Congiuntivo presente“) */
export function tenseGrammar(tense: string): string[] {
  const n = (tenseById(tense)?.label ?? tense).toLowerCase();
  const has = (w: string) => n.includes(w);
  if (has('imperativo')) return has('negativo') ? ['b1-imperativo'] : ['a2-imperativo-ricette', 'b1-imperativo'];
  if (has('gerundio')) return has('passato') ? ['c1-gerundio-participio'] : ['a2-gerundio'];
  if (has('participio')) return ['a2-participi-irregolari', 'a1-passato-prossimo'];
  if (has('congiuntivo')) {
    if (has('imperfetto')) return ['b2-congiuntivo-imperfetto'];
    if (has('passato') || has('trapassato')) return ['b2-congiuntivo-passato-trapassato'];
    return ['b1-congiuntivo-presente'];
  }
  if (has('condizionale')) return has('passato') ? ['b2-futuro-anteriore'] : ['b1-condizionale'];
  if (has('futuro anteriore')) return ['b2-futuro-anteriore'];
  if (has('futuro')) return ['a2-futuro', 'b1-futuro-semplice'];
  if (has('trapassato')) return has('remoto') ? ['b1-passato-remoto'] : ['b1-trapassato-prossimo'];
  if (has('passato remoto')) return ['b1-passato-remoto'];
  if (has('imperfetto')) return ['a2-imperfetto'];
  if (has('passato prossimo')) return ['a1-passato-prossimo', 'a2-passato-ausiliari'];
  if (has('presente')) return ['a1-presente-irregolare', 'a1-presente-regolare'];
  return [];
}

let byPrompt: Map<string, string> | null = null;
/** Grammatik-ID einer Auswahlaufgabe aus der Grammatik anhand ihres Wortlauts (Spiele loggen „gram:<prompt>“) */
const grammarOfPrompt = (prompt: string) => {
  if (!byPrompt) {
    byPrompt = new Map();
    for (const g of GRAMMAR) for (const e of g.exercises) if (e.type === 'choice' && !byPrompt.has(e.prompt)) byPrompt.set(e.prompt, g.id);
  }
  return byPrompt.get(prompt);
};

/** Grammatikthemen genau dieser Aufgabe (leer, wenn nicht eindeutig bestimmbar) */
export function grammarOfExercise(ex: Exercise): string[] {
  if (EX_TOPIC[ex.id]) return [EX_TOPIC[ex.id]];
  const topic = topicOfExercise(ex.id);
  if (topic) {
    const [kind, id] = topic.split(':');
    return kind === 'grammar' ? [id] : lessonById(id)?.grammarIds ?? [];
  }
  const [pre, ...rest] = ex.id.split(':');
  const tail = rest.join(':');
  switch (pre) {
    case 'verb': return tenseGrammar(tail.split('|')[1] ?? '');
    case 'form': return ex.type === 'choice' ? tenseGrammar(ex.options[ex.answer] ?? '') : [];
    case 'gram': {
      const g = grammarOfPrompt(tail);
      if (g) return [g];
      if (SE.some((x) => x[0] === tail)) return ['a2-passato-ausiliari', 'a1-passato-prossimo'];
      if (PP.some((x) => x[0] === tail)) return ['a2-di-da-per'];
      return [];
    }
    case 'gender': return ['a1-articoli'];
    case 'tilde': return ['a2-accenti-apostrofo', 'b1-accentazione'];
    default: return [];
  }
}
