import { describe, expect, it } from 'bun:test';
import { isOnlineBookingClosed as calendarClosed } from '../src/lib/bookingRules';
import { isClosedDateMoveBlocked, validateBookingRules } from '../supabase/functions/_shared/bookingRules';

describe('fermeture en ligne du 25 décembre 2026', () => {
  it('grise uniquement le 25 décembre 2026, pas le lendemain ni le 25 décembre 2027', () => {
    expect(calendarClosed(new Date(2026, 11, 25))).toBe(true);
    expect(calendarClosed(new Date(2026, 11, 26))).toBe(false);
    expect(calendarClosed(new Date(2027, 11, 25))).toBe(false);
  });

  it('refuse toute création en ligne au 25, restaurant et Club compris', () => {
    for (const time of ['17:00', '22:30', '01:00', '05:00']) {
      expect(validateBookingRules('2026-12-25', time, 2)).toBe('Les réservations du 25 décembre 2026 sont closes.');
    }
    expect(validateBookingRules('2026-12-26', '20:00', 2)).toBeNull();
  });

  it('refuse le déplacement vers le 25 sans bloquer une réservation déjà à cette date', () => {
    expect(isClosedDateMoveBlocked('2026-12-24', '2026-12-25')).toBe(true);
    expect(isClosedDateMoveBlocked('2026-12-25', '2026-12-25')).toBe(false);
    expect(isClosedDateMoveBlocked('2026-12-25', '2026-12-26')).toBe(false);
  });
});
