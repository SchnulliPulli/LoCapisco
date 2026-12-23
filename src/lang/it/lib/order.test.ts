import { describe, expect, it } from 'vitest';
import { isValidOrder } from '@/lib/order';
describe('order', () => {
  const w = ['Oggi', 'mangio', 'pasta'];
  it('Zeitangabe vorn oder hinten', () => {
    expect(isValidOrder(['Oggi', 'mangio', 'pasta'], w)).toBe(true);
    expect(isValidOrder(['mangio', 'pasta', 'oggi'], w)).toBe(true);
    expect(isValidOrder(['pasta', 'mangio', 'Oggi'], w)).toBe(false);
  });
  it('alts', () => { expect(isValidOrder(['pasta', 'mangio', 'io'], ['io', 'mangio', 'pasta'], [['pasta', 'mangio', 'io']])).toBe(true); });
});
