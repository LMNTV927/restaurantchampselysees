// Règles métier de réservation partagées côté serveur (Edge Functions).
// Miroir de src/lib/bookingRules.ts — à garder synchronisé si la logique change.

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

// --- Règle spéciale Réveillon du 31 décembre 2026 ---
// - Restauration : créneau 22:30 bloqué UNIQUEMENT ce jour-là.
// - Club : minimum 30 personnes, UNIQUEMENT ce jour-là.
export function isNewYearsEve2026(dateStr: string): boolean {
  return dateStr === "2026-12-31";
}

export const NYE_BLOCKED_RESTAURANT_SLOT = "22:30";
export const NYE_CLUB_MIN_GUESTS = 30;

/** Retourne un message d'erreur si la réservation viole une règle métier, sinon null. */
export function validateBookingRules(dateStr: string, time: string, guests: number): string | null {
  if (!isNewYearsEve2026(dateStr)) return null;

  const dayType = getDayType(dateStr);
  const category = getSlotCategory(time, dayType);

  if (category === "restaurant" && time === NYE_BLOCKED_RESTAURANT_SLOT) {
    return "Le créneau 22h30 n'est plus disponible le 31 décembre.";
  }

  if (category === "club" && guests < NYE_CLUB_MIN_GUESTS) {
    return `Les réservations Club du 31 décembre nécessitent un minimum de ${NYE_CLUB_MIN_GUESTS} personnes.`;
  }

  return null;
}
