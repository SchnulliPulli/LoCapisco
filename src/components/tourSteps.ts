import { L } from '@lang/config';
import type { Mood } from './Buddy';

export interface Step {
  /** CSS-Selektoren; der erste sichtbare wird hervorgehoben. Ohne Treffer: Karte in der Mitte. */
  sel?: string[];
  mood?: Mood;
  title: string;
  body: string;
  extra?: 'lang' | 'level' | 'storage';
}

export const STEPS: Step[] = [
  { mood: 'cheer', title: L.tour.hello, body: 'Ich begleite dich durch deinen @Sprache@kurs – von A1 bis C2. In einer Minute zeige ich dir, wie die App funktioniert.', extra: 'lang' },
  { mood: 'think', title: 'In welchem Kurs bist du?', body: 'Alles richtet sich nach deinem Kursniveau: Lernpfad, Übungen, Spiele und Wortschatz. Du kannst es jederzeit oben rechts ändern.', extra: 'level' },
  { sel: ['.tabbar a[href="#/lernpfad"]', '.side a[href="#/lernpfad"]'], title: '🗺️ Dein Lernplan', body: 'Die Karte zeigt jede Einheit deines Kurses als Halt auf einer Straße. „📍 Du bist hier“ markiert, wo du gerade stehst – fertige Einheiten öffnen eine Truhe.' },
  { sel: ['.tabbar a[href="#/ueben"]', '.side a[href="#/ueben"]'], title: '🎯 Üben', body: 'Tagesrunde, Vokabel- und Verbentrainer, Gespräche mit mir, die vier Fertigkeiten Hören, Lesen, Sprechen und Schreiben – und 18 Lernspiele.' },
  { sel: ['.spill.fire'], title: '🔥 Serie & Tagesziel', body: 'Lerne jeden Tag ein bisschen: Der Balken unter der Kopfzeile zeigt dein Tagesziel, die Flamme deine Serie. Drei Tagesmissionen öffnen die Tagestruhe.' },
  { sel: ['.tabbar a[href="#/nachschlagen"]', '.side a[href="#/nachschlagen"]'], title: '🔍 Lexikon', body: 'Spickzettel, Konjugator, Wortlisten und Übersetzer findest du hier jederzeit. In jeder Übung gibt es außerdem 💡 Tipps und 📖 die passende Grammatik.' },
  { sel: ['.tabbar a[href="#/fortschritt"]', '.side a[href="#/fortschritt"]'], title: '👤 Profil & Einstellungen', body: 'Fortschritt, Lernnachweis, Sync & Backup, Datenschutz und Einstellungen – dort kannst du auch die App-Sprache wechseln oder diese Tour neu starten.' },
  { mood: 'wow', title: '💾 Wo liegen deine Daten?', body: 'Ohne Einrichtung speichert die App deinen Fortschritt nur in diesem Browser auf diesem Gerät – es gibt kein Konto und keinen Server.', extra: 'storage' },
];
