import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ROUND, TRAINING } from '../components/nav';
import { loadRound, roundDone } from '../lib/runde';
import { dueIds } from '../lib/twins';
import { useProgress, useT } from '../store';

/** Übersicht „Üben“: Tagesrunde und alle Trainingsarten auf einer Handyseite */
export default function Practice() {
  const p = useProgress();
  const t = useT();
  const due = useMemo(() => dueIds(p).length, [p]);
  const open = Object.values(p.mistakes).filter((m) => !m.healed).length;
  const done = useMemo(() => roundDone(loadRound()), []);
  const badge: Record<string, string> = { '/vokabeltrainer': due ? t('{n} fällig', { n: due }) : '', '/fehler': open ? t('{n} offen', { n: open }) : '' };
  return (
    <>
      <h1>{t('Üben')}</h1>
      <Link to={ROUND[0]} className="card hero cta compact-cta">
        <span className="cta-ico">{ROUND[1]}</span>
        <span className="cta-body"><b>{t(ROUND[2])}</b><small>{done ? t('Geschafft für heute ✓') : t(ROUND[3]!)}</small></span>
        <span className="cta-go">{done ? '✓' : '▶'}</span>
      </Link>
      {TRAINING.map((g) => (
        <section key={g.title} className="hub-group">
          <p className="eyebrow">{t(g.title)}</p>
          <div className="hub-grid">
            {g.items.map(([to, icon, label, sub]) => (
              <Link key={to} to={to} className="hub-tile">
                <span className="ht-ico">{icon}</span>
                <span className="ht-body"><b>{t(label)}</b>{(badge[to] || sub) && <small className={badge[to] ? 'hot' : ''}>{badge[to] || t(sub!)}</small>}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
