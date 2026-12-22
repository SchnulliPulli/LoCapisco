/** Löscht alle lokal gespeicherten Daten dieser App (Fortschritt, Sync-Einstellungen, Ordnerzugriff, Offline-Cache). */
export async function wipeAll() {
  try { Object.keys(localStorage).filter((k) => k.startsWith('locapisco')).forEach((k) => localStorage.removeItem(k)); } catch { /* */ }
  try { await new Promise<void>((res) => { const r = indexedDB.deleteDatabase('locapisco'); r.onsuccess = r.onerror = r.onblocked = () => res(); }); } catch { /* */ }
  try { if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('locapisco')) await caches.delete(k); } catch { /* */ }
  try { window.speechSynthesis?.cancel(); } catch { /* */ }
}
