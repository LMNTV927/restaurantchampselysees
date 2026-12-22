// Calculs purs de l'assistant du dashboard (aucun accès réseau) : testés par tests/assistantStats.test.ts.
// L'attribution d'une réservation à un canal reprend la règle de src/lib/analyticsAggregation.ts.

export const STATUS_LABELS: Record<string, string> = {
  show: "Présent",
  no_show: "Absent",
  confirmed: "Confirmée",
  cancelled: "Annulée",
};
export const WEEKDAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"] as const;
export const GROUP_KEYS = ["date", "mois", "jour_semaine", "heure", "origine", "lien_de_suivi", "campagne", "statut", "taille_groupe"] as const;
export type GroupKey = typeof GROUP_KEYS[number];
export const MANUAL_BUCKET = "Manuel";

export interface AssistantRow {
  date: string; // jour de service, AAAA-MM-JJ
  time: string; // HH:MM
  guests: number;
  status: string; // show | no_show | confirmed | cancelled
  name: string;
  phone: string;
  notes: string;
  bookedOn: string; // jour de prise de la réservation, heure de Paris
  origin: string; // canal réel (campagne Google Ads, source saisie, lien de suivi)
  trackingChannel: string; // lien de suivi utilisé, vide si aucun
  campaign: string;
}

export interface StatsFilter {
  date_from: string;
  date_to: string;
  date_basis?: "visite" | "prise";
  weekdays?: string[];
  time_from?: string;
  time_to?: string;
  statuses?: string[];
  origin?: string;
  guests_min?: number;
  guests_max?: number;
}

export const normalizeKey = (s: string): string =>
  (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

export function parisDateKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

export function weekdayOf(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Dernier jour de la semaine demandé strictement avant `today` (« samedi dernier »). */
export function lastWeekday(today: string, weekday: string): string {
  for (let i = 1; i <= 7; i++) {
    const day = addDays(today, -i);
    if (weekdayOf(day) === normalizeKey(weekday)) return day;
  }
  return today;
}

export function campaignBucket(utmCampaign: string | null | undefined): string | null {
  const c = (utmCampaign || "").toLowerCase();
  if (!c) return null;
  if (/p[-_ ]?max|performance[-_ ]?max/.test(c)) return "Google Ads - P-max";
  if (c.includes("search")) return "Google Ads - Search";
  return null;
}

export function originOf(r: { utm_campaign?: string | null; source?: string | null; channel_name?: string | null }): string {
  const campaign = campaignBucket(r.utm_campaign);
  if (campaign) return campaign;
  const source = r.source?.trim();
  if (source && ["telephone", "manuel", "ajout manuel"].includes(normalizeKey(source))) return MANUAL_BUCKET;
  if (source) return source;
  return r.channel_name?.trim() || MANUAL_BUCKET;
}

// deno-lint-ignore no-explicit-any
export function toAssistantRow(raw: any): AssistantRow {
  const channelName = raw.channels?.name ?? raw.channel_name ?? "";
  return {
    date: raw.reservation_date,
    time: String(raw.reservation_time || "").slice(0, 5),
    guests: raw.guests_count || 0,
    status: raw.status,
    name: raw.customer_name || "",
    phone: raw.customer_phone || "",
    notes: raw.notes || "",
    bookedOn: raw.created_at ? parisDateKey(new Date(raw.created_at)) : "",
    origin: originOf({ utm_campaign: raw.utm_campaign, source: raw.source, channel_name: channelName }),
    trackingChannel: channelName,
    campaign: raw.utm_campaign || "",
  };
}

/** Minutes dans l'ordre du service : 17h → 05h, les heures après minuit suivent 23h30. */
export function serviceMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h)) return -1;
  return (h < 6 ? h + 24 : h) * 60 + (m || 0);
}

function sizeBucket(guests: number): string {
  if (guests <= 2) return "1-2";
  if (guests <= 5) return "3-5";
  if (guests <= 9) return "6-9";
  if (guests <= 14) return "10-14";
  return "15+";
}

export function filterRows(rows: AssistantRow[], f: StatsFilter): AssistantRow[] {
  const weekdays = f.weekdays?.map(normalizeKey);
  const statuses = f.statuses?.map(normalizeKey);
  const origin = f.origin ? normalizeKey(f.origin) : "";
  const from = f.time_from ? serviceMinutes(f.time_from) : null;
  const to = f.time_to ? serviceMinutes(f.time_to) : null;
  return rows.filter((r) => {
    const day = f.date_basis === "prise" ? r.bookedOn : r.date;
    if (!day || day < f.date_from || day > f.date_to) return false;
    if (weekdays?.length && !weekdays.includes(weekdayOf(r.date))) return false;
    if (statuses?.length && !statuses.includes(normalizeKey(STATUS_LABELS[r.status] || r.status))) return false;
    if (origin && !normalizeKey(r.origin).includes(origin) && !normalizeKey(r.trackingChannel).includes(origin)) return false;
    if (f.guests_min != null && r.guests < f.guests_min) return false;
    if (f.guests_max != null && r.guests > f.guests_max) return false;
    const minutes = serviceMinutes(r.time);
    if (from != null && minutes < from) return false;
    if (to != null && minutes > to) return false;
    return true;
  });
}

const pct = (part: number, total: number): number | null => (total > 0 ? Math.round((part / total) * 100) : null);

export interface Summary {
  reservations: number;
  personnes: number;
  presents: { reservations: number; personnes: number };
  absents: { reservations: number; personnes: number };
  annulees: { reservations: number; personnes: number };
  confirmees_non_pointees: { reservations: number; personnes: number };
  dont_passees_non_pointees: number;
  taux_presence_pct: number | null;
  taux_absence_pct: number | null;
  taux_annulation_pct: number | null;
}

/** `today` (heure de Paris) sert à repérer les réservations passées dont la présence n'a pas été pointée. */
export function summarize(rows: AssistantRow[], today: string): Summary {
  const cell = () => ({ reservations: 0, personnes: 0 });
  const by: Record<string, { reservations: number; personnes: number }> = { show: cell(), no_show: cell(), cancelled: cell(), confirmed: cell() };
  let personnes = 0;
  let stale = 0;
  for (const r of rows) {
    personnes += r.guests;
    const c = by[r.status] ?? (by[r.status] = cell());
    c.reservations += 1;
    c.personnes += r.guests;
    if (r.status === "confirmed" && r.date < today) stale += 1;
  }
  const pointed = by.show.personnes + by.no_show.personnes;
  return {
    reservations: rows.length,
    personnes,
    presents: by.show,
    absents: by.no_show,
    annulees: by.cancelled,
    confirmees_non_pointees: by.confirmed,
    dont_passees_non_pointees: stale,
    taux_presence_pct: pct(by.show.personnes, pointed),
    taux_absence_pct: pct(by.no_show.personnes, pointed),
    taux_annulation_pct: pct(by.cancelled.reservations, rows.length),
  };
}

function groupValue(r: AssistantRow, key: GroupKey): string {
  switch (key) {
    case "date": return r.date;
    case "mois": return r.date.slice(0, 7);
    case "jour_semaine": return weekdayOf(r.date);
    case "heure": return r.time;
    case "origine": return r.origin;
    case "lien_de_suivi": return r.trackingChannel || "(aucun lien)";
    case "campagne": return r.campaign || "(aucune campagne)";
    case "statut": return STATUS_LABELS[r.status] || r.status;
    case "taille_groupe": return sizeBucket(r.guests);
  }
}

export function reservationStats(rows: AssistantRow[], f: StatsFilter, groupBy: GroupKey[], today: string) {
  const filtered = filterRows(rows, f);
  const result: Record<string, unknown> = {
    periode: { du: f.date_from, au: f.date_to, base: f.date_basis === "prise" ? "date de prise de la réservation" : "date de venue" },
    total: summarize(filtered, today),
  };
  if (groupBy.length) {
    const groups = new Map<string, { label: Record<string, string>; rows: AssistantRow[] }>();
    for (const r of filtered) {
      const label: Record<string, string> = {};
      for (const k of groupBy) label[k] = groupValue(r, k);
      // Les origines sont regroupées sans tenir compte de la casse ni des accents.
      const id = groupBy.map((k) => normalizeKey(label[k])).join("|");
      const g = groups.get(id) ?? { label, rows: [] };
      g.rows.push(r);
      groups.set(id, g);
    }
    const all = [...groups.values()].map((g) => ({ ...g.label, ...summarize(g.rows, today) }));
    const chronological = groupBy[0] === "date" || groupBy[0] === "mois" || groupBy[0] === "heure";
    all.sort((a, b) => chronological
      ? (groupBy[0] === "heure"
        ? serviceMinutes(String((a as Record<string, unknown>).heure)) - serviceMinutes(String((b as Record<string, unknown>).heure))
        : String((a as Record<string, unknown>)[groupBy[0]]).localeCompare(String((b as Record<string, unknown>)[groupBy[0]])))
      : b.personnes - a.personnes);
    result.groupes = all.slice(0, 150);
    if (all.length > 150) result.groupes_tronques = all.length - 150;
  }
  return result;
}

/** Liens de suivi : clics de la période et réservations prises pendant cette même période. */
export function channelPerformance(rows: AssistantRow[], clicksByChannel: Record<string, number>, dateFrom: string, dateTo: string, today: string) {
  const taken = filterRows(rows, { date_from: dateFrom, date_to: dateTo, date_basis: "prise" });
  const names = new Map<string, string>();
  for (const name of Object.keys(clicksByChannel)) names.set(normalizeKey(name), name);
  for (const r of taken) if (r.trackingChannel && !names.has(normalizeKey(r.trackingChannel))) names.set(normalizeKey(r.trackingChannel), r.trackingChannel);
  const liens = [...names.entries()].map(([key, name]) => {
    const own = taken.filter((r) => normalizeKey(r.trackingChannel) === key);
    const clics = Object.entries(clicksByChannel).filter(([n]) => normalizeKey(n) === key).reduce((s, [, c]) => s + c, 0);
    const s = summarize(own, today);
    return { lien_de_suivi: name, clics, reservations_prises: s.reservations, taux_conversion_pct: clics > 0 ? Math.min(100, Math.round((s.reservations / clics) * 100)) : null, ...s };
  }).sort((a, b) => b.presents.personnes - a.presents.personnes || b.reservations - a.reservations);
  return {
    periode: { du: dateFrom, au: dateTo, base: "clics et réservations prises pendant la période" },
    liens_de_suivi: liens,
    par_origine: (reservationStats(rows, { date_from: dateFrom, date_to: dateTo, date_basis: "prise" }, ["origine"], today) as { groupes: unknown }).groupes,
  };
}

const phoneKey = (phone: string): string => {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 ? digits.slice(-9) : digits;
};

export function customerHistory(rows: AssistantRow[], opts: { search?: string; date_from?: string; date_to?: string; sort?: "venues" | "absences" | "reservations"; limit?: number }) {
  const search = normalizeKey(opts.search || "");
  const searchDigits = (opts.search || "").replace(/\D/g, "");
  const clients = new Map<string, { nom: string; telephone: string; rows: AssistantRow[] }>();
  for (const r of rows) {
    if (opts.date_from && r.date < opts.date_from) continue;
    if (opts.date_to && r.date > opts.date_to) continue;
    const key = phoneKey(r.phone) || `nom:${normalizeKey(r.name)}`;
    if (!key || key === "nom:") continue;
    const c = clients.get(key) ?? { nom: r.name, telephone: r.phone, rows: [] };
    c.rows.push(r);
    clients.set(key, c);
  }
  let list = [...clients.values()].map((c) => {
    const dates = c.rows.map((r) => r.date).sort();
    return {
      nom: c.nom,
      telephone: c.telephone,
      reservations: c.rows.length,
      venues: c.rows.filter((r) => r.status === "show").length,
      absences: c.rows.filter((r) => r.status === "no_show").length,
      annulations: c.rows.filter((r) => r.status === "cancelled").length,
      personnes_venues: c.rows.filter((r) => r.status === "show").reduce((s, r) => s + r.guests, 0),
      premiere_date: dates[0],
      derniere_date: dates[dates.length - 1],
      origines: [...new Set(c.rows.map((r) => r.origin))].slice(0, 4),
    };
  });
  if (search) {
    list = list.filter((c) => normalizeKey(c.nom).includes(search) || (searchDigits.length >= 4 && c.telephone.replace(/\D/g, "").includes(searchDigits.replace(/^0/, ""))));
  }
  const sort = opts.sort || "venues";
  list.sort((a, b) => b[sort] - a[sort] || b.reservations - a.reservations);
  const limit = Math.min(Math.max(opts.limit ?? 15, 1), 40);
  return { clients_distincts: list.length, clients: list.slice(0, limit) };
}

export function listReservations(rows: AssistantRow[], f: StatsFilter, limit = 30) {
  const filtered = filterRows(rows, f).sort((a, b) => a.date.localeCompare(b.date) || serviceMinutes(a.time) - serviceMinutes(b.time));
  const max = Math.min(Math.max(limit, 1), 60);
  return {
    total_correspondant: filtered.length,
    affichees: Math.min(filtered.length, max),
    reservations: filtered.slice(0, max).map((r) => ({
      date: r.date, jour: weekdayOf(r.date), heure: r.time, nom: r.name, telephone: r.phone, personnes: r.guests,
      statut: STATUS_LABELS[r.status] || r.status, origine: r.origin, campagne: r.campaign || undefined,
      commentaire: r.notes ? r.notes.slice(0, 160) : undefined, prise_le: r.bookedOn,
    })),
  };
}
