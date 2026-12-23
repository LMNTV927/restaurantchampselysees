import { describe, expect, test } from "bun:test";
import { bookingDateKey, bookingDateLabel } from "../src/lib/saturdayPacing";
import { isPastBookingDate } from "../supabase/functions/_shared/bookingRules";
import { parseDate } from "../supabase/functions/_shared/opentable-parser";

describe("date de réservation", () => {
  test("le jour cliqué dans le calendrier est enregistré tel quel", () => {
    expect(bookingDateKey(new Date(2026, 11, 26))).toBe("2026-12-26");
    expect(bookingDateKey(new Date(2027, 0, 1))).toBe("2027-01-01");
  });

  test("la confirmation affiche le même jour que celui enregistré", () => {
    expect(bookingDateLabel("2026-12-26")).toBe("samedi 26 décembre 2026");
  });

  test("le serveur refuse une date déjà passée, la veille reste tolérée", () => {
    const now = new Date("2026-12-23T15:00:00Z");
    expect(isPastBookingDate("2026-12-21", now)).toBe(true);
    expect(isPastBookingDate("2026-12-22", now)).toBe(false);
    expect(isPastBookingDate("2026-12-23", now)).toBe(false);
  });
});

describe("année des e-mails OpenTable sans année", () => {
  const december = new Date("2026-12-20T12:00:00Z");
  test("un e-mail de décembre pour janvier vise l'année suivante", () => {
    expect(parseDate("2 janvier", december)).toBe("2027-01-02");
    expect(parseDate("January 15", december)).toBe("2027-01-15");
  });
  test("une date proche ou récente reste dans l'année en cours", () => {
    expect(parseDate("24 décembre", december)).toBe("2026-12-24");
    expect(parseDate("19 décembre", december)).toBe("2026-12-19");
  });
  test("une année écrite est respectée", () => {
    expect(parseDate("2 janvier 2026", december)).toBe("2026-01-02");
  });
});
