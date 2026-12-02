import { describe, it, expect, beforeEach } from "vitest";
import { captureCampaignParams, getCampaignAttribution } from "../src/lib/campaignTracking";

const store = new Map<string, string>();
let search = "";
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  clear: () => store.clear(),
};
(globalThis as any).window = { get location() { return { search }; }, history: { replaceState: (_a: unknown, _b: string, url: string) => { search = url.includes("?") ? url.slice(url.indexOf("?")) : ""; } } };

describe("campaignTracking", () => {
  beforeEach(() => localStorage.clear());
  it("garde gclid, gbraid, wbraid et tous les utm séparément", () => {
    window.history.replaceState({}, "", "/book/google-ads?gclid=G1&gbraid=B1&wbraid=W1&utm_source=google&utm_medium=cpc&utm_campaign=c&utm_term=t&utm_content=ct");
    captureCampaignParams();
    expect(getCampaignAttribution()).toEqual({
      utm_campaign: "c", utm_source: "google", utm_medium: "cpc", utm_term: "t",
      utm_content: "ct", gclid: "G1", gbraid: "B1", wbraid: "W1",
    });
  });
  it("ne met plus gbraid dans gclid", () => {
    window.history.replaceState({}, "", "/book/google-ads?gbraid=B2");
    captureCampaignParams();
    const a = getCampaignAttribution();
    expect(a.gclid).toBeNull();
    expect(a.gbraid).toBe("B2");
  });
});
