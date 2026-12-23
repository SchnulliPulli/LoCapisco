import { lazy, type ComponentType } from 'react';
import type { Skill } from '../types';
import type { GameProps } from './kit';

// Spiele werden erst beim Öffnen geladen (kleinerer Start-Download)
type Comp = ComponentType<GameProps>;
const small = (n: string) => lazy(() => import('./small').then((m) => ({ default: (m as unknown as Record<string, Comp>)[n] })));
const big = (n: string) => lazy(() => import('./big').then((m) => ({ default: (m as unknown as Record<string, Comp>)[n] })));
const Blitz = small('Blitz'), Memoria = small('Memoria'), Genero = small('Genero'), Correcto = small('Correcto'), Conjugar = small('Conjugar'), Ahorcado = small('Ahorcado'), Revoltillo = small('Revoltillo'), Frase = small('Frase'), Numeros = small('Numeros');
const more = (n: string) => lazy(() => import('./more').then((m) => ({ default: (m as unknown as Record<string, Comp>)[n] })));
const Tilde = more('Tilde'), SerEstar = more('SerEstar'), PorPara = more('PorPara'), Falsos = more('Falsos'), Detective = more('Detective'), Dictado = more('Dictado');
const Lluvia = big('Lluvia'), Sopa = big('Sopa'), Escalera = big('Escalera');

export interface GameDef { id: string; icon: string; title: string; desc: string; kind: 'Schnell' | 'Groß'; area: 'Wortschatz' | 'Grammatik' | 'Hören' | 'Rechtschreibung'; skill: Skill; xp: (score: number) => number; Comp: Comp }

const cap = (n: number) => Math.max(3, Math.min(40, Math.round(n)));
export const GAMES: GameDef[] = [
  { id: 'blitz', icon: '⚡', title: 'Wort-Blitz', desc: '60 Sekunden: so viele Wörter wie möglich übersetzen.', kind: 'Schnell', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s), Comp: Blitz },
  { id: 'memoria', icon: '🧩', title: 'Memory', desc: 'Finde die Paare aus Italienisch und Deutsch.', kind: 'Schnell', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s / 4), Comp: Memoria },
  { id: 'genero', icon: '⚖️', title: "il, lo, l' o la?", desc: '45 Sekunden: Welcher Artikel gehört zum Nomen?', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s), Comp: Genero },
  { id: 'correcto', icon: '✅', title: 'Giusto o no?', desc: 'Richtig oder falsch? Grammatik im Sekundentakt.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s * 1.2), Comp: Correcto },
  { id: 'conjugar', icon: '🔥', title: 'Konjugations-Sprint', desc: 'Verbformen unter Zeitdruck – alle Zeiten deines Niveaus.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s / 1.5), Comp: Conjugar },
  { id: 'ahorcado', icon: '🎈', title: "L'impiccato", desc: 'Errate das Wort Buchstabe für Buchstabe.', kind: 'Schnell', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s / 3), Comp: Ahorcado },
  { id: 'revoltillo', icon: '🔀', title: 'Buchstabensalat', desc: 'Bringe die Buchstaben in die richtige Reihenfolge.', kind: 'Schnell', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s / 3), Comp: Revoltillo },
  { id: 'frase', icon: '🧱', title: 'Satzbau', desc: 'Baue Sätze aus den Grammatikthemen nach.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s / 2.5), Comp: Frase },
  { id: 'numeros', icon: '🔢', title: 'Zahlen-Duell', desc: 'Zahlen hören, lesen und schreiben.', kind: 'Schnell', area: 'Hören', skill: 'listening', xp: (s) => cap(s / 4), Comp: Numeros },
  { id: 'tilde', icon: '`', title: 'Accento o no?', desc: 'perche, perchè oder perché? Finde in 60 Sekunden die richtige Schreibung.', kind: 'Schnell', area: 'Rechtschreibung', skill: 'writing', xp: (s) => cap(s), Comp: Tilde },
  { id: 'serestar', icon: '🪞', title: 'Essere o avere?', desc: 'Welches Hilfsverb im Passato prossimo? Blitzentscheidung mit Begründung.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s), Comp: SerEstar },
  { id: 'porpara', icon: '🧭', title: 'Di o da?', desc: 'Besitz oder Ausgangspunkt? Entscheide in Sekunden.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s), Comp: PorPara },
  { id: 'falsos', icon: '🎭', title: 'Falsche Freunde', desc: 'La firma ist keine Firma – tappst du in die Falle?', kind: 'Schnell', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s), Comp: Falsos },
  { id: 'detective', icon: '🕵️', title: 'Zeiten-Detektiv', desc: 'Welche Zeit, welcher Modus? Alle Formen deines Niveaus.', kind: 'Schnell', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s), Comp: Detective },
  { id: 'dictado', icon: '✍️', title: 'Diktat', desc: 'Hören und schreiben – mit Akzentkontrolle.', kind: 'Groß', area: 'Rechtschreibung', skill: 'listening', xp: (s) => cap(s / 3), Comp: Dictado },
  { id: 'lluvia', icon: '🌧️', title: 'Wortregen', desc: 'Tippe die Übersetzung, bevor das Wort den Boden erreicht.', kind: 'Groß', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s * 1.2), Comp: Lluvia },
  { id: 'sopa', icon: '🔍', title: 'Buchstabensuppe', desc: 'Finde die italienischen Wörter im Gitter – nur die deutsche Bedeutung ist verraten.', kind: 'Groß', area: 'Wortschatz', skill: 'vocab', xp: (s) => cap(s / 5), Comp: Sopa },
  { id: 'escalera', icon: '🪜', title: 'La Scala', desc: '12 Stufen, 3 Joker, immer schwerer: Wie hoch kommst du?', kind: 'Groß', area: 'Grammatik', skill: 'grammar', xp: (s) => cap(s / 3.5), Comp: Escalera },
];
export const gameById = (id: string) => GAMES.find((g) => g.id === id);
/** Spiel des Tages (wechselt täglich) */
export const gameOfDay = () => GAMES[Math.floor(Date.now() / 864e5) % GAMES.length];
