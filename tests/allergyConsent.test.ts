import { describe, it, expect } from "vitest";
import { cleanAllergies, isAllergyConsentValid } from "../src/lib/allergyConsent";

describe("accord pour les allergies", () => {
  it("refuse une allergie sans accord", () => {
    expect(isAllergyConsentValid("Arachides", false)).toBe(false);
    expect(isAllergyConsentValid("Arachides", undefined)).toBe(false);
  });
  it("accepte une allergie avec accord", () => expect(isAllergyConsentValid("Arachides", true)).toBe(true));
  it("n'exige pas la case quand aucune allergie n'est indiquée", () => {
    expect(isAllergyConsentValid("", false)).toBe(true);
    expect(isAllergyConsentValid("   ", false)).toBe(true);
    expect(cleanAllergies("   ")).toBeNull();
  });
});
