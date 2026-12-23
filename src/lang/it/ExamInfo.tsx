import { FORMAT } from './content/exams/parse';
import { tr } from '@/lib/i18n';
import { LEVELS } from '@/types';

/** Prüfungsnamen je GER-Niveau */
const EXAMS = [
  { level: 'A1', cils: 'CILS A1', celi: 'CELI Impatto', plida: 'PLIDA A1' },
  { level: 'A2', cils: 'CILS A2', celi: 'CELI 1', plida: 'PLIDA A2' },
  { level: 'B1', cils: 'CILS UNO – B1', celi: 'CELI 2', plida: 'PLIDA B1' },
  { level: 'B2', cils: 'CILS DUE – B2', celi: 'CELI 3', plida: 'PLIDA B2' },
  { level: 'C1', cils: 'CILS TRE – C1', celi: 'CELI 4', plida: 'PLIDA C1' },
  { level: 'C2', cils: 'CILS QUATTRO – C2', celi: 'CELI 5', plida: 'PLIDA C2' },
];
/** Prüfungsteile je Anbieter */
const PARTS: [string, string[]][] = [
  ['CILS', ['Ascolto', 'Comprensione della lettura', 'Analisi delle strutture di comunicazione', 'Produzione scritta', 'Produzione orale']],
  ['CELI (B2–C2)', ['Comprensione della lettura', 'Produzione di testi scritti', 'Competenza linguistica', "Comprensione dell'ascolto", 'Produzione orale']],
  ['PLIDA', ['Ascoltare', 'Leggere', 'Scrivere', 'Parlare']],
];
/** Erklärung der echten Prüfung unter der Probeprüfung */
export const ExamInfo = () => (
    <>
      <details className="card"><summary><b>{tr('So sind die Prüfungen aufgebaut')}</b></summary>
        <p className="small">{tr('PLIDA prüft vier Teile: Ascoltare, Leggere, Scrivere, Parlare. Jeder Teil zählt 30 Punkte, bestanden ist die Prüfung ab 18 Punkten in jedem der vier Teile.')}</p>
        <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>Leggere</th><th>Ascoltare</th><th>Scrivere</th><th>Parlare</th></tr></thead>
          <tbody>{LEVELS.map((l) => { const f = FORMAT[l]; return <tr key={l}><td><b>{l}</b></td><td>{f.read} min</td><td>{f.listen} min</td><td>{f.write} min</td><td>{f.speak[0]} + {f.speak[1]} min</td></tr>; })}</tbody></table></div>
        <p className="muted small">{tr('Parlare: Vorbereitung + Gespräch. Die Zeiten sind Richtwerte dieser App; die amtlichen Zeiten stehen beim Anbieter.')}</p>
      </details>
      <details className="card"><summary><b>{tr('Offizielle Prüfungen im Vergleich')}</b></summary>
        <p className="small"><b>CILS</b> {tr('(Università per Stranieri di Siena),')} <b>CELI</b> {tr('(Università per Stranieri di Perugia),')} <b>PLIDA</b> {tr('(Società Dante Alighieri). Alle drei prüfen A1 bis C2 und sind international anerkannt.')}</p>
        <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>CILS</th><th>CELI</th><th>PLIDA</th></tr></thead>
          <tbody>{EXAMS.map((d) => <tr key={d.level}><td><b>{d.level}</b></td><td>{d.cils}</td><td>{d.celi}</td><td>{d.plida}</td></tr>)}</tbody></table></div>
        <ul className="small">{PARTS.map(([n, ps]) => <li key={n}><b>{n}:</b> {ps.join(' · ')}</li>)}</ul>
      </details>
      <p className="muted small">{tr('Inoffizielle Übungsprüfung mit eigenen Texten und Aufgaben, nicht von der Società Dante Alighieri. Das Ergebnis ist eine Orientierung, keine Vorhersage.')}</p>
    </>
);
