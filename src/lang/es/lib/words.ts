import type { Verb } from '../content/verbs';

/** Infinitiv eines Vokabeleintrags */
export const INFINITIVE = /^[a-zñáéíóú]+(ar|er|ir)(se)?$/;
/** Stammwechsler und unregelmäßige Verben */
export const isIrregular = (v: Verb) => v.group === 'irregular' || v.group === 'stem';
export const TOKEN = /[A-Za-zÀ-ÿñÑ]+(?:[-'][A-Za-zÀ-ÿñÑ]+)*/g;
export const STOP_L2 = new Set('el la los las un una unos unas y o de del a al en que por para con sin me te se nos os lo le les mi tu su no si ya muy mas pero'.split(' '));
