import { describe, expect, it } from "bun:test";
import { isNewYearsEve2026, NEW_YEARS_EVE_2026 } from "../src/lib/bookingRules";
import { isNewYearsEveMoveBlocked, validateBookingRules } from "../supabase/functions/_shared/bookingRules";

describe("fermeture des réservations en ligne du 31 décembre 2026", () => {
  it("bloque uniquement le 31 décembre 2026 dans le calendrier", () => {
    expect(NEW_YEARS_EVE_2026).toBe("2026-12-31");
    expect(isNewYearsEve2026(new Date(2026, 11, 31, 12))).toBe(true);
    expect(isNewYearsEve2026(new Date(2026, 11, 30, 12))).toBe(false);
    expect(isNewYearsEve2026(new Date(2027, 0, 1, 12))).toBe(false);
    expect(isNewYearsEve2026(new Date(2027, 11, 31, 12))).toBe(false);
  });

  it("refuse la création en ligne au 31 décembre 2026", () => {
    expect(validateBookingRules("2026-12-31", "20:00", 2)).toBe(
      "Les réservations du 31 décembre 2026 sont closes."
    );
  });

  it("conserve les autres dates ouvertes", () => {
    expect(validateBookingRules("2026-12-30", "20:00", 2)).toBeNull();
    expect(validateBookingRules("2027-01-01", "20:00", 2)).toBeNull();
  });

  it("refuse de déplacer une réservation vers le 31 décembre, sans bloquer une réservation déjà à cette date", () => {
    expect(isNewYearsEveMoveBlocked("2026-12-30", "2026-12-31")).toBe(true);
    expect(isNewYearsEveMoveBlocked("2026-12-31", "2026-12-31")).toBe(false);
    expect(isNewYearsEveMoveBlocked("2026-12-30", "2026-12-29")).toBe(false);
  });
});
