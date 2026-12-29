import { L } from '@lang/config';
/** `to` darf ?tab=… enthalten (Unterseiten derselben Seite) */
export type NavItem = readonly [to: string, icon: string, label: string, sub?: string];
export interface Section { to: string; icon: string; label: string; items: NavItem[]; match: string[] }

/** Die ganze Hauptnavigation: fünf Bereiche, am Handy unten, am PC links. `items` = Unterseiten des Bereichs. */
export const SECTIONS: Section[] = [
  { to: '/', icon: '🏠', label: 'Start', items: [], match: [] },
  { to: '/lernpfad', icon: '🗺️', label: 'Kurs', match: ['/lektion', '/foerdern', '/einstufung'],
    items: [['/lernpfad', '🗺️', 'Lernpfad', 'Einheiten & Lektionen'], ['/mein-weg', '🧭', 'Mein Weg', 'Dein Plan für heute'], ['/grammatik', '📖', 'Grammatik', 'Erklären & üben'], ['/pruefungen', '🎓', 'Prüfungen', L.exam.navSub]] },
  { to: '/ueben', icon: '🎯', label: 'Üben', match: ['/runde', '/aufwaermen', '/wiederholen', '/mix', '/satzwerkstatt', '/fehler', '/lernpartner', '/vokabeltrainer', '/verbentrainer', '/hoeren', '/lesen', '/sprechen', '/schreiben'],
    items: [['/ueben', '🎯', 'Training'], ['/spiele', '🎮', 'Spiele', '18 Lernspiele']] },
  { to: '/nachschlagen', icon: '🔍', label: 'Lexikon', match: [],
    items: [['/nachschlagen', '📋', 'Spickzettel', 'Spickzettel & Konjugator'], ['/nachschlagen?tab=konj', '🔁', 'Konjugator'], ['/wortschatz', '🧠', 'Wortlisten', 'Nach Thema & Einheit'], ['/uebersetzer', '🌐', 'Übersetzer', 'Mit Erklärungen'], ['/verben-karte', '🌳', 'Verben-Mindmap', 'Alle Zeiten & Modi']] },
  { to: '/fortschritt', icon: '👤', label: 'Profil', match: [],
    items: [['/fortschritt', '📊', 'Fortschritt'], ['/einstellungen', '⚙️', 'Einstellungen'], ['/sync', '💾', 'Sync & Backup'], ['/datenschutz', '🔒', 'Datenschutz']] },
];

/** Trainingsarten auf der Seite „Üben“ */
export const TRAINING: { title: string; items: NavItem[] }[] = [
  { title: 'Trainieren', items: [['/vokabeltrainer', '🃏', 'Vokabeln', 'Karteikarten (SRS)'], ['/verbentrainer', '🔁', 'Verben', 'Drillen & Mindmap'], ['/satzwerkstatt', '🔧', 'Satzwerkstatt', 'Umformen & Fehler finden'], ['/lernpartner', '💬', 'Gespräche', 'Rollenspiele mit @Buddy@']] },
  { title: 'Auffrischen', items: [['/wiederholen', '♻️', 'Wiederholen', 'Alles Gelernte auffrischen'], ['/fehler', '🩹', 'Fehlertraining', 'Fehler wiederholen'], ['/aufwaermen', '☀️', 'Aufwärmen', '6 Fragen quer durch alles'], ['/mix', '🎲', 'Zufallstraining', 'Endlos aus allen Pools']] },
  { title: 'Fertigkeiten', items: [['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben']] },
];
export const ROUND: NavItem = ['/runde', '🚀', 'Tagesrunde', '10, 20 oder 40 Minuten'];

/** Alle Ziele einmal – für die Kacheln der Startseite */
export const ALL_ITEMS: NavItem[] = [ROUND, ...SECTIONS.flatMap((s) => s.items), ...TRAINING.flatMap((g) => g.items)].filter(([to]) => to !== '/ueben' && !to.includes('?'));

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);
const base = (to: string) => to.split('?')[0];
/** Bereich, zu dem eine Adresse gehört */
export const sectionOf = (path: string): Section =>
  SECTIONS.find((s) => s.items.some(([to]) => under(path, base(to))) || s.match.some((m) => under(path, m))) ?? SECTIONS[0];
/** Aktive Unterseite; auf Trainingsseiten ohne eigenen Eintrag der erste Punkt des Bereichs */
export function activeItem(s: Section, path: string, search: string): { to: string | undefined; exact: boolean } {
  const tab = new URLSearchParams(search).get('tab');
  const hits = s.items.filter(([to]) => under(path, base(to)));
  const hit = hits.find(([to]) => !!tab && to.endsWith(`tab=${tab}`)) ?? hits[0];
  return hit ? { to: hit[0], exact: path === base(hit[0]) } : { to: s.items[0]?.[0], exact: false };
}
