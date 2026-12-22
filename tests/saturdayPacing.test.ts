import { describe, expect, it } from 'bun:test';
import { isSaturdaySlotBlocked, isSaturdayChangeBlocked, recommendSaturdaySlots, saturdayAdvice, futureRestaurantSlots, RECOMMENDED_SATURDAY_SLOTS } from '../supabase/functions/_shared/saturdayPacing';
import { validateBookingRules } from '../supabase/functions/_shared/bookingRules';
import { bookingDateKey, saturdayEarlierAlternative } from '../src/lib/saturdayPacing';

const saturday = '2026-12-26';
describe('groupes du samedi : conseiller sans quotas', () => {
  for (const [selected, proposed] of [['21:30', '21:00'], ['22:00', '21:30'], ['22:30', '22:00']]) {
    it(`propose uniquement la demi-heure précédente pour ${selected}`, () => {
      expect(saturdayEarlierAlternative(saturday, 6, selected)).toBe(proposed);
    });
  }
  it('ne propose aucun changement pour les autres heures', () => {
    for (const time of ['17:00', '19:30', '20:00', '20:30', '21:00', '23:00', '00:30', '05:00', '']) {
      expect(saturdayEarlierAlternative(saturday, 6, time)).toBeUndefined();
    }
  });
  it('garde les petites tables et les autres jours sans conseil de changement', () => {
    for (const time of ['21:30', '22:00', '22:30']) {
      expect(saturdayEarlierAlternative(saturday, 5, time)).toBeUndefined();
      expect(saturdayEarlierAlternative('2026-12-25', 10, time)).toBeUndefined();
    }
  });
  it('limite dès six convives, pas cinq', () => {
    expect(isSaturdaySlotBlocked(saturday, '23:00', 6)).toBe(true);
    expect(isSaturdaySlotBlocked(saturday, '23:00', 5)).toBe(false);
  });
  it('autorise 22h30 et retire les trois derniers créneaux de restauration', () => {
    expect(isSaturdaySlotBlocked(saturday, '22:30', 6)).toBe(false);
    for (const time of ['23:00', '23:30', '00:00']) expect(isSaturdaySlotBlocked(saturday, time, 6)).toBe(true);
  });
  it('dès dix personnes, 22h est le dernier créneau de restauration', () => {
    for (const guests of [10, 15, 100]) {
      expect(validateBookingRules(saturday, '22:00', guests)).toBeNull();
      for (const time of ['22:30', '23:00', '23:30', '00:00']) {
        expect(validateBookingRules(saturday, time, guests)).toContain('22h pour les groupes de 10');
      }
    }
    expect(validateBookingRules(saturday, '22:30', 9)).toBeNull();
  });
  it('recommande tous les créneaux entre 17h et 20h inclus', () => {
    expect(RECOMMENDED_SATURDAY_SLOTS).toEqual(['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00']);
    expect(recommendSaturdaySlots([], ['20:00', '20:30', '21:00'])).toEqual(['20:00']);
  });
  it('garde tous les créneaux Club ouverts', () => {
    for (const time of ['00:30', '01:00', '03:00', '05:00']) expect(validateBookingRules(saturday, time, 20)).toBeNull();
  });
  it('ne limite aucun autre jour', () => {
    for (const date of ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-27']) {
      expect(isSaturdaySlotBlocked(date, '23:30', 20)).toBe(false);
    }
  });
  it('refuse aussi une création serveur tardive', () => {
    expect(validateBookingRules(saturday, '23:30', 6)).toContain('22h30');
  });
  it('ne bloque jamais un créneau autorisé même avec beaucoup de groupes', () => {
    const rows = Array.from({ length: 20 }, () => ({ reservation_time: '21:00', guests_count: 15 }));
    expect(recommendSaturdaySlots(rows)).not.toContain('21:00');
    expect(validateBookingRules(saturday, '21:00', 15)).toBeNull();
  });
  it('adapte le conseil aux groupes déjà réservés et préfère plus tôt à charge égale', () => {
    expect(recommendSaturdaySlots([], ['19:00', '19:30', '20:00'])).toEqual(['19:00', '19:30']);
    expect(recommendSaturdaySlots([{ reservation_time: '19:00', guests_count: 15 }], ['19:00', '19:30', '20:00'])).toEqual(['20:00', '19:30']);
  });
  it('compte les demi-heures voisines', () => {
    expect(recommendSaturdaySlots([{ reservation_time: '20:00', guests_count: 15 }], ['19:00', '19:30', '20:00'])).toEqual(['19:00', '19:30']);
  });
  it('ignore annulations et doublons', () => {
    expect(recommendSaturdaySlots([
      { reservation_time: '19:00', guests_count: 50, status: 'cancelled' },
      { reservation_time: '19:00', guests_count: 50, is_duplicate: true },
    ], ['19:00', '19:30', '20:00'])).toEqual(['19:00', '19:30']);
  });
  it('ne propose une alternative que pour une heure réellement plus chargée', () => {
    expect(saturdayAdvice([], ['20:00', '20:30', '21:00']).busier).toEqual([]);
    expect(saturdayAdvice([{ reservation_time: '21:00', guests_count: 15 }], ['20:00', '20:30', '21:00']).busier).toEqual(['20:30', '21:00']);
  });
  it('garde les anciennes réservations tardives si seul le commentaire change', () => {
    const original = { reservation_date: saturday, reservation_time: '23:00', guests_count: 6 };
    expect(isSaturdayChangeBlocked(original, { ...original })).toBe(false);
    expect(isSaturdayChangeBlocked(original, { ...original, guests_count: 7 })).toBe(true);
    expect(isSaturdayChangeBlocked(original, { ...original, reservation_time: '22:30' })).toBe(false);
    expect(isSaturdayChangeBlocked({ ...original, guests_count: 5 }, original)).toBe(true);
  });
  it('applique le seuil de dix lors des changements sans invalider les anciennes réservations', () => {
    const original = { reservation_date: saturday, reservation_time: '22:30', guests_count: 9 };
    expect(isSaturdayChangeBlocked(original, { ...original, guests_count: 10 })).toBe(true);
    expect(isSaturdayChangeBlocked(original, { ...original, guests_count: 10, reservation_time: '22:00' })).toBe(false);
    const legacy = { ...original, guests_count: 10 };
    expect(isSaturdayChangeBlocked(legacy, { ...legacy })).toBe(false);
  });
  it('ne recommande pas des heures déjà passées, en heure de Paris', () => {
    const slots = futureRestaurantSlots(saturday, new Date('2026-12-26T20:10:00Z'));
    expect(slots).toEqual(['21:30', '22:00', '22:30']);
    expect(futureRestaurantSlots('2026-12-25', new Date('2026-12-26T12:00:00Z'))).toEqual([]);
  });
  it('utilise le jour de service sélectionné sans décalage pour le Club', () => {
    expect(bookingDateKey(new Date(2026, 11, 26))).toBe(saturday);
    expect(isSaturdaySlotBlocked(saturday, '00:30', 6)).toBe(false);
  });
});