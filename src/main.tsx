import { L } from '@lang/config';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@lang/theme.css';
import './styles.css';
import { getState } from './store';
import { loadUiLang } from './lib/i18n';
import { rememberCourse } from './lib/courses';
import { startAutoSync } from './lib/sync/engine';
import { installKeepKeyboard } from './lib/keepFocus';

installKeepKeyboard();
rememberCourse();
startAutoSync();
void loadUiLang(getState().settings.uiLang).then(() => createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>));

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const hadCtrl = !!navigator.serviceWorker.controller;
  let reloading = false;
  const l2 = () => (document.documentElement.lang || '').startsWith('@l2@') || localStorage.getItem('@app@:v1')?.includes('"uiLang":"@l2@"');
  // Neue Version übernommen: kurzer Hinweis, dann einmal neu laden (nicht mitten in einer Übung/einem Spiel)
  const announce = () => {
    const box = document.createElement('div');
    box.className = 'upd-pop'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.innerHTML = `<span class="upd-ico" aria-hidden="true">✨</span><span><b>${l2() ? L.say.updated[0] : 'Neue Version geladen'}</b><small>${l2() ? L.say.updated[1] : 'Die App lädt kurz neu …'}</small></span>`;
    document.body.appendChild(box);
    window.setTimeout(() => location.reload(), 1600);
  };
  const whenFree = () => {
    if (reloading) return;
    if (document.querySelector('.shell.imm')) { window.setTimeout(whenFree, 2000); return; }
    reloading = true; announce();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl) whenFree(); });
  window.addEventListener('load', () => navigator.serviceWorker.register(import.meta.env.BASE_URL + '../sw.js', { scope: import.meta.env.BASE_URL + '../', updateViaCache: 'none' }).then((r) => {
    r.update().catch(() => {});
    // beim Zurückkehren in die App nach einer neuen Version suchen
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') r.update().catch(() => {}); });
  }).catch(() => {}));
}
