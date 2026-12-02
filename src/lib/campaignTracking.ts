/**
 * Suivi des campagnes marketing (utm_* / gclid / gbraid / wbraid).
 *
 * Complète le tracking Google Ads existant (gtag + cookie _gcl_aw) sans le
 * remplacer : on mémorise simplement les paramètres d'URL du premier
 * chargement pour qu'ils survivent aux étapes du tunnel de réservation.
 */

const KEYS = {
  utm_campaign: "pp_utm_campaign",
  utm_source: "pp_utm_source",
  utm_medium: "pp_utm_medium",
  utm_term: "pp_utm_term",
  utm_content: "pp_utm_content",
  gclid: "pp_gclid",
  gbraid: "pp_gbraid",
  wbraid: "pp_wbraid",
} as const;

type Key = keyof typeof KEYS;
const FIELDS = Object.keys(KEYS) as Key[];

export type CampaignAttribution = Record<Key, string | null>;

const clean = (value: string | null): string | null => {
  if (!value) return null;
  const trimmed = value.trim().slice(0, 120);
  return trimmed.length > 0 ? trimmed : null;
};

const empty = (): CampaignAttribution =>
  Object.fromEntries(FIELDS.map((f) => [f, null])) as CampaignAttribution;

/** À appeler au premier chargement d'une page : capte et mémorise les paramètres. */
export function captureCampaignParams(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    for (const field of FIELDS) {
      const value = clean(params.get(field));
      if (value) localStorage.setItem(KEYS[field], value);
    }
  } catch {
    // localStorage indisponible (navigation privée) : on ignore silencieusement.
  }
}

/** Valeurs mémorisées, à envoyer avec la réservation finale. */
export function getCampaignAttribution(): CampaignAttribution {
  if (typeof window === "undefined") return empty();
  try {
    return Object.fromEntries(
      FIELDS.map((f) => [f, clean(localStorage.getItem(KEYS[f]))])
    ) as CampaignAttribution;
  } catch {
    return empty();
  }
}
