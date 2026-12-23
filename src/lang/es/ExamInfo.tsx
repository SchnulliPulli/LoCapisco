import { FORMAT } from './content/exams/parse';
import { tr } from '@/lib/i18n';
import { LEVELS } from '@/types';

/** Erklärung der echten Prüfung unter der Probeprüfung */
export const ExamInfo = () => (
    <>
      <details className="card"><summary><b>{tr('So läuft die echte Prüfung ab')}</b></summary>
        <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>Leer</th><th>Escuchar</th><th>Escribir</th><th>Hablar</th></tr></thead>
          <tbody>{LEVELS.map((l) => { const f = FORMAT[l]; return <tr key={l}><td><b>{l}</b></td>{l === 'C2' ? <td colSpan={2}>{f.read[0]} min</td> : <><td>{f.read[0]} min</td><td>{f.listen[0]} min</td></>}<td>{f.write} min</td><td>{f.speak[0]} + {f.speak[1]} min</td></tr>; })}</tbody></table></div>
        <p className="muted small">{tr('Hablar: Vorbereitung + Gespräch. Zeiten nach den Leitfäden des Instituto Cervantes; bitte vor der Anmeldung dort prüfen.')}</p>
        <p className="small">{tr('A1–C1: 100 Punkte in zwei Gruppen (Lesen + Schreiben, Hören + Sprechen). Bestanden ab 30 von 50 Punkten in jeder Gruppe. C2: drei Teile, in jedem mindestens 20 von 33,3 Punkten.')}</p>
        <p className="small">{tr('Das DELE gilt unbegrenzt. SIELE ist die Online-Prüfung mit fünf Jahren Gültigkeit; DELE Escolar richtet sich an Jugendliche.')}</p>
      </details>
      <p className="muted small">{tr('Inoffizielle Übungsprüfung mit eigenen Texten und Aufgaben, nicht vom Instituto Cervantes. Das Ergebnis ist eine Orientierung, keine Vorhersage.')}</p>
    </>
);
