/** Remove only a trailing year from the French date label, without parsing it. */
export function smsDateWithoutYear(date: string): string {
  return date.replace(/\s+\d{4}\s*$/, "");
}

export function confirmationMessage(customerName: string, reservationDate: string, reservationTime: string, guestsCount: number): string {
  return `Cher(e) ${customerName},\n\nMerci pour votre réservation au Prince Palace le ${smsDateWithoutYear(reservationDate)} à ${reservationTime} pour ${guestsCount} pers.\n\nTél : 01 59 13 32 68\nÀ bientôt !`;
}