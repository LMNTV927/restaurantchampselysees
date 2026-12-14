import { describe, it, expect } from "vitest";
import { shouldLoadFormValues, assertReservationUpdated } from "../src/lib/editReservationForm";

describe("edit reservation form", () => {
  it("loads values when the dialog opens", () => {
    expect(shouldLoadFormValues(false, true)).toBe(true);
  });
  it("keeps the user's typing when the list refreshes while open", () => {
    expect(shouldLoadFormValues(true, true)).toBe(false);
  });
  it("treats an update that changed no row as a failure", () => {
    expect(() => assertReservationUpdated([])).toThrow();
    expect(() => assertReservationUpdated(null)).toThrow();
    expect(() => assertReservationUpdated([{ id: "a" }])).not.toThrow();
  });
});
