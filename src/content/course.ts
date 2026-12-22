import type { Level } from '../types';
import { LESSONS_A1, UNITS_A1 } from './ext/a1';
import { LESSONS_A2, UNITS_A2 } from './ext/a2';
import { LESSONS_B1, UNITS_B1 } from './ext/b1';
import { LESSONS_B2, UNITS_B2 } from './ext/b2';
import { LESSONS_C1, UNITS_C1 } from './ext/c1';
import { LESSONS_C2, UNITS_C2 } from './ext/c2';

export interface CourseUnit {
  n: number;
  title: string;
  /** Themen aus dem Kurs-Wortschatz (müssen mit VocabItem.topic übereinstimmen) */
  topics: string[];
  grammarIds: string[];
}

/**
 * Kursplan je Niveau. ACHTUNG: Titel und Grammatik-Zuordnung sind aus der Wortschatzliste abgeleitet –
 * bitte mit dem echten Kursplan abgleichen und hier anpassen.
 */
const BASE_COURSE: Partial<Record<Level, CourseUnit[]>> = {
  A1: [
    { n: 1, title: 'Persönliche Daten & Kurssprache', topics: ['Persönliche Daten', 'Wichtige Begriffe im Kurs', 'Zahlen', 'Essen und trinken'], grammarIds: ['a1-aussprache', 'a1-presente-regolare', 'a1-numeri'] },
    { n: 2, title: 'Sich und andere vorstellen', topics: ['Berufe', 'Nationalität und Sprachen', 'Sich und eine andere Person vorstellen', 'Begründen'], grammarIds: ['a1-articoli', 'a1-essere-avere-stare', 'a1-negazione-domande'] },
    { n: 3, title: 'Menschen, Familie & Freizeit', topics: ['Charaktereigenschaften', 'Farben', 'Freizeitbeschäftigungen', 'Kleidung', 'Verwandschaftsbeziehungen', 'Wohnort'], grammarIds: ['a1-presente-irregolare', 'a1-possessivi-dimostrativi'] },
    { n: 4, title: 'Reisen, Urlaub & Wetter', topics: ['Nach Vorlieben fragen', 'Reiseerfahrungen', 'Unterkünfte beschreiben', 'Urlaub', 'Wetter'], grammarIds: ['a1-piacere', 'a1-molto'] },
    { n: 5, title: 'In der Stadt', topics: ['Einrichtungen und Orte in der Stadt', 'Stadtviertel, Städte, Länder', 'Stadtviertel, Städte, Länder (Adjektive)', 'Wegbeschreibungen'], grammarIds: ['a1-preposizioni', 'a1-luogo-strada'] },
    { n: 6, title: 'Einkaufen & Geschenke', topics: ['Geschäfte, Läden', 'Geschenke', 'Kleidungsstücke', 'Verschiedene Gegenstände'], grammarIds: ['a1-pronomi-diretti', 'a1-che-quale'] },
    { n: 7, title: 'Essen, Befinden & Tagesablauf', topics: ['Essen und Getränke', 'Restaurant', 'Stimmungslagen', 'Tagesablauf', 'Zubereitungen'], grammarIds: ['a1-riflessivi', 'a1-ora-frequenza'] },
    { n: 8, title: 'Fähigkeiten & Vergangenes', topics: ['Über Fähigkeiten und Talente sprechen', 'Über Vergangenes erzählen'], grammarIds: ['a1-passato-prossimo', 'a1-sapere-potere'] },
  ],
  A2: [
    { n: 1, title: 'Sprachenlernen & Tagesablauf', topics: ['Aktivitäten zum Sprachenlernen', 'Sprachen und Länder', 'Tagesablauf', 'Verschiedenes'], grammarIds: ['a2-essere-stare-avere', 'a2-comparativi'] },
    { n: 2, title: 'Freizeit, Verabredungen & Stipendien', topics: ['Begrüßungen und Verabschiedungen', 'Freizeitaktivitäten', 'Freizeitaktivitäten – Orte', 'Freizeitaktivitäten – Verben', 'Stipendien'], grammarIds: ['a2-gerundio', 'a2-futuro'] },
    { n: 3, title: 'Biografien & Lebenslauf', topics: ['Biografien', 'Historische Ereignisse', 'Stellenangebot und Lebenslauf'], grammarIds: ['a2-passato-ausiliari', 'a2-participi-irregolari', 'a2-accenti-apostrofo', 'a2-tempo-fa-da-per'] },
    { n: 4, title: 'Reisen, Wünsche & Bewertungen', topics: ['Höflichkeitsverben', 'Personen, Sachen und Ereignisse bewerten', 'Reisen und Erlebnisse der Vergangenheit', 'Wünsche'], grammarIds: ['a2-opinione-valutazione', 'a2-cortesia-desideri', 'a2-pronomi-diretti-indiretti'] },
    { n: 5, title: 'Früher & Argumentieren', topics: ['Argumentieren', 'Erfindungen und Entdeckungen', 'Gewohnheiten der Vergangenheit – Verben', 'Gewohnheiten der Vergangenheit', 'Historische Epochen'], grammarIds: ['a2-imperfetto', 'a2-di-da-per'] },
    { n: 6, title: 'Vergangenes erzählen & Gefühle', topics: ['Aus der Vergangenheit erzählen', 'Gefühle und Emotionen'], grammarIds: ['a2-passato-vs-imperfetto'] },
    { n: 7, title: 'Wohnen & Räume', topics: ['Haus- und Wohntypen', 'Materialien', 'Positionsbeschreibung im Raum', 'Teile und Möbel von Wohnungen', 'Wohnungsbeschreibung'], grammarIds: ['a2-posizione-spazio'] },
    { n: 8, title: 'Gesundheit, Körper & Rezepte', topics: ['Gemütszustände, Krankheiten und Symptome', 'Gewichte und Maßeinheiten', 'Körperteile', 'Nahrungsmittel', 'Rezepte'], grammarIds: ['a2-dolore-salute', 'a2-imperativo-ricette'] },
  ],
  B1: [
    { n: 1, title: 'Gewohnheiten & Erzählen', topics: ['Bildung & Lernen'], grammarIds: ['b1-perifrasi', 'b1-connettivi', 'b1-passato-remoto'] },
    { n: 2, title: 'Zukunft & Bedingungen', topics: ['Geografie & Umwelt'], grammarIds: ['b1-futuro-semplice', 'b1-se-condizioni'] },
    { n: 3, title: 'Vergangenheit & Struktur', topics: ['Freundschaft & Beziehungen'], grammarIds: ['b1-trapassato-prossimo', 'b1-pronomi-combinati'] },
    { n: 4, title: 'Imperativ & Unpersönlichkeit', topics: ['Lebensphasen & Biografie'], grammarIds: ['b1-imperativo', 'b1-si-impersonale'] },
    { n: 5, title: 'Congiuntivo: Wünsche & Zeit', topics: ['Wünsche & Pläne'], grammarIds: ['b1-congiuntivo-presente', 'b1-congiuntivo-desideri-emozioni', 'b1-congiuntivo-congiunzioni'] },
    { n: 6, title: 'Meinung, Zweifel & indirekte Rede', topics: ['Medien & Meinung'], grammarIds: ['b1-indicativo-vs-congiuntivo', 'b1-discorso-indiretto'] },
    { n: 7, title: 'Gefühle & gesundes Leben', topics: ['Gesundes Leben'], grammarIds: ['b1-verbi-sentimento', 'b1-verbi-preposizione-ci-ne'] },
    { n: 8, title: 'Konditional, Relativsätze & Technik', topics: ['Technologie'], grammarIds: ['b1-condizionale', 'b1-relativi'] },
    { n: 9, title: 'Bewerten', topics: ['Gesellschaft & Bewertung'], grammarIds: ['b1-valutazioni', 'b1-accentazione'] },
  ],
  B2: [
    { n: 1, title: 'Arbeitswelt & Wünsche', topics: ['Arbeit & Wirtschaft'], grammarIds: ['b2-congiuntivo-imperfetto', 'b2-verbi-pronominali'] },
    { n: 2, title: 'Wissenschaft, Gesundheit & Rückblick', topics: ['Wissenschaft & Gesundheit'], grammarIds: ['b2-congiuntivo-passato-trapassato', 'b2-futuro-anteriore', 'b2-futuro-condizionale-ipotesi'] },
    { n: 3, title: 'Umwelt & Hypothesen', topics: ['Umwelt & Nachhaltigkeit'], grammarIds: ['b2-periodo-ipotetico'] },
    { n: 4, title: 'Politik, Gesellschaft & Passiv', topics: ['Politik & Gesellschaft'], grammarIds: ['b2-passivo', 'b2-congiuntivo-subordinate', 'b2-discorso-indiretto-avanzato'] },
    { n: 5, title: 'Kultur, Kunst & Veränderung', topics: ['Kultur & Kunst'], grammarIds: ['b2-aggettivi-posizione', 'b2-verbi-cambiamento'] },
    { n: 6, title: 'Medien & Argumentation', topics: ['Medien & Kommunikation'], grammarIds: ['b2-connettivi', 'b2-causali-consecutive'] },
  ],
  C1: [
    { n: 1, title: 'Recht, Verwaltung & formelles Schreiben', topics: ['Recht & Verwaltung'], grammarIds: ['c1-registro-formale', 'c1-nominalizzazione', 'c1-relativi-avanzati'] },
    { n: 2, title: 'Psychologie & Moduswahl', topics: ['Psychologie & Verhalten'], grammarIds: ['c1-congiuntivo-sfumature', 'c1-pronomi-norma'] },
    { n: 3, title: 'Forschung & Verbalstil', topics: ['Wissenschaft & Forschung'], grammarIds: ['c1-perifrasi-avanzate', 'c1-gerundio-participio'] },
    { n: 4, title: 'Globalisierung & Gegenargumente', topics: ['Wirtschaft & Globalisierung'], grammarIds: ['c1-concessive', 'c1-condizioni-alternative'] },
    { n: 5, title: 'Sprache, Identität & Hervorhebung', topics: ['Sprache & Identität', 'Konnektoren C1'], grammarIds: ['c1-frase-scissa', 'c1-segnali-discorsivi'] },
  ],
  C2: [
    { n: 1, title: 'Literatur & Erzählkunst', topics: ['Literatur & Ästhetik', 'Adjektive C2'], grammarIds: ['c2-stile-letterario'] },
    { n: 2, title: 'Debatte & Denken', topics: ['Debatte & Denken', 'Konnektoren C2'], grammarIds: ['c2-modalita-epistemica', 'c2-retorica', 'c2-congiuntivo-reduplicativo'] },
    { n: 3, title: 'Umgangssprache, Humor & Ironie', topics: ['Umgangssprache & Humor'], grammarIds: ['c2-modi-di-dire', 'c2-ironia-pragmatica'] },
    { n: 4, title: 'Die italienischsprachige Welt', topics: ['Italianità & Varietäten'], grammarIds: ['c2-varieta', 'c2-reggenze'] },
  ],
};

/** Kursplan inkl. Erweiterungs-Einheiten (src/content/ext/*.ts) */
export const COURSE: Partial<Record<Level, CourseUnit[]>> = {
  A1: [...(BASE_COURSE.A1 ?? []), ...UNITS_A1], A2: [...(BASE_COURSE.A2 ?? []), ...UNITS_A2], B1: [...(BASE_COURSE.B1 ?? []), ...UNITS_B1],
  B2: [...(BASE_COURSE.B2 ?? []), ...UNITS_B2], C1: [...(BASE_COURSE.C1 ?? []), ...UNITS_C1], C2: [...(BASE_COURSE.C2 ?? []), ...UNITS_C2],
};
/** Lektionen der Erweiterungs-Einheiten */
export const EXT_LESSONS = [...LESSONS_A1, ...LESSONS_A2, ...LESSONS_B1, ...LESSONS_B2, ...LESSONS_C1, ...LESSONS_C2];
