import { describe, expect, test } from "bun:test";
import { smsDateWithoutYear } from "../supabase/functions/send-reservation-sms/confirmationMessage";

describe("date du SMS de confirmation sans année", () => {
  test("retire l'année sans modifier le jour et le mois", () => {
    expect(smsDateWithoutYear("samedi 26 décembre 2026")).toBe("samedi 26 décembre");
  });

  test("retire aussi l'année suivante pour une réservation en janvier", () => {
    expect(smsDateWithoutYear("vendredi 1 janvier 2027")).toBe("vendredi 1 janvier");
  });

  test("conserve une date qui n'a déjà pas d'année", () => {
    expect(smsDateWithoutYear("samedi 26 décembre")).toBe("samedi 26 décembre");
  });
});