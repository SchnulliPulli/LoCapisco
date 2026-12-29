# LoLanguage

Sprachlern-App (für Deutschsprachige) von **A1 bis C2** – als Web-App/PWA mit zwei Kursen:

| Kurs | Sprache | Lernpartnerin |
|---|---|---|
| 🇪🇸 **LoEntiendo** | Spanisch | Lola (auch das Gesicht der ganzen App) |
| 🇮🇹 **LoCapisco** | Italienisch | Gina |

Umgeschaltet wird über die Flagge in der Kopfzeile, die Seitenleiste oder die Einstellungen. Jeder Kurs hat eigenen Fortschritt, eigenes Niveau und eigene Einstellungen; Tagesziel und Serie können auf Wunsch gemeinsam zählen. Geladen wird nur der gewählte Kurs.

## Funktionen

| Bereich | Was drin ist |
|---|---|
| **Lernpfad** A1–C2 | Landkarte mit Einheiten, Lektionen, Lernzielen („Ich kann …“) und Truhen |
| **Übungstypen** | Multiple Choice, Lückentext, Übersetzen, Satzbau, Zuordnen, Diktat/Hörverstehen, Nachsprechen |
| **Grammatik** A1–C2 | Erklärungen, Tabellen, Beispiele, Merksätze, typische Fehler – z. B. *ser/estar*, *Subjuntivo* bzw. *essere/avere*, *Congiuntivo* |
| **Verben** | Verbentrainer, Konjugator und Verben-Mindmap mit allen Zeiten und Modi |
| **Wortschatz** | Spaced Repetition (SM-2), beide Richtungen, Beispielsätze, Lückensätze, Merkhilfen |
| **Hören** | Training, Hörtexte mit Tempo, Minimalpaare (z. B. *pero/perro*, *pala/palla*) |
| **Lesen** | Texte mit Antippen-Übersetzung, Vorlesen, Lesetempo, Lückentext, Verständnisfragen |
| **Sprechen** | Shadowing mit Spracherkennung, Monolog, Zungenbrecher, Gespräche mit Lola bzw. Gina |
| **Schreiben** | Aufgaben je Niveau, freies Schreiben, Offline-Textprüfer (Akzente, Apostrophe, typische Fehler) |
| **Mein Weg** | Tagesplan, Vortests, Förder-Lektionen, Fehlertraining, Wiederholung, Kompetenzmodell |
| **Übersetzer** | Kurssprache ↔ Deutsch: KI mit eigenem Schlüssel, Gerät, MyMemory oder Offline-Wortanalyse |
| **Spiele** | 18 Lernspiele |
| **Prüfungen** | Einstufungstest, Überblick über die echten Prüfungen, Probeprüfungen A1–C2 mit Zeitlimit und Auswertung (Aufbau wie DELE bzw. PLIDA) |
| **Motivation** | XP, Serie, Tagesziel, Stufen, Erfolge, Lernnachweis als PDF |
| **Sonstiges** | mehrere Varietäten je Sprache, Oberfläche Deutsch oder Kurssprache, hell/dunkel, zwei Designs, offline als PWA, Sync über Ordner/NAS/Google Drive |

Siehe [`docs/ROADMAP.md`](docs/ROADMAP.md) für alles, was als Nächstes kommt.

## Starten

```bash
npm install
npm run dev:es             # Spanischkurs auf http://localhost:5173
npm run dev:it             # Italienischkurs
npm test                   # Unit-Tests beider Kurse
npm run validate:content   # Inhalte beider Kurse auf Konsistenz prüfen
npm run build              # dist/ mit Startseite, es/ und it/
npm run preview            # fertigen Build ansehen
```

Deployment: GitHub Actions (`.github/workflows/ci.yml`) baut bei jedem Push auf `main` und veröffentlicht via GitHub Pages
(in den Repo-Einstellungen unter *Pages → Source: GitHub Actions* aktivieren).

## Eigene Materialien einbinden

Alle Inhalte liegen als typisierte TypeScript-Daten in `src/lang/<es|it>/content/` – siehe [`docs/CONTENT.md`](docs/CONTENT.md).
`npm run validate:content` meldet doppelte IDs, falsche Referenzen und kaputte Übungen.

## Architektur

```
src/            gemeinsam für beide Kurse
  types/        Datenmodell (Level, Übungen, Lektionen, Grammatik, Fortschritt)
  lib/          SRS (SM-2), Kompetenzmodell, Sprachausgabe/-erkennung, Übersetzer, i18n, Kurswechsel (courses.ts), sync/
  games/        Lernspiele
  store/        Fortschrittsspeicher; codec.ts hält das Format der früheren Einzel-Apps lesbar
  components/   ExercisePlayer (alle Übungstypen), Layout, CourseSwitch, Ergebnis …
  pages/        Dashboard, Lernpfad, Lektion, Grammatik, Wortschatz, Hören, Lesen, Sprechen, Schreiben, …
  lang/es, lang/it   Sprachpakete: config.tsx (Texte, Namen, Farben der Figur), theme.css, content/, lib/, games/
public/         Startseite, Manifest, Service Worker und Symbole für beide Kurse
scripts/        tokens.ts (Platzhalter), Inhaltsprüfung, Importe
```

- `@/…` zeigt auf `src/`, `@lang/…` auf das Paket des gebauten Kurses (`--mode es|it`). Gemeinsamer Code importiert Sprachliches nur über `@lang/…`.
- Platzhalter wie `@App@`, `@Buddy@`, `@Sprache@` im gemeinsamen Code ersetzt der Build (`scripts/tokens.ts`).
- Navigation: fünf Bereiche mit ihren Unterseiten, alles in `src/components/nav.ts` (Seitenleiste, Handyleiste, „Üben“ und Startseiten-Kacheln lesen daraus).
- Startpaket: `App`, `Layout` und `store` dürfen keinen Lernstoff (`@lang/content/…`) importieren – Inhalte kommen mit den Seiten, Themen-Funktionen stehen in `src/lib/topics.ts`.
- Gemeinsame Namen: Feld `l2` = Kurssprache, Richtungen `de-l2` / `l2-de`.
- **Neue Sprache**: Paket unter `src/lang/<id>/` anlegen, Kurs in `scripts/tokens.ts`, `src/lib/courses.ts`, `package.json` und auf der Startseite `public/index.html` eintragen.

Stack: React 18 · TypeScript · Vite · React Router (HashRouter) · three.js · Vitest. Keine Backend-Abhängigkeit.
