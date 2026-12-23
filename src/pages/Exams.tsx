import { Link } from 'react-router-dom';
import { tr } from '../lib/i18n';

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
  ['CELI (B2–C2)', ['Comprensione della lettura', 'Produzione di testi scritti', 'Competenza linguistica', 'Comprensione dell\'ascolto', 'Produzione orale']],
  ['PLIDA', ['Ascoltare', 'Leggere', 'Scrivere', 'Parlare']],
];

export default function Exams() {
  return (
    <>
      <h1>{tr('Prüfungsvorbereitung')}</h1>
      <p className="lead">{tr('Offizielle Prüfungen:')} <b>CILS</b> {tr('(Università per Stranieri di Siena),')} <b>CELI</b> {tr('(Università per Stranieri di Perugia),')} <b>PLIDA</b> {tr('(Società Dante Alighieri). Alle drei prüfen A1 bis C2 und sind international anerkannt.')}</p>
      <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>CILS</th><th>CELI</th><th>PLIDA</th></tr></thead>
        <tbody>{EXAMS.map((d) => <tr key={d.level}><td><b>{d.level}</b></td><td>{d.cils}</td><td>{d.celi}</td><td>{d.plida}</td></tr>)}</tbody></table></div>
      <h2>{tr('Prüfungsteile')}</h2>
      <div className="card"><ul>{PARTS.map(([n, ps]) => <li key={n}><b>{n}:</b> {ps.join(' · ')}</li>)}</ul>
        <p className="muted">{tr('Der Teil „Analisi delle strutture“ bzw. „Competenza linguistica“ prüft Grammatik und Wortschatz direkt – ideal mit den Grammatikthemen zu üben. Dauer, Termine und Bestehensregeln bitte beim Anbieter prüfen.')}</p></div>
      <h2>{tr('Geplant')}</h2>
      <div className="card"><ul>
        <li>{tr('Zeitgesteuerte Modelltests pro Niveau (Lesen/Hören/Schreiben/Sprechen)')}</li>
        <li>{tr('Bewertungsraster nach GER-Kriterien für Schreiben & Sprechen')}</li>
        <li>{tr('Schwächenanalyse aus Fehlern → automatischer Wiederholungsplan')}</li>
      </ul><p className="muted">{tr('Bis dahin:')} <Link to="/lesen">{tr('Lesen')}</Link>, <Link to="/hoeren">{tr('Hören')}</Link>, <Link to="/schreiben">{tr('Schreiben')}</Link> {tr('und')} <Link to="/sprechen">{tr('Sprechen')}</Link> {tr('trainieren die Teile einzeln.')}</p></div>
    </>
  );
}
