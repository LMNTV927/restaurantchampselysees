// Règles de réservation partagées entre les étapes du formulaire de booking
// (TimeStep, GuestsStep, BookingForm) pour éviter toute divergence de logique.

export type DayType = 'weekday' | 'friday' | 'weekend';

export function getDayType(date: Date | null): DayType {
  if (!date) return 'weekday';
  const day = date.getDay();
  if (day === 5) return 'friday'; // Vendredi
  if (day === 6 || day === 0) return 'weekend'; // Samedi, Dimanche
  return 'weekday'; // Lundi-Jeudi
}

export function getSlotCategory(time: string, dayType: DayType): 'restaurant' | 'club' {
  const [h, m] = time.split(':').map(Number);

  if (dayType === 'weekend') {
    // Sam/Dim: restaurant 17h-00h00, club à partir de 00h30
    return (h >= 17) || (h === 0 && m === 0) ? 'restaurant' : 'club';
  } else if (dayType === 'friday') {
    // Vendredi: restaurant 17h-23h00, club à partir de 23h30
    return h >= 17 && h <= 23 && !(h === 23 && m === 30) ? 'restaurant' : 'club';
  } else {
    // Semaine (Lun-Jeu): restaurant 17h-22h30, club à partir de 23h
    return h >= 17 && h <= 22 ? 'restaurant' : 'club';
  }
}

// --- Règle spéciale Réveillon du 31 décembre 2026 ---
// Les nouvelles réservations en ligne sont closes uniquement cette date.
// Les anciennes règles de créneau et de convives restent utilisées pour gérer
// les réservations déjà enregistrées au 31 décembre.

export const NEW_YEARS_EVE_2026 = '2026-12-31';
export { closedDateMessage, isClosedDateMoveBlocked } from '../../supabase/functions/_shared/bookingRules';

export function isOnlineBookingClosed(date: Date | null): boolean {
  return !!date && date.getFullYear() === 2026 && date.getMonth() === 11 && [24, 25, 31].includes(date.getDate());
}

export function isNewYearsEve2026(date: Date | null): boolean {
  if (!date) return false;
  return date.getFullYear() === 2026 && date.getMonth() === 11 && date.getDate() === 31;
}

export const NYE_BLOCKED_RESTAURANT_SLOT = '22:30';
export const NYE_CLUB_MIN_GUESTS = 30;

/**
 * Filtre les créneaux "Restauration" disponibles en tenant compte du blocage
 * spécifique au 31 décembre 2026 (22h30 indisponible ce jour-là uniquement).
 */
export function isRestaurantSlotBlocked(date: Date | null, time: string): boolean {
  return isNewYearsEve2026(date) && time === NYE_BLOCKED_RESTAURANT_SLOT;
}

/**
 * Nombre minimum de convives exigé pour la sélection courante (date + heure).
 * Retourne 30 uniquement pour une réservation Club le 31 décembre 2026, sinon 1.
 */
export function getMinGuestsForBooking(date: Date | null, time: string): number {
  if (!date || !time) return 1;
  const dayType = getDayType(date);
  const category = getSlotCategory(time, dayType);
  if (isNewYearsEve2026(date) && category === 'club') {
    return NYE_CLUB_MIN_GUESTS;
  }
  return 1;
}

export function isClubSelection(date: Date | null, time: string): boolean {
  if (!date || !time) return false;
  return getSlotCategory(time, getDayType(date)) === 'club';
}
