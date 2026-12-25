// Règles métier de réservation partagées côté serveur (Edge Functions).
// Miroir de src/lib/bookingRules.ts — à garder synchronisé si la logique change.

import { isSaturdaySlotBlocked, SATURDAY_LIMIT_MESSAGE } from './saturdayPacing.ts';

export type DayType = "weekday" | "friday" | "weekend";

export function getDayType(dateStr: string): DayType {
  // dateStr au format YYYY-MM-DD ; on force midi UTC pour éviter tout décalage de jour.
  const d = new Date(`${dateStr}T12:00:00Z`);
  const day = d.getUTCDay();
  if (day === 5) return "friday";
  if (day === 6 || day === 0) return "weekend";
  return "weekday";
}

export function getSlotCategory(time: string, dayType: DayType): "restaurant" | "club" {
  const [h, m] = time.split(":").map(Number);

  if (dayType === "weekend") {
    return (h >= 17) || (h === 0 && m === 0) ? "restaurant" : "club";
  } else if (dayType === "friday") {
    return h >= 17 && h <= 23 && !(h === 23 && m === 30) ? "restaurant" : "club";
  } else {
    return h >= 17 && h <= 22 ? "restaurant" : "club";
  }
}

// --- Fermeture des réservations en ligne du 31 décembre 2026 ---
export const NEW_YEARS_EVE_2026 = "2026-12-31";
export const CLOSED_ONLINE_DATES = ['2026-12-24', '2026-12-25', NEW_YEARS_EVE_2026];

export function isOnlineBookingClosed(date: string): boolean {
  return CLOSED_ONLINE_DATES.includes(date);
}

export function closedDateMessage(date: string): string {
  return `Les réservations du ${Number(date.slice(8, 10))} décembre 2026 sont closes.`;
}

export function isClosedDateMoveBlocked(originalDate: string, nextDate: string): boolean {
  return nextDate !== originalDate && isOnlineBookingClosed(nextDate);
}

export function isNewYearsEve2026(dateStr: string): boolean {
  return dateStr === NEW_YEARS_EVE_2026;
}

export function isNewYearsEveMoveBlocked(originalDate: string, nextDate: string): boolean {
  return nextDate !== originalDate && isNewYearsEve2026(nextDate);
}

/** Retourne un message d'erreur si la réservation viole une règle métier, sinon null. */
export function validateBookingRules(dateStr: string, time: string, guests: number): string | null {
  if (isOnlineBookingClosed(dateStr)) {
    return closedDateMessage(dateStr);
  }

  return isSaturdaySlotBlocked(dateStr, time, guests) ? SATURDAY_LIMIT_MESSAGE : null;
}

export const PAST_DATE_MESSAGE = "Cette date est déjà passée. Merci de choisir une autre date.";

/**
 * Vrai si la date demandée est antérieure à la veille (heure de Paris).
 * La veille reste tolérée pour un appareil en retard sur Paris.
 */
export function isPastBookingDate(dateStr: string, now = new Date()): boolean {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return dateStr < d.toISOString().slice(0, 10);
}
