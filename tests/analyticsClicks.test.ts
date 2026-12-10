import { describe, it, expect } from "vitest";
import { buildAnalytics, GOOGLE_ADS_PMAX_LABEL } from "../src/lib/analyticsAggregation";

const ch = (id: string, name: string, slug: string) => ({ id, name, slug, description: null, is_active: true });
const channels = [ch("site", "SITE INTERNET", "site-internet"), ch("ads", "GOOGLE ADS", "google-ads")];
const clicks = new Map([["site", 664], ["ads", 300]]);
const res = (channel_id: string, channel_name: string, source: string | null, utm_campaign: string | null) =>
  ({ channel_id, channel_name, source, utm_campaign, guests_count: 2 });

describe("clics des lignes dérivées", () => {
  const r = buildAnalytics(channels, clicks, [
    res("site", "SITE INTERNET", "Influenceurs / créateurs UGC", null),
    res("ads", "GOOGLE ADS", null, "PMax-2026"),
  ]);
  it("une source saisie à la main n'hérite pas des clics du site", () => {
    expect(r.channels.find((c) => c.name === "Influenceurs / créateurs UGC")?.clicks).toBe(0);
  });
  it("PMax garde les clics Google Ads", () => {
    expect(r.channels.find((c) => c.name === GOOGLE_ADS_PMAX_LABEL)?.clicks).toBe(300);
  });
  it("Site internet garde ses propres clics", () => {
    expect(r.channels.find((c) => c.id === "site")?.clicks).toBe(664);
  });
});
