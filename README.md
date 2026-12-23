# LoCapisco!

Italienisch-Lernapp (für Deutschsprachige) von **A1 bis C2** – als Web-App/PWA.
Alle vier Fertigkeiten plus Grammatik und Wortschatz, mit Lernpartnerin Gina, einer Luchsin aus den italienischen Alpen.
Aufbau und Technik stammen von der Schwester-App LoEntiendo (Spanisch); die Inhalte sind für das Italienische neu geschrieben.

## Funktionen

| Bereich | Was drin ist |
|---|---|
| **Lernpfad** A1–C2 | Landkarte mit Einheiten, Lektionen, Lernzielen („Ich kann …“) und Truhen |
| **Übungstypen** | Multiple Choice, Lückentext, Übersetzen, Satzbau, Zuordnen, Diktat/Hörverstehen, Nachsprechen |
| **Grammatik** A1–C2 | Erklärungen, Tabellen, Beispiele, Merksätze, typische Fehler – z. B. *Passato prossimo mit essere/avere*, *ci und ne*, *Congiuntivo*, *Periodo ipotetico*, *Passato remoto* |
| **Verben** | Verbentrainer, Konjugator und Verben-Mindmap mit allen Zeiten und Modi |
| **Wortschatz** | Spaced Repetition (SM-2), beide Richtungen, Beispielsätze, Lückensätze, Merkhilfen |
| **Hören** | Training, Hörtexte mit Tempo, Minimalpaare (z. B. *pala/palla*, *parlo/parlò*) |
| **Lesen** | Texte mit Antippen-Übersetzung, Vorlesen, Lesetempo, Lückentext, Verständnisfragen |
| **Sprechen** | Shadowing mit Spracherkennung, Monolog, Scioglilingua, Gespräche mit Gina |
| **Schreiben** | Aufgaben je Niveau, freies Schreiben, Offline-Textprüfer (Akzente, Apostrophe, typische Fehler) |
| **Mein Weg** | Tagesplan, Vortests, Förder-Lektionen, Fehlertraining, Wiederholung, Kompetenzmodell |
| **Übersetzer** | Italienisch ↔ Deutsch: KI mit eigenem Schlüssel, Gerät, MyMemory oder Offline-Wortanalyse |
| **Spiele** | 18 Lernspiele |
| **Prüfungen** | Einstufungstest, Überblick über CILS, CELI und PLIDA, Probeprüfungen A1–C2 mit Zeitlimit und Auswertung (Aufbau wie PLIDA) |
| **Motivation** | XP, Serie, Tagesziel, Stufen, Erfolge, Lernnachweis als PDF |
| **Sonstiges** | Stimmen it-IT / it-CH, Oberfläche Deutsch oder Italienisch, hell/dunkel, zwei Designs, offline als PWA, Sync über Ordner/NAS/Google Drive |

Siehe [`docs/ROADMAP.md`](docs/ROADMAP.md) für alles, was als Nächstes kommt.

## Starten

```bash
npm install
npm run dev            # http://localhost:5173
npm test               # Unit-Tests
npm run validate:content   # Inhalte auf Konsistenz prüfen
npm run build          # Produktions-Build nach dist/
```

Deployment: GitHub Actions (`.github/workflows/ci.yml`) baut bei jedem Push auf `main` und veröffentlicht via GitHub Pages
(in den Repo-Einstellungen unter *Pages → Source: GitHub Actions* aktivieren).

## Eigene Materialien einbinden

Alle Inhalte liegen als typisierte TypeScript-Daten in `src/content/` – siehe [`docs/CONTENT.md`](docs/CONTENT.md).
`npm run validate:content` meldet doppelte IDs, falsche Referenzen und kaputte Übungen.

## Architektur

```
src/
  types/        Datenmodell (Level, Übungen, Lektionen, Grammatik, Fortschritt)
  content/      Lehrplan & Inhalte (course, lessons, ext, pool, grammar, vocab, dialogues, reading, writing, placement …)
  lib/          SRS (SM-2), Kompetenzmodell, Textprüfung, Akzente, Sprachausgabe/-erkennung, Übersetzer, i18n, sync/
  games/        Lernspiele
  store/        Fortschrittsspeicher (localStorage, useSyncExternalStore)
  components/   ExercisePlayer (alle Übungstypen), Layout, Tabs, Ergebnis
  pages/        Dashboard, Lernpfad, Lektion, Grammatik, Wortschatz, Hören, Lesen, Sprechen, Schreiben, …
```

Stack: React 18 · TypeScript · Vite · React Router (HashRouter) · three.js · Vitest. Keine Backend-Abhängigkeit.
