/** Texte d'allergie nettoyé, ou null si le client n'a rien indiqué. */
export function cleanAllergies(value: string | null | undefined): string | null {
  const text = (value ?? "").trim();
  return text.length > 0 ? text.slice(0, 500) : null;
}

/** Une allergie ne peut être enregistrée qu'avec l'accord explicite du client. */
export function isAllergyConsentValid(allergies: string | null | undefined, consent: boolean | undefined): boolean {
  return cleanAllergies(allergies) === null || consent === true;
}
