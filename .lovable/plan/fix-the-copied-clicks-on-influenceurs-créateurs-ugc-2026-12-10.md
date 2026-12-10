# Fix the copied clicks on "Influenceurs / créateurs UGC"

## What is wrong (checked)
"Influenceurs / créateurs UGC" is not a real tracking link. It is a source typed by hand on 8 bookings that were saved under the "Site internet" link. The calculation gives every line built from a typed source the clicks of the link its bookings came from. So this line shows the "Site internet" clicks for the period (664), and the same happens to every other typed source (James, etc.) saved under a real link.

## The fix
- Only the Google Ads "Search" and "PMax" lines keep the clicks of their link. That split is intended and stays as it is.
- Every other line built from a typed source shows 0 clicks and 0% conversion, like "Manuel" today.
- Bookings and covers on these lines do not change. "Site internet" and the other real links keep their own clicks.
- This applies everywhere the table appears: Dashboard, Données, the pie chart and the PDF reports, because they all share the same calculation.

## Technical details
- `src/lib/analyticsAggregation.ts`, `otherChannels` in `buildAnalytics`: clicks = `clicksMap.get(originId)` only when `bucket.label` is `GOOGLE_ADS_PMAX_LABEL` or `GOOGLE_ADS_SEARCH_LABEL`; otherwise 0. Slug and booking link stay unchanged.
- Add a test: a typed source saved under site-internet gets 0 clicks, while a PMax bucket keeps the Google Ads clicks.
- No database change, no change to bookings or tracking.

## Optional ideas
- The same source was typed in 4 spellings ("INFLUENCEUR / CREATEUR UGC", "Influenceurs / Créateurs UGC"...), which can split it into several lines. They could be merged under one name.
