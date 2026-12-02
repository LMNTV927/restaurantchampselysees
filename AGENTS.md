# Architecture rules

- Manage per-page SEO through `Seo` and react-helmet-async; `vite-react-ssg` owns the single HelmetProvider and prerenders public metadata into static HTML.
- Build public pages with `vite-react-ssg`, using the shared route catalog in `src/lib/publicRoutes.ts`; generate the sitemap from that catalog and never prerender private routes.
- Apply private-route and unknown-route robots metadata through the head-only RouteRobots component; booking, reservation and tracking logic must remain independent of indexing policy.