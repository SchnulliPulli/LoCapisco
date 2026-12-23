import { COURSES, courseHref, CURRENT, OTHER } from '../lib/courses';
import { tr } from '../lib/i18n';

const goTo = () => tr('Zu {s} wechseln', { s: tr(OTHER.label) });

/** Beide Kurse nebeneinander (Seitenleiste, „Mehr“, Einstellungen) */
export const CourseSwitch = ({ names = true }: { names?: boolean }) => (
  <div className={`course-switch${names ? '' : ' slim'}`} role="group" aria-label={tr('Kurs wechseln')}>
    {COURSES.map((c) => c === CURRENT
      ? <span key={c.id} className="on" aria-current="true" title={c.app}><i aria-hidden>{c.flag}</i>{names && <b>{tr(c.label)}</b>}</span>
      : <a key={c.id} href={courseHref(c)} title={goTo()} aria-label={goTo()}><i aria-hidden>{c.flag}</i>{names && <b>{tr(c.label)}</b>}</a>)}
  </div>
);
/** Kleine Flagge in der Kopfzeile am Handy: zeigt den Kurs, ein Tipp wechselt */
export const CoursePill = () => (
  <a className="spill course-pill" href={courseHref(OTHER)} title={goTo()} aria-label={goTo()}><i aria-hidden>{CURRENT.flag}</i><small aria-hidden>⇄</small></a>
);
