// Startseite, Symbole, Manifest und Service Worker für beide Kurse in den Hauptordner von dist legen
import { cpSync } from 'node:fs';
cpSync(new URL('../public', import.meta.url), new URL('../dist', import.meta.url), { recursive: true });
console.log('✓ Startseite → dist/');
