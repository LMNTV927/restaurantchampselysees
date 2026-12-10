import { describe, it, expect } from "vitest";
import { matchesReservationSearch } from "../src/lib/reservationSearch";

const r = { customerName: "Hélène Dupré", phone: "+33 6 12 34 56 78", email: "helene@mail.fr", notes: "Anniversaire" };

describe("matchesReservationSearch", () => {
  it("trouve un nom sans accents ni majuscules", () => expect(matchesReservationSearch(r, "helene dupre")).toBe(true));
  it("trouve un téléphone saisi en format 06", () => expect(matchesReservationSearch(r, "06 12 34 56 78")).toBe(true));
  it("trouve un téléphone partiel", () => expect(matchesReservationSearch(r, "5678")).toBe(true));
  it("trouve par commentaire", () => expect(matchesReservationSearch(r, "anniv")).toBe(true));
  it("ne trouve pas un autre client", () => expect(matchesReservationSearch(r, "Martin")).toBe(false));
});
