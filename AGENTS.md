# Architecture rules

- Manage per-page SEO through `Seo` and react-helmet-async; `vite-react-ssg` owns the single HelmetProvider and prerenders public metadata into static HTML.
- Build public pages with `vite-react-ssg`, using the shared route catalog in `src/lib/publicRoutes.ts`; generate the sitemap from that catalog and never prerender private routes.
- Apply private-route and unknown-route robots metadata through the head-only RouteRobots component; booking, reservation and tracking logic must remain independent of indexing policy.- Prerender with `dirStyle: "nested"` (`dist/<route>/index.html`): Lovable hosting serves folder indexes for clean URLs but not `<route>.html`.
- Sitemap `<lastmod>` comes from Git, falling back to `src/lib/pageLastmod.json` (stamped automatically by the dev-server `lastmodPlugin` when a page file or its `seoMetadata` entry changes; always commit it) because hosting builds lack Git history.

- Keep Saturday pacing rules and scoring in the pure `supabase/functions/_shared/saturdayPacing.ts` module, re-exported by the frontend, to prevent client/server drift.
- The dashboard assistant answers only from read-only tools computed in the pure `supabase/functions/_shared/assistantStats.ts` module (called through `@lovable.dev/ai-gateway`), never from a precomputed prompt summary, so figures stay exact and testable.
- Derive a stored reservation date from the calendar `Date` only with `bookingDateKey` (local year/month/day) and label it with `bookingDateLabel`; never convert it through a time zone, which shifts the day for devices ahead of Paris.

- Audit reservation status changes with the database trigger; server cancellations use the service-only `set_reservation_status` RPC so origin and status are recorded atomically, never annotated afterwards.
