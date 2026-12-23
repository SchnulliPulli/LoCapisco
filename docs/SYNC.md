# Datenspeicherung & Sync

**Format** (je Kurs eine Datei, `loentiendo-progress.json` bzw. `locapisco-progress.json`): `{ app: "loentiendo" | "locapisco", format: 2, exportedAt, deviceId, data: ProgressState }`.
Alte v1-Exporte werden beim Import automatisch migriert (`migrate()` in `src/store`).

Das Format ist dasselbe wie in den früheren Einzel-Apps LoEntiendo und LoCapisco (`src/store/codec.ts` übersetzt beim Laden und Speichern). Deren Sicherungen lassen sich also direkt importieren, auch in Gegenrichtung.

**Speicherorte** (`src/lib/sync/backends.ts`), alle mit demselben Format:
- Lokal: `localStorage` (immer, offline).
- Ordner: File System Access API (Chrome/Edge am PC). Ordner-Handle in IndexedDB, plus tägliche Kopie in `backups/`. Ein Ordner, der von Google Drive/OneDrive/Dropbox/Nextcloud synchronisiert wird, ergibt Cloud-Sync ohne Konto.
- NAS/WebDAV: Nextcloud, Synology, QNAP … (Server braucht HTTPS + CORS).
- Google Drive: App-Datenordner (`drive.appdata`), eigene OAuth-Client-ID (Web-Anwendung) in der App eintragen.

**Zusammenführen** (`mergeStates` in `format.ts`): Karten → jüngste Wiederholung gewinnt; Bestwerte/XP → Maximum; Schreibtexte → Vereinigung nach ID; Einstellungen → neuerer Stand. Kommutativ und idempotent (Tests in `format.test.ts`).

**Ablauf** (`engine.ts`): lesen → mergen → lokal übernehmen → zurückschreiben. Automatisch 5 s nach Änderung, beim Wechsel in den Hintergrund, beim Zurückkehren und beim Start.
