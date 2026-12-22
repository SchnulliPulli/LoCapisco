import type { GrammarTopic } from '../../types';
import { EXTRA } from './extra';
import { topic as a1art } from './a1-articoli';
import { topic as a1pd } from './a1-possessivi-dimostrativi';
import { topic as a1sp } from './a1-sapere-potere';
import { topic as a1mm } from './a1-molto';
import { topic as a1lc } from './a1-luogo-strada';
import { topic as a1po } from './a1-pronomi-diretti';
import { topic as a1qc } from './a1-che-quale';
import { topic as a1au } from './a1-aussprache';
import { topic as a1hf } from './a1-ora-frequenza';
import { topic as a1num } from './a1-numeri';
import { topic as a1neg } from './a1-negazione-domande';
import { topic as a1gus } from './a1-piacere';
import { topic as a1pi } from './a1-presente-irregolare';
import { topic as a1pp } from './a1-passato-prossimo';
import { topic as a1pre } from './a1-preposizioni';
import { topic as a1rf } from './a1-riflessivi';
import { topic as a1set } from './a1-essere-avere-stare';
import { topic as a1 } from './a1-presente-regolare';
import { topic as a2 } from './a2-essere-stare-avere';
import { topic as b1a } from './b1-passato-remoto';
import { topic as b1b } from './b1-congiuntivo-presente';
import { topic as b2 } from './b2-periodo-ipotetico';
import { topic as c2 } from './c2-varieta';

import { gerundio, imperfecto, indefVsImp, indefinido, indefinidoIrr } from './a2-passato';
import { comparativos, futuro, porPara, pronombres, tiempo } from './a2-sintassi';
import { cortesia, imperativo, opinion, posicion, salud } from './a2-quotidiano';
import { imperativo as b1imp, indSubjOpinion, pronombresComb, subjConectores, subjDeseos } from './b1-modi';
import { acentuacion, condicional, futuroSimple, pluscuamperfecto } from './b1-tempi';
import { acentosVerbos } from './a2-accenti';
import { conectores, estiloIndirecto, impersonal, perifrasis, relativos, sentimiento, siCondiciones, valoraciones, verbosPrep } from './b1-corso';
import { cambio, conectoresB2, futPerf, pasiva, serEstarAv, subjImp, subjPerf, subordinadas } from './b2';
import { concesivas, formal, gerPart, leismo, loNeutro, matices, nominal, perifC1 } from './c1';
import { epist, ironia, literario, modismos, retorica } from './c2';
import { causales, estiloIndAv, futProb, seAccidental } from './b2-piu';
import { condAlt, marcadores, relAv } from './c1-piu';
import { reduplicativas, regimen } from './c2-piu';

/** Neue Grammatikthemen: Datei anlegen, hier eintragen – id muss in curriculum.ts stehen. */
const BASE: GrammarTopic[] = [a1au, a1art, a1, a1set, a1pd, a1neg, a1gus, a1pi, a1rf, a1pre, a1num, a1pp, a1sp, a1mm, a1lc, a1po, a1qc, a1hf, a2, indefinido, indefinidoIrr, imperfecto, indefVsImp, gerundio, tiempo, comparativos, pronombres, porPara, futuro, cortesia, imperativo, posicion, salud, opinion, acentosVerbos, b1a, b1b, b1imp, pronombresComb, indSubjOpinion, subjDeseos, subjConectores, futuroSimple, condicional, pluscuamperfecto, acentuacion, perifrasis, conectores, siCondiciones, impersonal, estiloIndirecto, sentimiento, relativos, valoraciones, verbosPrep, b2, subjImp, subjPerf, subordinadas, pasiva, futPerf, conectoresB2, serEstarAv, cambio, seAccidental, causales, estiloIndAv, futProb, matices, concesivas, perifC1, nominal, formal, loNeutro, gerPart, leismo, condAlt, relAv, marcadores, c2, epist, literario, modismos, ironia, retorica, reduplicativas, regimen];
/** Zusatzübungen (extra.ts) werden an die Themen angehängt */
export const GRAMMAR: GrammarTopic[] = BASE.map((g) => (EXTRA[g.id] ? { ...g, exercises: [...g.exercises, ...EXTRA[g.id]] } : g));
export const grammarById = (id: string) => GRAMMAR.find((g) => g.id === id);
