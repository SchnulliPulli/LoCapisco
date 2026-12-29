/** Sammelt alle zu übersetzenden Oberflächentexte (für i18n-l2.ts und den Test). */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { courseOf, fillTokens } from './tokens';
import { ALL_ITEMS, SECTIONS, TRAINING } from '@/components/nav';
import { COURSE } from '@lang/content/course';
import { ACHIEVEMENTS } from '@/lib/achievements';
import { LEVEL_INFO } from '@/types';
import { CURRICULUM } from '@lang/content/curriculum';
import { GAMES } from '@/games';
import { STEPS } from '@/components/tourSteps';

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(f) && !/\.test\./.test(f) ? [p] : []; });
const COURSE_ID = courseOf(import.meta.env.MODE);
const OTHER = COURSE_ID === 'es' ? '/lang/it/' : '/lang/es/';
export function sourceKeys(root = 'src'): Set<string> {
  const keys = new Set<string>();
  for (const f of walk(root)) {
    if (f.includes(OTHER) || f.includes('i18n') || f.includes('/content/')) continue;
    const s = fillTokens(readFileSync(f, 'utf8'), COURSE_ID);
    for (const m of s.matchAll(/\b(?:t|tr|mark)\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\'));
  }
  return keys;
}
export function dataKeys(): Set<string> {
  const k = new Set<string>();
  [...ALL_ITEMS, ...SECTIONS.flatMap((s) => s.items)].forEach(([, , l, sub]) => { k.add(l); if (sub) k.add(sub); });
  SECTIONS.forEach((s) => k.add(s.label));
  TRAINING.forEach((g) => k.add(g.title));
  Object.values(LEVEL_INFO).forEach((l) => { k.add(l.name); k.add(l.desc); });
  Object.values(COURSE).flat().forEach((u) => u && k.add(u.title));
  ACHIEVEMENTS.forEach((a) => { k.add(a.title); k.add(a.desc); });
  CURRICULUM.forEach((c) => k.add(c.area));
  GAMES.forEach((g) => { k.add(g.title); k.add(g.desc); k.add(g.area); });
  STEPS.forEach((s) => { k.add(s.title); k.add(s.body); });
  return k;
}
if (process.argv[2] === 'missing') {
  const { L2 } = await import('@lang/lib/i18n-l2');
  const all = [...sourceKeys(), ...dataKeys()].filter((x) => !(x in L2));
  console.log(JSON.stringify([...new Set(all)], null, 0));
}
