import { describe, expect, it } from 'bun:test';
import { isOnlineBookingClosed as calendarClosed } from '../src/lib/bookingRules';
import { isClosedDateMoveBlocked, validateBookingRules } from '../supabase/functions/_shared/bookingRules';

describe('fermeture en ligne du 24 décembre 2026', () => {
  it('grise le 24 décembre 2026 mais pas les jours voisins ni le 24 décembre 2027', () => {
    expect(calendarClosed(new Date(2026, 11, 24))).toBe(true);
    expect(calendarClosed(new Date(2026, 11, 23))).toBe(false);
    expect(calendarClosed(new Date(2026, 11, 26))).toBe(false);
    expect(calendarClosed(new Date(2027, 11, 24))).toBe(false);
    expect(calendarClosed(new Date(2026, 11, 31))).toBe(true);
  });
  it('refuse toute création en ligne au 24, restaurant et Club compris', () => {
    for (const time of ['17:00', '22:30', '01:00', '05:00']) {
      expect(validateBookingRules('2026-12-24', time, 2)).toBe('Les réservations du 24 décembre 2026 sont closes.');
    }
    expect(validateBookingRules('2026-12-26', '20:00', 2)).toBeNull();
  });
  it('refuse le déplacement vers le 24 sans bloquer une réservation déjà à cette date', () => {
    expect(isClosedDateMoveBlocked('2026-12-23', '2026-12-24')).toBe(true);
    expect(isClosedDateMoveBlocked('2026-12-24', '2026-12-24')).toBe(false);
    expect(isClosedDateMoveBlocked('2026-12-24', '2026-12-26')).toBe(false);
    expect(isClosedDateMoveBlocked('2026-12-24', '2026-12-31')).toBe(true);
  });
});