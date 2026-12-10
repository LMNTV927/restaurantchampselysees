const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export interface SearchableReservation {
  customerName: string;
  phone: string;
  email?: string | null;
  notes?: string | null;
}

/** Correspondance par nom, e-mail, commentaire (sans accents/majuscules) ou téléphone (chiffres, 9 derniers). */
export function matchesReservationSearch(r: SearchableReservation, query: string): boolean {
  const q = norm(query);
  if (!q) return true;
  const qDigits = q.replace(/\D/g, "");
  if (qDigits.length >= 2 && qDigits.length === q.replace(/[\s+().-]/g, "").length) {
    const phoneDigits = (r.phone || "").replace(/\D/g, "");
    const needle = qDigits.length >= 9 ? qDigits.slice(-9) : qDigits.replace(/^0/, "");
    if (phoneDigits.includes(needle) || phoneDigits.includes(qDigits)) return true;
  }
  return [r.customerName, r.email ?? "", r.notes ?? ""].some((f) => norm(f).includes(q));
}
