import { L } from '@lang/config';
import { MicConsent } from './MicConsent';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { actions, useLevel, useProgress, useT } from '../store';
import { levelFromXp } from '../lib/xp';
import { Celebrations } from './Celebrations';
import { activeItem, sectionOf, SECTIONS, type Section } from './nav';
import { CoursePill, CourseSwitch } from './CourseSwitch';
import { useDay } from '../lib/courses';
import { ImmersiveBar, ImmersiveBg } from './Immersive';
import { FxLayer } from './FxLayer';
import { idle } from '../lib/idle';
import { useImmersiveState } from '../lib/immersive';

// Figur und Tour erst nachladen, wenn die Seite steht
const Tour = lazy(() => import('./Tour').then((m) => ({ default: m.Tour })));
const BuddyPeek = lazy(() => idle().then(() => import('./BuddyPeek')).then((m) => ({ default: m.BuddyPeek })));

export function Layout() {
  const p = useProgress();
  const t = useT();
  const imm = useImmersiveState();
  const focus = imm.n > 0;
  const [mini, setMini] = useState(() => localStorage.getItem('@app@:side') === 'mini');
  const toggleSide = () => setMini((m) => { localStorage.setItem('@app@:side', m ? 'full' : 'mini'); return !m; });
  const loc = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  // Eingabefeld bleibt über der Handy-Tastatur sichtbar
  useEffect(() => {
    const isField = (el: Element | null): el is HTMLElement =>
      !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') &&
      (el as HTMLInputElement).type !== 'checkbox' && (el as HTMLInputElement).type !== 'radio';
    let t = 0;
    const reveal = () => {
      const el = document.activeElement;
      if (!isField(el)) return;
      const vv = window.visualViewport;
      const r = el.getBoundingClientRect();
      const vh = vv ? vv.height : window.innerHeight;
      if (r.bottom > vh - 70 || r.top < 60) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    const kbFlag = () => window.setTimeout(() => document.documentElement.classList.toggle('kb', isField(document.activeElement)), 30);
    document.addEventListener('focusin', kbFlag); document.addEventListener('focusout', kbFlag);
    const later = () => { window.clearTimeout(t); t = window.setTimeout(reveal, 280); };
    // Antwort-Buttons nicht „hängen“ lassen (Fokus/Hover-Zustand nach dem Tippen)
    const unstick = (e: MouseEvent) => { const b = (e.target as HTMLElement | null)?.closest('.options button, .duo button, .syl-row button, .opt'); if (b) (b as HTMLElement).blur(); };
    // Keine Autofill-Leiste (Passwörter/Zahlung/Adresse) über der Tastatur
    const noFill = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && (el as HTMLInputElement).type !== 'password' && !el.dataset.nofill) {
        el.dataset.nofill = '1';
        el.setAttribute('autocomplete', 'off');
        el.setAttribute('data-lpignore', 'true'); el.setAttribute('data-1p-ignore', 'true'); el.setAttribute('data-form-type', 'other');
      }
    };
    document.addEventListener('pointerdown', noFill, true);
    document.addEventListener('focusin', noFill, true);
    const unfocus = () => window.setTimeout(() => { const el = document.activeElement as HTMLElement | null; if (el && el.closest?.('.options, .duo, .syl-row')) el.blur(); }, 60);
    document.addEventListener('pointerup', unfocus);
    // 3D-Neigung: Kacheln kippen leicht zum Finger/Mauszeiger
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tiltEl: HTMLElement | null = null;
    const TILT = '.tile, .hub-tile, .game-tile, .card.hero, .here-card, .fcard, .buddy-pick button';
    let tiltRaf = 0, tiltEv: PointerEvent | null = null;
    const tilt = (e: PointerEvent) => { tiltEv = e; if (!tiltRaf) tiltRaf = requestAnimationFrame(() => { tiltRaf = 0; if (tiltEv) applyTilt(tiltEv); }); };
    const applyTilt = (e: PointerEvent) => {
      if (calm || document.documentElement.dataset.style === 'academic') return;
      const el = (e.target as HTMLElement | null)?.closest?.(TILT) as HTMLElement | null;
      if (tiltEl && tiltEl !== el) { tiltEl.style.transform = ''; tiltEl.classList.remove('tilting'); }
      tiltEl = el;
      if (!el || !el.isConnected) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('tilting');
      el.style.transform = `perspective(700px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateZ(0) scale(1.015)`;
    };
    const untilt = () => { tiltEv = null; if (tiltEl) { tiltEl.style.transform = ''; tiltEl.classList.remove('tilting'); tiltEl = null; } };
    if (matchMedia('(hover: hover)').matches) document.addEventListener('pointermove', tilt, { passive: true });
    document.addEventListener('pointerup', untilt);
    document.addEventListener('pointercancel', untilt);
    document.documentElement.addEventListener('pointerleave', untilt);
    document.addEventListener('click', unstick);
    document.addEventListener('focusin', later);
    window.visualViewport?.addEventListener('resize', later);
    return () => {
      document.removeEventListener('focusin', kbFlag); document.removeEventListener('focusout', kbFlag);
    document.removeEventListener('click', unstick);
    document.removeEventListener('pointerup', unfocus);
    document.removeEventListener('pointermove', tilt); cancelAnimationFrame(tiltRaf);
    document.removeEventListener('pointerup', untilt); document.removeEventListener('pointercancel', untilt);
    document.documentElement.removeEventListener('pointerleave', untilt);
    document.removeEventListener('pointerdown', noFill, true);
    document.removeEventListener('focusin', noFill, true);
    document.removeEventListener('focusin', later);
      window.visualViewport?.removeEventListener('resize', later);
      window.clearTimeout(t);
    };
  }, []);
  const { lvl } = levelFromXp(p.xp);
  const level = useLevel();
  const { today, streak } = useDay(p);
  const sec = sectionOf(loc.pathname);
  const act = activeItem(sec, loc.pathname, loc.search);
  return (
    <div className={`shell${mini ? ' side-mini' : ''}${act.exact ? ' sub-exact' : ''}${focus ? ` imm imm-${imm.theme} sty-${p.settings.style}` : ''}`}>
      {focus && p.settings.style === 'playful' && imm.theme !== 'grammar' && <ImmersiveBg theme={imm.theme} />}
      {!focus && p.settings.style === 'playful' && (p.settings.look ?? 'aurora') === 'aurora' && <div className="orbs" aria-hidden><i /><i /><i /><i /><i /></div>}
      {focus && <ImmersiveBar />}
      <aside className="side">
        <div className="side-head">
          <NavLink to="/" className="brand" title="@App@">{mini ? L.logoMini : L.logo}</NavLink>
          <button type="button" className="side-toggle" onClick={toggleSide} aria-expanded={!mini} aria-label={mini ? t('Navigation ausklappen') : t('Navigation einklappen')} title={mini ? t('Navigation ausklappen') : t('Navigation einklappen')}>{mini ? '»' : '«'}</button>
        </div>
        <CourseSwitch names={!mini} />
        <nav aria-label={t('Hauptnavigation')} className="side-nav">
          {SECTIONS.map((x) => (
            <div key={x.to} className="nav-group">
              <Link to={x.to} title={mini ? t(x.label) : undefined} className={x === sec ? 'active' : ''} aria-current={x === sec && x.items.length < 2 ? 'page' : undefined}><span aria-hidden>{x.icon}</span><span>{t(x.label)}</span></Link>
              {x === sec && x.items.length > 1 && (
                <div className="nav-sub">
                  {x.items.map(([to, , label]) => <Link key={to} to={to} className={to === act.to ? 'on' : ''} aria-current={to === act.to && act.exact ? 'page' : undefined}>{t(label)}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
      </aside>
      <nav className="tabbar" aria-label={t('Hauptnavigation')}>
        {SECTIONS.map((x) => (
          <Link key={x.to} to={x.to} className={x === sec ? 'active' : ''} aria-current={x === sec ? 'page' : undefined}><span aria-hidden>{x.icon}</span><span>{t(x.label)}</span></Link>
        ))}
      </nav>
      <div className="main">
        <header className="top">
          <NavLink to="/" className="brand mobile-brand">{L.logo}</NavLink>
          <CoursePill />
          <div className="stat-pills">
            <NavLink to="/fortschritt" className={`spill fire ${streak > 0 && today > 0 ? 'lit' : ''}`} title={t('Tage in Folge')}>🔥 {streak}</NavLink>
            <span className="spill goal-pill" title={t('Heute / Tagesziel')}>🎯 {Math.min(today, p.settings.dailyGoalXp)}/{p.settings.dailyGoalXp}</span>
            <NavLink to="/fortschritt" className="spill xp-pill" title={t('Gesamt-XP')}>⭐ {p.xp} <small>Lv {lvl}</small></NavLink>
            <NavLink to="/einstellungen" className="spill lvl" title={t('Mein Kurs-Level')}>{level}</NavLink>
          </div>
          <span className="day-bar" title={t('Heute / Tagesziel')}><span className={today >= p.settings.dailyGoalXp ? 'full' : ''} style={{ width: `${Math.min(100, (today / p.settings.dailyGoalXp) * 100)}%` }} /></span>
        </header>
        {sec.items.length > 1 && <SubNav sec={sec} active={act.to} exact={act.exact} />}
        <main className="content" key={p.settings.uiLang}>{!focus && /[?&]von=pruefung/.test(loc.search) && <p className="small back-exam"><Link to="/pruefungen?auswertung=1">← {t('Zur Auswertung')}</Link></p>}<Suspense fallback={<div className="page-load" aria-label={t('Lädt …')}><i /></div>}><Outlet /></Suspense></main>
        <MicConsent />
      </div>
      <Celebrations />
      <FxLayer />
      <Suspense fallback={null}><BuddyPeek /></Suspense>
      {!p.settings.tourDone && loc.pathname !== '/datenschutz' && <Suspense fallback={null}><Tour onDone={() => actions.setSettings({ tourDone: true })} /></Suspense>}
    </div>
  );
}

/** Unterseiten des Bereichs als eine Zeile (Handy und eingeklappte Seitenleiste; sonst stehen sie links) */
function SubNav({ sec, active, exact }: { sec: Section; active: string | undefined; exact: boolean }) {
  const t = useT();
  const row = useRef<HTMLElement>(null);
  useEffect(() => {
    const r = row.current, on = r?.querySelector<HTMLElement>('.on');
    if (r && on) r.scrollLeft = on.offsetLeft - (r.clientWidth - on.offsetWidth) / 2;
  }, [active]);
  return (
    <nav className="subnav" aria-label={t(sec.label)} ref={row}>
      {sec.items.map(([to, , label]) => <Link key={to} to={to} className={to === active ? 'on' : ''} aria-current={to === active && exact ? 'page' : undefined}>{to === active && !exact ? '‹ ' : ''}{t(label)}</Link>)}
    </nav>
  );
}
